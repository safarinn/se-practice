import { useState, type FormEvent } from 'react';

import { availabilityReason, canBook, toRequest } from './booking';
import { explainAvailability, failingAdapter, mockAdapter, type ExplainResult, type ExplanationInput } from './explain';

type Interval = { start: number; end: number };
type Room = { id: string; name: string; blocked: boolean; bookings: Interval[] };

const ROOMS: Room[] = [
  { id: 'a101', name: 'Room A-101', blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: 'b204', name: 'Room B-204', blocked: false, bookings: [] },
];

const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

export default function App() {
  const [roomId, setRoomId] = useState('a101');
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);
  const [error, setError] = useState('');
  const [explainInput, setExplainInput] = useState<ExplanationInput | null>(null);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [explaining, setExplaining] = useState(false);
  const [explanation, setExplanation] = useState<ExplainResult | null>(null);

  const room = ROOMS.find(r => r.id === roomId)!;

  function check(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const start = String(fields.get('start') ?? '');
    const end = String(fields.get('end') ?? '');
    const now = String(fields.get('now') ?? '');
    setResult(null);
    setExplainInput(null);
    setExplanation(null);
    if (!start || !now || (!end && !endOfDay)) {
      setError('Fill in the current time, the start and the end.');
      return;
    }
    const { start: s, end: e, now: n } = toRequest({ start, end, now, endOfDay });
    if (!(s < e)) {
      setError('The end time must be after the start time.');
    } else {
      setError('');
    }

    const request = { start: s, end: e, now: n, blocked, bookings: room.bookings };
    const isAvailable = canBook(request);
    setResult(isAvailable);
    setExplainInput({ roomLabel: room.name, start, end: endOfDay ? '24:00' : end, isAvailable, reasonCode: availabilityReason(request) });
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
      <form onSubmit={check}><div className="row">
        <label>Room
          <select value={roomId} onChange={e => setRoomId(e.target.value)}>
            {ROOMS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </label>
        <label>Current time<input type="time" name="now" value={now} onChange={e => setNow(e.target.value)} /></label>
        <label>Start<input type="time" name="start" value={start} onChange={e => setStart(e.target.value)} /></label>
        <label>End<input type="time" name="end" value={end} disabled={endOfDay} onChange={e => setEnd(e.target.value)} /></label>
        <label className="inline"><input type="checkbox" checked={endOfDay} onChange={e => setEndOfDay(e.target.checked)} /> Ends at 24:00</label>
        <label className="inline"><input type="checkbox" checked={blocked} onChange={e => setBlocked(e.target.checked)} /> Room blocked</label>
      </div>
      <button type="submit">Check availability</button></form>
      {error && <p className="error">{error}</p>}
      {result !== null && (
        <p className={`result ${result ? 'available' : 'unavailable'}`}>{result ? 'Available' : 'Unavailable'}</p>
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
      <ul>{room.bookings.length ? room.bookings.map((b, i) => <li key={i}>{fmt(b.start)}–{fmt(b.end)}</li>) : <li>none</li>}</ul>
    </main>
  );
}
