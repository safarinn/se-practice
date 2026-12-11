// User-facing output (report 2.3, outputs and error feedback). Text only: no innerHTML.

const DAY_MINUTES = 24 * 60;

/** Minutes -> "HH:MM" on a 24-hour clock; 1470 (past midnight) -> "00:30", never "24:30". */
export function formatTime(minutes) {
  const t = ((minutes % DAY_MINUTES) + DAY_MINUTES) % DAY_MINUTES;
  const h = Math.floor(t / 60);
  const m = t % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

const INVALID = {
  bad_day: 'Choose a day of the week.',
  bad_time: 'Enter the time as HH:MM, for example 09:30.',
  bad_duration: 'Choose 15, 30, 45 or 60 minutes.',
};

/** The one sentence the patient sees, for a validation problem or a decision. */
export function messageFor(result) {
  if (result.problem) return INVALID[result.problem];
  switch (result.reason) {
    case 'accepted':
      return `Your visit fits: ${result.day} ${formatTime(result.start)}-${formatTime(result.end)}.`;
    case 'closed_day':
      return `The clinic is closed on ${result.day}.`;
    case 'outside_hours':
      return `The clinic is open ${formatTime(result.open)}-${formatTime(result.close)} on ${result.day}; ` +
        `this visit would ${result.at} at ${formatTime(result.time)}${result.time >= DAY_MINUTES ? ' the next day' : ''}.`;
    case 'schedule_unavailable':
      return 'Opening hours are not available right now. Please call the clinic.';
    default:
      return 'Something went wrong. Please call the clinic.';
  }
}

/** Builds the full view model: status, reason code and message. */
export function present(result) {
  if (result.problem) return { status: 'rejected', reason: 'invalid_input', message: messageFor(result) };
  return { status: result.status, reason: result.reason, message: messageFor(result) };
}

/** Writes the view model into the result panel with textContent only. */
export function renderResult(panel, view) {
  panel.hidden = false;
  panel.dataset.status = view.status;
  panel.querySelector('[data-field=status]').textContent = view.status;
  panel.querySelector('[data-field=reason]').textContent = view.reason;
  panel.querySelector('[data-field=message]').textContent = view.message;
}
