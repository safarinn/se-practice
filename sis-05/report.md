# SIS #05 — Report

**Name:** Muratov Nurali
**Group:**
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

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | | | | | | | | | | | |
| R2 | | | | | | | | | | | |
| R3 | | | | | | | | | | | |
| R4 | | | | | | | | | | | |
| R5 | | | | | | | | | | | |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R?** —
2. **R?** —

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | | |
| 1b | Lint or type check | | |
| 1c | Build or run from a clean copy | | |
| 1d | Pinned dependencies | | |
| 2a | README accurate | | |
| 2b | Reproducible setup | | |
| 2c | `AGENTS.md` with safe commands and forbidden actions | | |
| 3a | CI | | |
| 3b | Logging an agent can read | | |
| 3c | Security safeguards | | |
| 3d | Review gate before merge | | |

### 7.2 The level and the missing evidence

**Level:** (0, 1, 2 or 3 — by the 80% rule)

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
-

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
(paste here)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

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

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
