// T1-T10 of report section 5, run on the pure parts (validate -> decide -> present).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validateRequest } from '../validate.js';
import { decide } from '../logic.js';
import { present } from '../render.js';

const HOURS = JSON.parse(readFileSync(new URL('../hours.json', import.meta.url), 'utf8'));

function run(day, start, duration, hours = HOURS) {
  const valid = validateRequest(day, start, duration);
  return valid.ok ? present(decide(valid, hours)) : present(valid);
}

test('T1 normal: Wednesday 10:00, 30 -> accepted', () => {
  assert.deepEqual(run('Wednesday', '10:00', '30'),
    { status: 'accepted', reason: 'accepted', message: 'Your visit fits: Wednesday 10:00-10:30.' });
});

test('T2 boundary: Monday 17:30, 30 ends exactly at closing -> accepted', () => {
  assert.deepEqual(run('Monday', '17:30', '30'),
    { status: 'accepted', reason: 'accepted', message: 'Your visit fits: Monday 17:30-18:00.' });
});

test('T3 boundary: Monday 08:45, 30 starts before opening -> outside_hours', () => {
  assert.deepEqual(run('Monday', '08:45', '30'), {
    status: 'rejected', reason: 'outside_hours',
    message: 'The clinic is open 09:00-18:00 on Monday; this visit would start at 08:45.',
  });
});

test('T4 boundary: Saturday 13:45, 30 ends after closing -> outside_hours', () => {
  assert.deepEqual(run('Saturday', '13:45', '30'), {
    status: 'rejected', reason: 'outside_hours',
    message: 'The clinic is open 10:00-14:00 on Saturday; this visit would end at 14:15.',
  });
});

test('T5 invalid: Tuesday 25:00, 30 -> invalid_input', () => {
  assert.deepEqual(run('Tuesday', '25:00', '30'),
    { status: 'rejected', reason: 'invalid_input', message: 'Enter the time as HH:MM, for example 09:30.' });
});

test('T6 invalid: Tuesday 10:00, 20 -> invalid_input', () => {
  assert.deepEqual(run('Tuesday', '10:00', '20'),
    { status: 'rejected', reason: 'invalid_input', message: 'Choose 15, 30, 45 or 60 minutes.' });
});

test('T7 normal: Sunday 11:00, 30 -> closed_day', () => {
  assert.deepEqual(run('Sunday', '11:00', '30'),
    { status: 'rejected', reason: 'closed_day', message: 'The clinic is closed on Sunday.' });
});

test('T8 repeated: T1 twice gives the same answer and changes nothing', () => {
  const before = JSON.stringify(HOURS);
  const first = run('Wednesday', '10:00', '30');
  const second = run('Wednesday', '10:00', '30');
  assert.deepEqual(second, first);
  assert.equal(JSON.stringify(HOURS), before);
});

test('T9 error: Wednesday row missing -> schedule_unavailable, no decision', () => {
  const { Wednesday, ...withoutWednesday } = HOURS;
  assert.deepEqual(run('Wednesday', '10:00', '30', withoutWednesday), {
    status: 'error', reason: 'schedule_unavailable',
    message: 'Opening hours are not available right now. Please call the clinic.',
  });
});

test('T10 invalid: Tuesday, empty start, 30 -> invalid_input', () => {
  assert.deepEqual(run('Tuesday', '', '30'),
    { status: 'rejected', reason: 'invalid_input', message: 'Enter the time as HH:MM, for example 09:30.' });
});
