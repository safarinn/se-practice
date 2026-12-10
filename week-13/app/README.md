# Smart Campus Room Availability (week-13)

A small React + TypeScript page that checks whether the fictional **Room A-101** is free for a
start time and a duration. It shows Available or Unavailable, a reason code and a message.
All data is fictional and fixed in the source: bookings B1 10:00-11:00 and B2 14:00-15:00.

## Setup

Requires Node.js 20 or newer and npm. From this folder (`week-13/app`):

```bash
npm ci          # installs the exact versions pinned in package-lock.json
npm run dev     # starts the page; open the URL Vite prints (normally http://localhost:5173)
```

## Tests

```bash
npm test             # runs all unit tests once (vitest run)
npx tsc --noEmit     # type check
```

The tests live next to the code in `src/*.test.ts`.
