// One place for what each reason code means to a person (Strategy: one entry per code).
// availability.ts builds the student's message from `message`; explain.ts uses `because`.
// Adding or rewording a reason means changing only this table.

import type { ReasonCode } from './booking';

export type MessageContext = {
  roomLabel: string; // "Room A-101"
  slot: string; // "11:30-12:30"
  now: string; // "09:00"
  maxMinutes: number; // 120
  overlapped: string; // the booking hit, "10:00-11:00" ('' when none)
};

export type ReasonText = {
  /** The sentence the student sees on the page. */
  message: (c: MessageContext) => string;
  /** The "because ..." clause used by the explanation feature. */
  because: string;
};

export const REASONS: Record<ReasonCode, ReasonText> = {
  invalid_time: {
    message: c => `Enter a duration from 1 to ${c.maxMinutes} minutes, in whole minutes.`,
    because: 'the end must be after the start and both times must fall within the same day',
  },
  past_time: {
    message: c => `Choose a start time later than now (${c.now}).`,
    because: 'the requested start time is not in the future',
  },
  too_long: {
    message: c => `A booking can last at most ${c.maxMinutes} minutes.`,
    because: 'bookings can be at most 120 minutes long',
  },
  room_blocked: {
    message: c => `${c.roomLabel} is blocked.`,
    because: 'the room is blocked for bookings',
  },
  overlap: {
    message: c => `${c.slot} overlaps the booking ${c.overlapped}.`,
    because: 'it overlaps an existing booking',
  },
  available: {
    message: c => `${c.roomLabel} is available ${c.slot}.`,
    because: 'it is within the rules and does not overlap any existing booking',
  },
};
