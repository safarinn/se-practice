# AGENTS.md

## Scope

Static personal portfolio for Nurali Muratov: mobile videography, IT projects, services, contacts.
Three pages: `index.html` (home), `works.html` (works), `services.html` (services & contact).
Three languages: Kazakh (kk), Russian (ru), English (en).

## Stack rules

- Plain HTML5, CSS3, vanilla JavaScript. No frameworks, no npm, no build step, no CDNs, no external fonts.
- All styles in `css/style.css`. Menu and card/banner logic in `js/main.js`.
- Language switching logic in `js/i18n.js`. Card data in `js/works.js` (`window.SITE_DATA`).

## Conventions

- ALL texts live only in `lang/kk.js`, `lang/ru.js`, `lang/en.js`, one object per file (`window.I18N_KK` / `_RU` / `_EN`). Never duplicate texts in HTML.
- Every translatable element carries `data-i18n="key"`; image alt texts use `data-i18n-alt="key"`.
- Language detection order: `?lang=` URL parameter → `localStorage` (`site-lang`) → `"en"`.
- On switch: update texts, `<html lang>`, `document.title`, meta description, active button, save to localStorage, `history.replaceState` with `?lang=`. Internal `.html` links keep the current `?lang`.
- `<meta charset="UTF-8">` on every page; Kazakh letters (ә ғ қ ң ө ұ ү һ і) must render correctly.
- No private data anywhere: no phone number, WhatsApp, e-mail, address, date of birth, ID. Only Telegram `https://t.me/nrmrqa` and GitHub `https://github.com/safarinn`.
- Invent nothing: only facts listed in README/scope. No fake awards, clients, numbers or years.
- Work cards are my four own public Instagram reels (js/works.js), titled "Commercial reel 1-4" in three languages; covers are text blocks (no stock photos).
- Images must have alt text. Missing images show a neutral block with the alt text (see `img-fallback` in `js/main.js`), never a broken icon.
- Lazy-load images (`loading="lazy"`) except the portrait.

## Commands

- Serve locally: `python3 -m http.server 8000` from the project root.
- No build, no tests, no linters configured. Verify by opening pages in a browser.

## Acceptance criteria

- AC-01 Home banner work cards open their link in a new tab.
- AC-02 Services page shows services in the current language.
- AC-03 Telegram button opens t.me/nrmrqa; no phone number anywhere.
- AC-04 Switching to KZ on any page shows that same page in Kazakh with `lang="kk"`.
- AC-05 At 360 px width: no horizontal scrolling; the menu button works.
- AC-06 Works page: each project has a short true description and the skills list.
