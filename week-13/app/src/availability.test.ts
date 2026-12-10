import { expect, test } from 'vitest';

import { checkAvailability, type AvailabilityInput } from './availability';
import { BOOKINGS } from './campusData';
import { parseDuration, parseTime, validateInput } from './validation';

// README §3.1: now 09:00, B1 10:00-11:00, B2 14:00-15:00, not blocked unless a case says so.
const BOOKINGS_BEFORE = structuredClone(BOOKINGS);

function check(start: string, durationMinutes: number, roomBlocked = false) {
  return checkAvailability({ start, durationMinutes, roomBlocked, now: '09:00' });
}

// ---- The eight cases of README §3.5 ----

test('T1 SC3 valid free interval: 11:30, 60 min -> available', () => {
  expect(check('11:30', 60)).toEqual({
    isAvailable: true,
    reasonCode: 'available',
    message: 'Room A-101 is available 11:30-12:30.',
  });
});

test('T2 SC3 overlap with B1: 10:30, 60 min -> overlap', () => {
  const r = check('10:30', 60);
  expect(r).toMatchObject({ isAvailable: false, reasonCode: 'overlap' });
  expect(r.message).toContain('10:00-11:00');
});

test('T3 SC4 blocked room: 11:30, 60 min, blocked = yes -> room_blocked', () => {
  const r = check('11:30', 60, true);
  expect(r).toMatchObject({ isAvailable: false, reasonCode: 'room_blocked' });
  expect(r.message).toMatch(/blocked/);
});

test('T4 SC2/SC6 duration 0: 11:30, 0 min -> invalid_time', () => {
  const r = check('11:30', 0);
  expect(r).toMatchObject({ isAvailable: false, reasonCode: 'invalid_time' });
  expect(r.message).toMatch(/1 to 120 minutes/);
});

test('T5 SC2 duration 121: 11:30, 121 min -> too_long', () => {
  const r = check('11:30', 121);
  expect(r).toMatchObject({ isAvailable: false, reasonCode: 'too_long' });
  expect(r.message).toMatch(/120 minutes/);
});

test('C3: 121 minutes is too_long and says the limit', () => {
  const r = check('11:30', 121);
  expect(r).toMatchObject({ isAvailable: false, reasonCode: 'too_long' });
  expect(r.message).toBe('121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.');
  expect(r.message).toContain('120');
  expect(r.message).toContain('121');
});

test('C2: 120 minutes, the limit, is still available', () => {
  expect(check('11:30', 120)).toMatchObject({ isAvailable: true, reasonCode: 'available' });
});

test('T6 SC1 past start: 08:00, 30 min -> past_time', () => {
  const r = check('08:00', 30);
  expect(r).toMatchObject({ isAvailable: false, reasonCode: 'past_time' });
  expect(r.message).toMatch(/later than now/);
});

test('T7 SC3 adjacent to B2: 13:00, 60 min ends when B2 starts -> available', () => {
  expect(check('13:00', 60)).toMatchObject({ isAvailable: true, reasonCode: 'available' });
});

test('T8 SC5 bookings unchanged after T1-T7', () => {
  check('11:30', 60);
  check('10:30', 60);
  check('11:30', 60, true);
  check('11:30', 0);
  check('11:30', 121);
  check('08:00', 30);
  check('13:00', 60);
  expect(BOOKINGS).toEqual(BOOKINGS_BEFORE);
  expect(BOOKINGS.map(b => b.id)).toEqual(['B1', 'B2']);
  expect(Object.isFrozen(BOOKINGS)).toBe(true);
  expect(BOOKINGS.every(b => Object.isFrozen(b))).toBe(true);
});

// ---- Edges and rule order (README §3.3) ----

test('E-past SC1: a start equal to now is past_time', () => {
  expect(check('09:00', 30).reasonCode).toBe('past_time');
});

test('E-120 SC2: exactly 120 minutes is allowed', () => {
  expect(check('11:30', 120)).toMatchObject({ isAvailable: true, reasonCode: 'available' });
});

test('E-neg SC2/SC6: a negative duration is invalid_time', () => {
  expect(check('11:30', -30).reasonCode).toBe('invalid_time');
});

test('E-frac SC6: a non-whole duration is invalid_time', () => {
  expect(check('11:30', 1.5).reasonCode).toBe('invalid_time');
  expect(check('11:30', Number.NaN).reasonCode).toBe('invalid_time');
});

test('E-midnight: ending exactly at 24:00 is allowed, after 24:00 is invalid_time', () => {
  expect(check('23:00', 60)).toMatchObject({ isAvailable: true, message: 'Room A-101 is available 23:00-24:00.' });
  const r = check('23:30', 60);
  expect(r.reasonCode).toBe('invalid_time');
  expect(r.message).toMatch(/24:00/);
});

test('E-touch-B1 SC3: starting when B1 ends is available', () => {
  expect(check('11:00', 60).reasonCode).toBe('available');
});

test('E-B2 SC3: overlapping B2 names B2', () => {
  const r = check('14:30', 60);
  expect(r.reasonCode).toBe('overlap');
  expect(r.message).toContain('14:00-15:00');
});

test('E-bad-start SC6: an unreadable start is invalid_time with feedback', () => {
  const r = checkAvailability({ start: '', durationMinutes: 60, roomBlocked: false, now: '09:00' });
  expect(r.reasonCode).toBe('invalid_time');
  expect(r.message).toMatch(/HH:MM/);
});

test('Order: invalid_time before past_time (08:00, 0 min)', () => {
  expect(check('08:00', 0).reasonCode).toBe('invalid_time');
});

test('Order: past_time before too_long (08:00, 121 min)', () => {
  expect(check('08:00', 121).reasonCode).toBe('past_time');
});

test('Order: too_long before room_blocked (11:30, 121 min, blocked)', () => {
  expect(check('11:30', 121, true).reasonCode).toBe('too_long');
});

test('Order: room_blocked before overlap (10:30, 60 min, blocked)', () => {
  expect(check('10:30', 60, true).reasonCode).toBe('room_blocked');
});

test('Order: an end after 24:00 is invalid_time even when longer than 120 minutes', () => {
  expect(check('23:00', 121).reasonCode).toBe('invalid_time');
});

test('Contract: outputs use exactly the field names of README §3.2', () => {
  expect(Object.keys(check('11:30', 60)).sort()).toEqual(['isAvailable', 'message', 'reasonCode']);
});

test('SC5: a caller-supplied bookings list is not changed either', () => {
  const bookings = [{ id: 'X', start: 600, end: 660 }];
  const before = structuredClone(bookings);
  const input: AvailabilityInput = { start: '10:30', durationMinutes: 60, roomBlocked: false, now: '09:00', bookings };
  expect(checkAvailability(input).reasonCode).toBe('overlap');
  expect(bookings).toEqual(before);
});

// ---- Validation helpers ----

test('V parseTime accepts HH:MM only', () => {
  expect(parseTime('11:30')).toBe(690);
  expect(parseTime('24:00')).toBeNull();
  expect(parseTime('9:00')).toBeNull();
  expect(parseTime('')).toBeNull();
});

test('V parseDuration keeps fractions so rule 1 can reject them', () => {
  expect(parseDuration('60')).toBe(60);
  expect(parseDuration('1.5')).toBe(1.5);
  expect(parseDuration('')).toBeNaN();
  expect(parseDuration('abc')).toBeNaN();
});

test('V validateInput reports the problem', () => {
  expect(validateInput('11:30', 60, '09:00')).toEqual({ ok: true, start: 690, end: 750, now: 540, durationMinutes: 60 });
  expect(validateInput('11:30', 60, 'x')).toEqual({ ok: false, problem: 'bad_now' });
  expect(validateInput('23:30', 60, '09:00')).toEqual({ ok: false, problem: 'ends_after_midnight' });
});
