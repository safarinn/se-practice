// Review finding 1: a visit that ends past midnight must not show an impossible "24:xx" time.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validateRequest } from '../validate.js';
import { decide } from '../logic.js';
import { present, formatTime } from '../render.js';

const HOURS = JSON.parse(readFileSync(new URL('../hours.json', import.meta.url), 'utf8'));
const run = (d, s, du) => { const v = validateRequest(d, s, du); return v.ok ? present(decide(v, HOURS)) : present(v); };

test('formatTime wraps at midnight', () => {
  assert.equal(formatTime(1470), '00:30');
  assert.equal(formatTime(1440), '00:00');
  assert.equal(formatTime(1439), '23:59');
  assert.equal(formatTime(540), '09:00');
});

test('Monday 23:30, 60 -> outside_hours, ends at 00:30 the next day', () => {
  assert.deepEqual(run('Monday', '23:30', '60'), {
    status: 'rejected',
    reason: 'outside_hours',
    message: 'The clinic is open 09:00-18:00 on Monday; this visit would end at 00:30 the next day.',
  });
});

test('Monday 23:45, 15 -> ends exactly at midnight, 00:00 the next day', () => {
  assert.match(run('Monday', '23:45', '15').message, /end at 00:00 the next day\.$/);
});
