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
| CP1 Requirements | | | | |
| CP2 Design | | | | |
| CP3 Prototype | | | | |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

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

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
