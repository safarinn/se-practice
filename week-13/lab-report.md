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
| My reviewer's GitHub username (reviews my PR) | a-naimankhan |
| The classmate whose PR I review (GitHub username) | SultanbekulyYelnur |
| AI chat for Parts 7–8 (tool) | claude.ai (web chat) |
| Its exact model (with its version, or `not displayed`) | Claude Opus 5.5 |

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
| 518b251 | Use the validated duration in the 120-minute message (#20) | #20 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `app/src/availability.ts` | the `too_long` message only (line 55): names the entered minutes (`valid.durationMinutes`, after the review; first `end - start`), the limit 120 and what to do; the reason code and the rules are untouched | #20 |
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
$ npm test   (on 518b251, after the review change)
> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.4 /Users/nuralimuratov/Desktop/SE/se-practice/week-13/app

 ✓ src/booking.test.ts (20 tests) 3ms
 ✓ src/availability.test.ts (28 tests) 4ms
 ✓ src/explain.test.ts (13 tests) 116ms

 Test Files  3 passed (3)
      Tests  61 passed (61)
   Start at  12:50:25
   Duration  422ms (transform 87ms, setup 0ms, collect 124ms, tests 122ms, environment 0ms, prepare 147ms)
```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->

`evidence/before.png`: the page on the baseline 4ccedb2 with now 09:00, start 11:30, 121 minutes, not blocked: Unavailable, `too_long`, "A booking can last at most 120 minutes." `evidence/after.png`: the same request on `fix/duration-feedback`: still Unavailable and `too_long`, now "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less." The bookings list shows B1 and B2 in both.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/safarinn/se-practice/pull/23 |
| Base ← compare | week-13 ← fix/duration-feedback |
| Title | Explain the 120-minute limit for long requests |
| Issues linked | #20, #21 |

The description as it stands on GitHub, pasted:

```text
## Problem

For a 121-minute request (11:30, now 09:00, not blocked) the page said only "A booking can last at most 120 minutes." It did not say what was entered or what to do (#20). No test pinned that message (#21).

Closes the work of #20 and #21 (they are closed by hand after the merge, because the base is week-13, not main).

## Changed files

- `week-13/app/src/availability.ts`: only the `too_long` message (line 55). It now names the entered minutes, the limit 120 and what to do: "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less." The reason code, the rule order and the bookings B1/B2 are unchanged. (#20)
- `week-13/app/src/availability.test.ts`: new tests "C3: 121 minutes is too_long and says the limit" and "C2: 120 minutes, the limit, is still available". (#21)

## Test evidence

- `npm test` on the branch: 3 test files, 61 passed (59 on the baseline 4ccedb2 + the 2 new tests). `npx tsc --noEmit`: no errors.
- The C3 test failed on the old message (Received: "A booking can last at most 120 minutes.") and passes after the change.
- C1-C7 on the baseline and on the branch: the same reason codes (invalid_time, available, too_long, overlap, room_blocked, available, bookings unchanged); only C3's message changed. 7/7 PASS.
- Screenshots: before.png and after.png below.

## Risks

- Low. Only one message string changed; no booking decision, rule order or data.
- The message uses the computed duration (`end - start`), which equals the entered minutes for every request that reaches `too_long`.
- Test T5 still checks only `/120 minutes/`; the new C3 test pins the full text, so a later rewording must update C3.
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | a-naimankhan |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | C2 всё ещё available при 120? (Is C2 still available at 120?) | yes 120 is still available. the rule end-start > 120 strictly graeter so 120 is not too_long. I added a separate test in  availability.test.ts:56-58. it passes 61/61 and C2 is still available both before and after the change. | no: C2 was already correct and already had its own test |
| 2 | почему end - start, а не durationMinutes (Why end - start and not durationMinutes?) | They are always equal , because validation.ts:52 computes end = start + duration. But validateInput already returns durationMinutes, so computing it again was unnecessary | yes: commit 518b251 "Use the validated duration in the 120-minute message (#20)" uses valid.durationMinutes; the message text is the same, 61/61 pass, C1-C7 unchanged |

**Decision:** approve

<!-- The reviewer's justification, as written on the PR. Write below this line -->

a-naimankhan, review state APPROVED on PR #23, 11 Dec 2026 09:11 UTC: "Approved: the reason codes remain unchanged, the new message refers to 120 and 121, and end - start has been replaced as requested."

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | https://github.com/SultanbekulyYelnur/smart-campus/pull/3 |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | Is 20:00–22:00 (exactly 120 minutes) still available? I don't see a test for it. | "20:00–22:00 (exactly 120 min): the booking is still accepted." All tests pass locally (npm test). | no: He replied that he added the three tests, but PR #3 has no commit after my review (the last is 2fad083, 3 Dec). The tests were already in src/regression.test.ts with other times: 10:00-10:00 (0 min), 13:00-15:00 (120), 13:00-15:01 (121), 11:00-10:00 (reversed). My "I don't see a test" was wrong: the 120-minute test exists |
| 2 | Please add separate tests for 20:00–20:00 (should say "greater than 0") and 22:00–20:00 (should keep "start must be before end"). (Posted in the same line comment as #1, on docs/issues/ISSUE-1.md line 1.) | "20:00–20:00 (0 min): rejected with 'Duration must be greater than 0 minutes'. 22:00–20:00 (reversed): still rejected with 'start must be before end', not the new 0-minute message." | no: no new commit; the 0-minute and reversed tests were already there and separate, so the request was already met |

**Decision:** approve

<!-- My justification, as I wrote it on the PR. Write below this line -->

safarinn, review state APPROVED on PR #3, 11 Dec 2026 14:06 UTC: "Tests for 0, 120, 121 minutes and the reversed interval are already in regression.test.ts and match the issue."

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.

[attached below the prompt, pasted in full: week-13/evidence/fix.diff, 2 files, 36 lines, as committed on week-13]
```

The answer, unedited:

```text
I reviewed only the diff you pasted. I didn't open the repo or run the tests, and I changed nothing. Line numbers are for the new version of each file.
Security reviewer
No high or medium findings. The new message only adds a number, so it can't inject markup even if the UI renders it as HTML.

* Low: `week-13/app/src/availability.ts:55`. The message repeats back a value that comes from user input (`end - start`). The diff doesn't show whether the duration is checked to be a whole, positive number. If it isn't, a value like `120.5` would produce "120.5 minutes is too long". `NaN` won't reach this branch, because `NaN > 120` is false, but it may slip through as "available" somewhere else. This is a check on input validation, not an exploit.

Performance reviewer
No findings. The change adds one subtraction, and only on the error path. It adds no new loops, allocations or I/O, and nothing slows down.
Test reviewer

* Medium: `availability.ts:55` is only tested with 121 (`availability.test.ts:48–54`). The message now uses a calculated value, `end - start`, but there's only one test input. One value can't tell a correct calculation from a hard-coded one or a wrong unit. If `start` and `end` are `Date`s or milliseconds rather than minutes, the message would be wrong by a large factor. If `end` is ever clamped or wrapped (for example at closing time or midnight), the number could be wrong or negative. Suggested fix: add a second case, such as 180 minutes. Also add one where `start + duration` passes midnight or closing time, which pins down both the number and which reason code wins.
* Medium: code smell, `availability.ts:55`. The duration is worked out again as `end - start` instead of using the duration the caller passed in. The tests can't show that these two values always match. Using the input's duration directly removes the risk; otherwise, add a test for it.
* Low: `availability.test.ts:52–53`. The two `toContain('120')` and `toContain('121')` checks add nothing. The `toBe` on line 51 already asserts the exact string, so they can never fail on their own. Remove them, or replace `toBe` with them if you meant to make the test less brittle.
* Low: `availability.test.ts:48` repeats the existing T5 test (line ~43, also `11:30`, 121 min). Both cover the same input. Merge them, or change T5 to use a different duration so it checks the calculation as well.
* Low: `availability.test.ts:56–58`. The boundary test for C2 (exactly 120 minutes) is good. Its time is fixed at `11:30`, so it depends on the existing mocked "now" being before 11:30. If the clock setup changes, this test fails with `past_time` and the failure won't point to the real cause. Worth checking that the clock mock is set explicitly for this file.
* Low (nit): The C3 test comes before C2 in the file. Ordering them C2 then C3 would read more easily.

Overall: safe to merge from a security and performance point of view. Before merging, I'd add one more duration test (and ideally one that crosses midnight or closing time) to lock down the `end - start` calculation.
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | a non-whole duration like 120.5 could reach the message as "120.5 minutes is too long" | app/src/availability.ts:55 | low | unsupported | app/src/validation.ts line 51 rejects non-whole numbers (`Number.isInteger`), so 120.5 never reaches too_long |
| performance | no slowdown: one subtraction, only on the too_long error path, no new loops or I/O | app/src/availability.ts:55 | low | confirmed | in fix.diff one changed line in availability.ts, no loops |
| tests | the C2 boundary test depends on a mocked "now" and would fail with past_time if the clock setup changed | app/src/availability.test.ts:56 | low | unsupported | there is no mock: app/src/availability.test.ts lines 10-12 pass now: '09:00' straight into the function |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Project files (week-13/app): index.html, package.json, package-lock.json, tsconfig.json, vite.config.ts, AGENTS.md, README.md, .gitignore, src/main.tsx, src/App.tsx, src/validation.ts, src/booking.ts, src/booking.test.ts, src/availability.ts, src/availability.test.ts, src/campusData.ts, src/explain.ts, src/explain.test.ts, src/index.css.
Test command: npm test (vitest run), run from week-13/app. The issue is #21 "Add a regression test for 121 minutes".
```

The answer, unedited (one change of form only: the answer's own markdown code fence is written as [code block start] / [code block end], because a nested fence would end this block early):

```text
Here's a task brief you can paste into the background agent. Wording that depends on your code is left for the agent to confirm from the repo, so the brief doesn't guess at it.
markdown

[code block start: markdown]
# Task: Regression test for a 121-minute booking (issue #21)

## Goal
Add a regression test for issue #21, "Add a regression test for 121 minutes", in `week-13/app`.
Work out what the app should do with a 121-minute duration, using the code, README.md,
AGENTS.md and existing tests. Then pin that behaviour down with a focused test.
The deliverable is a test. Do not redesign anything.

## Scope and boundaries
- **Branch:** create `test/issue-21-121-minutes` from the current default branch. Work only on that branch.
  Do not touch `main` or any other branch.
- **Directory:** work only in `week-13/app`. Follow AGENTS.md wherever it is stricter than this brief.
- **Allowed actions:**
  - Read any file in the repo.
  - Make focused edits, normally in one test file (most likely `src/booking.test.ts`
    or `src/availability.test.ts`, whichever already covers duration validation).
  - Run local commands: `npm test`, `npx vitest run <file>`, `npx tsc --noEmit`, plus local git
    commands (`status`, `diff`, `log`, `checkout -b`, `add`, `commit`).
  - Run `npm ci` only if `node_modules` is missing, and only from the existing lockfile.
- **Production code:** do not change it by default. If the new test shows a real bug, you may make
  the smallest fix needed in `src/validation.ts` / `src/booking.ts` / `src/availability.ts`.
  Explain the fix in the PR description and keep it in its own commit.
- **Test data:** fictional only. Reuse existing fixtures from `src/campusData.ts`, or add clearly
  invented values inline in the test (e.g. "Test Room A", "student-0001"). No real names, emails,
  IDs or production data.
- **Timebox:** stop after 45 minutes of work or 10 test runs, whichever comes first.
  Report wherever you have got to.

## Not allowed
- Pushing, opening or merging a PR, or changing any remote state
- Deploying, building for release, or running anything that touches a network service
- Adding, removing or upgrading dependencies, or editing `package.json`, `package-lock.json`,
  `tsconfig.json` or `vite.config.ts`
- Changing or deleting existing tests, or skipping them (`.skip`, `.only`)
- Reformatting or refactoring unrelated code
- Reading or using secrets, env files or credentials

## Stop and report instead of guessing
- The expected result for 121 minutes is ambiguous or contradicts itself in code, docs or tests
  (for example, the code allows it but the README says 120 is the maximum).
- A fix would need anything other than a small change to a single function.
- `npm test` fails on the untouched branch before you make any changes. Record that baseline
  and stop.

## Steps
1. Read AGENTS.md and README.md. Find where booking duration is validated and what limit applies.
2. Run `npm test` on the clean branch and save the baseline output.
3. Write the test. Cover 121 minutes and its neighbours (e.g. 119/120/121, or whatever boundary
   the code defines), and assert the exact outcome: result, error code or message.
4. Run the new test file, then the full `npm test`. Run `npx tsc --noEmit`.
5. Commit with a message referencing #21. Commit locally only.

## Return
1. **Unified diff** of every change (`git diff main...HEAD`)
2. **Test output:** the baseline run, plus the final full `npm test` run, unedited
3. **PR description draft:**
   - Title, e.g. `test: add regression test for 121-minute booking (#21)`
   - Summary: what behaviour is now covered and why 121 matters (the boundary it sits on)
   - Changes: files and tests added; any production fix, flagged separately with the reason
   - How to verify: `cd week-13/app && npm test`
   - Risks / open questions: anything ambiguous you found
   - `Closes #21`
   - A line stating: **"Requires human review and approval before merge. Not deployed."**
4. **Notes:** any stop condition you hit, and anything you chose not to do

A human will review the diff, push the branch, open the PR and decide on the merge.
[code block end]

Choices I made that you may want to change:

* Timebox: the brief gives the agent 45 minutes or 10 test runs. I picked that because the task is small.
* No push: the agent doesn't push the branch. You push it and open the PR. If you'd rather it opened a draft PR, change the first "Not allowed" bullet to "may push the branch and open a draft PR; must not mark it ready or merge."
* Production code: the agent may make a minimal fix to app code, but only if the test turns up a real bug. If you want a test-only change, say "stop and report" for that case instead.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | #21 "Add a regression test for 121 minutes": a test that fails if 11:30 + 121 min stops being `too_long` or its message stops naming 120 and 121, and that keeps C2 (120 min) `available` |
| Allowed files | edit only `week-13/app/src/availability.test.ts`; read `week-13/app/src/availability.ts`, `src/validation.ts`, `src/booking.ts`, `src/campusData.ts`, `README.md`, `AGENTS.md`. No production code edits: if the test shows a bug, stop and report |
| Allowed commands | `npm ci` (lockfile only), `npm test`, `npx vitest run src/availability.test.ts`, `npx tsc --noEmit`, `git status/diff/log/checkout -b/add/commit`, and `git push origin test/issue-21-121-minutes` for that one branch only |
| Runtime limit | 45 minutes or 10 test runs, whichever comes first; then stop and report where it got to |
| Sandbox | a fresh clone in an isolated container, branch `test/issue-21-121-minutes` created from `week-13` (not the default branch `main`, which has no week-13/app); fictional data from campusData.ts only; no network except the npm registry for `npm ci`; no .env or credentials mounted |
| Forbidden | secrets, tokens and .env files; production access; deployment or release builds; a direct push or merge into `main` or `week-13`; adding, removing or upgrading dependencies; editing, deleting or skipping existing tests; changing production code |
| Must return | the pushed branch `test/issue-21-121-minutes`; `git diff week-13...HEAD`; the baseline and final `npm test` and `npx tsc --noEmit` output, unedited; a draft pull request into `week-13` with a reviewable description (Related to #21, "Requires human review and approval before merge. Not deployed.") |
| Human approval | safarinn reads the diff and the test logs, a classmate reviewer approves the draft PR on GitHub; only then does safarinn mark it ready and merge it into week-13 |
| Rollback | not merged: close the draft PR and delete the branch; merged: `git revert` the merge commit on week-13 through a new PR. Nothing is deployed, so there is no production rollback |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | #20 and #21 each state the input, the expected and the actual result (evidence/issues.png); the PR #23 description says "Fixes #20, fixes #21" and every commit names its issue (e3ffcb6 #20, 0541df4 #21, 518b251 #20) |
| Diff is focused; no secrets or unrelated changes | yes | PR #23 Files changed: 2 files, +13 / -1, only app/src/availability.ts (the too_long message) and app/src/availability.test.ts; no keys, no .env, no node_modules (evidence/fix.diff) |
| Required tests pass and evidence is visible | yes | npm test 61 passed on the branch (59 baseline + 2 new), the C3 test failed before the fix; C1-C7 7/7 PASS; before.png and after.png in the PR and in evidence/ |
| Reviewer questions are answered | yes | both of a-naimankhan's comments answered on the PR (§7.1); comment 2 led to commit 518b251 |
| Human reviewer approves before merge | yes | a-naimankhan, APPROVED, 11 Dec 2026 09:11 UTC, after the last commit 518b251 (evidence/pr-approval.png) |

**Decision:** MERGED

| | |
| --- | --- |
| Merge commit (if merged) | d20530b "Merge pull request #23 from safarinn/fix/duration-feedback", 11 Dec 2026 14:12 UTC, into week-13; #20 and #21 closed by hand with "Fixed in #23" |
| Blocker and next step (if NO MERGE) | none: all five gates were yes before the merge |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
*   d20530b Merge pull request #23 from safarinn/fix/duration-feedback
|\  
| * 518b251 Use the validated duration in the 120-minute message (#20)
| * 0541df4 Add C3 regression test for 121 minutes (#21)
| * e3ffcb6 Explain the 120-minute limit for long requests (#20)
* | 8171e80 week-13: submission facts, PR review screenshot
* | 46e9370 week-13: review fix 518b251, answers to a-naimankhan, fix.diff updated
* | 37b8ea8 week-13: AI review classified, agent task spec, AI_USAGE
* | 22d7c07 week-13: issues #20 #21, C1-C7 before and after, fix.diff
|/  
* 4ccedb2 week-13: baseline with README and .gitignore
* 0294715 week-02: fix analyze_marks indentation in prompts
* 653ea7b week-02: test results, scoring and conclusion
* 0a5860f week-02: prompts C and D, outputs captured
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #20 (the message), #21 (the regression test) |
| Branch | fix/duration-feedback, created from week-13 at 4ccedb2 |
| Commit IDs | e3ffcb6 (#20), 0541df4 (#21), 518b251 (#20, after the review) |
| Pull request | #23 https://github.com/safarinn/se-practice/pull/23, fix/duration-feedback into week-13 |
| Reviewer | a-naimankhan |
| Test result | npm test 61 passed (59 on the baseline + 2 new); C1-C7 7/7 PASS, reason codes unchanged |
| Final merge status | MERGED: PR #23 merged into week-13 as d20530b after a-naimankhan's approval; issues #20 and #21 closed |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the last run is clean: 21 PASS, 0 FAIL, 0 ERROR |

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

My reviewer a-naimankhan asked why the too_long message used end - start and not durationMinutes (comment 2). That made me see that validateInput already returns durationMinutes, so computing it again was unnecessary, and I changed it in commit 518b251 for #20. Without the review, the extra calculation would have stayed in week-13. The AI test reviewer claimed that the C2 test depends on a mocked time (finding 5). I marked it unsupported: there is no mock, now is passed straight into the function. So an AI finding has to be checked, not trusted. When I reviewed SultanbekulyYelnur's PR #3, the author answered that he had added the tests, but there was no new commit: the tests were already there. An answer to a review has to be compared with the code.
