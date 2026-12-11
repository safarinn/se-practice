// Review finding 8: the duration must be plain digits, as strict as the HH:MM check.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateRequest } from '../validate.js';

for (const bad of ['30.0', '3e1', '0x1e', '0x1E', '-30', '+30', '30abc', '', '   ']) {
  test(`duration "${bad}" -> bad_duration`, () => {
    assert.deepEqual(validateRequest('Tuesday', '10:00', bad), { ok: false, problem: 'bad_duration' });
  });
}

for (const good of ['15', '30', '45', '60', ' 30 ', 30]) {
  test(`duration ${JSON.stringify(good)} -> accepted as a number`, () => {
    assert.equal(validateRequest('Tuesday', '10:00', good).duration, Number(String(good).trim()));
  });
}
