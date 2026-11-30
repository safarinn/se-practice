# Week 12 — Lab report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | `e5d08d2` |
| Code-based stack (language, framework, test runner) | TypeScript, React 18 + Vite 5, Vitest 3.2.4 |
| Low-code builder | Google Sheets (a spreadsheet with formulas, data validation and a protected bookings sheet) |
| Assistant (tool) | Claude Code (desktop app, Code tab) |
| Its exact model (with its version, or `not displayed`) | Claude Opus 5.5 (`claude-opus-5-5`) |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer (`npx vite`, Node 25.6.1) |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | `ff67658` (last commit of `week-11`; the `app/` folder was copied from it unchanged onto `week-12`, which starts from `main` at `f3481b1`) |
| The availability function (file and name) | `app/src/booking.ts`: `availabilityReason()` (returns one of the six reason codes) and `canBook()` (true only for `available`) |
| The booking data the page holds now | Room A-101: one booking B1 10:00-11:00, not blocked; Room B-204: no bookings. There is no B2 yet. Current time is an input, 09:00 by default |
| The behaviour I expect, in one sentence | For Room A-101 at 09:00, a request from a start to an end time (not a duration) shows Available or Unavailable; 11:00-12:00 is Available, and the reason code is computed but not shown on the page |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
$ cd week-12/app && npx vitest run
 RUN  v3.2.4 /Users/nuralimuratov/Desktop/SE/se-practice/week-12/app

 ✓ src/booking.test.ts (20 tests) 3ms
 ✓ src/explain.test.ts (13 tests) 116ms

 Test Files  2 passed (2)
      Tests  33 passed (33)
   Start at  18:12:51
   Duration  489ms (transform 61ms, setup 0ms, collect 74ms, tests 119ms, environment 0ms, prepare 127ms)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->

`evidence/baseline.png` shows the Week 11 page before any change: Room A-101, current time 09:00,
start 11:00 and end 12:00 (start + end, no duration field), the result **Available**, the
*Explain availability* section, and one existing booking 10:00-11:00. No reason code is visible.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->

As a student, I want to enter a future start time and a duration for Room A-101 and see Available
or Unavailable with a clear reason, so that I know whether I can book the room without changing
anyone's existing booking.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `start` (time input) compared with `now` (time input, 09:00); rule 2 `start <= now` gives `past_time`, message "Choose a start time later than now." | cell `start` compared with cell `now` (09:00); the `reasonCode` formula returns `past_time` when start <= now, the `message` cell shows "Choose a start time later than now." |
| SC2 | Duration must be greater than zero and at most 120 minutes. | `durationMinutes` (number input); rule 1 (not whole, <= 0, or end after 24:00) gives `invalid_time` "Enter a duration from 1 to 120 minutes."; rule 3 (> 120) gives `too_long` "A booking can last at most 120 minutes." | cell `durationMinutes`; the same two branches of the `reasonCode` formula, in the same order, with the same two messages in the `message` cell |
| SC3 | Overlapping bookings are unavailable. | rule 5 `start < b.end && end > b.start` against B1 and B2 gives `overlap`, `isAvailable` false, message "Overlaps the booking 10:00-11:00." | `SUMPRODUCT` over the `Bookings` sheet with `start < end` and `end > start` gives `overlap`, `isAvailable` FALSE, the message names the booking |
| SC4 | Blocked room is unavailable. | `roomBlocked` checkbox; rule 4 gives `room_blocked`, message "Room A-101 is blocked." | `roomBlocked` dropdown (yes / no); the formula returns `room_blocked`, message "Room A-101 is blocked." |
| SC5 | Display a clear decision without changing existing bookings. | a result panel shows `isAvailable` (Available / Unavailable), the `reasonCode` and the message; the bookings list B1, B2 is a constant that the check only reads | the `isAvailable`, `reasonCode` and `message` cells; B1 and B2 live on a separate, protected `Bookings` sheet that the formulas only read |
| SC6 | Invalid input receives understandable feedback. | an empty, fractional, zero, negative or non-numeric duration shows `invalid_time` with "Enter a duration from 1 to 120 minutes."; the message is rendered as React text, never as HTML | a non-number or out-of-range duration returns `invalid_time` with the same sentence in the `message` cell; a spreadsheet cell shows text, never HTML |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | input, time `HH:MM`, the same day | time input `<input type="time" name="start">` | cell `Check!B3`, time format `HH:mm` |
| `durationMinutes` | input, whole number of minutes (valid 1-120) | number input `<input type="number" name="durationMinutes" step="1">` | cell `Check!B4`, number |
| `roomBlocked` | input, yes / no | checkbox "Room blocked" (unchecked = no) | cell `Check!B5`, dropdown `yes` / `no` (data validation) |
| `now` | input, time `HH:MM` (09:00 in the tests) | time input `<input type="time" name="now">`, default 09:00 | cell `Check!B2`, time format `HH:mm`, 09:00 |
| `bookings` | input, the fixed list B1 10:00-11:00 and B2 14:00-15:00, never changed by a check | a `const BOOKINGS` array in the source, shown as a list under the form | sheet `Bookings`, rows B1 and B2 (id, start, end), protected range |
| `isAvailable` | output, true / false | text "Available" / "Unavailable" plus `isAvailable: true/false` in the result panel | cell `Check!B8`, formula `=B7="available"` (TRUE / FALSE) |
| `reasonCode` | output, one of the six codes | `reasonCode:` line in the result panel | cell `Check!B7`, the nested `IF` formula |
| `message` | output, the sentence the student sees | a paragraph in the result panel (plain text) | cell `Check!B9`, a formula that picks the sentence for the code |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | | | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min | validation error · `too_long` | | | | |
| T6 | 08:00, 30 min | validation error · `past_time` | | | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | | | | |
| T8 | run T1-T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
