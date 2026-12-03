// Part 3 of 3: presentation. Reads the form, calls checkAvailability, shows the result.
// No booking rule lives here.

import { useState, type FormEvent } from 'react';

import { checkAvailability, requestEnd, type AvailabilityResult } from './availability';
import { BOOKINGS, DEFAULT_NOW, ROOM_LABEL } from './campusData';
import { explainAvailability, failingAdapter, mockAdapter, type ExplainResult, type ExplanationInput } from './explain';
import { formatTime, parseDuration } from './validation';

export default function App() {
  const [now, setNow] = useState(DEFAULT_NOW);
  const [start, setStart] = useState('11:30');
  const [duration, setDuration] = useState('60');
  const [roomBlocked, setRoomBlocked] = useState<'no' | 'yes'>('no');
  const [result, setResult] = useState<AvailabilityResult | null>(null);
  const [explainInput, setExplainInput] = useState<ExplanationInput | null>(null);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [explaining, setExplaining] = useState(false);
  const [explanation, setExplanation] = useState<ExplainResult | null>(null);

  function check(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const durationMinutes = parseDuration(duration);
    const outcome = checkAvailability({ start, durationMinutes, roomBlocked: roomBlocked === 'yes', now });
    setResult(outcome);
    setExplanation(null);
    const end = requestEnd(start, durationMinutes, now);
    setExplainInput(
      end === null
        ? null
        : { roomLabel: ROOM_LABEL, start, end, isAvailable: outcome.isAvailable, reasonCode: outcome.reasonCode },
    );
  }

  async function explain() {
    if (!explainInput) return;
    setExplaining(true);
    setExplanation(await explainAvailability(explainInput, simulateFailure ? failingAdapter : mockAdapter, 3000));
    setExplaining(false);
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>
      <p className="room">{ROOM_LABEL} (fictional)</p>
      <form onSubmit={check} noValidate>
        <div className="row">
          <label>Current time (now)
            <input type="time" name="now" value={now} onChange={e => setNow(e.target.value)} />
          </label>
          <label>Start
            <input type="time" name="start" value={start} onChange={e => setStart(e.target.value)} />
          </label>
          <label>Duration (minutes)
            <input type="number" name="durationMinutes" inputMode="numeric" step={1} value={duration}
              onChange={e => setDuration(e.target.value)} />
          </label>
          <label>Room blocked
            <select name="roomBlocked" value={roomBlocked} onChange={e => setRoomBlocked(e.target.value as 'no' | 'yes')}>
              <option value="no">no</option>
              <option value="yes">yes</option>
            </select>
          </label>
        </div>
        <button type="submit">Check availability</button>
      </form>

      {result && (
        <section className={`result ${result.isAvailable ? 'available' : 'unavailable'}`} aria-live="polite">
          <p className="decision">{result.isAvailable ? 'Available' : 'Unavailable'}</p>
          <p className="message">{result.message}</p>
          <dl className="fields">
            <dt>isAvailable</dt><dd><code>{String(result.isAvailable)}</code></dd>
            <dt>reasonCode</dt><dd><code>{result.reasonCode}</code></dd>
          </dl>
        </section>
      )}

      {explainInput && (
        <section className="explain" aria-live="polite">
          <label className="inline"><input type="checkbox" checked={simulateFailure} onChange={e => setSimulateFailure(e.target.checked)} /> Simulate API failure</label>
          <button type="button" onClick={explain} disabled={explaining}>{explaining ? 'Explaining…' : 'Explain availability'}</button>
          {explanation && (explanation.ok ? (
            <div className="explanation">
              <p className="explanation-label">
                {explanation.source === 'generated'
                  ? 'Generated explanation (mock), not a booking decision'
                  : 'Fallback explanation (generated explanation unavailable), not a booking decision'}
              </p>
              <p>{explanation.explanation}</p>
            </div>
          ) : (
            <p className="error">Could not explain this request: {explanation.error}</p>
          ))}
        </section>
      )}

      <h2>Existing bookings</h2>
      <ul>{BOOKINGS.map(b => <li key={b.id}>{b.id} {formatTime(b.start)}–{formatTime(b.end)}</li>)}</ul>
    </main>
  );
}
