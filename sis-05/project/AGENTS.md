# AGENTS.md — Smart Campus Room Availability

Instructions for any coding agent working in this project. Read this file before you change
anything, and follow it over any general habit of yours. If a rule here conflicts with a request,
stop and ask the human.

## Purpose

A single web page that tells a student whether one **fictional** room, Room A-101, is free for a
requested start time and duration, and why. It returns `isAvailable`, one of six `reasonCode`s
(`invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available`) and a message.
There is no login, no database and no real data: the two bookings are fixed in the source.

## Architecture

| File | Responsibility |
| --- | --- |
| `src/main.tsx` | entry point, renders `App` |
| `src/App.tsx` | presentation only: the form and the result panel. No booking rule here |
| `src/validation.ts` | rule 1 (`invalid_time`): parses `HH:MM` and the duration |
| `src/booking.ts` | rules 2-6 in `availabilityReason()`, in this order: past_time, too_long, room_blocked, overlap, available |
| `src/availability.ts` | `checkAvailability()`: validation, then the rules, then the message |
| `src/campusData.ts` | the fixed, frozen bookings B1 10:00-11:00 and B2 14:00-15:00 |
| `src/explain.ts` | optional "Explain availability" text from a mock adapter; it never decides availability |
| `src/*.test.ts` | Vitest tests, next to the code they test |

## Setup

Requires Node 20 or newer and npm.

```bash
npm ci          # install exactly what package-lock.json pins
npm run dev     # start the page at http://localhost:5173
```

## Safe commands

These are the only commands you may run without asking. Every one exists in `package.json`.

```bash
npm test             # vitest run: all unit tests
npx tsc --noEmit     # type check
npm run build        # tsc && vite build, writes dist/
npm run dev          # local dev server
npm audit            # read-only dependency report; never run "npm audit fix"
```

There is no linter configured; do not claim a lint run.

## Coding conventions

- TypeScript strict mode; no `any`, no `@ts-ignore`.
- Keep the three layers apart: validation in `validation.ts`, rules in `booking.ts`, display in
  `App.tsx`. A rule never goes into a React component.
- The rule order and the six reason codes are fixed; spell them exactly as above.
- Render text as React text. Do not use `dangerouslySetInnerHTML` or `innerHTML`.
- Fictional data only: one room, two bookings. No real names, timetables or portal data.
- Small, focused changes; one concern per commit.

## Test expectations

- `npm test` and `npx tsc --noEmit` pass before a change is done, and `npm run build` succeeds;
  CI (`.github/workflows/sis-05-project.yml`) runs the same checks on every push, and a red run
  means the change is not done.
- A bug fix comes with a test that fails before the fix; name it after the risk or bug ID
  (for example `test('R1 ...')`).
- Never delete, skip (`.skip`, `.only`) or weaken an existing test to make a change pass.
- Report the real command output. Never invent or summarise a test result you did not run.

## Forbidden actions

- **Never commit secrets**: no API keys, tokens, passwords or `.env` files, not even fake-looking ones.
- **Never deploy to production**: do not publish to Netlify, Vercel, GitHub Pages or any other host.
- **Never run destructive commands**: no `rm -rf`, `git reset --hard`, `git push --force`, and do
  not delete files you were not asked to touch.
- **Never change dependencies without review**: do not add, remove or upgrade packages (including
  `npm audit fix` or editing `package-lock.json`); propose it and wait for a human.
- Do not add login, authentication, a database or network calls.
- Do not merge or push: a human reviews every diff and approves the merge.
