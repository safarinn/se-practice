# Demo Family Clinic - appointment check (SIS-06, code-based version)

One page that checks whether a requested visit (day, start time, duration) fits the opening
hours of a fictional clinic. Plain HTML and JavaScript modules, **no third-party dependencies**.

| File | Part |
| --- | --- |
| `validate.js` | input validation: day, HH:MM, 15/30/45/60 |
| `logic.js` | core logic: opening hours, the decision and its reason |
| `render.js` | user-facing output: the message and the result panel (textContent only) |
| `app.js` | wiring: reads the form, loads `hours.json`, calls the three parts |
| `hours.json` | the opening hours (data, not code) |
| `test/cases.test.js` | T1-T10 of the report, with Node's built-in test runner |
| `test/duration.test.js` | review finding 8: only plain-digit durations are accepted |
| `test/midnight.test.js` | review finding 1: an end past midnight shows as 00:30 the next day, not 24:30 |

## Run

Requires Python 3 (any static server works) and a browser. From this folder (`sis-06/code`):

```bash
python3 -m http.server 8000
# then open http://localhost:8000 in the browser
```

The page must be served over http: browsers block `fetch('hours.json')` from a `file://` page.

## Test

Requires Node.js 18 or newer. From this folder:

```bash
node --test test/*.test.js
```

To see the error case (T9) in the browser, remove the `Wednesday` row from `hours.json`,
reload, and check Wednesday 10:00, 30. Put the row back afterwards.
