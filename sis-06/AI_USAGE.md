# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (desktop app) | Claude Opus 5.5 (claude-opus-5-5) | code-based implementation (Task 2), the two review fixes, the Sheets build guide, running tests and the browser checks, filling report.md from my answers | code/*, code/test/*, report.md, AI_USAGE.md, submission.yml, evidence/review-checks.txt |
| claude.ai (web chat) | Claude Opus 5.5 | read-only code review (Task 5) | none — "do not modify files" |
| Claude Code (desktop app) | Claude Opus 5.5 (claude-opus-5-5) | the Google Sheets formulas (I pasted them by hand) and translating my Russian answers into English | none in lowcode/ directly; report.md |

**The low-code platform's built-in AI:** not used (Gemini in Sheets was not used).
<!-- Say what it generated, and what you changed afterwards. -->

**The code review ran in a mode where the assistant could not modify files, and `git status`
showed no change afterwards:** yes

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** yes

**The eight test cases in report.md §5 were written before I built either version:** yes (commit 596cb7d, before any code)

**No simulated or mocked result is counted as PASS:** yes

**I tested only my own application, on my own machine or my own free account:** yes

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** no, not all written by me. The judgements are mine: the AC, the labels, the verdicts, the selection (code-based), the decision (Ready with conditions) and the points of the reflection. But: the threat model (§7.1) and the SAST/DAST/SCA definitions (§7.3) were drafted by Claude Code and I checked and accepted them; the selection, the decision and the reflection were written from my short Russian answers, then translated and lengthened by Claude Code with facts from my own test runs. I read and accepted the final English text.

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

The long nested formula in the Check!B6 cell of the spreadsheet: I pasted it from the guide and checked it only through T1-T10, not line by line. In code/, the markup and CSS in index.html and style.css.

Signed: Muratov Nurali
Date: 11 December 2026
