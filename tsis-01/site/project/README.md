# Portfolio — Nurali Muratov

Personal portfolio website: mobile videography and IT projects.
Plain static files — HTML5, CSS3, vanilla JavaScript. No frameworks, no CDNs.
A minimal Vite setup exists only so Bolt can publish the site; the site itself needs no build step.

## What is inside

- `index.html` — home: about me, video works banner, achievements
- `works.html` — video works and IT projects with skills
- `services.html` — services and a Telegram contact button
- `css/style.css` — all styles (responsive 360–1440 px, dark-green accent)
- `js/i18n.js` — language switch KZ / RU / EN (URL parameter ?lang=, then localStorage, then English)
- `js/works.js` — card data (video works, IT projects, services)
- `js/main.js` — mobile menu, card rendering, banner drag-scroll, image fallback
- `lang/kk.js`, `lang/ru.js`, `lang/en.js` — all texts as one object per language
- `img/nurali.jpg` — portrait photo (add your own file here)
- `static/` — copies of `js/`, `lang/`, `img/` used by the Vite build (keep in sync when you edit the originals)

## Open locally

Just open `index.html` in a browser, or serve the folder (avoids any file:// quirks):

```
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Upload to InfinityFree

1. In the InfinityFree control panel open your account → File Manager (or connect via FTP).
2. Go to the `htdocs` folder of your domain.
3. Upload all files and folders from this project (`index.html`, `works.html`, `services.html`, `css/`, `js/`, `lang/`, `img/`), keeping the folder structure. Do not upload `static/`, `dist/`, `node_modules/`, `package.json` or `vite.config.js` — they are only for Bolt publishing.
4. Open your domain in a browser. The site is static, so no PHP or database setup is needed.

## Editing texts

- All texts live only in `lang/kk.js`, `lang/ru.js`, `lang/en.js` as `key -> text` objects.
- Every translatable element in HTML has `data-i18n="key"`; images use `data-i18n-alt="key"`.
- Card data (titles, links, images) lives in `js/works.js` (`window.SITE_DATA`).

## Privacy

No phone number, WhatsApp, e-mail, address, date of birth or ID is published anywhere on the site. Only Telegram (t.me/nrmrqa) and GitHub (github.com/safarinn) links.
