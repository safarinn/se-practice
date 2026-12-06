// Part 1 of 3: validation. Turns raw input into minutes and reports what is wrong with it.
// Pure functions, no React, no booking data.

export const MAX_DURATION_MINUTES = 120;
export const DAY_END = 1440; // 24:00

const HHMM = /^([01]\d|2[0-3]):([0-5]\d)$/;

/** Minutes after midnight for a strict "HH:MM" string (00:00-23:59), or null. */
export function parseTime(value: unknown): number | null {
  if (typeof value !== 'string') return null;
  const match = HHMM.exec(value.trim());
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

/** "HH:MM" for minutes after midnight; 1440 becomes "24:00". */
export function formatTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

/**
 * The duration field as a number. An empty or non-numeric value becomes NaN, so the
 * whole-number check of rule 1 rejects it; "1.5" stays 1.5 and is rejected there too.
 */
export function parseDuration(value: unknown): number {
  if (typeof value === 'number') return value;
  if (typeof value !== 'string' || !/^\s*-?\d+(\.\d+)?\s*$/.test(value)) return Number.NaN;
  return Number(value);
}

export type InputProblem = 'bad_start' | 'bad_now' | 'bad_duration' | 'ends_after_midnight';

export type ValidatedInput =
  | { ok: true; start: number; end: number; now: number; durationMinutes: number }
  | { ok: false; problem: InputProblem };

/**
 * Rule 1 of README §3.3 (invalid_time): the duration is a whole number above 0 and the end is
 * not after 24:00. Unreadable start or current times are also reported here, because no later
 * rule can be checked without them.
 */
export function validateInput(start: unknown, durationMinutes: unknown, now: unknown): ValidatedInput {
  const s = parseTime(start);
  if (s === null) return { ok: false, problem: 'bad_start' };
  const n = parseTime(now);
  if (n === null) return { ok: false, problem: 'bad_now' };
  const d = typeof durationMinutes === 'number' ? durationMinutes : Number.NaN;
  if (!Number.isInteger(d) || d <= 0) return { ok: false, problem: 'bad_duration' };
  const end = s + d;
  if (end > DAY_END) return { ok: false, problem: 'ends_after_midnight' };
  return { ok: true, start: s, end, now: n, durationMinutes: d };
}
