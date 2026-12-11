# SIS #06 — Report

**Name:** Muratov Nurali
**Group:** Monday 16-19:00
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Demo Family Clinic appointments: a patient checks whether a requested visit fits the opening hours of a fictional clinic |
| The feature (one line) | Check an appointment request (day, start time, duration) against the opening hours and show accepted or rejected with a reason |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript (ES modules) and HTML, no framework, no third-party dependencies; tests with the built-in `node:test` |
| Low-code platform and plan | Google Sheets, free Google account |
| Assistant (tool) | Claude Code (desktop app) for the code; claude.ai chat for the read-only review |
| Exact model (with its version, or `not displayed`) | Claude Opus 5.5 (claude-opus-5-5) |
| Environment (OS, browser, editor, runtime versions) | macOS 26.2; Safari for Google Sheets, the Claude desktop browser pane for the code page; Visual Studio Code; Node v25.6.1; Python 3.15.2 (only for the static server) |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

Patients of Demo Family Clinic, a fictional small clinic, want to know before they call whether
the visit they have in mind is possible at all. Today they phone the front desk and often ask for a
time when the clinic is closed or a visit that would run past closing time, which wastes the time of
both sides. The feature is one check: the patient enters a weekday, a start time and a duration,
and the page answers at once whether the request fits the opening hours, and if not, why.

The clinic opens Monday to Friday 09:00-18:00 and Saturday 10:00-14:00, and is closed on Sunday.
A visit lasts 15, 30, 45 or 60 minutes and must start and end inside the opening hours of that day.
The opening hours are data (a table of days), not code, so the clinic can change them without
touching the rules. If that table cannot be read or has no valid row for the day, the patient sees
a clear error and no decision is made.

In scope: validating the three inputs, the decision with one reason code, a readable message, and
the error when the hours are missing. Out of scope: real patients or doctors, names or phone numbers,
storing or booking anything, checking whether another patient already holds the slot, public
holidays, time zones, logins and payments. All data is fictional.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | I enter Wednesday, 10:00, 30 and see accepted | normal | T1 |
| AC2 | I enter a visit that ends after closing time and see outside_hours | normal | T4 |
| AC3 | I enter Sunday and see rejected | normal | T7 |
| AC4 | I enter the time 25:00 and see invalid_input | invalid input | T5 |
| AC5 | I enter the duration 20 and see "Choose 15, 30, 45 or 60 minutes" | invalid input | T6 |
| AC6 | If the day's row is missing from the schedule, I see an error | failure | T9 |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `day`: one of Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. `start`: text in the form HH:MM, 00:00-23:59, two digits each. `duration`: whole minutes, one of 15, 30, 45, 60 |
| Outputs | `status`: accepted, rejected or error; `reason`: one of `accepted`, `invalid_input`, `closed_day`, `outside_hours`, `schedule_unavailable`; `message`: one sentence for the patient. accepted: "Your visit fits: DAY HH:MM-HH:MM." closed_day: "The clinic is closed on DAY." outside_hours: "The clinic is open OPEN-CLOSE on DAY; this visit would start at HH:MM." when it starts too early, otherwise "... would end at HH:MM." |
| Rules | Applied in this order, first match wins. 1 any input invalid gives `invalid_input`. 2 the hours table has no valid row for the day (missing, empty or open not before close) gives `schedule_unavailable`. 3 the day is marked closed gives `closed_day`. 4 start before opening, or start + duration after closing, gives `outside_hours`; a visit may end exactly at closing. 5 otherwise `accepted`. Hours: Mon-Fri 09:00-18:00, Sat 10:00-14:00, Sun closed. Nothing is stored, so the same request always gives the same answer |
| Error feedback | `invalid_input`: "Enter the time as HH:MM, for example 09:30." or "Choose 15, 30, 45 or 60 minutes." or "Choose a day of the week." `schedule_unavailable`: "Opening hours are not available right now. Please call the clinic." (status error, no accepted or rejected) |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | Wednesday, 10:00, 30 | accepted: "Your visit fits: Wednesday 10:00-10:30." |
| 2 | Monday, 17:45, 30 | rejected, `outside_hours`: "The clinic is open 09:00-18:00 on Monday; this visit would end at 18:15." |
| 3 | Sunday, 11:00, 30 | rejected, `closed_day`: "The clinic is closed on Sunday." |
| 4 | Tuesday, 9:5, 30 | rejected, `invalid_input`: "Enter the time as HH:MM, for example 09:30." |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validate.js: validateRequest` | checks the day is one of the seven, the start matches HH:MM 00:00-23:59, and the duration is 15, 30, 45 or 60; returns the start in minutes or a problem code |
| Core logic | `code/logic.js: decide`, `hoursFor` | reads the opening hours of the day from `hours.json` data; applies rules 2-5 (schedule_unavailable, closed_day, outside_hours, accepted); stores and changes nothing |
| User-facing output | `code/render.js: present`, `messageFor`, `renderResult` | turns a problem or a decision into status, reason and the one-sentence message, and writes it into the page with `textContent` only |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
cd sis-06/code
python3 -m http.server 8000
# then open http://localhost:8000 in the browser

node --test test/cases.test.js
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

`evidence/code-t1-accepted.png`: the page served by `python3 -m http.server 8000` on my Mac, T1 (Wednesday, 10:00, 30): green panel "Your visit fits: Wednesday 10:00-10:30.", status accepted, reason accepted. `evidence/code-t9-error.png`: T9, the same request with the Wednesday row removed from `hours.json`: amber panel "Opening hours are not available right now. Please call the clinic.", status error, reason schedule_unavailable.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | I asked Claude Code (Claude Opus 5.5) to build the feature of section 2.3 in plain JavaScript with no dependencies, validation, logic and output in separate files, and to run T1-T10 | the contract was fixed and committed first (596cb7d), so the code had to match it, not the other way round |
| 2 | decision | I chose the appointment check for a fictional clinic, Google Sheets as the low-code platform, and a feature with no stored state | the same rules must be possible as Sheets formulas, and with nothing stored T8 (repeated) has one clear expected result |
| 3 | decision | I committed T1-T10 before any code existed (commit 596cb7d "sis-06: test cases before implementation") | so the suite tests the contract, not what was built |
| 4 | edit | the first test command `node --test test/` failed on Node v25.6.1 ("Cannot find module .../code/test"); changed to `node --test test/cases.test.js` in README.md and package.json | Node 25 treats a folder argument as a module path; the README command must work as a stranger types it |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets (web, sheets.google.com), one spreadsheet "Demo Family Clinic (sis-06)" with sheets `Check` and `Hours` |
| Plan (`free` and its name) | free: personal Google account, no Workspace plan |
| Built-in AI used? (`no` / `yes`: what it generated) | no: Gemini in Sheets was not used; the formulas came from the Claude Code guide (see §11) and were pasted by hand |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `lowcode/demo-clinic.xlsx` (whole spreadsheet, exported before the "Moday" fix), `lowcode/Hours.csv` (Hours after the fix), `lowcode/Hours-before-fix.csv` (Hours with the "Moday" typo, first run) |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | `Check!B2` day: data-validation dropdown with the seven day names. `Check!B3` start: a cell formatted as plain text, so 09:30 stays text. `Check!B4` duration: a number cell, checked by the formula, not by data validation |
| Rules | one formula in `Check!B6` (LET + nested IF) in the same order as §2.3: day, time, duration (invalid_input) → no row or open ≥ close (schedule_unavailable) → closed yes (closed_day) → start < open or end > close (outside_hours) → accepted |
| Outputs | `B6` detail code, `B7` reason (strips the :start/:end/:day suffix), `B8` status (accepted / rejected / error), `B9` message built with SWITCH, same texts as §2.3 |
| Sample data | sheet `Hours`: one row per day (day, open, close, closed), columns B:C formatted as plain text; Mon-Fri 09:00-18:00, Sat 10:00-14:00, Sun closed = yes. Same data as `code/hours.json` |
| Expressions | `E2` start minutes (REGEXMATCH on ^HH:MM$, then LEFT/RIGHT*60), `E3` end = E2 + B4, `E4`/`E5` open and close looked up with INDEX/MATCH on the day; T9 is done by clearing the Wednesday row in `Hours` |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| Sheets turns a typed `09:00` into a time value, and the HH:MM regex no longer matches | columns `Hours!B:C` and `Check!B3` were set to Plain text **before** typing |
| No check that the day names in `Hours` are spelled right: "Moday" was accepted silently, and every Monday request gave schedule_unavailable (T2, T3 first run) | found by testing, fixed by hand; there is no automatic guard, only the test run |
| No functions or modules: the whole rule is one long nested formula in `B6`, hard to read and diff | helper cells `E2:E5` split out the minutes and the hours lookup |
| No automated test runner | T1-T10 run by hand, by typing inputs and reading `B7:B9`, with screenshots |
| Formulas need the US locale for `,` as the argument separator | File → Settings → Locale: United States |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

- No real booking: like the code version, the check stores nothing. This is the scope (§2.1), not a mock.
- T9 is produced by clearing the Wednesday row by hand; there is no real outage to simulate.
- The input form is the spreadsheet itself (cells B2:B4), not a separate form for patients.
- `lowcode/demo-clinic.xlsx` was exported before the "Moday" fix; the fixed Hours data is in `lowcode/Hours.csv`.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | Wednesday, 10:00, 30 | accepted: "Your visit fits: Wednesday 10:00-10:30." | accepted: "Your visit fits: Wednesday 10:00-10:30." | PASS | accepted: "Your visit fits: Wednesday 10:00-10:30." | PASS |
| T2 | boundary | Monday, 17:30, 30 (ends exactly at closing) | accepted: "Your visit fits: Monday 17:30-18:00." | accepted: "Your visit fits: Monday 17:30-18:00." | PASS | error, schedule_unavailable: "Opening hours are not available right now." (first run: Hours sheet row 2 said "Moday", so the Monday lookup found no row); re-run after correcting it to "Monday": accepted, "Your visit fits: Monday 17:30-18:00." (evidence/lowcode-t2.png) | PASS |
| T3 | boundary | Monday, 08:45, 30 (starts before opening) | rejected, outside_hours: "The clinic is open 09:00-18:00 on Monday; this visit would start at 08:45." | rejected, outside_hours: "The clinic is open 09:00-18:00 on Monday; this visit would start at 08:45." | PASS | error, schedule_unavailable: "Opening hours are not available right now." (first run, same cause: "Moday" in Hours); re-run after the fix: rejected, outside_hours: "The clinic is open 09:00-18:00 on Monday; this visit would start at 08:45." (evidence/lowcode-t3.png) | PASS |
| T4 | boundary | Saturday, 13:45, 30 (one step past Saturday closing) | rejected, outside_hours: "The clinic is open 10:00-14:00 on Saturday; this visit would end at 14:15." | rejected, outside_hours: "The clinic is open 10:00-14:00 on Saturday; this visit would end at 14:15." | PASS | rejected, outside_hours: "The clinic is open 10:00-14:00 on Saturday; this visit would end at 14:15." | PASS |
| T5 | invalid | Tuesday, 25:00, 30 | rejected, invalid_input: "Enter the time as HH:MM, for example 09:30." | rejected, invalid_input: "Enter the time as HH:MM, for example 09:30." | PASS | rejected, invalid_input: "Enter the time as HH:MM, for example 09:30." | PASS |
| T6 | invalid | Tuesday, 10:00, 20 | rejected, invalid_input: "Choose 15, 30, 45 or 60 minutes." | rejected, invalid_input: "Choose 15, 30, 45 or 60 minutes." | PASS | rejected, invalid_input: "Choose 15, 30, 45 or 60 minutes." | PASS |
| T7 | normal | Sunday, 11:00, 30 | rejected, closed_day: "The clinic is closed on Sunday." | rejected, closed_day: "The clinic is closed on Sunday." | PASS | rejected, closed_day: "The clinic is closed on Sunday." | PASS |
| T8 | repeated | T1 submitted twice in a row (Wednesday, 10:00, 30) | the same accepted answer both times; nothing is stored, nothing else on the page changes | both clicks: accepted, "Your visit fits: Wednesday 10:00-10:30."; the panel is replaced, not duplicated; node test: second result deepEqual the first, hours unchanged | PASS | accepted both times: "Your visit fits: Wednesday 10:00-10:30." | PASS |
| T9 | error | Wednesday, 10:00, 30 with the Wednesday row removed from the hours data | error, schedule_unavailable: "Opening hours are not available right now. Please call the clinic." and no accepted or rejected | error, schedule_unavailable: "Opening hours are not available right now. Please call the clinic." (Wednesday row removed from hours.json, then restored) | PASS | error, schedule_unavailable: "Opening hours are not available right now. Please call the clinic." (Wednesday row cleared in Hours, then restored) | PASS |
| T10 | invalid | Tuesday, empty start time, 30 | rejected, invalid_input: "Enter the time as HH:MM, for example 09:30." | rejected, invalid_input: "Enter the time as HH:MM, for example 09:30." | PASS | rejected, invalid_input: "Enter the time as HH:MM, for example 09:30." | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

The review ran in a new claude.ai chat (Claude Opus 5.5), not in Claude Code, so the assistant had no file or shell access at all: it only saw the code pasted as text. The prompt says the review is read-only and that it may not modify files or output corrected files. After the review `git status` showed no change in `code/`. Given: the feature description and the seven files validate.js, logic.js, render.js, app.js, index.html, hours.json, test/cases.test.js, pasted in full.

What you sent, exactly:

```text
You are reviewing code. This is a READ-ONLY review: you may not modify files, you may not rewrite the code, and you must not output a corrected version of any file. Only report findings.

Context: a small web feature for a fictional clinic ("Demo Family Clinic"). The user picks a day, a start time HH:MM and a duration (15, 30, 45 or 60 minutes); the page answers accepted / rejected / error with a reason (accepted, invalid_input, closed_day, outside_hours, schedule_unavailable) and a message. Opening hours come from hours.json (Mon-Fri 09:00-18:00, Sat 10:00-14:00, Sun closed). Plain JavaScript ES modules, no dependencies, tests with node:test.

Review it in these five areas: correctness, security, maintainability, testing, failure handling.

For each finding give: a number, the area, the file and line or function, what is wrong, a concrete input or situation that shows it, and how sure you are. Give at least 5 findings. Do not invent problems: if an area looks fine, say so.

Files:

===== validate.js =====
// Input validation (report 2.3, rule 1). Pure: no DOM, no network.
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const DURATIONS = [15, 30, 45, 60];
const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;

/** "HH:MM" -> minutes after midnight, or null when the text is not a valid time. */
export function parseTime(text) {
  const m = TIME_RE.exec(String(text ?? '').trim());
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
}

/**
 * Checks the three inputs of the contract.
 * Returns { ok: true, day, start, duration } with start in minutes,
 * or { ok: false, problem } where problem is 'bad_day', 'bad_time' or 'bad_duration'.
 */
export function validateRequest(day, startText, durationText) {
  if (!DAYS.includes(day)) return { ok: false, problem: 'bad_day' };
  const start = parseTime(startText);
  if (start === null) return { ok: false, problem: 'bad_time' };
  const duration = Number(durationText);
  if (!DURATIONS.includes(duration)) return { ok: false, problem: 'bad_duration' };
  return { ok: true, day, start, duration };
}

===== logic.js =====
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

===== render.js =====
// User-facing output (report 2.3, outputs and error feedback). Text only: no innerHTML.

export function formatTime(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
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
        `this visit would ${result.at} at ${formatTime(result.time)}.`;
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

===== app.js =====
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

===== index.html =====
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Demo Family Clinic - appointment check</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main>
    <h1>Demo Family Clinic</h1>
    <p class="note">Fictional clinic. Check whether a visit fits the opening hours. Nothing is booked or stored.</p>
    <form id="request" novalidate>
      <label>Day
        <select name="day">
          <option>Monday</option><option>Tuesday</option><option selected>Wednesday</option>
          <option>Thursday</option><option>Friday</option><option>Saturday</option><option>Sunday</option>
        </select>
      </label>
      <label>Start (HH:MM)
        <input name="start" type="text" value="10:00" autocomplete="off">
      </label>
      <label>Duration (minutes: 15, 30, 45 or 60)
        <input name="duration" type="number" value="30">
      </label>
      <button type="submit">Check request</button>
    </form>
    <section id="result" hidden aria-live="polite">
      <p class="message" data-field="message"></p>
      <dl>
        <dt>status</dt><dd data-field="status"></dd>
        <dt>reason</dt><dd data-field="reason"></dd>
      </dl>
    </section>
    <p class="note">Opening hours: Monday-Friday 09:00-18:00, Saturday 10:00-14:00, Sunday closed.</p>
  </main>
  <script type="module" src="app.js"></script>
</body>
</html>

===== hours.json =====
{
  "Monday":    { "open": "09:00", "close": "18:00" },
  "Tuesday":   { "open": "09:00", "close": "18:00" },
  "Wednesday": { "open": "09:00", "close": "18:00" },
  "Thursday":  { "open": "09:00", "close": "18:00" },
  "Friday":    { "open": "09:00", "close": "18:00" },
  "Saturday":  { "open": "10:00", "close": "14:00" },
  "Sunday":    { "closed": true }
}

===== test/cases.test.js =====
// T1-T10 of report section 5, run on the pure parts (validate -> decide -> present).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validateRequest } from '../validate.js';
import { decide } from '../logic.js';
import { present } from '../render.js';

const HOURS = JSON.parse(readFileSync(new URL('../hours.json', import.meta.url), 'utf8'));

function run(day, start, duration, hours = HOURS) {
  const valid = validateRequest(day, start, duration);
  return valid.ok ? present(decide(valid, hours)) : present(valid);
}

test('T1 normal: Wednesday 10:00, 30 -> accepted', () => {
  assert.deepEqual(run('Wednesday', '10:00', '30'),
    { status: 'accepted', reason: 'accepted', message: 'Your visit fits: Wednesday 10:00-10:30.' });
});

test('T2 boundary: Monday 17:30, 30 ends exactly at closing -> accepted', () => {
  assert.deepEqual(run('Monday', '17:30', '30'),
    { status: 'accepted', reason: 'accepted', message: 'Your visit fits: Monday 17:30-18:00.' });
});

test('T3 boundary: Monday 08:45, 30 starts before opening -> outside_hours', () => {
  assert.deepEqual(run('Monday', '08:45', '30'), {
    status: 'rejected', reason: 'outside_hours',
    message: 'The clinic is open 09:00-18:00 on Monday; this visit would start at 08:45.',
  });
});

test('T4 boundary: Saturday 13:45, 30 ends after closing -> outside_hours', () => {
  assert.deepEqual(run('Saturday', '13:45', '30'), {
    status: 'rejected', reason: 'outside_hours',
    message: 'The clinic is open 10:00-14:00 on Saturday; this visit would end at 14:15.',
  });
});

test('T5 invalid: Tuesday 25:00, 30 -> invalid_input', () => {
  assert.deepEqual(run('Tuesday', '25:00', '30'),
    { status: 'rejected', reason: 'invalid_input', message: 'Enter the time as HH:MM, for example 09:30.' });
});

test('T6 invalid: Tuesday 10:00, 20 -> invalid_input', () => {
  assert.deepEqual(run('Tuesday', '10:00', '20'),
    { status: 'rejected', reason: 'invalid_input', message: 'Choose 15, 30, 45 or 60 minutes.' });
});

test('T7 normal: Sunday 11:00, 30 -> closed_day', () => {
  assert.deepEqual(run('Sunday', '11:00', '30'),
    { status: 'rejected', reason: 'closed_day', message: 'The clinic is closed on Sunday.' });
});

test('T8 repeated: T1 twice gives the same answer and changes nothing', () => {
  const before = JSON.stringify(HOURS);
  const first = run('Wednesday', '10:00', '30');
  const second = run('Wednesday', '10:00', '30');
  assert.deepEqual(second, first);
  assert.equal(JSON.stringify(HOURS), before);
});

test('T9 error: Wednesday row missing -> schedule_unavailable, no decision', () => {
  const { Wednesday, ...withoutWednesday } = HOURS;
  assert.deepEqual(run('Wednesday', '10:00', '30', withoutWednesday), {
    status: 'error', reason: 'schedule_unavailable',
    message: 'Opening hours are not available right now. Please call the clinic.',
  });
});

test('T10 invalid: Tuesday, empty start, 30 -> invalid_input', () => {
  assert.deepEqual(run('Tuesday', '', '30'),
    { status: 'rejected', reason: 'invalid_input', message: 'Enter the time as HH:MM, for example 09:30.' });
});
```

The answer, pasted unedited:

```text
I read every file and traced the inputs by hand. I didn't run anything or change any file. Line numbers count from the top of each file.
1. Correctness: times after midnight show as "24:xx"

* Where: `logic.js` `decide()`, line 21 (`end = start + duration`), and `render.js` `formatTime()`, lines 3–7.
* Problem: `end` can go past 1440 minutes. `formatTime` doesn't wrap the hour, so the patient sees an impossible time.
* Example: Monday, 23:30, 60. The end is 1470 minutes, which is past closing, so the page says "…this visit would end at 24:30."
* Confidence: High. The trace is plain arithmetic.

2. Testing: no test for a visit that starts exactly at opening time

* Where: `test/cases.test.js`, and `logic.js` line 24 (`request.start < day.open`).
* Problem: T2 tests a visit that ends exactly at closing, but nothing tests one that starts exactly at opening. If `<` were changed to `<=`, every test would still pass: T3 uses 08:45 and T1 uses 10:00.
* Example: Monday, 09:00, 30 should be accepted. No test checks it.
* Confidence: High.

3. Testing: the real wiring and the real failure path are never tested

* Where: `app.js` lines 16–21 and 23–29; `run()` in the test file, line 11.
* Problem: `check()` is exported, but importing `app.js` in Node runs `document.querySelector` at the top level and throws. So the test file copies the wiring into its own `run()`. If `check()` and `run()` ever differ, the tests won't notice. The path `loadHours()` takes when the fetch fails (`hours = null`) is also never tested. T9 only tests a missing row. Nothing tests `hoursFor` on malformed rows (`open >= close`, `closed: "true"`, a non-object row), `bad_day`, or `renderResult`.
* Example: If someone edits `check()` to skip validation, all 10 tests still pass.
* Confidence: High.

4. Failure handling: the hours request has no timeout or loading state

* Where: `app.js` `loadHours()`, line 8, and the submit handler, lines 25–29.
* Problem: `fetch` has no `AbortController` or timeout, and nothing shows that a check is running. If the server accepts the connection but never answers, the page shows nothing until the browser gives up, which can take minutes. The button stays enabled, so each extra click starts another request.
* Example: `hours.json` hangs. The patient clicks Check request 3 times, sees no reaction, and gets no "please call the clinic" message.
* Confidence: Medium-high. The browser does time out eventually, but very slowly.

5. Maintainability: the same facts are copied into several files

* Where: `index.html` line 35 (the opening-hours note) and line 24 (the duration label); `validate.js` `DURATIONS`; `render.js` `INVALID.bad_duration`; the day names in `DAYS`, the `<option>`s and the `hours.json` keys.
* Problem: The opening hours are written by hand in the page and also stored in `hours.json`. The allowed durations appear 3 times. If one copy changes and the others don't, the page contradicts itself.
* Example: Saturday in `hours.json` changes to 10:00–13:00. The page still says "Saturday 10:00-14:00" and then rejects a 13:30 visit.
* Confidence: High.

6. Correctness/accessibility: the screen reader may not announce the result

* Where: `index.html` line 28 (`<section id="result" hidden aria-live="polite">`) and `renderResult`.
* Problem: The live region starts out `hidden`, and its content is filled in during the same step that shows it. Several screen readers don't announce changes in a live region that has just appeared. Also, if a second check gives the same message, `textContent` doesn't change, so nothing is announced.
* Example: The first submit with a screen reader may be silent, and so may a repeat of the same request.
* Confidence: Medium. This depends on the browser and screen reader.

7. Failure handling: errors in the handler fail silently

* Where: `app.js` lines 25–29, and `renderResult` in `render.js`.
* Problem: Nothing catches errors in the async handler. If the markup changes and a `[data-field=…]` element is missing, `querySelector` returns null. The code then throws an unhandled rejection, and the patient sees nothing at all.
* Example: Someone renames `data-field="reason"` in the HTML, and every submit silently does nothing.
* Confidence: Medium that it can happen. It's a low-severity risk with the current markup.

8. Correctness (minor): duration parsing is looser than time parsing

* Where: `validate.js` `validateRequest()`, line 21 (`Number(durationText)`).
* Problem: The start time must match a strict pattern, but `Number()` accepts `" 30 "`, `"30.0"`, `"3e1"` and `"0x1e"`. These all count as 30. `"3e1"` is a valid value for `type="number"`, so a browser can send it.
* Example: Duration `3e1` is accepted as a 30-minute visit.
* Confidence: High about the behaviour. The impact is low because the result is still correct.

9. Maintainability (minor): some limits are hard-coded

* Where: `logic.js` lines 25 and 28 (`at: 'start' | 'end'`) and `render.js` line 25.
* Problem: The logic code returns English verbs that the renderer pastes straight into a sentence, so the logic and the wording depend on each other. Also, the `HH:MM` pattern can't express a `"24:00"` closing time, and `open >= close` rejects hours that cross midnight. A clinic that closes at midnight can't be described in `hours.json`. Instead it would show `schedule_unavailable`.
* Confidence: High. This is a design limit rather than a current bug.

Security: no findings. All output goes through `textContent`, and the day is checked against a fixed list before it reaches any message. `hours.json` is a static file from the same server, and the page stores and sends nothing about the patient. If this is ever deployed, a Content-Security-Policy header would be good practice, but its absence isn't a defect here.
Areas that look fine: The validation rejects bad input cleanly, including null form values and `25:00`. `hoursFor` doesn't trust the row's shape. A 404 or broken JSON correctly leads to `schedule_unavailable`. The functions in `logic.js` are genuinely pure, as the comments claim.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Times past midnight show as "24:30" | correctness | ran Monday, 23:30, 60 through validate → decide → present (evidence/review-checks.txt) | confirmed | Monday 23:30 60 gives "end at 24:30"; code/render.js formatTime does not wrap past 1440 minutes |
| 2 | No test for a visit that starts exactly at opening | testing | searched code/test/cases.test.js for 09:00; ran Monday, 09:00, 30 | confirmed | no test for 09:00, only 17:30 (T2) and 08:45 (T3); the run itself gives accepted |
| 3 | app.js wiring and the fetch-failure path are never tested | testing | imported code/app.js in Node (evidence/review-checks.txt) | confirmed | importing code/app.js fails with "document is not defined", so the tests copy the wiring into their own run() |
| 5 | Opening hours are written twice | maintainability | opened code/index.html line 35 and code/hours.json | confirmed | index.html line 35 has the hours typed by hand, separate from hours.json |
| 8 | Duration parsing is looser than time parsing | correctness | ran 3e1, 0x1e, 30.0 through code/validate.js (evidence/review-checks.txt) | confirmed | code/validate.js: 3e1, 0x1e and 30.0 gave accepted; the new duration test failed 5 times on the old code |

### 6.3 The first fix

**Finding:** #8

**What I changed, and why:**

`validate.js` now checks the duration text against `^\d{1,3}$` (after trim) before turning it into a number, so `30.0`, `3e1`, `0x1E`, `+30` and `-30` are rejected with invalid_input like any other bad duration. Before, `Number()` turned all of them into 30 and the visit was accepted, while the start time had a strict HH:MM check. Now both inputs are equally strict. New test file `test/duration.test.js`; the test script runs `test/*.test.js`.

The diff (`git diff`), or `not feasible` and why:

```text
git diff -- code/validate.js code/package.json code/test
(code/README.md also changed: the test command and one table row; left out here because it contains a code fence)

diff --git a/sis-06/code/package.json b/sis-06/code/package.json
index 9998353..fa17674 100644
--- a/sis-06/code/package.json
+++ b/sis-06/code/package.json
@@ -2,5 +2,5 @@
   "name": "demo-clinic-appointment-check",
   "private": true,
   "type": "module",
-  "scripts": { "test": "node --test test/cases.test.js" }
+  "scripts": { "test": "node --test test/*.test.js" }
 }
diff --git a/sis-06/code/test/duration.test.js b/sis-06/code/test/duration.test.js
new file mode 100644
index 0000000..e0bbd96
--- /dev/null
+++ b/sis-06/code/test/duration.test.js
@@ -0,0 +1,16 @@
+// Review finding 8: the duration must be plain digits, as strict as the HH:MM check.
+import { test } from 'node:test';
+import assert from 'node:assert/strict';
+import { validateRequest } from '../validate.js';
+
+for (const bad of ['30.0', '3e1', '0x1e', '0x1E', '-30', '+30', '30abc', '', '   ']) {
+  test(`duration "${bad}" -> bad_duration`, () => {
+    assert.deepEqual(validateRequest('Tuesday', '10:00', bad), { ok: false, problem: 'bad_duration' });
+  });
+}
+
+for (const good of ['15', '30', '45', '60', ' 30 ', 30]) {
+  test(`duration ${JSON.stringify(good)} -> accepted as a number`, () => {
+    assert.equal(validateRequest('Tuesday', '10:00', good).duration, Number(String(good).trim()));
+  });
+}
diff --git a/sis-06/code/validate.js b/sis-06/code/validate.js
index f79c7ce..f56560e 100644
--- a/sis-06/code/validate.js
+++ b/sis-06/code/validate.js
@@ -2,6 +2,7 @@
 export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
 export const DURATIONS = [15, 30, 45, 60];
 const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;
+const DURATION_RE = /^\d{1,3}$/; // plain digits only: no 30.0, 3e1, 0x1E, -30
 
 /** "HH:MM" -> minutes after midnight, or null when the text is not a valid time. */
 export function parseTime(text) {
@@ -18,7 +19,9 @@ export function validateRequest(day, startText, durationText) {
   if (!DAYS.includes(day)) return { ok: false, problem: 'bad_day' };
   const start = parseTime(startText);
   if (start === null) return { ok: false, problem: 'bad_time' };
-  const duration = Number(durationText);
+  const durationRaw = String(durationText ?? '').trim();
+  if (!DURATION_RE.test(durationRaw)) return { ok: false, problem: 'bad_duration' };
+  const duration = Number(durationRaw);
   if (!DURATIONS.includes(duration)) return { ok: false, problem: 'bad_duration' };
   return { ok: true, day, start, duration };
 }
```

The re-test (the real output, or the T-cases run again and their results):

```text
Before the fix (old validate.js, new test/duration.test.js):
✖ duration "30.0" -> bad_duration
✖ duration "3e1" -> bad_duration
✖ duration "0x1e" -> bad_duration
✖ duration "0x1E" -> bad_duration
✖ duration "+30" -> bad_duration
ℹ tests 15  ℹ pass 10  ℹ fail 5

After the fix: node --test test/*.test.js
✔ T1 normal: Wednesday 10:00, 30 -> accepted (1.438667ms)
✔ T2 boundary: Monday 17:30, 30 ends exactly at closing -> accepted (0.100167ms)
✔ T3 boundary: Monday 08:45, 30 starts before opening -> outside_hours (0.084625ms)
✔ T4 boundary: Saturday 13:45, 30 ends after closing -> outside_hours (0.062292ms)
✔ T5 invalid: Tuesday 25:00, 30 -> invalid_input (0.063583ms)
✔ T6 invalid: Tuesday 10:00, 20 -> invalid_input (0.060959ms)
✔ T7 normal: Sunday 11:00, 30 -> closed_day (0.0595ms)
✔ T8 repeated: T1 twice gives the same answer and changes nothing (0.09975ms)
✔ T9 error: Wednesday row missing -> schedule_unavailable, no decision (0.076583ms)
✔ T10 invalid: Tuesday, empty start, 30 -> invalid_input (0.10775ms)
✔ duration "30.0" -> bad_duration (0.792458ms)
✔ duration "3e1" -> bad_duration (0.134333ms)
✔ duration "0x1e" -> bad_duration (0.051ms)
✔ duration "0x1E" -> bad_duration (0.04575ms)
✔ duration "-30" -> bad_duration (0.05425ms)
✔ duration "+30" -> bad_duration (0.046041ms)
✔ duration "30abc" -> bad_duration (0.044333ms)
✔ duration "" -> bad_duration (0.052875ms)
✔ duration "   " -> bad_duration (0.065625ms)
✔ duration "15" -> accepted as a number (0.115208ms)
✔ duration "30" -> accepted as a number (0.047584ms)
✔ duration "45" -> accepted as a number (0.037708ms)
✔ duration "60" -> accepted as a number (0.059333ms)
✔ duration " 30 " -> accepted as a number (0.032083ms)
✔ duration 30 -> accepted as a number (0.027708ms)
ℹ tests 25
ℹ pass 25
ℹ fail 0

Probe (validate -> decide -> present):
["Tuesday","10:00","3e1"] -> {"status":"rejected","reason":"invalid_input","message":"Choose 15, 30, 45 or 60 minutes."}
["Tuesday","10:00","0x1e"] -> {"status":"rejected","reason":"invalid_input","message":"Choose 15, 30, 45 or 60 minutes."}
["Tuesday","10:00","30.0"] -> {"status":"rejected","reason":"invalid_input","message":"Choose 15, 30, 45 or 60 minutes."}
["Tuesday","10:00"," 30 "] -> {"status":"accepted","reason":"accepted","message":"Your visit fits: Tuesday 10:00-10:30."}
```

### 6.4 The second fix

**Finding:** #1

**What I changed, and why:**

`render.js` `formatTime` now wraps at 24 hours, so 1470 minutes is shown as `00:30`, not the impossible `24:30`. When an end time is past midnight, the outside_hours message adds "the next day", so Monday 23:30 for 60 minutes reads "this visit would end at 00:30 the next day." The decision itself did not change: the visit is still rejected as outside_hours. New test file `test/midnight.test.js` (formatTime at 1439, 1440, 1470; Monday 23:30 60; Monday 23:45 15).

The diff (`git diff`), or `not feasible` and why:

```text
git diff -- code/render.js code/test
(code/README.md also changed: one table row for the new test file)

diff --git a/sis-06/code/render.js b/sis-06/code/render.js
index 42a8892..f4c62b4 100644
--- a/sis-06/code/render.js
+++ b/sis-06/code/render.js
@@ -1,8 +1,12 @@
 // User-facing output (report 2.3, outputs and error feedback). Text only: no innerHTML.
 
+const DAY_MINUTES = 24 * 60;
+
+/** Minutes -> "HH:MM" on a 24-hour clock; 1470 (past midnight) -> "00:30", never "24:30". */
 export function formatTime(minutes) {
-  const h = Math.floor(minutes / 60);
-  const m = minutes % 60;
+  const t = ((minutes % DAY_MINUTES) + DAY_MINUTES) % DAY_MINUTES;
+  const h = Math.floor(t / 60);
+  const m = t % 60;
   return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
 }
 
@@ -22,7 +26,7 @@ export function messageFor(result) {
       return `The clinic is closed on ${result.day}.`;
     case 'outside_hours':
       return `The clinic is open ${formatTime(result.open)}-${formatTime(result.close)} on ${result.day}; ` +
-        `this visit would ${result.at} at ${formatTime(result.time)}.`;
+        `this visit would ${result.at} at ${formatTime(result.time)}${result.time >= DAY_MINUTES ? ' the next day' : ''}.`;
     case 'schedule_unavailable':
       return 'Opening hours are not available right now. Please call the clinic.';
     default:
diff --git a/sis-06/code/test/midnight.test.js b/sis-06/code/test/midnight.test.js
new file mode 100644
index 0000000..f18c09e
--- /dev/null
+++ b/sis-06/code/test/midnight.test.js
@@ -0,0 +1,29 @@
+// Review finding 1: a visit that ends past midnight must not show an impossible "24:xx" time.
+import { test } from 'node:test';
+import assert from 'node:assert/strict';
+import { readFileSync } from 'node:fs';
+import { validateRequest } from '../validate.js';
+import { decide } from '../logic.js';
+import { present, formatTime } from '../render.js';
+
+const HOURS = JSON.parse(readFileSync(new URL('../hours.json', import.meta.url), 'utf8'));
+const run = (d, s, du) => { const v = validateRequest(d, s, du); return v.ok ? present(decide(v, HOURS)) : present(v); };
+
+test('formatTime wraps at midnight', () => {
+  assert.equal(formatTime(1470), '00:30');
+  assert.equal(formatTime(1440), '00:00');
+  assert.equal(formatTime(1439), '23:59');
+  assert.equal(formatTime(540), '09:00');
+});
+
+test('Monday 23:30, 60 -> outside_hours, ends at 00:30 the next day', () => {
+  assert.deepEqual(run('Monday', '23:30', '60'), {
+    status: 'rejected',
+    reason: 'outside_hours',
+    message: 'The clinic is open 09:00-18:00 on Monday; this visit would end at 00:30 the next day.',
+  });
+});
+
+test('Monday 23:45, 15 -> ends exactly at midnight, 00:00 the next day', () => {
+  assert.match(run('Monday', '23:45', '15').message, /end at 00:00 the next day\.$/);
+});
```

The re-test (the real output, or the T-cases run again and their results):

```text
Before the fix (old render.js, new test/midnight.test.js):
✖ formatTime wraps at midnight (1.22ms)
✖ Monday 23:30, 60 -> outside_hours, ends at 00:30 the next day (1.435416ms)
✖ Monday 23:45, 15 -> ends exactly at midnight, 00:00 the next day (0.304958ms)
ℹ tests 3
ℹ pass 0
ℹ fail 3

After the fix: node --test test/*.test.js
✔ T1 normal: Wednesday 10:00, 30 -> accepted (2.401917ms)
✔ T2 boundary: Monday 17:30, 30 ends exactly at closing -> accepted (0.116625ms)
✔ T3 boundary: Monday 08:45, 30 starts before opening -> outside_hours (0.0795ms)
✔ T4 boundary: Saturday 13:45, 30 ends after closing -> outside_hours (0.070041ms)
✔ T5 invalid: Tuesday 25:00, 30 -> invalid_input (0.062208ms)
✔ T6 invalid: Tuesday 10:00, 20 -> invalid_input (0.056875ms)
✔ T7 normal: Sunday 11:00, 30 -> closed_day (0.061416ms)
✔ T8 repeated: T1 twice gives the same answer and changes nothing (0.226417ms)
✔ T9 error: Wednesday row missing -> schedule_unavailable, no decision (0.1875ms)
✔ T10 invalid: Tuesday, empty start, 30 -> invalid_input (0.127875ms)
✔ duration "30.0" -> bad_duration (0.966583ms)
✔ duration "3e1" -> bad_duration (0.109834ms)
✔ duration "0x1e" -> bad_duration (0.098583ms)
✔ duration "0x1E" -> bad_duration (0.047959ms)
✔ duration "-30" -> bad_duration (0.053917ms)
✔ duration "+30" -> bad_duration (0.138166ms)
✔ duration "30abc" -> bad_duration (0.053416ms)
✔ duration "" -> bad_duration (0.053375ms)
✔ duration "   " -> bad_duration (0.0635ms)
✔ duration "15" -> accepted as a number (0.111375ms)
✔ duration "30" -> accepted as a number (0.2455ms)
✔ duration "45" -> accepted as a number (0.058833ms)
✔ duration "60" -> accepted as a number (0.059042ms)
✔ duration " 30 " -> accepted as a number (0.033ms)
✔ duration 30 -> accepted as a number (0.031583ms)
✔ formatTime wraps at midnight (0.540583ms)
✔ Monday 23:30, 60 -> outside_hours, ends at 00:30 the next day (0.613625ms)
✔ Monday 23:45, 15 -> ends exactly at midnight, 00:00 the next day (0.266333ms)
ℹ tests 28
ℹ pass 28
ℹ fail 0

Probe (validate -> decide -> present):
["Monday","23:30","60"] -> {"status":"rejected","reason":"outside_hours","message":"The clinic is open 09:00-18:00 on Monday; this visit would end at 00:30 the next day."}
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | the opening hours (code/hours.json, the Hours sheet), the correctness of the answer a patient gets, and edit access to the spreadsheet |
| Trust boundaries | the form fields (day, start, duration) typed by any visitor; the hours data loaded from a file or a sheet that a person edits by hand |
| Attack surfaces | the three inputs, the hours.json file on the server, the Hours sheet and its Share link |
| Likely misuse | odd input such as 30.0, 0x1E or <script> to get a wrong or broken answer; a careless edit of the hours (like "Moday") that breaks a whole day; the sheet shared by link and edited by anyone |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | code: code/validate.js (day list, HH:MM regex, duration); low-code: Check!B6 formula | issue | code: durations 30.0 / 3e1 / 0x1E were accepted (finding 8), fixed in 0b93e65; now rejected (code/test/duration.test.js). Time and day were already strict. Low-code: same rules in the formula |
| Injection or XSS | code: every output path in code/render.js; low-code: what Sheets does with markup typed into a cell | ok | code: grep for innerHTML / outerHTML / insertAdjacentHTML / document.write / eval / new Function finds nothing (only the comment in render.js); renderResult uses textContent. Browser run: `<script>alert(1)</script>` as start → invalid_input, 0 script elements in #result. Sheets shows cell text as text: `<script>alert(1)</script>` gave invalid_input and was not run |
| Permissions | what the page can reach; who can edit the spreadsheet | ok | code: the page only fetches its own hours.json and sends nothing anywhere. Low-code: only my Google account owns and can edit the spreadsheet |
| Public sharing | code: how it is served; low-code: the Share settings | ok | code: served only on localhost (python3 -m http.server), not deployed. Low-code: Share shows "Restricted" (доступ ограничен), checked by me |
| Secrets | keys, tokens, passwords in code/ and lowcode/ | ok | grep for api key / secret / token / password / private key in code/ and lowcode/ finds nothing; no .env; the feature needs no key at all. Low-code: Apps Script has only the empty default myFunction, no code and no key (evidence/lowcode-apps-script.png) |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | reading or scanning the source code for dangerous patterns without running it | grep-based static scan of code/*.js and index.html for dangerous sinks (innerHTML, document.write, eval, new Function) and for secrets; plus reading the code in the AI review (§6) | no dangerous sink and no secret found; the review's security section also found none |
| DAST | attacking the running app with bad inputs and watching what it does | hostile inputs to the running page on localhost:8000 (browser pane) and through validate → decide → present: `<script>alert(1)</script>` as start, duration -30, duration 30.0, 10000 × "1" as start, then 3e1 / 0x1e after the fix | script → invalid_input, nothing injected; -30 → invalid_input; long string → invalid_input; 30.0 was accepted before fix 8 and is invalid_input after (evidence/review-checks.txt, §6.3) Low-code, same probes typed into Check (my run): `<script>alert(1)</script>` → invalid_input, "Choose 15, 30, 45 or 60 minutes." (the duration message, nothing executed); -30 → invalid_input; 30.0 → accepted as 30 (Monday 08:45 gave outside_hours, so the duration passed), the same weakness the code had before fix 8; 0x1E → invalid_input. Extensions → Apps Script holds only the empty default `function myFunction() {}`: no script, no key |
| SCA | checking the third-party libraries the project depends on for known vulnerabilities | checked code/package.json for dependencies; no package-lock.json, no node_modules; the page loads no CDN scripts | zero third-party dependencies, so there is nothing for npm audit to scan: n/a, by design. Node and Python are only used to run tests and serve files locally |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

Claude Code ran in my se-practice folder with file read and write and a shell: it could read every file there, run node, python and git, and edit files. It did not commit or push; I made every commit myself. It also drove the browser pane on localhost only. The review in §6 ran in a separate claude.ai chat with no file or shell access, so it could not change anything. Prompt-injection exposure: the feature itself sends nothing to any model, so text a patient types cannot reach an AI. The risk is in development: text inside files or pages the agent reads (for example a comment in hours.json or a web page) could try to give it instructions; that is why the agent was not allowed to commit and every change went through my own commit.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 20 | 30 |
| Implementation | 2 | 30 |
| Debugging | 1 | 10 |
| Testing | 6 | 20 |

Code-based: by the clock (session and commit times, 11 Dec): setup 13:05-13:25 (branch, contract, tests written first, commit 596cb7d at 13:26); implementation 13:27-13:28, the files were generated by Claude Code; debugging = the Node 25 test-command fix; testing 13:28-13:34 (node --test, ten browser runs, T9 with the row removed, commit 00dfcbb). Low-code: my own estimate after the build, not timed with a clock. The code numbers are this small because the assistant wrote the code, which the low-code build did not have.

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 10/10 | 10/10 | §5; code: node --test (28/28 incl. fix tests), evidence/code-t1-accepted.png, code-t9-error.png; low-code: evidence/lowcode-t1.png, lowcode-t2.png, lowcode-t3.png, lowcode-t9-error.png. Low-code T2/T3 failed on the first run ("Moday") |
| Customization | full: any rule, message, layout; both review fixes took a few lines (§6.3, §6.4) | limited: rules fit only as one nested formula in Check!B6; no real form for patients, the sheet is the form | code/validate.js, code/render.js vs §4.2, §4.3 |
| Maintainability | split into validate / logic / render, 28 automated tests, git diffs per change | one long formula, no automated tests, a typo in data ("Moday") went unnoticed until a manual test | code/test/*.test.js; §4.3; lowcode/Hours-before-fix.csv |
| Security controls | strict input checks, textContent only, no deps, no secrets; my own control over every line | Google account login and Share = Restricted; input checks inside the formula; no control over the platform itself | §7.2, §7.3 |
| Portability / versioning | plain files in git, runs on any static server; every change is a commit (596cb7d, 00dfcbb, 0b93e65) | lives in Google Drive; export to xlsx / csv loses nothing for data but the formulas are not diffable in git; version history only inside Google | git log; lowcode/demo-clinic.xlsx |
| Cost | free: Node and Python already installed; my time 29 min with the assistant | free Google account; my time 90 min (estimate) | §8.1, §4.1 |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

I choose code-based because its tests are automatic. One command, `node --test test/*.test.js`, runs all 28 checks again after every change, and both review fixes were proven this way: the new tests failed on the old code and passed after (§6.3, §6.4). In Sheets every test is typed by hand, and the "Moday" typo was only found when T2 and T3 failed. The low-code version also still accepts a duration of 30.0.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | code: findings 1 ("24:30" past midnight), 2 (no test at 09:00), 3 (app.js wiring untested), 5 (hours written twice), 8 (loose duration parsing). Low-code: "Moday" typo in Hours made every Monday request schedule_unavailable (T2, T3 first run) |
| Fixes | finding 8: strict duration parsing (commit 0b93e65, tests 25/25); finding 1: midnight wrap, "00:30 the next day" (tests 28/28); low-code: "Moday" corrected, T2/T3 re-run PASS |
| Remaining limitations | findings 2, 3, 5 not fixed; low-code still accepts a duration of 30.0 as 30; no timeout on the hours fetch (finding 4, plausible); screen-reader announcement not checked (finding 6); low-code has no automated tests and no check of day names |
| Residual security risks | low: no deps, no secrets, nothing stored. If deployed: no Content-Security-Policy header; the spreadsheet is safe only while Share stays Restricted |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

Ready with conditions, because findings 2, 3 and 5 are confirmed but not fixed. All ten code-based cases T1-T10 pass and findings 8 and 1 are fixed with tests, so the feature works. The conditions before release: add a test for a visit that starts at 09:00 (finding 2), test the real wiring in app.js (finding 3), and show the opening hours from hours.json instead of typing them in index.html (finding 5).

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

The AI review in claude.ai (Claude Opus 5.5) helped me find two real defects: a visit that ends after midnight was shown as "24:30" (finding 1), and a duration of 3e1 or 0x1e was accepted as 30 minutes (finding 8). I did not just trust it. I ran these inputs through the code myself and saw "end at 24:30" and accepted. After each fix I wrote a test, ran it on the old code, where it failed, and then on the new code, where it passed. Not every finding could be checked. Findings 4, 6 and 7 need a server that hangs or a screen reader, and I had neither, so I labelled none of them confirmed. The AI also did not find the "Moday" typo in my spreadsheet. My test T2 found it, so in low-code the manual tests are still needed. The biggest difference for me: in the code version the tests are automatic, while in low-code every check has to be typed and changed by hand.

**Next improvement:** add a test for a visit that starts exactly at 09:00 (finding 2), because it is quick and closes the gap at the opening-time boundary.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude Code (desktop app), 11 Dec 2026 |
| Exact model | Claude Opus 5.5 (claude-opus-5-5) |
| Prompt (summary) | Build the code-based version of the contract in §2.3: validate / logic / render split, hours.json as data, tests T1-T10 first |
| Output I used | code/validate.js, logic.js, render.js, app.js, index.html, test/cases.test.js |
| Problems I found in it | the test command `node --test test/` failed on Node 25 ("Cannot find module"); the duration check used Number() and accepted 30.0 (found later as finding 8) |
| Changes I made | test command changed to an explicit file; duration made strict in fix 8 |
| Verification sources | node --test output, ten browser runs, screenshots in evidence/ |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | claude.ai chat, 11 Dec 2026 |
| Exact model | Claude Opus 5.5 |
| Prompt (summary) | Read-only review of the seven code files in five areas (full prompt in §6.1) |
| Output I used | findings 1, 2, 3, 5, 8, which I labelled confirmed; fixes for 8 and 1 |
| Problems I found in it | findings 4, 6, 7 could not be reproduced, so not labelled confirmed; it said "Security: no findings", which matched my SAST grep but is not proof alone |
| Changes I made | none to its text; I wrote the labels and chose what to fix |
| Verification sources | evidence/review-checks.txt (probe run), the before/after test runs in §6.3 and §6.4 |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the last run is clean: 22 PASS, 0 FAIL, 0 ERROR |
