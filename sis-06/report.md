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

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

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
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
