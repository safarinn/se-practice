// Part 2 of 3: the availability calculation of the common contract (README §3.2-§3.3).
// Deterministic: the same input always gives the same output. No React, no clock, no network.
// It reads the bookings and never changes them (SC5).

import { availabilityReason, type ReasonCode } from './booking';
import { BOOKINGS, ROOM_LABEL, type Booking } from './campusData';
import { MAX_DURATION_MINUTES, formatTime, validateInput, type InputProblem } from './validation';

export type { ReasonCode } from './booking';

/** Input fields, named exactly as in README §3.2. */
export type AvailabilityInput = {
  start: string; // "HH:MM", the same day
  durationMinutes: number; // whole minutes
  roomBlocked: boolean; // yes / no
  now: string; // "HH:MM" (09:00 in the tests)
  bookings?: ReadonlyArray<Booking>; // defaults to the fixed list of §3.1
};

/** Output fields, named exactly as in README §3.2. */
export type AvailabilityResult = {
  isAvailable: boolean;
  reasonCode: ReasonCode;
  message: string;
};

const INVALID_MESSAGES: Record<InputProblem, string> = {
  bad_start: 'Enter the start time as HH:MM.',
  bad_now: 'Enter the current time as HH:MM.',
  bad_duration: `Enter a duration from 1 to ${MAX_DURATION_MINUTES} minutes, in whole minutes.`,
  ends_after_midnight: 'The booking must end by 24:00. Choose an earlier start or a shorter duration.',
};

/**
 * Checks one request against the rules of README §3.3, in this order:
 * invalid_time, past_time, too_long, room_blocked, overlap, available.
 * Rules 2-6 are the existing, unchanged availabilityReason of booking.ts (Week 10-11).
 */
export function checkAvailability(input: AvailabilityInput): AvailabilityResult {
  const bookings = input.bookings ?? BOOKINGS;
  const valid = validateInput(input.start, input.durationMinutes, input.now);
  if (!valid.ok) {
    return { isAvailable: false, reasonCode: 'invalid_time', message: INVALID_MESSAGES[valid.problem] };
  }
  const { start, end, now } = valid;
  const reasonCode = availabilityReason({ start, end, now, blocked: input.roomBlocked, bookings });
  const slot = `${formatTime(start)}-${formatTime(end)}`;

  switch (reasonCode) {
    case 'invalid_time': // not reachable after validateInput, kept so every code has a message
      return { isAvailable: false, reasonCode, message: INVALID_MESSAGES.bad_duration };
    case 'past_time':
      return { isAvailable: false, reasonCode, message: `Choose a start time later than now (${formatTime(now)}).` };
    case 'too_long':
      return { isAvailable: false, reasonCode, message: `${valid.durationMinutes} minutes is too long: a booking can last at most ${MAX_DURATION_MINUTES} minutes. Choose ${MAX_DURATION_MINUTES} or less.` };
    case 'room_blocked':
      return { isAvailable: false, reasonCode, message: `${ROOM_LABEL} is blocked.` };
    case 'overlap': {
      const hit = bookings.find(b => start < b.end && end > b.start)!;
      return {
        isAvailable: false,
        reasonCode,
        message: `${slot} overlaps the booking ${formatTime(hit.start)}-${formatTime(hit.end)}.`,
      };
    }
    case 'available':
      return { isAvailable: true, reasonCode, message: `${ROOM_LABEL} is available ${slot}.` };
  }
}

/** The request's end as "HH:MM" ("24:00" allowed), or null when it cannot be computed. */
export function requestEnd(start: string, durationMinutes: number, now: string): string | null {
  const valid = validateInput(start, durationMinutes, now);
  return valid.ok ? formatTime(valid.end) : null;
}
