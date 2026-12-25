# Portfolio of Yani Mohellebi

[![CI](https://github.com/yanimohellebi26/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/yanimohellebi26/portfolio/actions/workflows/ci.yml)

The site I send with my applications for AI engineering positions: my current role, my
studies, my research and my projects, in French and in English.

Live site: <https://www.yanimohellebi.tech>

## What the site does

- Six pages (home, projects, research, background, résumé, contact), each at two addresses:
  `/research` in French, `/en/research` in English. An English address always opens in
  English. The other one follows the visitor's choice, or else their browser, and the address
  bar then shows the page's address in that language. Switching language keeps the page and
  the reading position. Each address has its own title, description and share card, readable
  without JavaScript. `?lang=en` also works.
- The site opens on its blue theme for everyone; a visitor can switch to the light one and
  the choice is kept.
- Every page reads the same data files, `src/data/profile.js` and `src/data/projects.js`.
  The page descriptions, the command palette and the assistant read them too, so a fact is
  written once.
- The five projects of the home page each have their own page (`/project/<id>`): the
  question, what I built, what I measured and the limits, with captures and figures taken
  from the project itself. Each page ends on the next project.
- The projects list filters by field and by "has a demo". The filter is kept in the address
  (`/project?cat=ml&demo=1`) and each entry has its own link (`/project#p-<id>`).
- Every page ends with a link to the next one, so a visit can go on without the menu.
- A site assistant answers questions about my background (see [Site assistant](#site-assistant)).
- A command palette (`Ctrl+K` or `⌘K`) opens a page or a project, downloads the résumé or
  copies my email address.
- The point-cloud project, from my research internship, plays a recording of its two live
  demos, in Earlier work on the research page and in the projects list: a LiDAR block of
  Lille segmented by PointNet++, then cubes whose faces PointNet labels in the browser.

## Design

The site is printed in one ink. It opens as a blueprint, pale text on Prussian blue
(`#00243E`). The light theme is the same print in positive, Prussian blue ink (`#003153`) on
a faintly blue paper (`#F3F6FA`), where the only dark surfaces are the buttons on the
pictures. Both themes read the same colour variables (`src/index.css`,
`tailwind.config.js`). A yellow (`#FFD84D`) is kept for the main button, link hover and one
highlighted date.

The top of each page sits on a lighter ground crossed by a drafting grid, whose heavy lines
fall on the edges of the text column. The grid is drawn with CSS gradients, so there is no
image to download, and it fades out under the heading: the rest of the page is read on a
flat colour.

The home page shows my portrait as a bust cut out from its background, down to the middle of
the chest. Its shoulders and sides fade out in the file itself, so it melts into the page in
both themes, with a faint cool light along the hair and shoulders and a glow behind the head.
On a wide screen it stands at the right of my name and the five lines under it, and the
drafting grid reaches down around its shoulders; on a narrower screen it is smaller, next to
the buttons. The whole bust fits in the first screen of a laptop whose browser window is 640
pixels high. The selected projects below all show their pictures at one size.

Under a mouse, a soft light follows the pointer across the page. It lies under the text and
the pictures, on the background and the grid. A block that opens something comes forward
when the pointer reaches it: a translucent sheet grows in behind it with a soft shadow, the
light shows on the sheet where the pointer is, the block rises by two pixels and its picture
comes 3 % closer. A yellow highlighter runs under its name, and the other entries of its
list step back one tone. In the blue theme the name turns yellow over a yellow line instead,
since a translucent yellow band looks olive on blue. This applies to a project with its own
page, a project whose details unfold, a research work, the block that names the next page
and the five lines under my name on the home page, and a click anywhere on such a block
follows its link or unfolds its details. A block that opens nothing stays flat. A touch
screen gets the plain page, and with reduced motion there is no light and nothing moves,
though the tones still change.

Headings use Latin Modern Roman 17, the typeface of my LaTeX résumé, and the text uses Fira
Sans. Both are served from `public/fonts`, so the site makes no third-party font request.

Text starts on the left edge of a 72rem column, and on wide screens the section names sit in
a side column, as on a résumé. A project gets a picture only when there is a capture of it
running or a figure from its results. A project with a live demo can also carry a short
silent recording of it, which plays over the picture when a mouse rests on it, or from the
button on the picture. The browser fetches the recording at that moment only. Opening the
picture larger plays the recording in its own size, from where it was, with the browser's
controls (pause, full screen). A project whose work cannot run online can play a demo drawn
in the page instead, in the same places and the same way; none does at the moment.

## Stack

| Layer | Tools |
|---|---|
| Front end | React 17 (Create React App), React Router 6, Tailwind CSS 3, react-icons |
| Assistant back end | Gemini 3.5 Flash through Vertex AI, called with the OpenAI Node SDK. Express 4 (local), Vercel serverless function (production) |
| Contact form | EmailJS (browser SDK) |
| Quality | ESLint (`react-app` config), Jest and Testing Library, GitHub Actions |
| Hosting | Vercel, custom domain `www.yanimohellebi.tech` |

## Project structure

```
api/chat.js              Vercel serverless function: POST /api/chat (production)
server/index.js          Express server: POST /api/chat (local development, port 5001)
shared/chat.js           What both do with a question: checks, limits, model call, errors
shared/llm.js            Which model answers: Gemini on Vertex AI, or OpenAI
shared/systemPrompt.js   Prompt of the assistant, generated by `npm run prompt`
shared/pages.json        Title, description and share picture of each page, generated by `npm run prompt`
shared/thumbs.json       Fingerprints of the pictures the thumbnails were made from
scripts/pages.js         After the build, writes one HTML file per address from that list, the sitemap in
                         both languages, and the résumés at fixed addresses (/cv-yani-mohellebi-fr.pdf,
                         /cv-yani-mohellebi-en.pdf)
scripts/share.py         Makes the share pictures (public/share/) from the covers of the project pages
scripts/thumbs.py        Makes the small pictures of the projects list (public/thumbs/)
scripts/card-en.html     The English share card, to capture at 1200 x 630
src/
  App.js, routes.js      Layout, pages and old addresses that redirect
  i18n.js                Language choice and typography (French spacing, apostrophes)
  context/               Language, theme, and the router that keeps the address in the language read
  data/addresses.js      The address of a page in each language
  data/profile.js        Who I am: role, education, experience, skills, research
  data/projects.js       The projects: texts, links, pictures, fields
  data/projectText.js    Splits a project's title and description into the parts a page shows
  data/studies.js        The write-ups of the projects that have their own page
  data/assistant.js      What the assistant knows, built from profile.js and projects.js
  components/            One folder per page, plus the navigation, footer, palette, assistant
  components/ui.js       Shared building blocks (page header, section, résumé-like entry)
public/                  index.html (fonts, meta tags), fonts, icons, sitemap, share image, one gameplay video
vercel.json              Security headers, cache headers for the hashed build files and the fonts
```

## Run locally

Requirements: Node.js 22 (the version used by CI) and npm.

```bash
npm ci
cp .env.example .env      # then set VERTEX_API_KEY and VERTEX_PROJECT to get answers from the model

npm run server            # terminal 1: assistant API on http://localhost:5001
npm start                 # terminal 2: site on http://localhost:3000
```

`npm start` proxies `/api/*` to port 5001 (the `proxy` field of `package.json`), so the
front end calls the same relative address `/api/chat` locally and in production. Without
`npm run server`, or without a key, the site still works: the assistant answers from the
site's own data.

| Variable | Used by | Purpose |
|---|---|---|
| `VERTEX_API_KEY`, `VERTEX_PROJECT` | `server/`, `api/` | Gemini through Vertex AI (express mode key and its project), server side only (never prefix them with `REACT_APP_`) |
| `VERTEX_LOCATION`, `GEMINI_MODEL` | `server/`, `api/` | Optional, default to `global` and `gemini-3.5-flash` (`gemini-3.5-flash-lite` is cheaper but answered an English question in French) |
| `OPENAI_API_KEY`, `OPENAI_MODEL` | `server/`, `api/` | Used only when the Vertex variables are absent; model defaults to `gpt-4o-mini` |
| `CHAT_DAILY_LIMIT` | `server/`, `api/` | Optional, calls to the model per day and per running instance, defaults to `200` |
| `CLIENT_ORIGIN` | `server/` | Optional CORS origin for the Express server |
| `PORT` | `server/` | Optional, defaults to `5001` |

## Site assistant

```
Browser (Chatbot.js) ──POST /api/chat { message, history }──▶ server/index.js  (local)
                                                         └──▶ api/chat.js      (Vercel)
                                                                   │
                                                  shared/chat.js: checks and limits
                                          prompt (shared/systemPrompt.js)
                                          + the end of the conversation + the question
                                                                   ▼
                                    Gemini 3.5 Flash on Vertex AI (OpenAI-compatible API)
```

- The key of the model never reaches the browser: both back ends read it from the environment.
- The prompt is generated. `src/data/assistant.js` builds it from `profile.js` and
  `projects.js`, and `npm run prompt` writes it to `shared/systemPrompt.js`. A test fails
  when the two differ, so the assistant cannot keep an old fact after the pages change.
- Input checks: the message is required and limited to 500 characters. Only the last 10
  messages are kept, 8,000 characters in all, and they are quoted to the model as context:
  nothing the browser sends is passed off as an answer of the assistant.
- Answers are capped at 700 tokens, at a temperature of 0.2. One that reaches the cap is cut
  after its last whole sentence, and the page says so.
- Rate limit: 20 requests per minute per IP, and 200 calls to the model per day. The counters
  are in memory, one per running instance, reset whenever a new one starts.
- When the request fails (no server, no key, quota, network), `localAnswer` in
  `src/data/assistant.js` answers by topic from the same data, and gives my email address
  when it has nothing to say.

## Edit the content

`src/data/profile.js` holds the person. It follows my LaTeX résumé, kept in a separate
repository: when one changes, the other does too.

`src/data/projects.js` holds the projects. Each one has an `id`, a `category` (one of
`CATEGORIES`), a `title` written as "Name — what it is" and a `description`, both in French
and English. The list shows the name, the rest of the title, then the first sentence of the
description, or `summary` when that sentence reads badly alone. The other sentences open
under "Details". A description ends with `**Tech stack:** a, b, c` (`**Technologies
utilisées :**` in French), which becomes the line of technologies. Optional fields:

- `imgPath`: a capture or a figure stored in `src/Assets/Projects/real`, with `imgSize`,
  the width and height of the file (a test compares them with the file, and the page keeps
  the picture's place before it loads). A capture is shown whole, at its own proportions.
  `imgFit: "figure"` puts a chart on a white sheet.
- `clip`: a recording of the live demo as `{ mp4, webm, size, seconds, shows }`, for a
  project that has a `demoLink`. It has the proportions of the picture and of the cover of
  the project's page, since it plays over them. `shows` says in one sentence, in both
  languages, what happens in it, for a visitor who cannot see it. See
  [Recording a demo](#recording-a-demo). A project whose work cannot run online can have
  `{ live, seconds, shows }` instead: a demo drawn in the page (`live` names it in `LIVE`,
  `src/components/ui.js`), played the same way in rounds of `seconds`. Its `shows` says what
  it is and no more. The site has one, `HouseCloud.js`: a house drawn from the same parts as
  the internship's houses, coloured by the labels it was built with. No card uses it now.
- `summary`: at most 270 characters. It is what a visitor reads in the list, so it says what
  the project found or does, with one figure at most.
- `ghLink` for a public repository, or `privateRepo: true`, which names the repository as
  private instead of linking to a page that answers 404.
- `repos` for an entry that groups several repositories: a list of `{ label, ghLink }` or
  `{ label, privateRepo: true }`.
- `demoLink` for a live demo, a video or a notebook, with `demoLabel` when it is not a live
  demo. Open the link before adding it: a page can answer 200 while its database is paused.
  `demoLang: "fr"` for a demo that speaks only French: its English link says so.
- `moreLinks` for a report or another document.
- `status: "wip"` or `"concept"` for a project that is not finished or not started.

Entries are shown in file order, AI work first. The home page shows `FEATURED_IDS`, in that
order, and those entries carry `featured: true`. After a change to either file, run
`npm run prompt`, then the tests. A new project page also needs a line in `public/sitemap.xml`
and its share picture (`python3 scripts/share.py`).

`src/data/studies.js` holds the project pages, one entry per project `id`. An entry has a
`context` line, then `question`, `built`, `results` and `limits` (lists of paragraphs in
both languages; a section left out is not shown), a `cover` and an optional `figure`. Each
entry starts with a comment that names the README or report its figures come from: check a
number there before changing it. A project with an entry gets its page and its link in the
list; its address goes in `public/sitemap.xml` by hand, and a test fails while it is
missing. The tests also check that both languages carry the same numbers.

The résumé page shows `src/Assets/CV.pdf` (English) and `CV-fr.pdf` (French) with a picture
of each. The résumé repository builds the four files (`make site`).

### Recording a demo

A clip is a screen recording of the demo that is online, used as a visitor would use it:
fifteen seconds that show its best moments (a session replayed, a question answered, a map
zoomed). The files go in `src/Assets/Projects/real` next to the pictures: 1280 x 800, 30
frames per second, no audio track, under 1 MB each. With ffmpeg, from any screen recording:

```bash
ffmpeg -i recording.mkv -an -vf "fps=30,scale=1280:-2,format=yuv420p" \
  -c:v libx264 -preset slow -crf 27 -movflags +faststart name-clip.mp4
ffmpeg -i recording.mkv -an -vf "fps=30,scale=1280:-2,format=yuv420p" \
  -c:v libvpx-vp9 -b:v 0 -crf 36 name-clip.webm
```

The browser takes the MP4 file when it can play it and the WebM file otherwise. When the
demo has changed since the picture was taken, I retake the picture from the recording, so
the clip starts from what the visitor was looking at. The tests compare the declared size
with the file and the proportions with the picture and the cover.

## Tests and CI

```bash
npm run lint              # ESLint on src/, api/, server/, shared/, scripts/ (no warning allowed)
CI=true npm test          # Jest and Testing Library, single run
CI=true npm run build     # production build; with CI=true, lint warnings fail it
```

- `src/App.test.js` renders the whole site: navigation, skip link, pages.
- `src/components/Projects/Projects.test.js` covers the list: order, filters, links,
  private repositories, pictures, demo clips, the link to one entry.
- `src/data/projects.test.js` and `src/data/profile.test.js` check the data: both languages
  present, ids and links consistent, plain copy, the points that must match the résumé.
- `src/data/assistant.test.js` checks the generated prompt and the offline answers.
- `src/data/chat.test.js` checks what both servers do with a question, with a fake model: limits,
  malformed requests, cut answers, errors.
- `src/data/pageMeta.test.js` checks that every page has its own title, description, address and
  share picture in its HTML, before any JavaScript runs.

The GitHub Actions workflow (`.github/workflows/ci.yml`) runs lint, tests and the production
build on every push to `main` and on pull requests.

## Deployment (Vercel)

1. Import the repository in Vercel (framework preset: Create React App). Build command
   `npm run build`, output directory `build`.
2. Vercel deploys every file of `api/` as a serverless function, so `api/chat.js` serves
   `POST /api/chat` with no extra configuration.
3. Add `VERTEX_API_KEY` and `VERTEX_PROJECT` (or `OPENAI_API_KEY`) under
   *Settings → Environment Variables*, then redeploy. `shared/llm.js` picks the provider;
   `vercel.json` gives `api/chat.js` 35 s, enough for one retry.
4. The custom domain `www.yanimohellebi.tech` is attached under *Settings → Domains*.
5. `vercel.json` sets a one-year browser cache on `/static/*` and `/fonts/*`. The build
   files carry a content hash in their name, so a new build gets new addresses. The font
   files never change; a new font would get a new file name.

## Credits and license

This site started from the open-source portfolio template by
[Soumyajit Behera](https://github.com/soumyajit4419) (MIT) and has since been rewritten:
design, pages, data and assistant.

Code under the [MIT License](LICENSE). Latin Modern Roman is under the GUST Font License and
Fira Sans under the SIL Open Font License (see `public/fonts`). The texts, pictures and
résumé under `src/Assets/` describe me and my work: please do not reuse them as your own.
