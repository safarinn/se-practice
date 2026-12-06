# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| claude.ai (chat, sent by me) | Claude Opus 5.5 | read-only risk review (Task 4) | none — "do not modify files"; a chat has no file access |
| Claude Code (desktop app) | Claude Opus 5.5 (`claude-opus-5-5`) | setup and command runs; `AGENTS.md` and project `README.md`; the Strategy refactoring after my decision; the R4 CI workflow and the R1 fix and test; drafts of the factual parts of report.md (map, commands, AC1-AC5, AGENTS.md coverage, §5.1, the register's descriptions, the audit rows, §8, §9.1, §11) and submission.yml facts | `project/AGENTS.md`, `project/README.md`, `project/src/reasons.ts`, `availability.ts`, `explain.ts`, `explain.test.ts`, `.github/workflows/sis-05-project.yml`, `report.md` |
| | | | |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** yes

**Every change to `project/` was reviewed by me as a diff before I accepted it:** yes
<!-- Name anything you accepted without reading. -->

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:** I pasted it
<!-- Say which. The brief asks you to disclose a pasted file. -->
I pasted the whole file into the claude.ai review (report §5.1). Claude Code read it in the session; I am not sure it loads `AGENTS.md` by itself.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** yes
The weaknesses in §2.4 I chose and labelled from facts Claude Code found by running commands; the labels in §5.2 come from checks I ran; the L and I scores, the top two, the pattern decision, the residual scores, the release decision and the reflection are mine.

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
The regular expression in the R1 fix (`project/src/explain.ts`, `validateOutput`: `new RegExp(NEGATIVE_RE.source, 'gi')`) and the CI file `.github/workflows/sis-05-project.yml`: I saw the R1 test pass and read the workflow steps, but I did not work through every detail of the regex or the GitHub Actions syntax.

Signed: Muratov Nurali
Date: 06.12.2026
