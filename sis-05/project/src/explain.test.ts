import { expect, test } from 'vitest';

import { availabilityReason, canBook } from './booking';
import { explainAvailability, mockAdapter, validateOutput, type ExplanationAdapter, type ExplanationInput } from './explain';

// Fixed example from README Part 5: room booked 10:00-11:00, now 09:00 (minutes after midnight).
const booking = [{ start: 600, end: 660 }];
const now = 540;

function input(start: string, end: string, request: Parameters<typeof canBook>[0]): ExplanationInput {
  return {
    roomLabel: 'Room A-101',
    start,
    end,
    isAvailable: canBook(request),
    reasonCode: availabilityReason(request),
  };
}

// Fake adapters for the failure cases (F4).
const neverAnswers: ExplanationAdapter = { name: 'neverAnswers', explain: () => new Promise(() => {}) };
const throws: ExplanationAdapter = {
  name: 'throws',
  explain: async () => {
    throw new Error('503 from the provider');
  },
};

test('E1 F2: an available request is explained as available', async () => {
  const req = { start: 660, end: 720, now, blocked: false, bookings: booking };
  expect(availabilityReason(req)).toBe('available');
  const r = await explainAvailability(input('11:00', '12:00', req), mockAdapter, 1000);
  expect(r).toMatchObject({ ok: true, source: 'generated', isAvailable: true, reasonCode: 'available' });
  if (r.ok) expect(r.explanation).toMatch(/\bis available\b/);
});

test('E2 F2: an overlapping request is explained as unavailable and mentions the overlap', async () => {
  const req = { start: 630, end: 690, now, blocked: false, bookings: booking };
  expect(availabilityReason(req)).toBe('overlap');
  const r = await explainAvailability(input('10:30', '11:30', req), mockAdapter, 1000);
  expect(r).toMatchObject({ ok: true, source: 'generated', isAvailable: false, reasonCode: 'overlap' });
  if (r.ok) {
    expect(r.explanation).toMatch(/unavailable/);
    expect(r.explanation).toMatch(/overlap/);
  }
});

test('E3 AC3: a blocked room gives room_blocked', async () => {
  const req = { start: 660, end: 720, now, blocked: true, bookings: booking };
  expect(availabilityReason(req)).toBe('room_blocked');
  const r = await explainAvailability(input('11:00', '12:00', req), mockAdapter, 1000);
  expect(r).toMatchObject({ ok: true, isAvailable: false, reasonCode: 'room_blocked' });
  if (r.ok) expect(r.explanation).toMatch(/blocked/);
});

test('E4 AC1: 12:30-12:00 gives invalid_time', async () => {
  const req = { start: 750, end: 720, now, blocked: false, bookings: booking };
  expect(availabilityReason(req)).toBe('invalid_time');
  const r = await explainAvailability(input('12:30', '12:00', req), mockAdapter, 1000);
  expect(r).toMatchObject({ ok: true, isAvailable: false, reasonCode: 'invalid_time' });
});

test('E5 AC1: 08:00-08:30 at 09:00 gives past_time', async () => {
  const req = { start: 480, end: 510, now, blocked: false, bookings: booking };
  expect(availabilityReason(req)).toBe('past_time');
  const r = await explainAvailability(input('08:00', '08:30', req), mockAdapter, 1000);
  expect(r).toMatchObject({ ok: true, isAvailable: false, reasonCode: 'past_time' });
});

test('E6 F3: a blank room label is rejected before the adapter is called', async () => {
  let called = false;
  const spy: ExplanationAdapter = { name: 'spy', explain: async i => { called = true; return mockAdapter.explain(i, new AbortController().signal); } };
  const r = await explainAvailability(
    { roomLabel: '   ', start: '11:00', end: '12:00', isAvailable: true, reasonCode: 'available' },
    spy,
    1000,
  );
  expect(r.ok).toBe(false);
  expect(called).toBe(false);
});

test('E7 F3: a 500-character room label is rejected', async () => {
  let called = false;
  const spy: ExplanationAdapter = { name: 'spy', explain: async i => { called = true; return mockAdapter.explain(i, new AbortController().signal); } };
  const r = await explainAvailability(
    { roomLabel: 'x'.repeat(500), start: '11:00', end: '12:00', isAvailable: true, reasonCode: 'available' },
    spy,
    1000,
  );
  expect(r.ok).toBe(false);
  expect(called).toBe(false);
});

test('E8 F4: an adapter that never answers times out into the fallback', async () => {
  const req = { start: 660, end: 720, now, blocked: false, bookings: booking };
  const startedAt = Date.now();
  const r = await explainAvailability(input('11:00', '12:00', req), neverAnswers, 50);
  expect(Date.now() - startedAt).toBeLessThan(1000);
  expect(r).toMatchObject({ ok: true, source: 'fallback', isAvailable: true, reasonCode: 'available' });
});

test('E9 F4: an adapter that throws gives the fallback, the decision unchanged', async () => {
  const req = { start: 630, end: 690, now, blocked: false, bookings: booking };
  const r = await explainAvailability(input('10:30', '11:30', req), throws, 1000);
  expect(r).toMatchObject({ ok: true, source: 'fallback', isAvailable: false, reasonCode: 'overlap' });
  if (r.ok) expect(r.explanation).toMatch(/unavailable/);
});

test('F2: an answer that contradicts the decision is replaced by the fallback', async () => {
  const req = { start: 630, end: 690, now, blocked: false, bookings: booking };
  const liar: ExplanationAdapter = { name: 'liar', explain: async () => ({ explanation: 'Room A-101 is available, go ahead.' }) };
  const r = await explainAvailability(input('10:30', '11:30', req), liar, 1000);
  expect(r).toMatchObject({ ok: true, source: 'fallback', isAvailable: false });
});

test('F2: an answer that names a time the request does not contain is replaced by the fallback', async () => {
  const req = { start: 660, end: 720, now, blocked: false, bookings: booking };
  const inventor: ExplanationAdapter = {
    name: 'inventor',
    explain: async () => ({ explanation: 'Room A-101 is available from 11:00 to 12:00, and also at 15:00.' }),
  };
  const r = await explainAvailability(input('11:00', '12:00', req), inventor, 1000);
  expect(r).toMatchObject({ ok: true, source: 'fallback', isAvailable: true });
});

test('V1 F4: an adapter that throws before returning a promise gives the fallback and leaves no timer behind', async () => {
  const req = { start: 660, end: 720, now, blocked: false, bookings: booking };
  const syncThrow = { name: 'syncThrow', explain: () => { throw new Error('no key'); } } as unknown as ExplanationAdapter;
  const r = await explainAvailability(input('11:00', '12:00', req), syncThrow, 20);
  expect(r).toMatchObject({ ok: true, source: 'fallback', isAvailable: true });
  await new Promise(resolve => setTimeout(resolve, 60)); // let a leaked timer fire, if there is one
});

test('V2 F2: an answer that says both unavailable and available is replaced by the fallback', async () => {
  const req = { start: 630, end: 690, now, blocked: false, bookings: booking };
  const both: ExplanationAdapter = { name: 'both', explain: async () => ({ explanation: 'Room A-101 is not unavailable, it is available.' }) };
  const r = await explainAvailability(input('10:30', '11:30', req), both, 1000);
  expect(r).toMatchObject({ ok: true, source: 'fallback', isAvailable: false });
});

test('R1 an unavailable explanation that says "not available" is accepted, not replaced by the fallback', () => {
  const input: ExplanationInput = {
    roomLabel: 'Room A-101', start: '10:30', end: '11:30', isAvailable: false, reasonCode: 'overlap',
  };
  const text = 'Room A-101 is not available from 10:30 to 11:30 because it overlaps an existing booking.';
  expect(validateOutput({ explanation: text }, input)).toBe(text);
  // still rejected: an unavailable result described as available
  expect(validateOutput({ explanation: 'Room A-101 is not unavailable, it is available.' }, input)).toBeNull();
});
