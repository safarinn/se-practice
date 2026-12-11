// Input validation (report 2.3, rule 1). Pure: no DOM, no network.
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const DURATIONS = [15, 30, 45, 60];
const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;
const DURATION_RE = /^\d{1,3}$/; // plain digits only: no 30.0, 3e1, 0x1E, -30

/** "HH:MM" -> minutes after midnight, or null when the text is not a valid time. */
export function parseTime(text) {
  const m = TIME_RE.exec(String(text ?? '').trim());
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
}

/**
 * Checks the three inputs of the contract.
 * Returns { ok: true, day, start, duration } with start in minutes,
 * or { ok: false, problem } where problem is 'bad_day', 'bad_time' or 'bad_duration'.
 */
export function validateRequest(day, startText, durationText) {
  if (!DAYS.includes(day)) return { ok: false, problem: 'bad_day' };
  const start = parseTime(startText);
  if (start === null) return { ok: false, problem: 'bad_time' };
  const durationRaw = String(durationText ?? '').trim();
  if (!DURATION_RE.test(durationRaw)) return { ok: false, problem: 'bad_duration' };
  const duration = Number(durationRaw);
  if (!DURATIONS.includes(duration)) return { ok: false, problem: 'bad_duration' };
  return { ok: true, day, start, duration };
}
