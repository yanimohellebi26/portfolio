# Portfolio — Yani Mohellebi

[![CI](https://github.com/yanimohellebi26/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/yanimohellebi26/portfolio/actions/workflows/ci.yml)

Personal portfolio of an AI engineering student (agentic LLM systems, RAG, 3D vision),
with a chat assistant that answers questions about my projects and background.

**Live site:** <https://www.yanimohellebi.tech>

## Features

- **Bilingual FR/EN** interface, switchable at any time (`src/context/LanguageContext.js`).
- **Projects page** with category filters, fed by a single data file (`src/data/projects.js`).
- **AI chat assistant**: answers through OpenAI from a server-side proxy, with a local
  keyword-based fallback when the API is unavailable (see [Chat assistant](#chat-assistant)).
- **Command palette** (`Ctrl+K` / `⌘K`) to jump to a page, a project, or copy the email.
- **Résumé viewer** in the browser (pdf.js through `react-pdf`) and PDF download.
- **Live GitHub activity** on the home page (public GitHub API, no token).
- Code-split pages preloaded when idle, per-page `<title>`/meta tags, sitemap, 404 page.

## Stack

| Layer | Tools |
|---|---|
| Front end | React 17 (Create React App), React Router 6, Tailwind CSS 3, react-icons, react-pdf |
| Chat back end | Express 4 + `express-rate-limit` (local), Vercel serverless function (production), OpenAI Node SDK |
| Contact form | EmailJS (browser SDK) |
| Quality | ESLint (`react-app` config), Jest + Testing Library, GitHub Actions |
| Hosting | Vercel, custom domain `www.yanimohellebi.tech` |

## Project structure

```
api/chat.js              Vercel serverless function: POST /api/chat (production)
server/index.js          Express server: POST /api/chat (local development, port 5001)
shared/systemPrompt.js   System prompt shared by both back ends
src/
  App.js, routes.js      Layout and code-split routes
  components/            Pages (Home, About, Projects, Resume, Blog, Contact) and widgets
  components/Chatbot/    Chat UI and the local fallback knowledge base
  data/projects.js       Project cards (texts FR/EN, links, images, categories)
  context/, hooks/, utils/
public/                  index.html, sitemap.xml, robots.txt, social preview image
vercel.json              Cache headers for the hashed build files
```

## Run locally

Requirements: Node.js 22 (the version used by CI) and npm.

```bash
npm ci
cp .env.example .env      # then set OPENAI_API_KEY to enable AI answers

npm run server            # terminal 1: chat API on http://localhost:5001
npm start                 # terminal 2: site on http://localhost:3000
```

`npm start` proxies `/api/*` to port 5001 (the `proxy` field of `package.json`), so the
front end calls the same relative URL `/api/chat` locally and in production.
Without `npm run server`, or without a key, the site still works: the assistant falls
back to its local knowledge base.

| Variable | Used by | Purpose |
|---|---|---|
| `OPENAI_API_KEY` | `server/`, `api/` | OpenAI key, server side only (never prefix it with `REACT_APP_`) |
| `OPENAI_MODEL` | `server/`, `api/` | Optional, defaults to `gpt-4o-mini` |
| `CLIENT_ORIGIN` | `server/` | Optional CORS origin for the Express server |
| `PORT` | `server/` | Optional, defaults to `5001` |

## Chat assistant

```
Browser (Chatbot.js) ──POST /api/chat { message, history }──▶ server/index.js  (local)
                                                         └──▶ api/chat.js      (Vercel)
                                                                   │
                                          system prompt (shared/systemPrompt.js)
                                          + last 10 messages + user message
                                                                   ▼
                                                        OpenAI Chat Completions
```

- The OpenAI key never reaches the browser: both back ends read it from the environment.
- Input checks: the message is required and limited to 500 characters; only the last
  10 messages of history are forwarded; answers are capped at 200 tokens.
- Rate limiting: 20 requests per minute per IP. The Express server uses
  `express-rate-limit`; the Vercel function keeps an in-memory counter, which is reset
  whenever a new function instance starts.
- Fallback: if the request fails (no server, no key, quota, network), `Chatbot.js`
  answers from `src/components/Chatbot/chatbotKnowledge.js` by keyword matching.
- To change what the assistant knows, edit `shared/systemPrompt.js` (AI answers) and
  `chatbotKnowledge.js` (fallback answers).

## Add or edit a project

Edit `src/data/projects.js`. Each card has an `id`, a `category` (one of `CATEGORIES`),
FR/EN `title` and `description`, and optional `imgPath`, `featured`, and links:

- `ghLink`: public repository;
- `privateRepo: true`: the repository is private, the card shows a badge instead of a
  link (a private repo answers 404 to visitors);
- `repos`: instead of the two fields above, for a card that groups several projects
  (for instance a first and a second version): a list of `{ label, ghLink }` or
  `{ label, privateRepo: true }`. Each public repository gets a GitHub button, the
  private ones are listed in one badge;
- `demoLink`: live demo or video.

`status: "concept"` marks a project whose code is not written yet: the card gets a
"Concept" badge and cannot be featured (`status: "wip"`, "In progress", likewise).
Cards are displayed in file order, grouped by theme (AI work first).

The featured selection is `FEATURED_IDS` in the same file: the home page shows those
cards in that order, and each of them carries `featured: true` (star and "Favorites"
filter on the projects page).

`npm test` checks that ids are unique, texts exist in both languages, links are
consistent and the featured selection matches the starred cards.

## Tests and CI

```bash
npm run lint              # ESLint on src/, api/, server/, shared/ (no warning allowed)
CI=true npm test          # Jest + Testing Library, single run (no watch mode)
CI=true npm run build     # production build; with CI=true, lint warnings fail it
```

- `src/App.test.js` renders the whole app.
- `src/data/projects.test.js` checks the project data (ids, FR/EN texts, links, concepts).
- `src/components/Projects/Projects.test.js` renders the projects page (order, private
  repository and concept badges).

The GitHub Actions workflow (`.github/workflows/ci.yml`) runs lint, tests and the
production build on every push to `main` and on pull requests.

## Deployment (Vercel)

1. Import the repository in Vercel (framework preset: Create React App).
   Build command `npm run build`, output directory `build`.
2. Vercel deploys every file of `api/` as a serverless function, so `api/chat.js`
   serves `POST /api/chat` with no extra configuration.
3. Add `OPENAI_API_KEY` (and optionally `OPENAI_MODEL`) under
   *Settings → Environment Variables*, then redeploy.
4. The custom domain `www.yanimohellebi.tech` is attached under *Settings → Domains*.
5. `vercel.json` only sets a one-year browser cache on `/static/*`: those file names carry
   a content hash, so a new build gets new URLs. By default Vercel lets only its CDN keep
   them (`s-maxage`), and browsers revalidate them on every visit.

## Credits and license

This site started from the open-source portfolio template by
[Soumyajit Behera](https://github.com/soumyajit4419) (MIT), and has since been
largely rewritten (design, pages, data, chat assistant).

Code under the [MIT License](LICENSE). The texts, photos, résumé and reports under
`src/Assets/` describe me and my work: please do not reuse them as your own.
