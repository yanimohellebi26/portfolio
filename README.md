# Portfolio — Yani Mohellebi

[![CI](https://github.com/yanimohellebi26/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/yanimohellebi26/portfolio/actions/workflows/ci.yml)

## Tests

```bash
npm ci
npm run lint              # ESLint on src/, api/, server/, shared/ (no warning allowed)
CI=true npm test          # Jest + Testing Library, single run (no watch mode)
```

The GitHub Actions workflow (`.github/workflows/ci.yml`) runs lint, tests and
the production build on every push to `main` and on pull requests.

- `src/App.test.js` renders the whole app.
- `src/data/projects.test.js` checks the project cards: unique ids, FR/EN texts,
  known categories, and no GitHub link on a card marked as a private repository.
