type BookingRequest = {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: ReadonlyArray<{ start: number; end: number }>;
};

/** The six deterministic reason codes, in the order the rules are checked. */
export const REASON_CODES = ['invalid_time', 'past_time', 'too_long', 'room_blocked', 'overlap', 'available'] as const;
export type ReasonCode = (typeof REASON_CODES)[number];

/** Why a request is or is not bookable. Same rules and order as canBook; reads but never changes bookings. */
export function availabilityReason({ start, end, now, blocked, bookings }: BookingRequest): ReasonCode {
  if (!(0 <= start && start < end && end <= 1440)) return 'invalid_time'; // AC1
  if (!(start > now)) return 'past_time'; // AC1
  if (end - start > 120) return 'too_long'; // AC2
  if (blocked) return 'room_blocked'; // AC3
  for (const b of bookings) {
    if (start < b.end && end > b.start) return 'overlap'; // AC4 (touching endpoints is fine)
  }
  return 'available';
}

/** The authoritative availability decision (AC1-AC5). */
export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === 'available';
}

/** Raw values from the availability form: "HH:MM" strings plus the "Ends at 24:00" box. */
export type FormTimes = { start: string; end: string; now: string; endOfDay: boolean };

/** Minutes since midnight for an "HH:MM" string. */
function toMinutes(value: string): number {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
}

/** Pure conversion of the form times to minutes; "Ends at 24:00" becomes 1440. */
export function toRequest({ start, end, now, endOfDay }: FormTimes): { start: number; end: number; now: number } {
  return {
    start: toMinutes(start),
    end: endOfDay ? 1440 : toMinutes(end),
    now: toMinutes(now),
  };
}
