# SIS #05 — Report

**Name:** Muratov Nurali
**Group:** Monday 16-19:00
**Date:** 06.12.2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Smart Campus Room Availability: a web page that says whether fictional Room A-101 is free for a start time and a duration, with a reason code |
| Language and stack | TypeScript, React 18, Vite 5, Vitest 3.2.4 |
| Where it comes from (my own / Smart Campus / other: say what) | Smart Campus: the app as it stands at the end of my Week 12 branch (`week-12/app`, commit `92f56fd`); everything in this report is new work about the code as it is now |
| Baseline commit — the project brought in unchanged (§3 of the README) | `506aa41` |
| Assistant (tool) | Claude Code (desktop app) for the project work; claude.ai (chat) for the read-only risk review |
| Exact model (with its version, or `not displayed`) | Claude Opus 5.5 (`claude-opus-5-5`) |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | my computer (macOS, Node 25.6.1, npm) |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/index.html` loads `project/src/main.tsx`, which renders `App` from `project/src/App.tsx` |
| Modules | `src/App.tsx`: the form and the result display · `src/availability.ts`: `checkAvailability()` returns `{isAvailable, reasonCode, message}` · `src/validation.ts`: `validateInput()`, `parseTime()`, `parseDuration()` (rule 1) · `src/booking.ts`: `availabilityReason()` (rules 2-6), `canBook()`, `toRequest()` · `src/campusData.ts`: the fixed bookings B1, B2 · `src/explain.ts`: the optional "Explain availability" feature with a mock adapter, timeout and fallback text · `src/index.css`: styles |
| Dependencies (and where they are declared) | `project/package.json`: react, react-dom; dev: vite, @vitejs/plugin-react, typescript, vitest, @types/react, @types/react-dom; exact versions locked in `project/package-lock.json` |
| Tests | `src/booking.test.ts` (20), `src/availability.test.ts` (26), `src/explain.test.ts` (13), run by Vitest |
| Build / run scripts | `package.json` scripts: `dev` (vite), `build` (`tsc && vite build`), `preview`, `test` (`vitest run`) |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `npm test` (`vitest run`) | test | yes | pass | 3 files, 59 tests passed (§2.3) |
| `npx tsc --noEmit` | type | yes | pass | printed nothing, exit code 0 |
| `npx eslint .` | lint | no | missing | no ESLint in `package.json` and no config file; `npx` only offered to download eslint 10.16.0, so I stopped it |
| `npm run build` | build | yes | pass | `tsc && vite build`: `dist/index.html`, one CSS and one JS file (150.99 kB), "built in 349ms" |
| `npm run dev` | run | yes | pass | Vite dev server; the page loads and checks a request |
| `npm audit` | test | yes | fail | "5 vulnerabilities (2 moderate, 1 high, 2 critical)" in tinypool, `@vitest/mocker`, esbuild; `npm audit --omit=dev`: "found 0 vulnerabilities" |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
$ cd sis-05/project && npx vitest run
 RUN  v3.2.4 /Users/nuralimuratov/Desktop/SE/se-practice/sis-05/project

 ✓ src/booking.test.ts (20 tests) 3ms
 ✓ src/availability.test.ts (26 tests) 3ms
 ✓ src/explain.test.ts (13 tests) 116ms

 Test Files  3 passed (3)
      Tests  59 passed (59)
   Start at  12:40:25
   Duration  446ms (transform 97ms, setup 0ms, collect 137ms, tests 122ms, environment 0ms, prepare 194ms)
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | No linter is configured in the project | `npx eslint .`: no ESLint in `project/package.json` and no config; npx only offered to download it | fact |
| 2 | The explanation text for `invalid_time` still says "the end must be after the start", but the page has no end field any more | `project/src/explain.ts` line 105 | fact |
| 3 | `toRequest()` and `canBook()` are used only by the tests, not by the page (dead code) | `project/src/booking.ts` lines 26 and 40; `grep -rn "toRequest\|canBook" src` finds them only in `booking.ts` and `booking.test.ts` | fact |
| 4 | There is no test for `App.tsx`; if the screen breaks, the tests will not notice | `project/src/` has no `App.test.tsx`; not shown that a broken screen would pass the tests | assumption |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | The rules run in the fixed order and return one of the six reason codes: invalid_time, past_time, too_long, room_blocked, overlap, available | `npm test`: `src/availability.test.ts` (T1-T8 and the rule-order tests) and `src/booking.test.ts` pass |
| AC2 | A booking that only touches another one is not an overlap (13:00 for 60 min is `available`) | `npm test`: test `T7` in `src/availability.test.ts` |
| AC3 | A check never changes the bookings: after any number of checks they are exactly B1 10:00-11:00 and B2 14:00-15:00 | `npm test`: test `T8` in `src/availability.test.ts` |
| AC4 | The project type-checks and builds | `npx tsc --noEmit` prints nothing; `npm run build` ends with "built in" |
| AC5 | The page shows the decision, the reason code and the message as plain text | `npm run dev`, check 11:30 / 60 min: "Available", `reasonCode available`; `grep -rn "innerHTML" src` finds nothing |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | improved: the baseline file (Week 10-11) named only `booking.test.ts`, listed the old start/end criteria, allowed "Add packages when a task needs them" and "Edit any file", and had no conventions or forbidden-actions section. Rewritten with the seven topics (diff from `506aa41`) |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | not sure, I pasted it: Claude Code loads `CLAUDE.md` by itself, and I am not sure it loads `AGENTS.md`, so it read the file in the session; for the claude.ai review I pasted the whole file into the prompt (§5.1) |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` (what the page does, the six reason codes, fictional data only) |
| Architecture | `## Architecture` (a table: each file in `src/` and its responsibility) |
| Setup | `## Setup` (`npm ci`, `npm run dev`, Node 20+) |
| Safe commands | `## Safe commands` (`npm test`, `npx tsc --noEmit`, `npm run build`, `npm run dev`, `npm audit`; all exist; "no linter configured") |
| Coding conventions | `## Coding conventions` (strict TypeScript, three layers apart, fixed rule order, no `innerHTML`, fictional data) |
| Test expectations | `## Test expectations` (tests, type check and build pass; a failing test first, named by risk ID; never skip or weaken a test; real output only) |
| Forbidden actions | `## Forbidden actions` (never commit secrets, never deploy, never run destructive commands, never change dependencies without review; no login/database; no merge or push) |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->

Duplicated conditionals on the reason code. At the baseline, what each of the six codes means is
written twice: a `switch (reasonCode)` with six message cases in `project/src/availability.ts`
lines 49-68, and a separate `REASON_TEXT` table in `project/src/explain.ts` lines 104-111. A change to
a rule or its wording must be made in both places, and nothing forces it: the two have already
drifted (`invalid_time` on the page is about the duration; in `explain.ts` it still talks about an
end time the page no longer has, weakness 2 in §2.4).

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->

Strategy, in its table form: one entry per reason code, each holding how to phrase that code
(`message(context)` for the page and `because` for the explanation), in a new module
`src/reasons.ts`. `availability.ts` replaces its `switch` with `REASONS[reasonCode].message(...)`
and `explain.ts` replaces `REASON_TEXT` with `REASONS[code].because`. It makes the code shorter, not
longer, and a reworded or added reason becomes a one-file change. A class hierarchy or an Adapter
would add files without solving more of this problem.

### 4.3 My decision, before and after

**Decision:** applied

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->

Why (my decision): the texts in two places have already diverged.

```text
before                                         after
availability.ts                                reasons.ts   (new, 50 lines)
  checkAvailability()                            REASONS: Record<ReasonCode, { message(c), because }>
    switch (reasonCode)  6 cases, 6 messages   availability.ts
explain.ts                                       checkAvailability() -> REASONS[code].message({...})
  REASON_TEXT  6 entries                       explain.ts
  fallbackExplanation() -> REASON_TEXT[code]     fallbackExplanation(), mockAdapter -> REASONS[code].because
  mockAdapter           -> REASON_TEXT[code]
```

`git diff --stat`: `availability.ts` 30 lines changed (-20 net), `explain.ts` 16 (-12 net), plus
`reasons.ts`. Every message and explanation text is word for word the same as before, so this
refactoring changes no behaviour; the outdated `invalid_time` wording is carried over unchanged and
left for the risk work (§5-§8).

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
$ npx tsc --noEmit
(no output, exit code 0)
$ npx vitest run
 RUN  v3.2.4 /Users/nuralimuratov/Desktop/SE/se-practice/sis-05/project

 ✓ src/booking.test.ts (20 tests) 3ms
 ✓ src/availability.test.ts (26 tests) 4ms
 ✓ src/explain.test.ts (13 tests) 117ms

 Test Files  3 passed (3)
      Tests  59 passed (59)
   Start at  12:51:29
   Duration  504ms (transform 165ms, setup 0ms, collect 215ms, tests 124ms, environment 0ms, prepare 268ms)
$ npm run build
✓ built in 316ms
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

I used a new chat on claude.ai (Claude Opus 5.5). A chat has no access to my computer or the
repository, so it could not modify any file; it only saw what I pasted. I pasted my prompt, then
`AGENTS.md`, `README.md`, `package.json`, every file in `src/` (code and tests), and the real output
of `npm test`, `npm audit` (filtered to the package, severity and advisory lines) and
`npm audit --omit=dev`. Before and after the review `git status` showed no change in `sis-05/`
(working tree clean at `2815e81`).

What you sent, exactly:

```text
find risks in the project by these categories: correctness, maintainability, security, dependency, agent operations and do not modify any file  and do not invent test results

Attached: the project files (Smart Campus Room Availability, React + TypeScript + Vite + Vitest), the real output of npm test and npm audit.

[here followed, each under a "===== FILE: <path> =====" line: AGENTS.md, README.md, package.json,
src/main.tsx, App.tsx, validation.ts, booking.ts, availability.ts, reasons.ts, campusData.ts,
explain.ts, booking.test.ts, availability.test.ts, explain.test.ts; then the outputs of npm test,
npm audit and npm audit --omit=dev]
```

The answer, pasted unedited:

```text
I read every file and both command outputs. I changed no files and ran nothing. Where I mention test or audit results, they come from the output you pasted.
What I checked: the per-file counts in your `npm test` output match the tests in the source: 20 in booking, 26 in availability and 13 in explain, 59 in total. Passing tests don't rule out the risks below, and some of them sit exactly where the tests don't look.
Correctness
C1 – Medium. The explanation check throws out correct "unavailable" wording. In `explain.ts` → `validateOutput`, the pattern that looks for positive words finds "available" inside "not available", "free" inside "not free" and "bookable" inside "not bookable". Any of these makes the check `POSITIVE_RE.test(...) !== input.isAvailable` fail. So for an unavailable result, only the exact word "unavailable" gets through, and everything else quietly falls back to the canned text. The mock always says "is unavailable", so no test catches this. It fails safe, but a real model would mostly end up on the fallback.
C2 – Medium. An old explanation can appear under a new result (`App.tsx`). `explain()` waits for the adapter, but the "Check availability" button stays enabled meanwhile. If you run a new check before the old explanation arrives, the new check clears the explanation, then the old one lands under the new result. Also, if you edit the form after a check, the old result stays on screen with no sign that it's out of date. The mock answers instantly, so you're unlikely to hit this today. A real adapter with the 3-second timeout would.
C3 – Medium. Rule 1 (`invalid_time`) is defined in two places. One is `validation.ts` → `validateInput`, the other is the first line of `availabilityReason` in `booking.ts`. They agree for every input that reaches them today, but they are separate rules that can drift apart. For example, `booking.ts` doesn't check for whole minutes. Also, `REASONS.invalid_time.message` ("Enter a duration from 1 to 120 minutes…") can't be reached through `checkAvailability`. It would also be the wrong message for the cases `booking.ts` actually flags, such as a reversed or out-of-day interval.
C4 – Low. Some wrong input gets a misleading message. A very large duration, such as 100000, gets "The booking must end by 24:00" when the real problem is the duration.
C5 – Low. The page trusts values the user types. "Current time (now)" defaults to a fixed 09:00 and the user can edit it. "Room blocked" is also chosen by the user. That keeps results repeatable, which fits a fictional demo. But the page will call a slot "Available" when it has already passed in real time, so this matters if the code is ever reused.
C6 – Medium. Tests have gaps.

* Test V1 says the timeout timer is cleaned up, but nothing checks it. It waits 60 ms and asserts nothing about the timer, so it would still pass if the timer leaked.
* `App.tsx` has no tests at all: no jsdom and no component tests. The path from the duration field through `parseDuration` and `checkAvailability`, and the logic that leaves `explainInput` empty, are untested.
* E8 checks elapsed real time (under 1000 ms), so it could fail on a slow CI machine.
* No coverage is measured.

Maintainability
M1. The overlap rule exists twice. `availability.ts` repeats the comparison `start < b.end && end > b.start` from `booking.ts` to find which booking was hit. If one copy changes and the other doesn't, the message can name the wrong booking.
M2. Limits are hard-coded. `booking.ts` uses `120` and `1440` directly instead of `MAX_DURATION_MINUTES` and `DAY_END`. The number 120 is also written out in `REASONS.too_long.because` and in `SYSTEM_INSTRUCTION`. Changing the constant would make the rules and the messages disagree.
M3. There is dead code. `toRequest`, `toMinutes` and `FormTimes` in `booking.ts` serve an "Ends at 24:00" checkbox that doesn't exist in the page. `toMinutes` doesn't validate its input, so `""` becomes NaN. Test R2 keeps this dead code alive.
M4. Comments cite sections that don't exist. They point to README §3.1–§3.5, "README Part 5", "lab-report §5.4" and "Week 10-11". The README you sent has none of these, so the spec behind the AC, SC and F IDs isn't in the project.
M5. Two exported functions are both named `validateInput`. One is in `validation.ts`, the other in `explain.ts`, and they take different inputs and return different shapes. It's easy to import the wrong one.
M6. Some comments are out of date.

* `explain.ts` says `isAvailable` comes "from canBook", but the page gets it from `checkAvailability`.
* The doc comment on `availabilityReason` says it uses the "same rules and order as canBook", which points back at itself.
* `explain.ts` has an `eslint-disable` comment, but no linter is configured.

M7. Test IDs clash. booking.test has T01–T14 and availability.test has T1–T8. explain.test has E1–E9 and availability.test has E-past, E-120 and so on. AGENTS.md asks for tests to be named after risk IDs, which becomes ambiguous.
M8. Possible broken characters (please check). The paste shows `‚Äî`, `‚Ä¶`, `‚Äì` and `¬ß`, which is UTF-8 text misread in a different encoding. If the source files really contain these, the page would show "Explaining‚Ä¶" and "10:00‚Äì11:00". It may only be a side effect of how the paste was made, so I can't tell from here.
M9. Some claims can't be checked from what you sent. `tsconfig.json`, `vite.config.ts`, `index.html`, `index.css` and `package-lock.json` weren't included, so I couldn't confirm that strict mode is on or which test environment Vitest uses. The architecture table in AGENTS.md also leaves out `reasons.ts`.
Security
S1 – Medium (development only). The esbuild advisory affects the dev server. GHSA-67mh-4wv8-2f99 means that while `npm run dev` is running, any website open in the browser can send requests to the dev server and read the responses. AGENTS.md lists `npm run dev` as safe to run.
S2 – Critical per audit, test tooling only. tinypool has a critical remote-code-execution advisory (prototype pollution), and @vitest/mocker has path-traversal and code-injection advisories. Both are part of the test runner. Since `npm audit --omit=dev` found 0, the shipped page doesn't include them. I haven't confirmed whether `vitest run` in this setup can actually be exploited.
S3 – Low for now. The output check only partly enforces the prompt's rules. The time check only catches `H:MM` and `HH:MM`, so "3pm", "15.00" and "noon" get through. Nothing checks for other room names or booking IDs. Rule 3 of `SYSTEM_INSTRUCTION` is therefore only partly enforced. This matters once a real model replaces the mock.
S4 – Low. Nothing stops a key from ending up in the browser. The adapter interface says a real provider "would live server-side", but nothing enforces it. A client-side adapter would put its API key into the bundle. AGENTS.md's ban on network calls is currently the only protection.
On the positive side: I found no XSS path. All text is rendered as React text, there's no `dangerouslySetInnerHTML`, and `roomLabel` is checked for length and control characters.
Dependencies
D1 – High. The audit output looks incomplete. The summary says "5 vulnerabilities (2 moderate, 1 high, 2 critical)", but only 3 entries are listed: 2 moderate and 1 critical. One high and one critical are missing. Re-run `npm audit` (or `npm audit --json`) and read the full list before concluding anything.
D2 – Medium. The esbuild fix needs `npm audit fix --force`. `--force` means a breaking (major-version) upgrade, probably Vite. Under AGENTS.md that needs a human to review and approve it.
D3 – Medium. The project allows an end-of-life Node version. It asks for "Node 20 or newer", but Node 20 reached end-of-life on 30 April 2026. Nothing enforces a version either: there's no `engines` field and no `.nvmrc`.
D4 – Low. I can't confirm what's installed. Without the lockfile I can't verify the installed versions. `npm ci` also fails outright if the lockfile isn't committed.
D5 – Low. The toolchain is on older major versions. Vite 5 and React 18 mean a bigger jump when you upgrade later.
Agent operations
A1. "Safe" commands run the vulnerable tools. `npm test` runs the toolchain from S2. `npm run dev` runs a server that keeps going and listens on the network (S1), and an agent may leave it running. Consider allowing the dev server only on request, and stopping it afterwards.
A2. The rules aren't enforced automatically. There's no linter, CI or pre-commit hook, so the bans on `any`, `@ts-ignore`, `.only` and `.skip`, and "tests pass before done", depend on the agent reporting honestly. The tests already use `as unknown as ExplanationAdapter`, which is allowed but bypasses type checking.
A3. Out-of-date docs can mislead an agent. The causes are the missing `reasons.ts` entry, the sections that don't exist (M4) and the dead "Ends at 24:00" code (M3). An agent told to follow "README §3.3" can't, and may guess at the spec.
A4. There's no process for audit findings. AGENTS.md correctly forbids `npm audit fix`, which the audit output itself suggests, but it doesn't say who decides or where to record the decision. Also, `npm audit --omit=dev` isn't on the safe list as written. It's harmless, but the list should say whether flags are allowed.
A5. The real output contains your name. The test output includes your local path and username (`/Users/nuralimuratov/...`). "Report real output" sits uneasily with "no real names", so redact the path before sharing reports.
Suggested order to tackle

1. Re-run the full audit (D1).
2. Get the dependency upgrades reviewed (S2, D2).
3. Fix the explanation check rejecting correct wording (C1).
4. Fix the stale explanation in `App.tsx` (C2).
5. Keep rule 1, the overlap rule and the limits in one place each (C3, M1, M2).

If you want this as a shareable risk register, I can turn it into a doc.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | C1: the output check finds "available" inside "not available", so correct unavailable wording is thrown out | correctness | ran `node -e` testing the regex `/\b(available, free, bookable)\b/i` (alternatives joined by a bar) on "The room is not available" | confirmed | printed `true`: `POSITIVE_RE` in `src/explain.ts` line 70 matches, so `validateOutput` returns null for an unavailable result that says "not available" |
| 2 | M2: the limits 120 and 1440 are hard-coded in `booking.ts` instead of the constants | maintainability | opened `src/booking.ts` lines 15-17 | confirmed | line 15 `end <= 1440`, line 17 `end - start > 120`, while `validation.ts` defines `MAX_DURATION_MINUTES` and `DAY_END` |
| 3 | S1: esbuild lets any website send requests to the dev server and read the response | security | ran `npm audit` and read the esbuild entry | confirmed | the advisory GHSA-67mh-4wv8-2f99 is listed for esbuild <=0.24.2; the fix needs `npm audit fix --force` (vite 8, a breaking change) |
| 4 | D1: the audit output is incomplete, 2 of the 5 vulnerabilities are missing | dependency | ran the full `npm audit` | unsupported | the full report lists all five: @vitest/mocker, esbuild, tinypool, and vitest and vite as dependents; the two "missing" ones were only cut out by the filter I used when pasting |
| 5 | M8: broken characters such as `‚Ä¶` in the source files | maintainability | opened `src/App.tsx` at `Explaining` | unsupported | the file has a normal `…`; the odd characters came from the paste, not the source |
| 6 | A2: no CI, linter or pre-commit hook enforces the rules | agent operations | ran `ls -a` in `project/` | confirmed | no `.github/` folder, no hook, no lint config: only `AGENTS.md`, `README.md`, `index.html`, `package.json`, `package-lock.json`, `src`, `tsconfig.json`, `vite.config.ts` |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | `POSITIVE_RE` matches "available" inside "not available" → a correct unavailable explanation fails `validateOutput` → the page drops it and shows only the fallback text | `project/src/explain.ts` (`validateOutput`, `POSITIVE_RE` line 70) | §5.2 #1: the regex returns `true` for "The room is not available" | confirmed | 3 | 2 | 6 | treat a negated positive word ("not available", "not free", "not bookable") as negative before the positive check | Muratov Nurali | `test('R1 ...')` with "not available" for an unavailable result fails before the fix and passes after; all 59 tests still pass |
| R2 | dependency | dev tools have known advisories (esbuild dev server, tinypool RCE, @vitest/mocker) → a malicious page or package reaches the dev machine while `npm run dev` or `npm test` runs → code or files on the developer's computer exposed | `project/package-lock.json` (esbuild, tinypool, @vitest/mocker, vitest, vite) | `npm audit`: "5 vulnerabilities (2 moderate, 1 high, 2 critical)"; `npm audit --omit=dev`: 0 | confirmed | 1 | 1 | 1 | a reviewed upgrade of vitest and vite in its own change; until then run the dev server only when needed | Muratov Nurali | `npm audit` after the upgrade, then `npm test` and `npm run build` still pass |
| R3 | maintainability | the limits are written as 120 and 1440 in `booking.ts` → someone changes `MAX_DURATION_MINUTES` or `DAY_END` only → the rules and the messages disagree | `project/src/booking.ts` lines 15 and 17 | §5.2 #2: `end <= 1440`, `end - start > 120` next to the constants in `validation.ts` | confirmed | 1 | 3 | 3 | use `MAX_DURATION_MINUTES` and `DAY_END` in `booking.ts` | Muratov Nurali | `grep -n "120\b\|1440" src/booking.ts` finds no literal; `npm test` passes |
| R4 | agent operations | no CI, linter or hook → an agent (or I) pushes a change without running the tests or the type check → a broken or rule-breaking change reaches the branch unnoticed | `missing: CI that runs the checks on every push` | §5.2 #6: no `.github/` folder, no hook, no lint config; AGENTS.md rules are only text | confirmed | 3 | 3 | 9 | a GitHub Actions workflow that runs `npm ci`, `npx tsc --noEmit`, `npm test` and `npm run build` for `sis-05/project` on every push | Muratov Nurali | the workflow file exists, its steps match the safe commands in AGENTS.md, and a push shows a green run in the Actions tab |
| R5 | correctness | the "Explain" request is still running when a new check starts → the old explanation arrives after the new result → the student sees an explanation for a different request | `project/src/App.tsx` (`explain()`, `check()`) | the code allows it (§5.1 C2), but with the mock answering at once I could not reproduce it | plausible | 1 | 2 | 2 | ignore an explanation whose request is no longer the current one | Muratov Nurali | a component test with a slow fake adapter; needs jsdom, not set up |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R4** — score 9 (L3 × I3): confirmed by `ls -a` in `project/` (no `.github/`, no hook, no lint config). Every change, mine or an agent's, can reach the branch without one test being run, and AGENTS.md cannot enforce itself.
2. **R1** — score 6 (L3 × I2): confirmed by running the regex on "The room is not available" (`true`). Any real model that writes "not available" will have its correct answer thrown away.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `npm test` runs `vitest run`: 59 tests in 3 files (§2.3) |
| 1b | Lint or type check | yes | type check: `tsconfig.json` has `"strict": true`; `npx tsc --noEmit` passes. No linter (weakness 1) |
| 1c | Build or run from a clean copy | yes | the baseline copy had no `node_modules`; `npm ci` then `npm run build` succeeded ("built in 349ms", §2.2) |
| 1d | Pinned dependencies | yes | `project/package-lock.json` pins every version; `npm ci` installs exactly those |
| 2a | README accurate | yes | `project/README.md` (written in Task 1): `npm ci`, `npm run dev`, `npm test`, `npx tsc --noEmit`, `npm run build` all ran as written |
| 2b | Reproducible setup | yes | README lists Node 20+ and npm, then `npm ci` and `npm run dev`; nothing else is needed (no keys, no database) |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md`: `## Safe commands`, `## Forbidden actions` (checker P4, P5 pass) |
| 3a | CI | no | no `.github/` folder, nothing runs on push (§5.2 #6, risk R4) |
| 3b | Logging an agent can read | no | the app writes no log at all (`grep -rn "console\." src` finds nothing outside tests); errors only appear as messages on the page. Test and `tsc` output is readable, but that is not the app logging |
| 3c | Security safeguards | no | input validation exists (`src/validation.ts`) and `npm audit` can be run by hand, but there is no secret scanning and no automatic dependency audit |
| 3d | Review gate before merge | yes | `project/AGENTS.md` `## Forbidden actions`: "Do not merge or push: a human reviews every diff and approves the merge"; work goes through a pull request |

### 7.2 The level and the missing evidence

**Level:** 2

Level 1: 4 of 4 rows yes (100%), reached. Level 2: 3 of 3 yes (100%), reached. Level 3: 1 of 4 yes
(25%, under 80%), not reached.

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
- 3a: a CI workflow that runs `npm ci`, `npx tsc --noEmit`, `npm test` and `npm run build` on every push, with a green run to show (mitigation of R4, §8.1).
- 3b: logging an agent can read, for example a `console.error` with the reason code when a check is rejected, or a test reporter that writes a file.
- 3c: secret scanning (for example gitleaks in CI) and `npm audit` run automatically in CI.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R4

**What I changed, and what I rejected from the assistant's proposal:**

Added the GitHub Actions workflow `.github/workflows/sis-05-project.yml` (commit `e0e50f4`). On every
push or pull request that touches `sis-05/project/`, it runs `npm ci`, `npx tsc --noEmit`,
`npm test` and `npm run build`, the same safe commands as `project/AGENTS.md`, with read-only
permissions and a 10-minute limit. A second small commit adds a line to `project/AGENTS.md` that
points agents to the CI and says a red run means the change is not done. It sits at the repository root because GitHub only runs
workflows from there. Rejected: the assistant also offered an `npm audit --audit-level=high` step; I
left it out, because R2's dev-only advisories would turn every run red although
`npm audit --omit=dev` finds 0, so the CI would stop meaning anything.

The test that fails before the fix (or why a test is not feasible):

```text
Not feasible as a unit test: R4 is the absence of an automatic run, not a behaviour of the code, so
no Vitest test can fail before and pass after. The evidence before: `ls -a` in project/ shows no
.github/ and no hook (§5.2 #6). The evidence after: the workflow file exists, its steps match
AGENTS.md, and a push of the branch starts the run in the repository's Actions tab.
```

The diff (`git diff`):

```text
diff --git a/.github/workflows/sis-05-project.yml b/.github/workflows/sis-05-project.yml
new file mode 100644
index 0000000..d74de69
--- /dev/null
+++ b/.github/workflows/sis-05-project.yml
@@ -0,0 +1,39 @@
+# CI for sis-05/project (risk R4): runs the safe commands from sis-05/project/AGENTS.md
+# on every push and pull request that touches the project.
+name: sis-05 project checks
+
+on:
+  push:
+    paths:
+      - "sis-05/project/**"
+      - ".github/workflows/sis-05-project.yml"
+  pull_request:
+    paths:
+      - "sis-05/project/**"
+      - ".github/workflows/sis-05-project.yml"
+
+permissions:
+  contents: read
+
+jobs:
+  checks:
+    runs-on: ubuntu-latest
+    timeout-minutes: 10
+    defaults:
+      run:
+        working-directory: sis-05/project
+    steps:
+      - uses: actions/checkout@v4
+      - uses: actions/setup-node@v4
+        with:
+          node-version: 22
+          cache: npm
+          cache-dependency-path: sis-05/project/package-lock.json
+      - name: Install (exact versions from the lockfile)
+        run: npm ci
+      - name: Type check
+        run: npx tsc --noEmit
+      - name: Tests
+        run: npm test
+      - name: Build
+        run: npm run build

diff --git a/sis-05/project/AGENTS.md b/sis-05/project/AGENTS.md
index 5aa3106..05275c7 100644
--- a/sis-05/project/AGENTS.md
+++ b/sis-05/project/AGENTS.md
@@ -59,7 +59,9 @@ There is no linter configured; do not claim a lint run.
 
 ## Test expectations
 
-- `npm test` and `npx tsc --noEmit` pass before a change is done, and `npm run build` succeeds.
+- `npm test` and `npx tsc --noEmit` pass before a change is done, and `npm run build` succeeds;
+  CI (`.github/workflows/sis-05-project.yml`) runs the same checks on every push, and a red run
+  means the change is not done.
 - A bug fix comes with a test that fails before the fix; name it after the risk or bug ID
   (for example `test('R1 ...')`).
 - Never delete, skip (`.skip`, `.only`) or weaken an existing test to make a change pass.
```

### 8.2 The second mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

In `validateOutput` (`project/src/explain.ts`) the negated phrases that `NEGATIVE_RE` already knows
("not available", "not free", "not bookable", ...) are removed before the positive-word check, so
"not available" no longer counts as calling the room available. The "not unavailable, it is
available" case from Week 11 is still rejected, and the test checks both. Added
`test('R1 ...')` to `project/src/explain.test.ts`. Rejected: rewriting `POSITIVE_RE` with a
look-behind for "not", because it would need its own list of negations next to `NEGATIVE_RE`, the
same kind of duplicate the pattern decision removed.

The test that fails before the fix (or why a test is not feasible):

```text
$ npx vitest run src/explain.test.ts      (test added, fix not yet applied)
 RUN  v3.2.4 /Users/nuralimuratov/Desktop/SE/se-practice/sis-05/project

 ❯ src/explain.test.ts (14 tests | 1 failed) 119ms
   ✓ E1 F2: an available request is explained as available 1ms
   ✓ E2 F2: an overlapping request is explained as unavailable and mentions the overlap 0ms
   ✓ E3 AC3: a blocked room gives room_blocked 0ms
   ✓ E4 AC1: 12:30-12:00 gives invalid_time 0ms
   ✓ E5 AC1: 08:00-08:30 at 09:00 gives past_time 0ms
   ✓ E6 F3: a blank room label is rejected before the adapter is called 0ms
   ✓ E7 F3: a 500-character room label is rejected 0ms
   ✓ E8 F4: an adapter that never answers times out into the fallback 51ms
   ✓ E9 F4: an adapter that throws gives the fallback, the decision unchanged 0ms
   ✓ F2: an answer that contradicts the decision is replaced by the fallback 0ms
   ✓ F2: an answer that names a time the request does not contain is replaced by the fallback 0ms
   ✓ V1 F4: an adapter that throws before returning a promise gives the fallback and leaves no timer behind 61ms
   ✓ V2 F2: an answer that says both unavailable and available is replaced by the fallback 0ms
   × R1 an unavailable explanation that says "not available" is accepted, not replaced by the fallback 4ms
     → expected null to be 'Room A-101 is not available from 10:3…' // Object.is equality

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/explain.test.ts > R1 an unavailable explanation that says "not available" is accepted, not replaced by the fallback
AssertionError: expected null to be 'Room A-101 is not available from 10:3…' // Object.is equality

- Expected: 
"Room A-101 is not available from 10:30 to 11:30 because it overlaps an existing booking."

+ Received: 
null

 ❯ src/explain.test.ts:146:56
    144|   };
    145|   const text = 'Room A-101 is not available from 10:30 to 11:30 becaus…
    146|   expect(validateOutput({ explanation: text }, input)).toBe(text);
       |                                                        ^
    147|   // still rejected: an unavailable result described as available
    148|   expect(validateOutput({ explanation: 'Room A-101 is not unavailable,…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯

 Test Files  1 failed (1)
      Tests  1 failed | 13 passed (14)
   Start at  13:16:55
   Duration  425ms (transform 38ms, setup 0ms, collect 35ms, tests 119ms, environment 0ms, prepare 51ms)
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/src/explain.test.ts b/sis-05/project/src/explain.test.ts
index 5386402..1b0cdeb 100644
--- a/sis-05/project/src/explain.test.ts
+++ b/sis-05/project/src/explain.test.ts
@@ -1,7 +1,7 @@
 import { expect, test } from 'vitest';
 
 import { availabilityReason, canBook } from './booking';
-import { explainAvailability, mockAdapter, type ExplanationAdapter, type ExplanationInput } from './explain';
+import { explainAvailability, mockAdapter, validateOutput, type ExplanationAdapter, type ExplanationInput } from './explain';
 
 // Fixed example from README Part 5: room booked 10:00-11:00, now 09:00 (minutes after midnight).
 const booking = [{ start: 600, end: 660 }];
@@ -137,3 +137,13 @@ test('V2 F2: an answer that says both unavailable and available is replaced by t
   const r = await explainAvailability(input('10:30', '11:30', req), both, 1000);
   expect(r).toMatchObject({ ok: true, source: 'fallback', isAvailable: false });
 });
+
+test('R1 an unavailable explanation that says "not available" is accepted, not replaced by the fallback', () => {
+  const input: ExplanationInput = {
+    roomLabel: 'Room A-101', start: '10:30', end: '11:30', isAvailable: false, reasonCode: 'overlap',
+  };
+  const text = 'Room A-101 is not available from 10:30 to 11:30 because it overlaps an existing booking.';
+  expect(validateOutput({ explanation: text }, input)).toBe(text);
+  // still rejected: an unavailable result described as available
+  expect(validateOutput({ explanation: 'Room A-101 is not unavailable, it is available.' }, input)).toBeNull();
+});
diff --git a/sis-05/project/src/explain.ts b/sis-05/project/src/explain.ts
index a7c86f9..046767e 100644
--- a/sis-05/project/src/explain.ts
+++ b/sis-05/project/src/explain.ts
@@ -93,7 +93,9 @@ export function validateOutput(raw: unknown, input: ExplanationInput): string |
   if (!input.isAvailable && !negative) return null;
   // An available answer must say so; an unavailable one must not also call the room available
   // ("not unavailable, it is available").
-  if (POSITIVE_RE.test(explanation) !== input.isAvailable) return null;
+  // Negated phrases ("not available") are removed first, so their positive word does not count (R1).
+  const withoutNegations = explanation.replace(new RegExp(NEGATIVE_RE.source, 'gi'), ' ');
+  if (POSITIVE_RE.test(withoutNegations) !== input.isAvailable) return null;
   // Must not name a time the request does not contain.
   const allowed = new Set([input.start, input.end]);
   for (const t of explanation.match(/\b\d{1,2}:\d{2}\b/g) ?? []) {
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
$ npx tsc --noEmit
(no output, exit code 0)
$ npx vitest run

 RUN  v3.2.4 /Users/nuralimuratov/Desktop/SE/se-practice/sis-05/project

 ✓ src/booking.test.ts (20 tests) 3ms
 ✓ src/availability.test.ts (26 tests) 3ms
 ✓ src/explain.test.ts (14 tests) 116ms

 Test Files  3 passed (3)
      Tests  60 passed (60)
   Start at  13:19:50
   Duration  431ms (transform 103ms, setup 0ms, collect 148ms, tests 122ms, environment 0ms, prepare 204ms)
$ npm run build
dist/index.html                   0.42 kB │ gzip:  0.28 kB
dist/assets/index-CfJteC3n.css    1.58 kB │ gzip:  0.66 kB
dist/assets/index-BVr-vBLp.js   151.09 kB │ gzip: 48.92 kB
✓ built in 313ms
$ npm audit --omit=dev
found 0 vulnerabilities
$ npm audit
5 vulnerabilities (2 moderate, 1 high, 2 critical)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

- The CI workflow itself has not run yet: it runs on GitHub after the branch is pushed, so a green
  run in the Actions tab is still to be shown.
- No lint: no linter is configured (weakness 1).
- No component or browser test of `App.tsx` (weakness 4, R5); the page was not re-checked by hand
  in a browser after the two mitigations, only through the unit tests and the build.
- No check with a real language model: the explanation feature only has the mock adapter, so R1 is
  verified with fixed strings, not with model output.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R4 | 3 | 3 | 9 | 2 | 3 | 6 | `.github/workflows/sis-05-project.yml` now runs tsc, the tests and the build on every push (§8.1), so an unchecked change is less likely; there is still no linter and no branch protection, so a red run does not block a merge, and the impact of a broken change is unchanged |
| R1 | 3 | 2 | 6 | 1 | 2 | 2 | `test('R1 ...')` failed before the fix and passes after (§8.2, §8.3): "not available" is accepted; other wordings (for example "3pm" or "no longer free", S3 in §5.1) are not covered, so the impact stays moderate |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

- R4 still scores 6: the workflow reports a failure but nothing blocks a merge until branch
  protection requires the check, and there is still no linter. Trade-off: one more file at the
  repository root, outside `sis-05/project/`, because GitHub only reads workflows there.
- R1 only covers the negations `NEGATIVE_RE` knows; times like "3pm" (S3) and unusual negations still
  fall back to the canned text. It fails safe: a rejected answer is replaced, never shown wrong.
- R2 (dev-tool advisories), R3 (hard-coded 120 / 1440) and R5 (stale explanation) are not mitigated.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Mitigate R3: replace the literals `120` and `1440` in `project/src/booking.ts` with `MAX_DURATION_MINUTES` and `DAY_END` from `src/validation.ts`, and add `test('R3 ...')` |
| Isolation (branch or worktree) | a new git worktree on branch `agent/r3-limits` cut from `sis-05`; the agent never works on `sis-05` or `main` directly |
| Allowed files | `project/src/booking.ts` and `project/src/booking.test.ts` only; any other path in the diff fails the task |
| Commands | only the safe commands of `project/AGENTS.md`: `npm ci`, `npm test`, `npx tsc --noEmit`, `npm run build`; no `npm install`, no `npm audit fix`, no network beyond the npm registry for `npm ci` |
| Time limit | 20 minutes wall clock and at most 3 test runs; then it stops and reports what it has |
| Prohibited operations | the four forbidden actions of AGENTS.md (secrets, deploy, destructive commands, dependency changes), plus: no push, no merge, no edit of tests outside `booking.test.ts`, no `.skip` / `.only` |
| Required artifacts | a change summary, the full `git diff`, the output of `npm test` with `R3` failing before the change and passing after, `npx tsc --noEmit` and `npm run build` output, and risk notes (anything it could not check) |
| Human approval, failure and rollback | I review the diff and the logs and merge the branch only if all checks pass and CI is green; if anything fails or the time runs out, I delete the worktree and the branch (`git worktree remove`, `git branch -D agent/r3-limits`) and `sis-05` is untouched |

### 9.2 Release decision

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

The release decision is CONDITIONAL because the project shows progress, but some risks remain. All 60 out of 60 tests pass, which confirms that the current tests are successful. R1 was improved, and its risk score decreased from 6 to 2. However, R4 still has a risk score of 6 because the CI pipeline does not block merges when problems are detected. This creates a serious risk that unsafe code may reach the main branch. R2, R3, and R5 are not fixed yet, but their risk scores are low. The overall readiness level is 2, so the project is not fully ready for release. The release can proceed only with clear conditions, especially improving CI protection and monitoring the remaining risks.

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

I used two AI tools: Claude Code and claude.ai. Both were powered by Claude Opus 5.5. In claude.ai, I provided the project files, test outputs, and npm audit results. This information helped the AI analyze the project, identify risks, and suggest possible improvements.

One useful finding was C1. The AI noticed that the check rejected the phrase “not available”. I verified this by running a command, and the R1 test failed before the fix. However, the AI also made unsupported claims. For example, D1 suggested that the npm audit output was incomplete, and M8 mentioned “broken characters”. I checked both findings and confirmed that they were unsupported.

I independently checked all six findings and assigned the Likelihood (L) and Impact (I) scores myself. These scores changed the final risk ranking. R4 and R1 became the top two risks instead of R3. The R1 test confirmed that the fix worked. However, R4 still had a score of 6 because there was no test to verify its fix. This influenced my release decision: CONDITIONAL instead of GO.

The AGENTS.md file was helpful because it provided project rules and safe commands. For example, it prohibited running npm audit fix. However, it needs improvement. It does not mention reasons.ts, specifies an outdated Node.js 20 version, and the linter is still not configured.

Overall, AI saved time and helped identify problems, but I learned that its suggestions must always be checked with real tests and evidence.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude Code (desktop app), 06.12.2026 |
| Exact model | Claude Opus 5.5 (`claude-opus-5-5`) |
| Prompt (summary) | I asked it to set up the branch and the project, run the commands, and improve `project/AGENTS.md` to the seven topics and four forbidden actions, with only commands that exist; and to write `project/README.md` |
| Output I used | the new `project/AGENTS.md` and `project/README.md`; the command results in §2.2 |
| Problems I found in it | the first `AGENTS.md` architecture table had no row for `reasons.ts` once the pattern was applied (the review found it, A3/M9); the "Node 20 or newer" line points at an end-of-life version (D3) |
| Changes I made | kept the file; added the CI line under Test expectations in the R4 mitigation; the missing `reasons.ts` row and the Node version stay as known gaps |
| How I verified it | ran every safe command it lists (`npm ci`, `npm test`, `npx tsc --noEmit`, `npm run build`, `npm run dev`); checker P3-P5 pass |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | claude.ai (chat, new conversation), 06.12.2026 |
| Exact model | Claude Opus 5.5 |
| Prompt (summary) | my own prompt: find risks by the five categories, do not modify any file, do not invent test results; with the project files and the real `npm test` / `npm audit` output pasted (§5.1) |
| Output I used | findings C1, M2, S1 and A2, which became R1, R3, R2 and R4; C2, which became R5 (plausible) |
| Problems I found in it | D1 ("the audit output is incomplete") was unsupported: the full `npm audit` lists all five, my paste filter had cut two lines; M8 (broken characters) was unsupported: `App.tsx` has a normal "…" |
| Changes I made | used only the findings I confirmed myself; labelled D1 and M8 unsupported; scored the risks myself (§6.1) |
| How I verified it | ran the regex for C1, opened `booking.ts` for M2, ran `npm audit` for S1 and D1, opened `App.tsx` for M8, ran `ls -a` for A2 (§5.2) |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Claude Code (desktop app), 06.12.2026 |
| Exact model | Claude Opus 5.5 (`claude-opus-5-5`) |
| Prompt (summary) | after my decisions (pattern applied; top two R4 and R1) I asked it for the Strategy refactoring, a CI workflow for R4, and a fix for R1 with a test named R1 that fails first |
| Output I used | `src/reasons.ts` and the changes in `availability.ts` / `explain.ts`; `.github/workflows/sis-05-project.yml`; the R1 fix in `validateOutput` and `test('R1 ...')` |
| Problems I found in it | its CI proposal included an `npm audit --audit-level=high` step that would fail on every run because of the dev-only advisories (R2); the first R4 diff was a new file only, with no line in `AGENTS.md` telling an agent about the CI |
| Changes I made | rejected the audit step; accepted the extra `AGENTS.md` line about the CI; rejected a look-behind version of `POSITIVE_RE` for R1 (§8.2) |
| How I verified it | saw the R1 test fail before the fix and pass after; ran `npx tsc --noEmit`, the 60 tests and the build after each change (§4.4, §8.3) |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the last run of `python tests/check_sis.py` gave 23 PASS, 0 FAIL, 0 ERROR |
