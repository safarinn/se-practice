# Week 12 — Lab report

**Name:** Muratov Nurali
**Group:** Monday 16:00
**Date:** 06.12.2026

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
| Validation | `app/src/validation.ts`: `validateInput()`, `parseTime()`, `parseDuration()` | Rule 1 (`invalid_time`): reads `start`, `now` as strict `HH:MM` and the duration as a whole number > 0; rejects an end after 24:00 |
| Availability calculation | `app/src/availability.ts`: `checkAvailability()`, which calls `availabilityReason()` in `app/src/booking.ts` | Runs validation, then rules 2-6 in the order of §3.3; returns `{ isAvailable, reasonCode, message }`; reads `BOOKINGS` from `app/src/campusData.ts` and never changes them |
| UI display | `app/src/App.tsx`: `App()` (styles in `app/src/index.css`) | The form (now, start, duration, room blocked) and the result panel: Available/Unavailable, the message, `isAvailable`, `reasonCode`, and the bookings list. No booking rule lives here |

### 4.2 How to run it

```text
cd week-12/app
npm ci              # install the locked dependencies
npx vite            # dev server, open http://localhost:5173
npx vitest run      # the unit tests (59 after the change)
npx tsc --noEmit    # type check
npm run build       # production build (tsc && vite build)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my local React + TypeScript project (Vite 5, Vitest) in week-12/app. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.

The contract (README section 3):

[here followed README section 3 word for word: from "## 3. The common contract" to the end of the
T1-T8 table in 3.5, that is 3.1 the fixed data, 3.2 inputs and outputs, 3.3 the rules and six
reason codes, 3.4 SC1-SC6, 3.5 the eight cases]
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
I implemented the Smart Campus availability contract in week-12/app. The page now takes a start time and a duration, holds B1 and B2, and shows `isAvailable`, `reasonCode` and a message. Both `npx vitest run` and `npx tsc --noEmit` pass. I did not start a dev server, so the page has not been checked in a browser, at desktop or at phone width. I did not run git.

**Real output, `npx vitest run` in week-12/app:**
 RUN  v3.2.4 /Users/nuralimuratov/Desktop/SE/se-practice/week-12/app

 ✓ src/booking.test.ts (20 tests) 3ms
 ✓ src/availability.test.ts (26 tests) 4ms
 ✓ src/explain.test.ts (13 tests) 115ms

 Test Files  3 passed (3)
      Tests  59 passed (59)
   Start at  18:20:48
   Duration  579ms (transform 139ms, setup 0ms, collect 174ms, tests 122ms, environment 0ms, prepare 385ms)

`npx tsc --noEmit` printed nothing and exited with code 0. Before any change, the suite was 33/33 passing (booking 20, explain 13).

**What changed, file by file** (all under week-12/app/src/):
- **`campusData.ts`** (new, fixed data): the fictional room label "Room A-101", `DEFAULT_NOW = '09:00'`, and `BOOKINGS` = B1 600–660 and B2 840–900 in minutes. The list and each booking are frozen with `Object.freeze`, so a check cannot change them.
- **`validation.ts`** (new, part 1 of 3, validation): turns raw input into minutes and finds problems. It has `parseTime` (strict HH:MM), `formatTime` (1440 shows as "24:00"), `parseDuration`, and `validateInput`. `validateInput` covers rule 1: a duration that is not a whole number or is 0 or less, an end after 24:00, or an unreadable start or current time.
- **`availability.ts`** (new, part 2 of 3, the calculation): `checkAvailability({ start, durationMinutes, roomBlocked, now, bookings? })` returns `{ isAvailable, reasonCode, message }`, with the field names exactly as in §3.2.
  - It runs `validateInput` first, then calls the existing `availabilityReason` from `booking.ts` for rules 2–6. The rule order and the six codes are therefore unchanged.
  - The overlap message names the booking that was hit, e.g. "10:30-11:30 overlaps the booking 10:00-11:00."
  - It also has `requestEnd()`, which the optional Explain feature uses.
- **`App.tsx`** (rewritten, part 3 of 3, display only): fields are now current time, start, duration in minutes, and room blocked yes/no.
  - The result shows Available or Unavailable, the message, `isAvailable` and `reasonCode`.
  - The bookings list reads from the frozen data.
  - The Week 11 Explain feature still works. It is hidden when no valid end time can be worked out.
  - Removed: the end-time field, the "Ends at 24:00" box, and the second room "Room B-204", because the contract has one room.
- **`index.css`**: added styles for the result box, the field list and the inputs. The existing narrow-screen rule (480px) still applies.
- **`availability.test.ts`** (new, 26 tests):
  - T1–T8 exactly as in §3.5. T8 runs T1–T7 and then checks the bookings are still deep-equal to B1 and B2 and still frozen.
  - Edge cases: start equal to now, exactly 120 minutes, a negative duration, 1.5 and NaN, ending exactly at 24:00 versus after it, touching B1, overlapping B2, an empty start.
  - Rule-order cases for every adjacent pair of rules, plus an end after 24:00 with a duration over 120.
  - The output field names, a caller's own bookings list staying unchanged, and the validation helpers.

**Unchanged:** `booking.ts` (`canBook` and `availabilityReason`), `booking.test.ts`, `explain.ts`, `explain.test.ts`, `main.tsx` and `AGENTS.md`. The Week 10 AC1–AC6 rules and their tests were not touched.

**Limitations:**
- The page was not looked at in a browser. Screenshots for `evidence/code-desktop.png` and `evidence/code-narrow.png` still need to be taken.
- The tests only cover the logic. There is no component or browser test of `App.tsx`. I did not run `npm run build`, which `AGENTS.md` asks for before acceptance. `tsc` passed, but the Vite build itself was not run.
- These are my readings of the contract, not things it says:
  - An unreadable start or current time gives `invalid_time`. §3.3 rule 1 only mentions the duration and the end.
  - An end after 24:00 gives `invalid_time` even when the duration is over 120, because rule 1 comes before rule 3.
- Requests are same-day only: nothing crosses midnight, and there are no dates or time zones. The current time is a form field, not the clock.
- Bookings are fixed and kept in memory. Nothing is ever saved, by design. The browser's number input may hand over an empty value for text like "abc"; that is reported as `invalid_time`.
- The Explain feature's wording for `invalid_time` still talks about "end after start", which is Week 11 wording. That feature is optional and was not changed.
- I did not run `tests/check_comparison.py` or fill in any lab-report or submission files.
```

The block above shows the README section 3 that I appended as a bracketed note instead of a copy:
its own `##` headings and code fences would break this worksheet's sections. The text sent was the
deck prompt, then that section unchanged. The assistant ran in a separate Claude Code agent. In the answer, two formatting edits only: the
code fence around its test output was removed (it would close this block early), and one absolute
path was shortened to `week-12/app/src/`. Besides the message above it got one technical
note: the project's absolute path, the test commands, and "only edit week-12/app, never run git, do
not start a dev server".

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/campusData.ts` | new: Room A-101, `DEFAULT_NOW` 09:00, frozen `BOOKINGS` B1 600-660 and B2 840-900 | accept | exactly the fixed data of §3.1; `Object.freeze` backs SC5; fictional data only |
| `app/src/validation.ts` | new: `parseTime`, `formatTime`, `parseDuration`, `validateInput` (rule 1) | accept | rule 1 as in §3.3 (not whole, <= 0, end after 24:00); an unreadable start or now also gives `invalid_time`, a reading the contract does not forbid and the assistant named as an assumption |
| `app/src/availability.ts` | new: `checkAvailability()` returning `{ isAvailable, reasonCode, message }`, `requestEnd()` | accept | runs rule 1, then the unchanged `availabilityReason()` for rules 2-6, so the order and the six codes are §3.3's; field names spelled as in §3.2. No booking rule was changed |
| `app/src/App.tsx` | rewritten: start + duration + room blocked yes/no + now; shows decision, message, `isAvailable`, `reasonCode`; removed end time, "Ends at 24:00" and Room B-204 | accept | display only, no rule in it; the message is rendered as React text (no `innerHTML`); one room as in the contract. Explain feature kept (optional) |
| `app/src/index.css` | styles for the result box, the field list and inputs | accept | presentation only; checked at 375 px width in the browser, nothing overflows |
| `app/src/availability.test.ts` | new: 26 tests, T1-T8, edge cases, rule order | accept | I ran them myself: 59/59 pass; T1-T8 expectations match README §3.5 |
| `app/src/booking.ts`, `booking.test.ts`, `explain.ts`, `explain.test.ts` | not changed | accept | the Week 10-11 rules and their 33 tests are untouched and still pass |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

`evidence/code-desktop.png` (browser pane, desktop width) shows T1: now 09:00, start 11:30,
duration 60, room blocked no, the green box "Available - Room A-101 is available 11:30-12:30.",
`isAvailable true`, `reasonCode available`, and the bookings B1 10:00-11:00 and B2 14:00-15:00.
`evidence/code-narrow.png` is the same page at 375 x 812 (phone emulation) with T2: the fields stack
in one column, the red box reads "Unavailable - 10:30-11:30 overlaps the booking 10:00-11:00.",
`reasonCode overlap`. Nothing scrolls sideways. I changed nothing for phone width: the existing
480 px rule in `index.css` already stacks the fields.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets (in the browser, my own Google account) |
| Plan (must be a free one: say so) | free personal Google account, no Workspace subscription |
| Built-in AI used (`no`, or `yes` and for what) | no: the Sheets AI (Gemini) was not used. The three formulas were drafted by Claude Code (Opus 5.5) in chat and pasted by me; disclosed in `AI_USAGE.md` |
| Export (what is in `lowcode/`) | `lowcode/Smart Campus A-101.xlsx`: File → Download → Microsoft Excel, both sheets (`Check`, `Bookings`) with the formulas and the data validation |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | sheet `Check`, cell `B3` (`start`), a time value |
| Duration control | sheet `Check`, cell `B4` (`durationMinutes`), a number |
| Room-status control | sheet `Check`, cell `B5` (`roomBlocked`), dropdown `yes` / `no` (Data → Data validation) |
| Current-time control | sheet `Check`, cell `B2` (`now`), 09:00 typed in, not the clock |
| Bookings data (where B1 and B2 live) | sheet `Bookings`, rows 2-3: `B1 10:00 11:00`, `B2 14:00 15:00` (id, start, end). Requests are never written anywhere: the formulas only read this sheet |
| Availability workflow (the rules, in order) | one nested `IF` in `Check!B6` (`reasonCode`): invalid_time, past_time, too_long, room_blocked, overlap, available, as in §3.3; `B7` (`isAvailable`) and `B8` (`message`) are derived from `B6`. The guide put the outputs in rows 7-9; I left out the empty row 6, so they sit in rows 6-8 and I changed the references from `B7` to `B6` |
| Expressions or scripts (paste each one) | `B6`: `=IF(OR(NOT(ISNUMBER(B2)),NOT(ISNUMBER(B3)),NOT(ISNUMBER(B4))),"invalid_time",LET(n,ROUND(B2*1440),s,ROUND(B3*1440),d,B4,IF(OR(d<>INT(d),d<=0,s+d>1440),"invalid_time",IF(s<=n,"past_time",IF(d>120,"too_long",IF(B5="yes","room_blocked",IF(SUMPRODUCT((s<ROUND(Bookings!C2:C3*1440))*(s+d>ROUND(Bookings!B2:B3*1440)))>0,"overlap","available")))))))` · `B7`: `=B6="available"` · `B8`: `=IF(B6="invalid_time","Enter a duration from 1 to 120 minutes.",IF(B6="past_time","Choose a start time later than now.",IF(B6="too_long","A booking can last at most 120 minutes.",IF(B6="room_blocked","Room A-101 is blocked.",IF(B6="overlap","Overlaps the booking "&TEXTJOIN(", ",TRUE,FILTER(TEXT(Bookings!B2:B3,"hh:mm")&"-"&TEXT(Bookings!C2:C3,"hh:mm"),(ROUND(B3*1440)<ROUND(Bookings!C2:C3*1440))*(ROUND(B3*1440)+B4>ROUND(Bookings!B2:B3*1440))))&".","Room A-101 is available "&TEXT(B3,"hh:mm")&"-"&TEXT(B3+B4/1440,"hh:mm")&".")))))` |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| A "Check" button and a form: a sheet recalculates on every edit, there is no submit step | the inputs are cells and the outputs update at once; a check is "change B3/B4/B5, read B6-B8" |
| Bookings that nobody can ever change: the owner can always edit a protected sheet, and the protection is lost in the `.xlsx` export | kept the bookings on their own protected sheet that the formulas only read; T8 looked at that sheet after the other seven |
| A portable export: the `.xlsx` stores `FILTER`/`TEXTJOIN` in `B8` as `__xludf.DUMMYFUNCTION(...)` with the last value cached | none in the builder; recorded as a portability finding (§7.3, §9.1) |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

Nothing in the workflow is mocked: every output is computed by the formulas from the cells. Two
things are fixed by hand, as the contract wants: `now` is typed (09:00), not the clock, and the two
bookings are typed rows, not a real timetable. The minutes for the low-code build in §7.1 are my own
estimates written down afterwards, not timed with a clock.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available · `available` · "Room A-101 is available 11:30-12:30." | PASS | `available` · TRUE · "Room A-101 is available 11:30-12:30." (`lowcode_T1.png`) | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable · `overlap` · "10:30-11:30 overlaps the booking 10:00-11:00." | PASS | `overlap` · FALSE · "Overlaps the booking 10:00-11:00." (`lowcode_T2.png`) | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable · `room_blocked` · "Room A-101 is blocked." | PASS | `room_blocked` in B6 | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable · `invalid_time` · "Enter a duration from 1 to 120 minutes, in whole minutes." | PASS | `invalid_time` in B6 | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable · `too_long` · "A booking can last at most 120 minutes." | PASS | `too_long` in B6 | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable · `past_time` · "Choose a start time later than now (09:00)." | PASS | `past_time` in B6 | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available · `available` · "Room A-101 is available 13:00-14:00." | PASS | `available` in B6 | PASS |
| T8 | run T1-T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | after T1-T7 the page still lists exactly B1 10:00-11:00 and B2 14:00-15:00 · `unchanged` | PASS | sheet `Bookings` still exactly B1 10:00-11:00 and B2 14:00-15:00 (`lowcode_bookings.png`) · `unchanged` | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 5 | 30 |
| Implementation | 3 | 15 |
| Debugging | 0 | 10 |
| Testing | 1 | 5 |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 1 |

The one low-code defect: the `.xlsx` export stores the `message` formula in `B8` as
`__xludf.DUMMYFUNCTION(...)` (§5.3, §9.3). B4 accepting formulas is a security finding (§8, §9.3), not counted here.

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | a git diff of the `.ts` files, read line by line (§4.4), plus `npx vitest run` (59 tests) and `npx tsc --noEmit` | by opening the cell and reading the formula; Sheets' version history shows that a cell changed, not a readable diff, and nothing re-runs T1-T8 automatically |
| How it is exported | it is already plain files: `app/` in the repository; `npm run build` gives a static site | File → Download → `.xlsx` / `.csv`; in the `.xlsx` the `B8` formula became `__xludf.DUMMYFUNCTION(...)`, so it does not run outside Google Sheets |
| How it is version-controlled | git commits on `week-12` (baseline, contract, build), reviewed in a pull request | Google's own version history inside the file; the `.xlsx` in `lowcode/` is a binary snapshot that git cannot diff |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Both builds passed 8/8 of T1-T8 with the same reason codes | measured |
| Implementation + debugging of the code build took 3 minutes by clock (18:18 prompt sent, 18:21 answer checked), most of it the assistant's work | measured |
| The sheet took about 25 minutes of implementation + debugging; I wrote that down afterwards, it was not timed | impression |
| The sheet was harder for me, because one wrong row broke every formula reference | impression |
| The code build will be easier to change later, because tests catch a wrong rule | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | how the message is rendered; what a duration of `abc`, `-5`, `<img src=x onerror=alert(1)>` and `=1+1` does | ok | issue | code: `grep "innerHTML\|dangerouslySetInnerHTML" app/src` finds nothing, the message is React text; all three inputs give `invalid_time` (the number field drops letters). Sheet: a cell shows text only; the three strings gave `isAvailable` FALSE in `B7`, but B4 has no data validation and accepted the formula `=1+1` (B4 = 2, B6 `available`) |
| Permissions and public sharing | who can open or edit each build | ok | ok | code: runs on localhost only, not deployed. Sheet: Share dialog says "Restricted" (only me); the bookings sheet is listed under Data → Protect sheets and ranges |
| Secrets | keys or tokens in the source, the sheet, the screenshots | ok | ok | code: no `.env`, no key (checker A2 clean). Sheet: no Apps Script project, no key in any cell; screenshots show only the cells |
| Connector access | which data sources each build connects to | n/a | n/a | neither build connects to anything: the code has no `fetch`/network call (the Week 11 explainer is a local mock); the sheet reads only its own `Bookings` sheet |
| Dependency and platform updates (SCA) | `npm audit` and `npm audit --omit=dev` on `app/`; who patches Google Sheets | issue | n/a | `npm audit`: 5 vulnerabilities (2 moderate, 1 high, 2 critical) in dev tools: tinypool, `@vitest/mocker`, esbuild; not fixed yet. `npm audit --omit=dev`: 0, so none reaches the built page. Sheet: n/a, Google patches the platform and I cannot audit it |
| Safe manual runtime checks (DAST) | the three hostile inputs typed into my own running builds | ok | ok | code page at localhost: no image element was added, no alert. Sheet: the `<img ...>` string stayed text in `B4`, no script ran |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | §6: every T1-T8 verdict PASS on both sides; code also has 26 automated tests for them (59/59 in total) |
| Build and repair time | 3 min | 25 min | §7.1: implementation + debugging, 3 + 0 (clock) against 15 + 10 (my estimate) |
| Customization | any layout, messages, validation, phone layout (`code-narrow.png`) | a grid of cells; no submit button, no layout for phones, the message must fit in a cell formula | `App.tsx` and `index.css` against the `Check` sheet; §5.3 rows 1-2 |
| Security controls | output as React text, validation in code, local only; 5 `npm audit` findings open | sharing "Restricted", bookings sheet protected, no scripts, no connectors; but B4 accepts formulas, and Google patches the platform | §8 rows 1-6 |
| Versioning / portability | git history, line diffs, plain TypeScript that runs anywhere Node runs | version history inside Google; the `.xlsx` export turns the `B8` formula into `__xludf.DUMMYFUNCTION` (1 unresolved defect, §7.2) | §7.3; `lowcode/Smart Campus A-101.xlsx` |
| Ongoing cost | free: open-source stack, runs locally; someone must update dependencies | free personal plan, needs a Google account; Google can change the product or plan terms | §1, §5.1, §8 row 5 |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.

Attached: lab-report.md sections 3, 6, 7 and 8, pasted below.

[here followed sections 3, 6, 7 and 8 of this worksheet word for word, as they stood before 9.4
was written: the contract, the T1-T8 table, the effort tables and the security table]
```

I sent this myself in a new chat on claude.ai (Claude Opus 5.5) and copied the answer back. The
sections are shown as a bracketed note because their `##` headings would break this worksheet.

The answer, unedited:

```text
Comparison of the code-based and low-code room-booking builds
Bottom line

The report backs one claim firmly: both builds return the expected reason code for T1–T8. Several other conclusions go further than the evidence:

Message parity is false. The code build's messages differ from your own contract.
The low-code verdicts for T3–T7 rest on a cell reference that changes from section to section.
The effort figures aren't comparable between the two builds.
The low-code security column says "ok" or "n/a" in exactly the places where the platform creates the biggest risks. Those risks come from its sharing model, its formula entry and the Google account behind it.
1. Internal contradictions to fix first
The cell map changes. §3.3 puts reasonCode in B7, isAvailable in B8 (=B7="available") and message in B9. §6 reads the reason code from B6. §7.2 and §7.3 put the message formula in B8. §8 reads isAvailable from B7. That's at least three layouts. It fits your own note that "one wrong row broke every formula reference", so the sheet may have changed between testing and writing up. As a result, nobody can tell which cell was actually checked for T3–T7.
The bookings sheet is called both protected and editable. §3.2 and §3.3 say the Bookings sheet is protected. §7.2 calls it editable and a security finding. Then §8 marks every row ok and has no row for that finding.
The messages don't match. §3.2 promises "the same two messages" in both builds. The code build's observed text differs from its own contract in T2 ("10:30-11:30 overlaps…"), T4 ("…, in whole minutes.") and T6 ("…(09:00)."). The PASS verdicts compared only the status and reason code.
The timing is described two ways. §7.1 says it was "timed as you went" and gives 15 + 10 minutes for the sheet. §7.4 says those 25 minutes were written down afterwards and not timed.
The review time doesn't fit. §7.3 says the diff was read line by line and 59 tests were run. That would all have to fit inside 3 minutes of implementation and debugging plus 1 minute of testing. Either review time wasn't counted, or the review wasn't line by line.
Defects were counted in different ways. The code build shows 0 defects, despite three messages that break the contract and 5 unfixed advisories. The low-code build shows 1, and its editable bookings sheet was left out on purpose.
2. Assessment by dimension

Correctness. Each test hits only one failure, so the claim that the rules run "in the same order" is untested. Several cases were never tested:

Boundaries: duration 1 and 120 minutes, and start exactly equal to now. The only touching-boundary case is T7, where the booking ends as B2 starts. Nothing tests a booking that starts as B1 ends.
Any overlap with B2, and a request that fully contains a booking. The sheet's SUMPRODUCT returns a count, so it isn't clear how its message names the right booking.
An empty or invalid start or now.
The "end after 24:00" rule, which exists only in the code build.

The low-code T3–T7 evidence shows the reason code only: no isAvailable, no message and no screenshot.

Maintainability. The code build is easier to review because it has a text diff, tests and git history. But nothing shows that its 59 tests cover T1–T8, or that they would catch a wrong rule. The tests were written by the assistant in the same few minutes. The sheet's A1-style references are fragile, and the cell-map drift above already shows it. Nothing reruns its tests. Two cheap fixes exist and weren't considered: named ranges, and a test tab holding T1–T8 inputs, expected values and a computed match column.

Portability. The code is plain files plus a static build. It does depend on the Node toolchain, which brings its own advisories. The sheet doesn't work outside Google:

the .xlsx export breaks the message formula;
a .csv export drops every formula;
the copy in git is a binary that is already wrong.

So the real source exists only inside one Google account.

Cost. The report gives no money figures at all. The time comparison (9 minutes against 60) is skewed in three ways:

The code was written by an AI assistant, and neither the assistant's cost nor the review time is counted.
Part of the low-code time is an estimate made afterwards.
It's one person doing one run, with learning effects.

What the report supports is "faster for this person, with an assistant". It doesn't support "cheaper". Running costs (a Workspace licence on one side, keeping dependencies up to date on the other) aren't discussed.

Security. The low-code build got off lightly in four places:

Using the sheet needs edit rights. A student has to type into B3–B5. "Restricted (only me)" describes a sheet no student can use. Once it is shared with editors, everyone types into the same input cells and overwrites each other, which is also a correctness failure. Editors can change formulas unless those are protected too. The owner, and anyone listed as an exception, can always bypass protection, and Sheets also offers a "warning only" protection mode. The code build keeps each user's input in their own browser.
The real injection risk wasn't tested. HTML doesn't matter in a spreadsheet. Formulas typed into B4 do: B4 has no data validation, since only B5 has a dropdown. A formula there could be IMPORTDATA, IMAGE or HYPERLINK, which reach out to other sites. A .csv export also carries formula injection into Excel.
"n/a" for dependency and platform updates (SCA) is the wrong label. The vendor risk still exists. It is simply accepted and can't be audited. Also, the Google account is now the whole security boundary: its two-step verification, its sessions, and any add-ons with Drive access.
The code-side check didn't reach the place it was meant to test. The number field throws away <img…>, so that string never reached the rendered message. The messages don't include user input anyway. Also, grep innerHTML is case-sensitive, so it misses dangerouslySetInnerHTML.

On the code side, "none reaches the built page" is true for production. But dev-tool advisories matter on the machine where the dev server runs. esbuild, for example, has had an advisory about its dev server answering requests from other websites.

3. Unsupported assumptions
A typed now stands for the real current time. SC1 is only "future" relative to whatever the user types.
Everything happens on the same day, so there are no dates, time zones or bookings that cross midnight.
Matching codes are taken to mean SC5 and SC6 are met, but message text was never checked.
The rule order is assumed to be the same in both builds without being shown.
"Protected" is taken to mean it can't be changed, and "Restricted" today is taken to mean it's secure once in use.
A number field that rejects hostile text is taken to mean the output is safe.
Dev-dependency vulnerabilities are assumed not to matter because they aren't in the bundle.
"Google patches it" is taken to mean the platform needs no assessment.
3 minutes by the clock is taken to mean the code build costs less.
"Tests catch a wrong rule" is asserted, not shown.
A check that never writes anything trivially meets "no booking changed", so T8 shows little about a real system that stores bookings.
4. Risks and the evidence that would settle each one
#	Risk	Build	Observable evidence to verify
1	T3–T7 low-code verdicts read the wrong cell	Low-code	One cell map for the current sheet. A screenshot per test with the formula bar showing the reason-code, isAvailable and message cells
2	Messages differ from the contract	Both	Message text recorded word for word for T1–T8 in both builds and compared against §3.2. Either fix the code or change the contract
3	Boundary and overlap gaps	Both	New tests: 09:00/30 (past_time); 1 and 120 min in a free slot; 11:00/60 (available); 13:30/60 (overlap with B2); 09:30/120 (overlap with B1); 23:30/60; 30.5; empty; 1e2
4	Rule order differs between builds	Both	Inputs with several failures at once (e.g. 08:00, 0 min, blocked) give the same code in both builds
5	Invalid start or now not handled	Both	Empty start; text in B3; a locale-style entry such as 11.30 in the sheet. Record the code and message each build returns
6	Floating-point time comparison in Sheets	Low-code	The formula text shows whether times are rounded to whole minutes. Touching-boundary cases (12:59+1, 13:20+40) return available
7	Students overwrite each other's shared input cells	Low-code	Two of your own accounts editing at the same time: does one result change under the other user?
8	Bookings or formulas can be edited	Low-code	Screenshot of Data → Protect sheets (restrict vs warn, list of exceptions). A second own account, as an editor, tries to edit Bookings!B2 and the formula cells
9	Formula injection	Low-code	Type =1+1 and =HYPERLINK(...) into B4: are they accepted or rejected? Data-validation settings for B4. Open the exported CSV in Excel
10	Sharing drift, and the account as the security boundary	Low-code	Sharing panel settings (who can change permissions; whether viewers can download). Drive activity. Two-step verification status. List of third-party apps with Drive access
11	Export doesn't work elsewhere	Low-code	Name the Sheets-only function behind DUMMYFUNCTION. Run T1–T8 in the exported .xlsx in Excel or LibreOffice
12	Dev-tool vulnerabilities matter on the developer's machine	Code	npm audit --json advisory IDs mapped to the commands actually run. Dev-server bind address (lsof -i showing 127.0.0.1, not 0.0.0.0). After upgrading, 59 tests still pass
13	Rendering check too narrow	Code	grep -rniE "dangerouslySetInnerHTML|innerHTML|outerHTML|insertAdjacentHTML|eval\(" app/src finds nothing. The message-building code shows no user input is placed in the text
14	Tests don't catch a wrong rule	Code	The 59 tests mapped to T1–T8. Mutation check: change < to <= in the overlap rule and <= to < in the past-time rule; the tests must fail
15	const BOOKINGS changed while running	Code	Object.freeze, or a test asserting the array is deeply unchanged after all checks. A grep for push, splice or sort on it (sort changes the array in place)
16	Effort and "contract before build" claims	Both	Git commit times (contract before build). Drive version-history times for the sheet. Timestamps showing how long review took
17	Secrets in history or screenshots	Both	A secrets scan over the whole git history, not just current files (e.g. gitleaks). Screenshots checked for account email or browser chrome. What "checker A2" checks

A fair conclusion from the current evidence: on these eight tests, both builds behave alike at the reason-code level. The code build is easier to inspect, test and move. The sheet's security depends almost entirely on how it is shared and protected, and the report hasn't tested that in the way the sheet would actually be used.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| "nothing shows that its 59 tests cover T1–T8" | I opened `app/src/availability.test.ts`: lines 16-70 hold tests named T1 to T8, one per case of README §3.5 | unsupported |
| "B4 has no data validation, since only B5 has a dropdown. A formula there could be IMPORTDATA, IMAGE or HYPERLINK" | in my sheet, B4 → Data → Data validation: no rule, only B5 has one. I typed `=1+1` into B4: it was accepted, B4 showed 2 and B6 said `available` (a 2-minute booking). I did not try IMPORTDATA or HYPERLINK | confirmed |
| "The bookings sheet is called both protected and editable" | true for the report as it was. I opened Data → Protect sheets and ranges in my sheet: a protected sheet is listed, so the bookings are protected and "editable by any editor" was wrong; the `.xlsx` export simply does not carry the protection. I corrected §5.3, §7.2, §8 and §9.1 | confirmed |

### 9.4 My recommendation

**Recommended:** code-based

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

Code-based. Both builds passed 8/8 of T1-T8 (§6), so correctness does not decide it. The code build
took 3 minutes of implementation and debugging against about 25 for the sheet (§7.1), keeps 59
automated tests that re-run T1-T8 on every change, and lives in git with line diffs (§7.3). The
sheet has one unresolved defect, its `.xlsx` export breaks the `message` formula, and its duration
cell B4 accepts formulas such as `=1+1` with no validation (§9.3). The code build's one security issue, 5 `npm audit`
findings, is in dev tools only: `npm audit --omit=dev` finds 0 (§8).

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the last run of `python tests/check_comparison.py` gave 18 PASS, 0 FAIL, 0 ERROR |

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

During this project, I used AI to help write the code and create formulas for the spreadsheet. However, AI made some mistakes. The table layout was incorrect, so I moved the links from B7 to B6 myself. Opus also said that tests T1–T8 were not covered, but I found them in rows 16–70. I checked T1–T7 in Google Sheets and checked T8 using the Bookings sheet. I also tested the formula =1+1 in cell B4 and checked that the Bookings sheet was protected. This project showed me that AI is helpful, but human checking is still important.
