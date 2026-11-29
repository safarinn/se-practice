# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (desktop app), fresh subagent | Claude Opus 5.5 (claude-opus-5-5) | the feature: mock adapter, explain.ts, the button (Task 3), from the contract + the deck's prompt | `app/src/booking.ts`, `app/src/explain.ts`, `app/src/App.tsx`, `app/src/index.css` |
| Claude Code, three fresh subagents, no tools | Claude Sonnet 5.5 (claude-sonnet-5-5) | the three prompts compared (Task 4) | none — a fresh chat per prompt |
| Claude Code, Plan subagent (no edit/write tools) | Claude Sonnet 5.5 (claude-sonnet-5-5) | read-only agentic review (Task 6) | none — "Do not edit files"; `git status` clean afterwards |
| Claude Code (main session) | Claude Opus 5.5 (claude-opus-5-5) | the two fixes (Task 7) and their tests V1, V2 | `app/src/explain.ts`, `app/src/explain.test.ts` |
| Claude Code (main session) | Claude Opus 5.5 (claude-opus-5-5) | also: wrote prompts A–C, `explain.test.ts` (E1–E9, two F2 tests), took both screenshots, filled lab-report §1–§8 and these rows; ran every command; the student committed each step | `app/src/explain.test.ts`, `evidence/*.png`, `lab-report.md`, `AI_USAGE.md`, `submission.yml` |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** no

Claude Code inspected the four files and made the accept/modify decisions in §4.2; I did not review each file myself.
<!-- Name anything you accepted without reading. -->

**No API key, token or provider call is anywhere in `app/src/`:** yes 

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes 
<!-- If it edited anything, say what and how you undid it. -->

**I labelled every finding in §7.3 after verifying it myself:** no

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes — Claude Code (Claude Opus 5.5) drafted lab-report §1–§8 and wrote the tests (last row above). §9 and §10 are mine.
<!-- If "yes": which one, the exact model, and for which section. -->

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes 

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** yes 

**Anything I accepted from the AI without fully understanding it:**

app/src/explain.ts, withTimeout: I understand that it falls back after 3000 ms, but not exactly how Promise.race and AbortController work together

<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: Muratov Nurali
Date: 29.11.2026
