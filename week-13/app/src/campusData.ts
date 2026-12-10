// Fixed, fictional data of the common contract (README §3.1). No real rooms, people or timetables.
// Times are minutes after midnight on the same day as the request.

export type Booking = { readonly id: string; readonly start: number; readonly end: number };

export const ROOM_LABEL = 'Room A-101';

/** The default current time for every test case: 09:00. */
export const DEFAULT_NOW = '09:00';

/** B1 10:00-11:00 and B2 14:00-15:00. Frozen: a check can read them but never change them (SC5). */
export const BOOKINGS: ReadonlyArray<Booking> = Object.freeze([
  Object.freeze({ id: 'B1', start: 600, end: 660 }),
  Object.freeze({ id: 'B2', start: 840, end: 900 }),
]);
