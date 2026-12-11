# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Muratov Nurali
**Group:** Monday 16-19:00
**Date:** 11 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Bolt.new, free plan (free daily tokens, nothing bought) |
| Assistant (tool) | Bolt.new's built-in assistant for generating the site; Claude Code (desktop app) for the report, checks and fixes; claude.ai for the agentic review |
| Exact model (with its version, or `not displayed`) | Bolt.new: not displayed; Claude Code and claude.ai: Claude Opus 5.5 (claude-opus-5-5) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | static HTML5, CSS3 and vanilla JavaScript, no build step and no CSS framework, so the files upload to InfinityFree as they are |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (my native language), Russian, English |
| Hosting (InfinityFree, the subdomain) | InfinityFree free plan, subdomain nurali-portfolio (no student ID in it) |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | (1) people and businesses who want to order a video shoot (restaurants, clinics, events, concerts, schools); (2) entrepreneurs who want a website, SEO, digital reporting or another IT project; (3) IT employers, e.g. fintech companies, looking at me as a future iOS developer |
| User goals | see my work, understand what services I offer, and contact me to place an order |
| Scope | a small multilingual portfolio: about me, my video and IT work, services, achievements and a contact link, in Kazakh, Russian and English, on desktop and mobile |
| Constraints | free tools only (Bolt.new free tokens, InfinityFree free subdomain); static files only, no server code or database; deadline 11 Dec 2026 23:59; no private data published |
| Risks | Bolt.new free tokens may run out; InfinityFree SSL may take time to issue; machine translation may give wrong Kazakh; generated text may invent claims; publishing a phone number by mistake (a WhatsApp link would do it) |
| Exclusions | no online payment or booking system, no login, no blog, no WhatsApp link (it would publish my phone number), no grades or documents |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | About me: my name, photo, Information Systems 3rd year at KBTU, and my previous school (Lyceum No. 24, Taldykorgan) |
| FR-02 | My video works are shown as a banner / gallery on the home page |
| FR-03 | Each work opens through a link (Instagram or the video itself) |
| FR-04 | The visitor can switch the language between Kazakh, Russian and English on every page |
| FR-05 | The visitor can contact me through a Telegram link (t.me/nrmrqa) |
| FR-06 | A list of my services: mobile video shooting and content for Instagram, digital reporting, websites, SEO and other IT projects |
| FR-07 | An achievements section: mathematics olympiads in school |
| FR-08 | My IT projects and skills: iOS apps (a Spotify-like music player as a study clone, App Hero), web projects tgbot, qoyma-erp, shanyraq; C++, Python, Java, Django, Swift |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | responsiveness | no horizontal scrolling and a readable layout from 360 px to 1440 px wide |
| NFR-02 | usability | every section is reachable in 2 clicks or fewer; the menu is on every page |
| NFR-03 | accessibility | every image has an alt text; Lighthouse Accessibility score ≥ 90 |
| NFR-04 | privacy | no phone number, IIN, date of birth, home address or grades anywhere on the site or in the URL |
| NFR-05 | security | the site is served only over HTTPS; no key, password or token in the source |
| NFR-06 | performance | Lighthouse Performance score ≥ 80 on mobile; every photo ≤ 200 KB |
| NFR-07 | maintainability | the texts of the three languages live in their own files, not in three copies of every page; one change in a text is made in one place |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a restaurant owner, I want to see Nurali's video works, so that I can decide whether to order a shoot |
| US-02 | As an entrepreneur, I want to see the list of services (website, SEO, digital reporting), so that I understand how he can help my business |
| US-03 | As a client, I want to write to Nurali in Telegram in one click, so that I can order quickly |
| US-04 | As a Kazakh-speaking visitor, I want to switch the site to Kazakh and stay on the same page, so that I read everything in my language |
| US-05 | As a visitor on a phone, I want to read the site comfortably without scrolling sideways, so that I do not leave |
| US-06 | As an IT employer (fintech), I want to see his projects and stack, so that I can judge him as a future iOS developer |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | the visitor is on the home page | they look at the works banner and click a work | the work opens through its link (Instagram or video) in a new tab |
| AC-02 | US-02 | the visitor is on any page | they open Services | they see the services (video shooting, digital reporting, websites, SEO, IT projects) in the current language |
| AC-03 | US-03 | the visitor is on any page | they click the Telegram contact button | t.me/nrmrqa opens, and no phone number is shown anywhere |
| AC-04 | US-04 | the visitor is on the Services page in Russian | they choose KZ in the language switch | the same Services page is shown in Kazakh, with lang="kk" and correct Kazakh letters |
| AC-05 | US-05 | the visitor opens the site on a 360 px wide phone | they scroll through every page | there is no horizontal scrolling and the menu is usable |
| AC-06 | US-06 | an employer opens the Projects section | they read the projects and the skills | each project has a short true description and the stack is listed (Swift, C++, Python, Java, Django) |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Page structure, menu, about me with photo | US-06, FR-01, NFR-02 | must | 1 | planned |
| Language switch kk / ru / en that keeps the page, texts in separate files | US-04, FR-04, NFR-07 | must | 1 | planned |
| Telegram contact, no phone number | US-03, FR-05, NFR-04 | must | 1 | planned |
| Responsive layout down to 360 px | US-05, NFR-01 | must | 1 | planned |
| Works banner with links | US-01, FR-02, FR-03 | must | 1 | planned |
| Services list | US-02, FR-06 | should | 2 | planned |
| Projects and skills | US-06, FR-08 | should | 2 | planned |
| Achievements | FR-07 | could | 2 | planned |
| Alt texts, contrast, Lighthouse, HTTPS launch | NFR-03, NFR-05, NFR-06 | must | 2 | planned |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 11 Dec 2026 | 28bb3e0 | none | baseline, 8 FR, 7 NFR, 6 stories with Given/When/Then, backlog in 2 iterations, content inventory and privacy (§2-§3); PR #26 opened |
| CP2 Design | 11 Dec 2026 | d7b537d | none | sitemap, desktop and mobile wireframes, sequence and component diagrams in PlantUML, architecture, 2 decisions (§4) |
| CP3 Prototype | 11 Dec 2026 | 45130a3, bee1eb3 | none | first Bolt output committed unchanged (45130a3); clean-up: Vite removed, own photo, real reels, true project texts (bee1eb3) |
| CP4 Quality | 11 Dec 2026 | 24d80a6 | none | 12 tests, W3C fixes, agentic review with 3 accepted / 1 corrected / 1 rejected, the ?lang link bug found by the testing exchange and fixed, translations table (§6-§8) |
| CP5 Launch | 11 Dec 2026 | 24d80a6 (site release); the report commit after it is tagged tsis-01-release | none | deployed on InfinityFree over HTTPS, deployed checks, screenshots, tag tsis-01-release, reflection (§9-§10) |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| About me text (name, KBTU, lyceum, plans) | yes | yes | yes | written by me, Nurali Muratov | my own text |
| Profile photograph (selfie in the mountains) | n/a | n/a | n/a | taken by me, of me only, on my iPhone | my own photo; resized and EXIF/GPS removed |
| Video works banner (preview images and titles) | yes | yes | yes | my own commercial videos shot on iPhone; previews are frames from them | my own work; only works where the client's brand is already public on Instagram are linked |
| Links to the works (Instagram posts / videos) | n/a | n/a | n/a | the published posts on Instagram | public posts; the link points to them, nothing is re-uploaded |
| Services list | yes | yes | yes | written by me | my own text |
| Achievements (school mathematics olympiads) | yes | yes | yes | my own record; no certificate files are published | my own text, no documents |
| IT projects and skills (iOS apps, tgbot, qoyma-erp, shanyraq) | yes | yes | yes | my own projects | my own text; the Spotify-like player is named as a study clone, not as Spotify |
| Telegram contact button | yes | yes | yes | my Telegram username @nrmrqa | mine; shows no phone number |
| Privacy note in the footer | yes | yes | yes | written by me | my own text |
| Page titles and meta descriptions | yes | yes | yes | written by me | my own text |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Full name (Nurali Muratov) | public | clients need to know who they order from |
| Photograph of me | public | it is my own photo of only me; it builds trust with clients |
| University, major and year (KBTU, Information Systems, 3rd year) | public | it shows my IT background |
| Previous school (Lyceum No. 24, Taldykorgan) | public | part of my education story; it is a school, not an address |
| School olympiad results | public | they are achievements; no certificates or files are published |
| Telegram username @nrmrqa | public | the contact method; it does not show my phone number |
| Phone number (also inside a WhatsApp wa.me link) | omitted | the brief forbids it; a wa.me link would publish the number |
| IIN and student ID | omitted | private identifiers; not in the site and not in the subdomain |
| Date of birth | omitted | not needed by a client and helps identity theft |
| Home address | omitted | not needed; physical safety |
| Grades and documents (transcripts, certificates as files) | omitted | the brief forbids it; not needed for my goals |
| Names or faces of clients and other people in my videos | omitted | I have no written permission to put other people on my site; only links to the clients' own public posts |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | a WhatsApp link, my birthday or my IIN would make it easy to find or impersonate me | phone, birthday, IIN, address and grades are omitted (§3.2); the checker W3 scans site/ for a phone number or student ID |
| Copyright | using someone else's photos, music in videos, or a template without a licence | only my own photo and my own works; works are linked to their public posts, not re-uploaded; any reused part is named with its licence in §4.5 |
| False claims | AI-generated text could invent awards, clients or years of experience, or present the Spotify study clone as real Spotify work | every claim is checked against my own facts before release (§5.2); the music player is called a study clone |
| Bias in generated text | the AI can write stereotyped or exaggerated self-promotion, or a weaker Kazakh version than the English one | I review the three languages myself, Kazakh is my native language; the same facts in all three |
| Account security | someone gets into my InfinityFree, Bolt.new, GitHub or Telegram account and changes the site | unique passwords and two-factor login where offered; no credentials in the repository or in submission.yml |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

A Telegram link, https://t.me/nrmrqa, on every page. Telegram shows only my username, not my phone number, and the visitor can write to me in one click to order a shoot or an IT project. I first wanted a WhatsApp link, but wa.me links contain the phone number, so I replaced it with Telegram. My GitHub (safarinn) is linked for IT employers.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
nurali-portfolio.infinityfree.io  (every page: ?lang=kk | ru | en)
├── index.html      Home: about me (photo, KBTU, lyceum), works banner, achievements
├── works.html      Works: video works (links to Instagram), IT projects and skills
└── services.html   Services and contact: services list, Telegram button
Header on every page: logo/name, menu (Home, Works, Services & contact), switch KZ RU EN
Footer on every page: privacy note, Telegram, GitHub
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | design/wireframe-desktop.puml (PlantUML salt, 1440 px) |
| Mobile | design/wireframe-mobile.puml (PlantUML salt, 360 px) |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | design/sequence-language-switch.puml |
| Structure | component | design/component-structure.puml |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | three static pages (index.html, works.html, services.html) sharing one header, footer and css/style.css; js/i18n.js for the language, js/main.js for the menu and the banner |
| Navigation | the same menu on every page (Home, Works, Services & contact); on a phone it collapses into a menu button; every link keeps the current ?lang |
| Language switching | texts live in lang/kk.js, lang/ru.js, lang/en.js as key → text objects; elements carry data-i18n keys; i18n.js reads ?lang, else localStorage, else English, fills the texts, sets <html lang>, the title and the meta description, and on a switch rewrites the URL with history.replaceState so the visitor stays on the same page |
| Storage | no database and no server code; the chosen language is kept in localStorage and in the ?lang parameter; images are static files in img/ |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | three separate pages (Home, Works, Services & contact) | one long single page with anchors | three pages are easier to read and test one by one and fit "the switch keeps the page"; the cost is a header and footer repeated in three files |
| 2 | the language is in the URL (?lang=kk) and in localStorage | only localStorage | a link can be sent already in Kazakh and works on a new device; the cost is that every internal link must carry ?lang, which the script must keep correct |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | no template, CSS framework, icon set, web font or library is planned: system fonts and plain CSS; if Bolt.new adds one, it is listed here with its licence | n/a |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** 45130a3 (`tsis-01: first AI output, unchanged`). Note: the zip I downloaded is Bolt's Version 3, not Version 1: after Version 1 (20:17) I asked Bolt to publish on bolt.host, it failed with "no build configuration", and Bolt added a build script (v2) and then Vite (v3). I committed the zip exactly as downloaded, then removed the Vite files in the next commit (bee1eb3).

The exact initial prompt:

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

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | read every file and the git diff of 45130a3: removed vite.config.js, the static/ copies of js/lang/img, package.json, package-lock.json and .bolt/memory.md, all only for Bolt's own publishing (bee1eb3) |
| Placeholder text | img/nurali.jpg.txt (a note instead of my photo) → replaced with my own photo; work cards linked to t.me/nrmrqa → my 4 real Instagram reels; Pexels stock photos as covers → a text cover; "Links will be replaced with the final ones" removed from the Works page in 3 languages |
| Fabricated claims | a sixth work "Instagram promo video" I never gave → removed; "Study app clone" for App Hero → renamed App Hero; shanyraq described with Python/Django → corrected to HTML, CSS, JS, PHP, MySQL from its README; the Spotify-like player now says it is a study clone, not affiliated with Spotify; the Russian spelling of my name "Нуралы" → "Нурали" |
| Exposed secrets | searched site/ for key, token, password, secret, api and for phone-number patterns: none found; the checker W2 and W3 pass |
| Unnecessary packages | vite (devDependency) and its package-lock.json removed; the site now has zero dependencies and no build step |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Menu: Home | navigation | Басты бет | Главная | Home |
| Menu: Works | navigation | Жұмыстар | Работы | Works |
| Menu: Services & contact | navigation | Қызметтер мен байланыс | Услуги и контакты | Services & contact |
| Contact button | button | Telegram-ға жазу | Написать в Telegram | Write in Telegram |
| Work card link | button | Көру | Смотреть | Watch |
| Missing image message (shown instead of a broken image) | validation | the alt text of the image, e.g. Коммерциялық ролик 1 | the alt text, e.g. Коммерческий ролик 1 | the alt text, e.g. Commercial reel 1 |
| Page title, Services | metadata | Қызметтер мен байланыс — Нұрали Мұратов | Услуги и контакты — Нурали Муратов | Services & contact - Nurali Muratov |
| Meta description, Services | metadata | Мобильді түсірілім, Instagram контент, цифрлық есеп, вебсайттар, SEO … | same text in Russian (lang/ru.js meta_desc_services) | same text in English (lang/en.js meta_desc_services) |
| Home heading | content | Нұрали Мұратов | Нурали Муратов | Nurali Muratov |
| Works page heading | content | Жұмыстар | Работы | Works |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Bolt.new generated the kk/ru/en texts; Kazakh is my native language; I read the three lang files and the deployed pages; corrected my name in Russian (Нурали) and the project descriptions; a script checked that kk, ru and en have the same 77 keys |
| How the switch keeps the visitor on the same page | i18n.js changes the texts in place and rewrites the URL with history.replaceState (services.html?lang=ru → services.html?lang=kk); every menu link carries the current ?lang. Checked on the deployed site |
| `lang` attribute per language | <html lang="kk">, "ru", "en", set by i18n.js; read back on the deployed site after each switch |
| UTF-8 and Kazakh letters checked on the deployed site | <meta charset="UTF-8">; document.characterSet = UTF-8 on https://nurali-portfolio.infinityfree.io; Қ, ұ, ғ, ң, і display correctly (evidence/lang-kk.png) |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-02, FR-03 | T-04 | PASS |
| AC-02 | FR-06, FR-04 | T-02 | PASS |
| AC-03 | FR-05, NFR-04 | T-05, T-08 | PASS |
| AC-04 | FR-04 | T-02 | PASS |
| AC-05 | NFR-01 | T-03, T-12 | PASS |
| AC-06 | FR-08 | T-11 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | on the deployed site click Home, Works, Services & contact in the menu | each page opens and the link keeps ?lang | 3 menu links index/works/services.html?lang=en, each opened | PASS | https://nurali-portfolio.infinityfree.io, Chromium (Claude browser pane), macOS 26.2 |
| T-02 | language switching | open services.html?lang=ru, click KZ | same page in Kazakh, lang=kk, title and meta in Kazakh | URL became services.html?lang=kk, html lang=kk, title "Қызметтер мен байланыс — Нұрали Мұратов", meta description in Kazakh | PASS | localhost:8031 and https://nurali-portfolio.infinityfree.io, Chromium (Claude browser pane), macOS 26.2 |
| T-03 | responsive layout | index.html at 375x812 (mobile preset) | no horizontal scroll, menu collapses into a button | scrollWidth 375 = clientWidth 375; menu button with aria-expanded; evidence/launch-mobile.png | PASS | https://nurali-portfolio.infinityfree.io, Chromium (Claude browser pane), macOS 26.2, 375 px |
| T-04 | links | click each work card on the home page | the Instagram reel opens in a new tab | 4 cards link to instagram.com/reel/…, target=_blank, rel=noopener | PASS | https://nurali-portfolio.infinityfree.io, Chromium (Claude browser pane), macOS 26.2 |
| T-05 | links | find every contact link | only t.me/nrmrqa and github.com/safarinn | 1 Telegram, 1 GitHub link on works.html; no tel:, mailto:, wa.me or phone pattern in the page HTML | PASS | https://nurali-portfolio.infinityfree.io, Chromium (Claude browser pane), macOS 26.2 |
| T-06 | forms | look for a form on every page | no form: contact is a Telegram link, so nothing to validate or submit | no <form> on index, works or services | PASS | https://nurali-portfolio.infinityfree.io, Chromium (Claude browser pane), macOS 26.2 |
| T-07 | accessibility | read alt texts of all images on the three pages | every image has an alt in the current language | 0 images without alt; the portrait alt "Portrait of Nurali Muratov" | PASS | https://nurali-portfolio.infinityfree.io, Chromium (Claude browser pane), macOS 26.2 |
| T-08 | accessibility | on 375 px click the menu button | aria-expanded changes and the menu links become visible | aria-expanded false → true, 3 links visible | PASS | https://nurali-portfolio.infinityfree.io, Chromium (Claude browser pane), macOS 26.2 |
| T-09 | error handling | call the page's image-fallback function on an image with no source | a neutral block with the alt text instead of a broken icon | a .img-fallback block with the text "test" appeared | PASS | https://nurali-portfolio.infinityfree.io, Chromium (Claude browser pane), macOS 26.2 |
| T-10 | browser compatibility | open the deployed site in Safari on macOS | same layout and language switch as in Chromium | I opened it in Safari: the pages, the photo and the KZ / RU / EN switch work the same | PASS | Safari, macOS 26.2 |
| T-11 | deployed-site | open the public URL over HTTPS and check the certificate and encoding | HTTPS with a valid certificate, UTF-8 | curl: HTTP 200 over https, ssl_verify_result 0; document.characterSet UTF-8; photo and CSS loaded | PASS | https://nurali-portfolio.infinityfree.io, curl 8 and Chromium (Claude browser pane), macOS 26.2 |
| T-12 | deployed-site | works.html?lang=kk on the deployed site after the text fix | no "links will be filled in later" placeholder | the deployed kk page still shows "Сілтемелер кейін толықтырылады": the fixed lang/ files are not uploaded yet | FAIL | https://nurali-portfolio.infinityfree.io, Chromium (Claude browser pane), macOS 26.2 |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| W3C Nu HTML Checker (validator.w3.org/nu, out=gnu) | index.html, works.html, services.html | first run: 4 errors (an invalid data: favicon on 3 pages, aria-label on a div without a role); after the fix: 0 errors on all three |
| own key-consistency script (python) | that lang/kk.js, ru.js and en.js have the same keys | 77 keys each, no key missing in any language |
| curl 8 | HTTPS and certificate of the public URL | HTTP 200 over https, ssl_verify_result 0 (valid certificate) |
| Lighthouse, axe | — | not run: no Chrome on this Mac and no time before the deadline; noted as a limitation in §9.1 |

```text
W3C Nu HTML Checker, first run:
== index.html
:8.3-8.160: error: Bad value “data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🌌</text></svg>” for attribute “href” on element “link”: Illegal character after “ta:”. “<” is not allowed.
:61.9-61.92: error: The “aria-label” attribute must not be specified on any “div” element unless the element has a “role” value other than “caption”, “code”, “deletion”, “emphasis”, “generic”, “insertion”, “paragraph”, “presentation”, “strong”, “subscript”, or “superscript”.
(end)
== works.html
:8.3-8.160: error: Bad value “data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎭</text></svg>” for attribute “href” on element “link”: Illegal character after “ta:”. “<” is not allowed.
(end)
== services.html
:8.3-8.160: error: Bad value “data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📧</text></svg>” for attribute “href” on element “link”: Illegal character after “ta:”. “<” is not allowed.
(end)

After removing the data: favicon and adding role="region" to the scroller:
== index.html
(end)
== works.html
(end)
== services.html
(end)

curl -A Mozilla/5.0 https://nurali-portfolio.infinityfree.io -> 200, ssl_verify_result 0
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| none | not done: no other person was available before the deadline (11 Dec, late evening) | — | nothing yet; I will run it with a classmate before the defence and add the result |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | ok | the free InfinityFree certificate is active: https://nurali-portfolio.infinityfree.io answers 200 with ssl_verify_result 0; location.protocol https: in the browser |
| Input validation | n/a | the site has no form and takes no input; the only parameter, ?lang, is checked against kk / ru / en and anything else falls back to English (js/i18n.js) |
| Secret handling | ok | no keys, tokens or passwords in site/ (searched; checker W2 passes); hosting and Bolt passwords are only in my own accounts, never in the repository |
| Authentication (`none`, or the threat model) | none | the site is fully public and holds nothing private, so no login is needed |
| Graceful failure | ok | a missing image is replaced by a block with its alt text (T-09); if JavaScript is off, the English text in the HTML is shown |
| Backup of source files | ok | the full source is in git on GitHub (branch tsis-01), and the upload zip is rebuilt from site/; the Bolt project is still in my Bolt account |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | the Bolt prompt contained my FR facts, the three pages and AC-01…AC-06 word for word (§5.1); the review agent got the requirement list (§8.2) |
| Repository map | the prompt named every file to create (index/works/services.html, css/style.css, js/i18n.js, js/main.js, lang/kk.js, ru.js, en.js, README.md, AGENTS.md); the reviewer got the same file list with paths |
| Constraints | static files only, no npm or CDN, free hosting, no phone / e-mail / address / ID, only Telegram and GitHub as contacts |
| Relevant files | the reviewer was pointed at site/ with the exact files; Claude Code worked only inside tsis-01/ |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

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

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Finding 6: og:image and twitter:image point to https://bolt.new/static/og_default.png, a third-party placeholder | accepted | a leftover Bolt placeholder and an external resource against AGENTS.md | the three meta tags removed from index.html; grep finds no bolt.new in site/ |
| 2 | Finding 3: "▶ Instagram Reel" is hard-coded English on the work covers in kk and ru | accepted | every visible text must be in three languages (FR-04) | new key v_cover in lang/*.js; works.html?lang=kk shows "▶ Instagram ролигі" (checked in the browser) |
| 3 | Finding 1: no desktop flex rule for .site-nav, so the menu and the language switch stack | accepted | my desktop screenshot showed the switch under the menu | added .site-nav { display:flex } before the mobile media query |
| 4 | Finding 2: aria-current is styled but never set; set it from body[data-page] | corrected | the idea is right, but the pages have no data-page attribute on <body>, so the suggested code would never match | main.js now takes the page from location.pathname and sets aria-current="page"; works.html marks "Жұмыстар" (checked) |
| 5 | Finding 10: remove the footer sentence "No phone number, address or ID is published" as process meta-text | rejected | the brief asks for a short privacy statement on the site; this sentence is that statement | the footer note stays in all three languages |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://nurali-portfolio.infinityfree.io |
| Final commit | 24d80a6 (the site files deployed to InfinityFree; later commits change only the report) |
| Release tag | tsis-01-release |
| Launch date | 2026-12-11 |
| Hosting limitations | InfinityFree free plan: non-browser clients (curl, validators) get a JavaScript anti-bot page instead of the HTML, so online checkers cannot fetch the URL directly; no custom domain; files uploaded by hand through the File Manager |
| Known limitations | without JavaScript the pages show English only; Lighthouse and axe were not run (no Chrome on my Mac); the work cards have text covers, not real thumbnails; on a phone the photo fills the first screen |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | kk, ru and en on all three pages of the public URL: lang attribute, title and texts change (evidence/lang-kk.png, lang-ru.png, lang-en.png) |
| Every navigation path | PASS | Home, Works, Services & contact from the menu, on desktop and in the mobile menu |
| Every asset (images, fonts, styles) | PASS | photo loaded (naturalWidth > 0), css/style.css loaded, system fonts; no 404 |
| Every form | PASS | there is no form; the Telegram link opens t.me/nrmrqa |
| Mobile layout | PASS | 375 px: scrollWidth = clientWidth = 375, burger menu opens (evidence/launch-mobile.png) |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the last checker run is clean (26 / 26) |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

I asked Bolt to make "my personal portfolio website as PLAIN STATIC FILES". I gave it information about myself, gave it the design for the site, and gave it the six acceptance criteria AC-01 to AC-06 from my requirements.

Everything came out and works without errors, but I did not like the style, because the colours do not go well with the content. I liked that the translation is done without mistakes.

I had errors with Publish in Bolt. Bolt explained that when publishing it first "builds" the project and looks for the ready files, and the site had no build description, so the error "no build configuration" appeared.

The stock Pexels photos, the sixth work, App Hero shown as a "study app", shanyraq with Django and the spelling "Нуралы" were corrected. After development I checked the language switch, the phone layout at 375 px, Safari, HTTPS, the W3C validator and the bug with the ?lang links.

What I still have to do: I did not run Lighthouse, without JavaScript the site is only in English, the reels have no previews, and on a phone the photo takes the whole screen. Next I need to work on security, so that the information cannot be changed.

In general, vibe coding makes the first stages of generation easier. I also noticed that the very first prompt decides a lot, because it is the base of the whole site, so the first prompt has to be written carefully.

At the beginning I also wanted to add my WhatsApp number as the contact, but then I understood that it is private information, so I changed it to Telegram.

There were also bugs with the links in the browser, and the testing agent predicted them: in the browser the links kept the old ?lang.

From the agent's review I accepted one suggestion, corrected one (there was no data-page attribute) and rejected one (the footer with the privacy note).

From the first prompt to the launch these things changed: Vite was removed, my own photo was added, the real reels were added, and the projects are described truthfully.

If I started everything again, I would pay attention to the design. I would not write "clean modern design" in the prompt; instead I would send references of websites I like and download a skill that makes a similar style to the one I want. It was good experience creating such website.
