# KARM Finance

Web app for the **KARM Finance — 30-Day Execution Roadmap**: financing mechanism, KARM SCORE, CIBIL checker, application workflow and operations dashboard.

## Features

- Attractive brand home focused on the financing engine (not vehicle loans)
- **KARM SCORE** readiness calculator
- **CIBIL score checker** (demo / deterministic until bureau API is connected)
- Financing application workflow
- Sample CRM / sanction / disbursement dashboard
- Full 30-day roadmap + partner framework pages

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3847

## Notes

- CIBIL results are **sample data** until a live bureau integration is bound
- Quote submissions log to the server (`POST /api/quote`) for CRM wiring later
