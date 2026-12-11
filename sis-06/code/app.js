// Wiring: reads the form, loads hours.json, then validate -> decide -> render.
import { validateRequest } from './validate.js';
import { decide } from './logic.js';
import { present, renderResult } from './render.js';

async function loadHours() {
  try {
    const res = await fetch('hours.json', { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null; // network error or malformed JSON: handled as schedule_unavailable
  }
}

export function check(form, hours) {
  const data = new FormData(form);
  const valid = validateRequest(data.get('day'), data.get('start'), data.get('duration'));
  if (!valid.ok) return present(valid);
  return present(decide(valid, hours));
}

const form = document.querySelector('#request');
const panel = document.querySelector('#result');
form.addEventListener('submit', async event => {
  event.preventDefault();
  const hours = await loadHours();
  renderResult(panel, check(form, hours));
});
