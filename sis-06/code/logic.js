// Core logic (report 2.3, rules 2-5). Pure: it never changes `hours` and stores nothing.
import { parseTime } from './validate.js';

/** The opening hours of one day, or null when the table has no valid row for it (rule 2). */
export function hoursFor(hours, day) {
  const row = hours && typeof hours === 'object' ? hours[day] : undefined;
  if (!row || typeof row !== 'object') return null;
  if (row.closed === true) return { closed: true };
  const open = parseTime(row.open);
  const close = parseTime(row.close);
  if (open === null || close === null || open >= close) return null;
  return { closed: false, open, close };
}

/**
 * Decides one valid request. `request` is the ok result of validateRequest.
 * Returns { status, reason, ...details } for render.js to turn into a message.
 */
export function decide(request, hours) {
  const day = hoursFor(hours, request.day);
  const end = request.start + request.duration;
  if (day === null) return { status: 'error', reason: 'schedule_unavailable', day: request.day };
  if (day.closed) return { status: 'rejected', reason: 'closed_day', day: request.day };
  if (request.start < day.open) {
    return { status: 'rejected', reason: 'outside_hours', day: request.day, open: day.open, close: day.close, at: 'start', time: request.start };
  }
  if (end > day.close) {
    return { status: 'rejected', reason: 'outside_hours', day: request.day, open: day.open, close: day.close, at: 'end', time: end };
  }
  return { status: 'accepted', reason: 'accepted', day: request.day, start: request.start, end };
}
