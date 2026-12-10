# Portfolio — Yani Mohellebi

## Tests

```bash
npm ci
CI=true npm test          # Jest + Testing Library, single run (no watch mode)
```

- `src/App.test.js` renders the whole app.
- `src/data/projects.test.js` checks the project cards: unique ids, FR/EN texts,
  known categories, and no GitHub link on a card marked as a private repository.
