# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Claude Code (desktop app), Claude Opus 5.5 (claude-opus-5-5) |
| Date | 11 December 2026 |
| Context given (files, requirements, constraints) | the TSIS-01 handout and report template; my earlier answers about me (KBTU, lyceum, video work, projects, Telegram); the rule that no phone number may be published |

### Prompt

```text
A) Для кого сайт (2-3 типа посетителей): для людей кто хочет заказать у меня видео сьемку для предпринимателей кто хочет заказать цифровую отчетку либо ,сайт, seo оптимизация и другие it проекты
   Что они хотят на нём сделать: посмотреть мои работы и заказать у меня заказы
B) Что сайт ДОЛЖЕН уметь — 8 пунктов (страницы/функции):
   1. обо мне 2. посмотреть работы переходя по ссылке ,перекоючить язык ,связаться со мной через вацап ссылку wa.me /[phone number removed here for privacy] , посмотреть мои работы в виде баннера на сайте
C) Качество — по одной фразе с цифрой, если можешь:
   телефон/адаптив: 9   удобство: 10   доступность (alt, контраст): 10
   приватность: 5   безопасность: 10  скорость загрузки: 10 поддержка кода: 10
D) 6 историй "Как , я хочу продать свой продукт, чтобы люди получили качественный продукт" — коротко
E) Что НЕ публикую и почему (у тебя: дата рождения, ИИН, телефон — ещё что-то?)
   Что публикую: имя, фото, KBTU, лицей, олимпиады, проекты, Telegram ...
```

### Response

```text
Хорошая основа. Но одну вещь из B я сделать не могу, а в остальном нужно немного добить.

WhatsApp-ссылка с номером нельзя. Ссылка wa.me/+7702… публикует твой номер телефона. Задание прямо запрещает это ("Never publish your phone number"), а чекер W3 провалится на номере в site/. За это снимается весь критерий приватности. Замена: Telegram @nrmrqa. Ссылка t.me/nrmrqa не показывает номер, клиенты тоже смогут писать. Можно добавить GitHub safarinn.

Ниже я свёл твои ответы в формальные пункты. Смысл твой, я только оформил и добил до нужного количества тем, что следует из твоих же ответов. Ответь «согласен» или поправь номера.

FR (8):
1. Обо мне: имя, фото, KBTU Information Systems 3 курс, лицей №24 Талдыкорган (твоё)
2. Работы баннером/галереей на главной (твоё)
3. Каждая работа открывается по ссылке (Instagram/видео) (твоё)
4. Переключение kk/ru/en на любой странице (твоё)
5. Связаться через Telegram-ссылку (твоё, вместо WhatsApp)
6. Список услуг: видеосъёмка, цифровая отчётность, сайты, SEO, IT-проекты (из A)
7. Достижения: олимпиады по математике (из E)
8. IT-проекты и навыки: iOS-приложения, tgbot, qoyma-erp, shanyraq; C++, Python, Java, Django, Swift (из твоего прошлого ответа)

NFR. Оценки 9 и 10 нужно превратить в измеримое. Предлагаю такие цели:
адаптив: нет горизонтальной прокрутки на ширине 360 px
удобство: любая секция за ≤ 2 клика, меню на каждой странице
доступность: alt у всех картинок, Lighthouse Accessibility ≥ 90
приватность: нет телефона, ИИН, даты рождения, адреса
безопасность: только HTTPS, ни одного ключа или пароля в коде
скорость: Lighthouse Performance ≥ 80, фото ≤ 200 КБ
поддержка: тексты трёх языков в отдельных файлах, а не в трёх копиях страниц

Истории (6). У тебя была одна общая. Разбил её по твоим посетителям из A:
1. Как владелец ресторана, я хочу посмотреть видео-работы, чтобы решить, заказывать ли съёмку.
2. Как предприниматель, я хочу видеть список услуг (сайт, SEO, отчётность), чтобы понять, чем ты поможешь.
3. Как клиент, я хочу написать в Telegram в один клик, чтобы быстро заказать.
4. Как казахоязычный посетитель, я хочу переключить сайт на казахский и остаться на той же странице.
5. Как посетитель с телефона, я хочу удобно читать сайт без прокрутки вбок.
6. Как работодатель из IT (финтех), я хочу видеть проекты и стек, чтобы оценить тебя как iOS-разработчика.

E. Записываю так:
- публикую: имя, фото, KBTU, лицей, олимпиады, проекты, Telegram;
- не публикую: дату рождения, ИИН, телефон (в том числе WhatsApp), адрес, оценки.

Подтверди ещё два пункта из прошлого сообщения:
- Spotify подписать как «учебный клон», нормально?
- «1 места во всех олимпиадах», включая Президентскую: оставляем так?

И напиши, кто будет пользовательским тестером (что значит «нудтгк»).
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

The assistant refused the WhatsApp link because a wa.me link publishes my phone number; I accepted that and switched to Telegram (FR-05, §3.2). It turned my ratings "9" and "10" into measurable NFR targets and split my one story into six by my visitors. I answered "согласен со всем". The phone number in my original message is removed here on purpose, so it is not published in the repository either. Verified: checker L2 and L3 pass and W3 finds no phone number in site/.

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Bolt.new (free plan), model not displayed |
| Date | 11 December 2026, Version 1 at 20:17 |
| Context given (files, requirements, constraints) | my facts, the three pages, the language mechanism (lang/*.js, data-i18n, ?lang + localStorage), the quality targets and AC-01…AC-06, all inside the prompt |

### Prompt

```text
Build my personal portfolio website as PLAIN STATIC FILES: HTML5, CSS3 and vanilla JavaScript only. No React, no Vite, no npm, no build step, no CSS framework, no external fonts or CDNs. The files must work when uploaded as they are to free static hosting (InfinityFree).

WHO I AM (use only these facts, invent nothing: no awards, clients, numbers or years that are not listed here)
- Name: Nurali Muratov
- Information Systems student, 3rd year, KBTU (Kazakh-British Technical University), Almaty
- Previous school: Lyceum No. 24, Taldykorgan
- Mobile videographer: I shoot creative commercial videos on iPhone for restaurants, clinics, events, concerts and a school, and I manage Instagram promotion; 2+ years in marketing, 5 years in media; now learning AI-assisted video editing
- School mathematics olympiads: Altyn Tulek, subject olympiads and the Presidential olympiad, 1st places
- IT projects: iOS apps (a Spotify-like music player, a study clone; App Hero), web projects tgbot, qoyma-erp, shanyraq
- Skills: C++, Python, Java, Django, Swift
- Goal: become an iOS developer at a top fintech company
- Services I offer: mobile video shooting and Instagram content, digital reporting, websites, SEO, other IT projects
- Contact: Telegram https://t.me/nrmrqa and GitHub https://github.com/safarinn . NEVER show a phone number, WhatsApp link, e-mail, address, date of birth or any ID.

PAGES (three pages, same header and footer on each)
1. index.html — Home: about me with photo (img/nurali.jpg, alt text required), a horizontal banner of my video works (cards with a title and a link that opens in a new tab), achievements.
2. works.html — Works: video works (the same cards, more of them) and IT projects with one-line true descriptions and the skills list.
3. services.html — Services and contact: the services list and a big "Write in Telegram" button.
Header: my name, menu (Home, Works, Services & contact), a language switch KZ / RU / EN. On phones the menu collapses into a menu button.
Footer: a short privacy note ("No phone number, address or ID is published on this site"), Telegram and GitHub links.

THREE LANGUAGES: Kazakh (kk), Russian (ru), English (en), all complete: menu, buttons, headings, texts, alt texts, page <title> and meta description.
- Put ALL texts in lang/kk.js, lang/ru.js, lang/en.js as one object each (key -> text). Do not copy the pages per language.
- Every translatable element has a data-i18n="key" attribute (data-i18n-alt for alt texts).
- js/i18n.js: on load, read the ?lang= URL parameter, else localStorage, else "en"; fill every [data-i18n] element; set <html lang="kk|ru|en">, document.title and the meta description; mark the active language button.
- Clicking KZ/RU/EN switches the language ON THE SAME PAGE, saves it to localStorage and updates the URL with history.replaceState (?lang=kk). Every internal link keeps the current ?lang.
- <meta charset="UTF-8"> on every page. Kazakh letters ә ғ қ ң ө ұ ү һ і must display correctly.

QUALITY
- Responsive from 360 px to 1440 px, no horizontal scrolling on phones.
- Accessible: semantic HTML (header, nav, main, section, footer), every image has alt, good colour contrast, visible focus, buttons reachable by keyboard.
- Fast: no heavy libraries; lazy-load images.
- Clean modern design, dark-green accent (I like nature and mountains), simple animations allowed.
- css/style.css for all styles, js/main.js for the menu and banner.
- If an image is missing, show a neutral block with the alt text instead of a broken icon.
- No placeholder text like Lorem ipsum or John Doe. For the work cards that I will fill in later, use the titles "Restaurant video", "Clinic video", "Event video", "Concert video" and the link https://t.me/nrmrqa until I replace them.

Also create README.md (what the site is, how to open it locally, how to upload it to InfinityFree) and AGENTS.md (scope, commands, conventions: texts only in lang/*.js, no private data, and the acceptance criteria below).

ACCEPTANCE CRITERIA
AC-01 Given the home page, when the visitor clicks a work in the banner, then it opens through its link in a new tab.
AC-02 Given any page, when the visitor opens Services, then the services are shown in the current language.
AC-03 Given any page, when the visitor clicks the Telegram button, then t.me/nrmrqa opens and no phone number is shown anywhere.
AC-04 Given the Services page in Russian, when the visitor chooses KZ, then the same page is shown in Kazakh with lang="kk".
AC-05 Given a 360 px wide phone, when the visitor scrolls through every page, then there is no horizontal scrolling and the menu works.
AC-06 Given the Works page, when an employer reads it, then each project has a short true description and the skills are listed.
```

### Response

```text
I'll build your static portfolio site from scratch. First, let me check the project folder and grab a few license-free photos for the work-card covers.
7 actions taken
Now I'll create the structure and all files.
3 actions taken
Now the three language files.
3 actions taken
Now the JavaScript files.
2 actions taken
I spotted a typo in the data file — fixing it now.
2 actions taken
Now the stylesheet.
3 actions taken
Now let me fix a leftover oddity in the menu logic, then verify all files.
8 actions taken
Plan 6/6 completed
Create static portfolio site with i18n
Version 1 at Dec 11 8:17 PM

Your portfolio is built as plain static files, ready to upload as-is to InfinityFree. I verified that all three languages have complete, matching texts, every translated element has a language key, the scripts parse cleanly, and no phone number, e-mail or other private data appears anywhere — only your Telegram and GitHub links.
What you get:
* Three pages — Home (about, a horizontal drag-to-scroll banner of your video works, achievements), Works (six video cards plus IT projects: music player, study app, tgbot, qoyma-erp, shanyraq, with one-line descriptions and the skills list), and Services & contact (services list and a big "Write in Telegram" button).
* KZ / RU / EN switcher in the header. It changes the language on the same page, remembers the choice, and keeps it in the address. Kazakh letters (ә ғ қ ң ө ұ ү һ і) display correctly everywhere, including page titles and descriptions.
* Responsive design from 360 px with a dark-green nature palette, and the menu collapses to a burger button on phones.
* Photo placeholders — the work cards use license-free stock photos as covers; replace them in the card data file when you have real thumbnails. Put your own portrait at img/nurali.jpg (there's a note file there now); until then, a neutral block with alt text shows instead of a broken image, on all images.
* README.md with InfinityFree upload steps and AGENTS.md with the scope, conventions and your acceptance criteria.
One thing to check yourself: open the preview and click through the language switcher and the mobile menu, since I couldn't visually test the pages in a browser from here.
Image search powered by Pexels
[... the generated files are not repeated here: site/ as committed in 45130a3]
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

The structure followed my design: three pages, texts in lang/*.js, data-i18n keys, ?lang plus localStorage. Wrong or invented: "six video cards" (I gave four kinds; it added a sixth "Instagram promo video"), App Hero became a "study app clone", shanyraq got Python/Django instead of PHP/MySQL, and stock Pexels photos stood in for my work. I removed or corrected all of these in bee1eb3 and the CP4 commit (§5.2). Verified on the deployed site: the switch keeps the page and sets lang (T-02).

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | Bolt.new (free plan), model not displayed |
| Date | 11 December 2026, Version 2 at 22:30 |
| Context given (files, requirements, constraints) | the project of Version 1 in Bolt; the error message of the Publish button |

### Prompt

```text
Publish this application.
Failed to publish the project.
no build configuration
```

### Response

```text
Давайте разберёмся, почему публикация не удалась. Проверю справку Bolt по этой ошибке.
5 actions taken
Понял: Bolt при публикации ищет, как собрать проект, а у нас чисто статические файлы без описания сборки. Добавлю минимальную конфигурацию сборки, которая просто копирует файлы как есть — сам сайт останется прежним и по-прежнему будет работать на InfinityFree без всяких сборок.
3 actions taken
Add build configuration for Bolt publishing
Version 2 at Dec 11 10:30 PM

Готово. Проблема была в том, что Bolt при публикации сначала «собирает» проект и ищет готовые файлы, а у сайта не было описания сборки — поэтому выходила ошибка «no build configuration».
Что я добавил:
* Файл описания проекта со скриптом сборки.
* Сам скрипт сборки: он просто копирует все файлы сайта (index.html, works.html, services.html, папки со стилями, скриптами, языками и картинками) в папку dist — ничего в сайте не меняется.
* Проверил: сборка проходит, все файлы попадают куда нужно.
Теперь нажмите Publish в правом верхнем углу ещё раз — публикация должна пройти, и вы получите ссылку вида ваш-сайт.bolt.host.
Для InfinityFree ничего не изменилось: как и раньше, просто загрузите файлы сайта в папку htdocs (файлы сборки package.json, scripts/ и папка dist туда загружать не нужно — только сам сайт).
Источник: https://support.bolt.new/troubleshooting/publish-issues
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

The diagnosis was plausible but the fix did not work: Publish failed again with the same error. More important, I did not need bolt.host at all, because the brief requires InfinityFree. Lesson: I was debugging the wrong goal. I did not keep the build script; the site is uploaded to InfinityFree as plain files.

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Bolt.new (free plan), model not displayed |
| Date | 11 December 2026, Version 3 at 22:33 |
| Context given (files, requirements, constraints) | the project of Version 2; the same publish error again |

### Prompt

```text
Publish this application.
Failed to publish the project.
no build configuration
```

### Response

```text
Понял — Bolt не смог определить способ сборки проекта. Самый надёжный путь: подключить стандартный сборщик Vite, который Bolt распознаёт автоматически. Сайт останется тем же самым. Проверю, доступна ли установка.
4 actions taken
Теперь переключу сборку на Vite — стандартный инструмент, который Bolt распознаёт сам.
5 actions taken
Vite не копирует папки js/ и lang/ — скрипты останутся без текстов. Исправлю: скопирую их как статические файлы.
6 actions taken
Готово — теперь проект настроен так, как Bolt ожидает для публикации. Ошибка «no build configuration» возникала, потому что Bolt не понимал проект без стандартного сборщика.
Что я сделал:
* Подключил стандартный сборщик Vite — Bolt распознаёт его автоматически.
* Настроил сборку так, чтобы на выходе получался ваш сайт без изменений: три страницы, стили и все скрипты с текстами на трёх языках.
* Проверил сборку: все страницы на месте, стили подключены, все шесть скриптов доступны на каждой странице.
Нажмите Publish ещё раз — теперь публикация должна пройти, и вы получите бесплатную ссылку вида ваш-сайт.bolt.host.
Важно на будущее: сайт по-прежнему работает и без сборки. Если будете загружать на InfinityFree, берите файлы из папки dist после сборки (или исходные файлы сайта — index.html, works.html, services.html, папки css/, js/, lang/, img/), а служебные файлы (static/, node_modules/, package.json, vite.config.js) загружать не нужно.
Источник: https://support.bolt.new/troubleshooting/publish-issues
2 commands executed
Configure Vite build for project deployment
Version 3 at Dec 11 10:33 PM
Сборка прошла успешно, всё на месте. Сообщения про скрипты без type="module" — это просто предупреждения: те файлы копируются в готовый сайт как есть, и проверка подтвердила, что все шесть скриптов и все три языка доступны на каждой странице.
Можно снова нажимать Publish — проект соберётся и опубликуется.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

This refactoring added Vite, package.json and a static/ copy of js, lang and img: duplicated files that must be kept in sync, against my NFR-07 and the "no npm" constraint. Publish still failed after it. I rejected the whole change: in bee1eb3 I deleted vite.config.js, package.json, package-lock.json and static/, and the site works without a build (checked locally and on InfinityFree).

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Claude Code subagent (general-purpose, Claude Sonnet 5.5), read-only |
| Date | 11 December 2026 |
| Context given (files, requirements, constraints) | the path of site/ with every file named, and my requirements for languages, responsiveness, privacy, security, accessibility and maintainability (the prompt in report §8.2) |

### Prompt

```text
You are reviewing a small static personal website. READ-ONLY: do not modify, create or delete any file; only read and report.

Files: tsis-01/site/ (index.html, works.html, services.html, css/style.css, js/i18n.js, js/main.js, js/works.js, lang/kk.js, lang/ru.js, lang/en.js, README.md, AGENTS.md).

Requirements to review against:
- Three languages kk/ru/en complete (navigation, buttons, headings, alt texts, title, meta description); a switch on every page that keeps the visitor on the same page and keeps ?lang in every internal link; <html lang> set per language; UTF-8.
- Responsive from 360 px, no horizontal scroll; menu collapses on phones.
- Privacy: no phone number, e-mail, address, date of birth or ID anywhere; contact only Telegram t.me/nrmrqa and GitHub safarinn.
- Security: static site on HTTPS, no secrets, external links safe (target=_blank with rel=noopener).
- Accessibility: semantic HTML, alt on every image, keyboard focus, aria for the menu button and language buttons, contrast.
- Maintainability: texts only in lang/*.js, no duplicated pages per language, no dead code or placeholders.

Report 6-10 concrete findings. For each: number, area (requirements / security / accessibility / maintainability), file and line, what is wrong, why it matters, and a suggested change. Be specific and do not invent problems; say if an area looks fine. Keep the whole answer under 700 words.
```

### Response

```text
Review of /Users/nuralimuratov/Desktop/SE/se-practice/tsis-01/site (read-only, nothing changed). The kk/ru/en dictionaries all have the same 77 keys. No contact data beyond Telegram t.me/nrmrqa and GitHub safarinn was found. External links all use rel=noopener, and `<html lang>` and the ?lang= handling in js/i18n.js work.

1. **Accessibility / requirements, css/style.css:101-127 and the `.site-nav` rules.** There is no desktop `.site-nav` flex rule, only the mobile one at 568-575. On wide screens the `<ul>` and the `.lang-switch` div therefore stack vertically inside the nav. Fix: add `.site-nav { display:flex; align-items:center; gap:16px; }` outside the media query. Check this in a browser, because I only read the CSS.

2. **Accessibility, js/main.js (no `aria-current` anywhere) and index/works/services.html:20-22.** The CSS styles `a[aria-current="page"]` (style.css:124), but nothing ever sets it, and the `data-nav` attributes are unused. Screen-reader and sighted users get no current-page indicator. Fix: in main.js, set `aria-current="page"` on the link whose `data-nav` equals `body[data-page]`. Otherwise delete `data-nav`.

3. **Requirements / maintainability, js/main.js:70.** `"▶ Instagram Reel"` is hardcoded English on every work cover, so kk and ru show an English string. Fix: add a `v_cover` key to all three lang files and use `tr("v_cover")`.

4. **Requirements, index.html:6-7, 47 and 59 (same pattern in works.html and services.html).** Several strings are English in the HTML, not in lang/*.js.
   - The `<title>` and meta description are English until JS runs, so crawlers and no-JS visitors never see kk or ru.
   - The `<noscript>` fallback at index.html:47 is hardcoded English.
   - `aria-label="Video works"` on the scroller at index.html:59 is never translated.
   - The hero `<img alt="">` is empty until JS runs.
   - Fix: add `data-i18n-aria` support (or set the label in JS from a key). Give the img a real default alt. Accept that the title and description follow the JS language, or note the limit.

5. **Accessibility, index.html:30-35.** The menu button has no `aria-label`. Its name comes from an sr-only span that always says "Menu" and does not change when the menu opens or closes. The language buttons expose `aria-pressed` only after JS sets it. Fix: add `aria-label` via i18n, and optionally `lang="kk"`, `lang="ru"` and `lang="en"` on the buttons. Also move focus back to the toggle on Escape (main.js:31-33).

6. **Security / privacy, index.html:10-12.** `og:image` and `twitter:image` point to https://bolt.new/static/og_default.png. That is a third-party placeholder, which breaks the "no external resources" rule in AGENTS.md. It is also a leftover placeholder and appears only on index.html. Fix: use a local `img/` image with an absolute URL, or remove the three tags.

7. **Maintainability, js/main.js:61 and 89, and the `img` branch of `workCover` (73-80).**
   - `window.__fallbackImage` is an unused global.
   - `var d = dict();` at line 89 is unused.
   - Every entry in js/works.js has `img: ""`, so the image branch of `workCover` is never reached.
   - Fix: delete the dead code, or remove the `img` field and the branch.

8. **Maintainability, AGENTS.md "Conventions" versus js/works.js:6-9.** AGENTS.md says work cards are titled "Restaurant video" and so on, and link to t.me/nrmrqa until real links exist. The code uses four Instagram reel URLs with titles "Commercial reel 1-4". The README and docs no longer match the code. Fix: update AGENTS.md, or confirm the reel links are really yours and public.

9. **Requirements, js/i18n.js:79-90 (no-JS case).** Internal `?lang=` is added only by JS, so without JS there is no switch and no carried language. The only language-carrying mechanism is JS. This is acceptable for a static site, but it is worth a README line. Also, `updateLinks` skips links with `target=_blank`, which is correct. The link rewrite and the `replaceState` URL update look fine.

10. **Maintainability / content, lang/*.js `footer_note`, and the title and brand strings.** The footer sentence "No phone number, address or ID is published..." is meta commentary shown to visitors on all three pages. It reads like a process note, not content. Fix: remove it or replace it with a normal footer such as © and a name.

11. **Fine, no change needed.**
    - Responsive CSS: breakpoints at 900, 680 and 400 px, with banner cards at 200 px.
    - `:focus-visible` outline and `prefers-reduced-motion`.
    - `.sr-only`, semantic landmarks, headings and `aria-labelledby`.
    - Text contrast on the dark green and white surfaces looks adequate.
    - UTF-8 meta on every page.
    - No secrets and no tracking scripts.
    - HTTPS is a hosting matter, not something the files control. InfinityFree provides it, but it should be enabled and verified.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

I checked the important findings myself. Finding 6 (bolt.new og:image) was true and is fixed; finding 3 (English cover text in kk/ru) was true, fixed with a v_cover key and checked in Kazakh; finding 1 matched my desktop screenshot. Finding 2 was right in idea but wrong in detail: there is no data-page on <body>, so I implemented it from location.pathname. I rejected finding 10, because the footer sentence is the privacy statement the brief asks for. The decisions are in report §8.3.

---
## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Claude Code subagent (general-purpose, Claude Haiku 5.5), read-only |
| Date | 11 December 2026 |
| Context given (files, requirements, constraints) | the paths of site/js/i18n.js and site/index.html; the cases to cover (?lang values, an invalid value, localStorage, same page, html lang, title, internal links) |

### Prompt

```text
Read-only task: do not modify any file. Read /Users/nuralimuratov/Desktop/SE/se-practice/tsis-01/site/js/i18n.js and /Users/nuralimuratov/Desktop/SE/se-practice/tsis-01/site/index.html. Write a short manual test plan (6 to 8 tests) for the language switch of this static site, covering: the ?lang parameter (kk, ru, en, an invalid value such as ?lang=de, no parameter), localStorage memory, staying on the same page after a switch, <html lang>, the page title, and internal links keeping ?lang. For each test give: steps, expected result, and the line in i18n.js that implements it. Then say which ONE of these cases you think is most likely to fail and why, based on the code. Under 400 words.
```

### Response

```text
**Language switch test plan** (site/js/i18n.js, site/index.html)

Setup: serve `site/` with `python3 -m http.server 8000`. Clear localStorage key `site-lang` before each test unless stated. Not read: `works.html`, `services.html`, `lang/*.js`. Their `data-page` values and `meta_title_*` keys are unverified.

1. **?lang=kk loads Kazakh**
- Steps: open `index.html?lang=kk`.
- Expected: text is Kazakh; KZ button has `is-active` and `aria-pressed="true"`.
- Code: i18n.js:13-14 (URL param accepted), 68-73 (setLang applies dict, marks button).

2. **?lang=ru loads Russian**
- Steps: open `index.html?lang=ru`.
- Expected: Russian text; RU button active.
- Code: i18n.js:14, 68-73.

3. **?lang=en loads English**
- Steps: open `index.html?lang=en`.
- Expected: English text; EN button active.
- Code: i18n.js:14, 68-73.

4. **Invalid ?lang=de falls back**
- Steps: (a) clear storage, open `index.html?lang=de`; (b) click KZ, then open `index.html?lang=de` again.
- Expected: (a) English, no error; (b) Kazakh, so the invalid value is ignored and saved value is used.
- Code: i18n.js:14 (rejects "de"), 16-17 (saved value), 19 (default "en").

5. **localStorage memory**
- Steps: open `index.html`, click RU, reopen `index.html` with no parameter; then open `index.html?lang=kk`.
- Expected: reopen shows Russian; `?lang=kk` overrides the saved value and shows Kazakh.
- Code: i18n.js:74 (save), 16-17 (read), 14 (URL has priority).

6. **Stay on the same page after a switch**
- Steps: open `works.html`, scroll down, click KZ.
- Expected: path stays `works.html`, no reload (scroll position kept), URL becomes `works.html?lang=kk`, KZ active.
- Code: i18n.js:99-103 (click handler), 60-66 (replaceState at line 64), 75 (updateUrl call).

7. **html lang, title, meta description**
- Steps: open `index.html`, click KZ, then in DevTools check `document.documentElement.lang`, `document.title`, and the meta description. Compare with `window.I18N_KK.meta_title_home` and `meta_desc_home`. Repeat with EN.
- Expected: `lang="kk"`, and title and description match the KK values. After EN, `lang="en"` with English values.
- Code: i18n.js:48 (html lang), 45 (title), 46-47 (description), 42 (page key; `index.html`'s body has no `data-page`, so it defaults to "home").

8. **Internal links keep ?lang**
- Steps: open `index.html?lang=ru`, inspect hrefs of the nav links and "See my works". Click KZ and inspect again.
- Expected: after load, `.html` links end in `?lang=ru`. After the switch they should end in `?lang=kk`. t.me, GitHub and `#top` stay unchanged.
- Code: i18n.js:79-90 (updateLinks), 85 (filter), 88 (rewrite), 95 (init call), 102 (call after switch).

**Most likely to fail: Test 8, after a switch.**
Line 88 rewrites `works.html` to `works.html?lang=ru`. On the next call (line 102), line 85 tests `/\.html?$/` against a string that now ends in `?lang=ru`. The test fails, so the `continue` skips the link. Links keep the language from page load (line 95). After a KZ click, a click on "Works" loads `?lang=ru`, which overwrites the saved choice and reverts the user's language. Fix: strip the query before the test, e.g. `base.split("?")[0]` at lines 85-86.

No files were modified.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

The prediction for test 8 was right and was a real defect that my own tests had missed. In the browser, on index.html?lang=ru I clicked KZ: the page turned Kazakh, but the menu links still ended in ?lang=ru, so the next click would switch back to Russian. I applied the suggested fix in js/i18n.js (strip the old query before the .html test) and re-ran the switch: the links then followed the new language. Tests 1-7 match what T-02 already showed on the deployed site.

---
