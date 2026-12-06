# Smart Campus Room Availability

A small React + TypeScript page that checks whether the fictional **Room A-101** is free for a
start time and a duration. It shows Available or Unavailable, a reason code and a message. All
data is fictional and kept in the source: bookings B1 10:00-11:00 and B2 14:00-15:00.

## Requirements

- Node.js 20 or newer
- npm

## Setup and run

```bash
npm ci          # install the exact versions from package-lock.json
npm run dev     # open the URL Vite prints (normally http://localhost:5173)
```

## Checks

```bash
npm test             # unit tests (Vitest)
npx tsc --noEmit     # type check
npm run build        # production build into dist/
```

## How it works

- `src/validation.ts` rejects bad input (`invalid_time`).
- `src/booking.ts` applies the rules in order: `past_time`, `too_long`, `room_blocked`, `overlap`,
  otherwise `available`. A booking that only touches another one does not overlap.
- `src/availability.ts` combines them into `{ isAvailable, reasonCode, message }`.
- `src/App.tsx` is the page; it contains no booking rule.

Agent instructions are in `AGENTS.md`.
