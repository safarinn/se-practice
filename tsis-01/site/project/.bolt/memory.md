# Project memory

## Product intent & audience

- Personal portfolio for Nurali Muratov: plain static files (HTML5/CSS3/vanilla JS); deployable to InfinityFree (upload site files into `htdocs`, excluding build artifacts).
- Three pages sharing header/footer: index (about, horizontal video-works banner, achievements), works (video cards + IT projects with one-line true descriptions and skills), services (services list + big "Write in Telegram" button).
- Audience: potential employers/clients; stated goal is an iOS developer role at a top fintech company.
- Only user-supplied facts may appear on the site — no invented awards, clients, numbers, or years.
- Contacts are only Telegram (t.me/nrmrqa) and GitHub (github.com/safarinn). Never publish phone, WhatsApp, e-mail, address, DOB, or ID; footer carries a privacy note stating this.
- README.md and AGENTS.md (scope, commands, conventions, acceptance criteria AC-01…AC-06) exist.

## Brand personality & voice

- Personal, credible, employer-facing; concise and factual (short true project descriptions).
- Ties to nature/mountains via dark-green accent identity.

## Visual design & UX direction

- Clean modern design; dark-green accent palette; simple animations allowed.
- Responsive 360–1440 px, no horizontal scrolling on phones; mobile menu collapses to burger button.
- Semantic HTML (header, nav, main, section, footer), alt on every image, good contrast, visible focus, keyboard-reachable buttons; lazy-loaded images, no heavy libraries.
- Home banner is a horizontal drag-to-scroll card strip; work cards link in new tabs.
- Missing images render as a neutral block with alt text, never broken icons.
- Structure: `css/style.css`, `js/main.js` (menu + banner), `js/i18n.js`, `lang/kk|ru|en.js` (single object each), `img/nurali.jpg` for portrait.

## Decisions, constraints & rationale

- Strict no-framework/no-CDN constraint for the site itself; site files must remain unchanged by any build step and still work when uploaded as-is.
- Bolt Publish failed with "no build configuration"; fixed by adopting Vite, which Bolt auto-detects. Build outputs an untransformed copy of the site; `js/` and `lang/` don't survive Vite's normal pipeline, so they're copied as static assets (via a `static/` directory) — verified all 3 pages, styles, and all six scripts (incl. three language files) present in output. Scripts stay without `type="module"`; related Vite warnings are harmless.
- Build artifacts (`package.json`, `vite.config.js`, `static/`, `node_modules/`, `dist/`) are excluded from the InfinityFree upload; site still works without any build step.
- i18n: `?lang=` param → localStorage → "en" fallback; `data-i18n` / `data-i18n-alt` attributes; sets `<html lang>`, `document.title`, meta description; switching updates URL via `history.replaceState` and keeps `?lang` on internal links; UTF-8 charset for Kazakh letters (ә ғ қ ң ө ұ ү һ і).
- Card titles pending real content: "Restaurant video", "Clinic video", "Event video", "Concert video" linking to t.me/nrmrqa until replaced.
- Work-card covers use license-free stock photos, to be replaced in the card data file; portrait `img/nurali.jpg` not yet supplied (neutral fallback shows).
- Verified: no private data anywhere; languages complete and matching.

## Open questions & assumptions

- User should verify Bolt Publish now succeeds with the Vite setup (fix applied and build verified, but publication not yet re-confirmed by user).
- User should visually verify language switcher and mobile menu (not browser-tested during build).
- Real thumbnails for work cards and the portrait photo are pending user replacement; stock photo covers are interim.