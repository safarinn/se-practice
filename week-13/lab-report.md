# Week 13 — Lab report

**Name:** Muratov Nurali
**Group:** Monday 16-19:00
**Date:**10.12.2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | 4ccedb2 |
| Stack (language, framework, test runner) | TypeScript, React 18, Vite 5, Vitest 3.2.4 |
| Test command | `npm test` (runs `vitest run`), from `week-13/app` |
| My GitHub username | safarinn |
| My reviewer's GitHub username (reviews my PR) | |
| The classmate whose PR I review (GitHub username) | |
| AI chat for Parts 7–8 (tool) | |
| Its exact model (with its version, or `not displayed`) | |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `npm ci` (Node.js 20+), then `npm run dev` |
| Test command in `app/README.md` | `npm test`, plus `npx tsc --noEmit` for the type check |
| What `app/.gitignore` excludes | `.env` and `.env.*` (secrets), `node_modules/`, `dist/`, `coverage/`, `*.log`, `.DS_Store` |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
week-13/app/.gitignore:2:.env	week-13/app/.env
week-13/app/.gitignore:5:node_modules/	week-13/app/node_modules
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
$ npm test
> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.4 /Users/nuralimuratov/Desktop/SE/se-practice/week-13/app

 ✓ src/booking.test.ts (20 tests) 4ms
 ✓ src/availability.test.ts (26 tests) 4ms
 ✓ src/explain.test.ts (13 tests) 117ms

 Test Files  3 passed (3)
      Tests  59 passed (59)
   Start at  19:42:14
   Duration  478ms (transform 93ms, setup 0ms, collect 132ms, tests 124ms, environment 0ms, prepare 191ms)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #20 | #21 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | For 11:30 and 121 minutes (now 09:00, not blocked) the page shows `too_long` and "A booking can last at most 120 minutes.", without what was entered or what to do | No test pins the 121-minute message; test T5 in app/src/availability.test.ts checks only the code `too_long` |
| Expected behaviour | The reason code stays `too_long`; the message names the limit 120, the entered 121 and what to do (choose 120 or less); no booking decision changes | A test that fails if the reason code or the message for 121 minutes changes |
| Acceptance criteria | AC2 duration is > 0 and <= 120 minutes: 121 is still too_long, 120 still available (C2); AC6 invalid inputs show understandable feedback: the message names 120, 121 and the next step; C1-C7 keep the baseline codes | C3: 11:30, 121 min gives too_long and the message contains 120 and 121; C2: 11:30, 120 min is still available; npm test passes on the branch |
| Owner (assignee) | safarinn | safarinn |
| Labels | enhancement | test |
| Status (board column or open / closed) | Todo on the project board, open | Todo on the project board, open |
| Linked to | #21 (Issue #21 says Related to #20) | Related to #20 |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->

`evidence/issues.png` shows the GitHub project board "@safarinn's untitled project" with three columns. Both issues are in **Todo**: se-practice #20 "Improve feedback for invalid duration > 120" and se-practice #21 "Add a regression test for 121 minutes", each assigned to safarinn. In Progress and Done are empty.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | fix/duration-feedback |
| Created from | week-13 at 4ccedb2 |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| e3ffcb6 | Explain the 120-minute limit for long requests (#20) | #20 |
| 0541df4 | Add C3 regression test for 121 minutes (#21) | #21 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `app/src/availability.ts` | the `too_long` message only (line 55): names the entered minutes, the limit 120 and what to do; the reason code and the rules are untouched | #20 |
| `app/src/availability.test.ts` | new tests "C3: 121 minutes is too_long and says the limit" and "C2: 120 minutes, the limit, is still available" | #21 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | A booking can last at most 120 minutes. |
| After (branch) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | invalid_time: Enter a duration from 1 to 120 minutes, in whole minutes. | invalid_time: Enter a duration from 1 to 120 minutes, in whole minutes. | PASS |
| C2 | 11:30, 120 min (ends 13:30) | `available` | available: Room A-101 is available 11:30-13:30. | available: Room A-101 is available 11:30-13:30. | PASS |
| C3 | 11:30, 121 min | `too_long`, with the new message | too_long: A booking can last at most 120 minutes. | too_long: 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less. | PASS |
| C4 | 10:30, 60 min | `overlap` | overlap: 10:30-11:30 overlaps the booking 10:00-11:00. | overlap: 10:30-11:30 overlaps the booking 10:00-11:00. | PASS |
| C5 | 11:30, 60 min, blocked = yes | `room_blocked` | room_blocked: Room A-101 is blocked. | room_blocked: Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min (ends when B2 starts) | `available` | available: Room A-101 is available 13:00-14:00. | available: Room A-101 is available 13:00-14:00. | PASS |
| C7 | run C1-C6, then look at the bookings | still exactly B1 and B2, `unchanged` | unchanged: B1 10:00-11:00 and B2 14:00-15:00 | unchanged: B1 10:00-11:00 and B2 14:00-15:00 | PASS |

### 5.2 The suite on the branch

The regression test (file and test name):

<!-- e.g. src/request.test.ts, "C3: 121 minutes is too_long and says the limit". Write below this line -->

`app/src/availability.test.ts`, test "C3: 121 minutes is too_long and says the limit" (it checks the code `too_long`, the exact new message, and that it contains 120 and 121), plus "C2: 120 minutes, the limit, is still available". On the old message the C3 test failed (`Expected: "121 minutes is too long: ..."`, `Received: "A booking can last at most 120 minutes."`); after the change it passes.

The test command and its **real** output on the branch:

```text
$ npm test
> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.4 /Users/nuralimuratov/Desktop/SE/se-practice/week-13/app

 ✓ src/booking.test.ts (20 tests) 3ms
 ✓ src/availability.test.ts (28 tests) 3ms
 ✓ src/explain.test.ts (13 tests) 118ms

 Test Files  3 passed (3)
      Tests  61 passed (61)
   Start at  19:49:12
   Duration  419ms (transform 93ms, setup 0ms, collect 134ms, tests 124ms, environment 0ms, prepare 165ms)
```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->

`evidence/before.png`: the page on the baseline 4ccedb2 with now 09:00, start 11:30, 121 minutes, not blocked: Unavailable, `too_long`, "A booking can last at most 120 minutes." `evidence/after.png`: the same request on `fix/duration-feedback`: still Unavailable and `too_long`, now "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less." The bookings list shows B1 and B2 in both.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | |
| Base ← compare | |
| Title | |
| Issues linked | |

The description as it stands on GitHub, pasted:

```text
(paste here)
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- The reviewer's justification, as written on the PR. Write below this line -->

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- My justification, as I wrote it on the PR. Write below this line -->

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |
| | | | | | |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | |
| Allowed files | |
| Allowed commands | |
| Runtime limit | |
| Sandbox | |
| Forbidden | |
| Must return | |
| Human approval | |
| Rollback | |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | | |
| Diff is focused; no secrets or unrelated changes | | |
| Required tests pass and evidence is visible | | |
| Reviewer questions are answered | | |
| Human reviewer approves before merge | | |

**Decision:** MERGED / NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) | |
| Blocker and next step (if NO MERGE) | |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
(paste here)
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | |
| Branch | |
| Commit IDs | |
| Pull request | |
| Reviewer | |
| Test result | |
| Final merge status | |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->
