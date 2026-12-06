# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (desktop app) | Claude Opus 5.5 (`claude-opus-5-5`) | the code-based build, with the deck's implementation prompt (Task 3) | `app/src/campusData.ts`, `validation.ts`, `availability.ts`, `availability.test.ts` (new), `App.tsx`, `index.css` |
| Google Sheets' own AI (Gemini) | not used | the low-code build: the builder's own AI, Instead Claude Code (Opus 5.5) wrote the sheet layout and the three formulas in chat; I typed the cells, pasted the formulas and fixed the row references myself | none: the sheet lives in my Google account; `lowcode/Smart Campus A-101.xlsx` is my export |
| claude.ai (chat, sent by me) | Claude Opus 5.5 | the comparison, with the deck's comparison prompt (Part 8) | none — a chat |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** yes
<!-- Name anything you accepted without reading. -->
Claude Code (Opus 5.5) drafted the §4.4 decisions and ran the tests and T1-T8 on the page; I then read every changed file myself (`campusData.ts`, `validation.ts`, `availability.ts`, `booking.ts`, `App.tsx`) before the decisions stayed. I ran T1-T8 myself on the Google Sheet.

**The contract and T1–T8's expected results were committed before either build:** yes 

**No booking rule was changed to make one build pass:** yes 

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes

**I tested only my own builds and my own account in §8:** yes 

**I labelled every claim in §9.3 after checking it myself:** yes

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
Claude Code, Claude Opus 5.5: drafted lab-report.md §1-§9.4 (contract, tables, security rows, matrix, the recommendation), the Google Sheets layout and the three formulas, AI_USAGE rows and submission.yml facts.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
The Google Sheets formula in `Check!B6` (the `LET` and `SUMPRODUCT` overlap part): I saw it give the right codes in T1-T7, but I did not work through it line by line. In `app/src/availability.test.ts` I read the T1-T8 tests (lines 16-70) but not every edge-case test after them.

Signed: Nurali Muratov
Date: 06.12.2026
