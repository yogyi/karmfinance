# KARM Finance

Web app for the **KARM Finance — 30-Day Execution Roadmap**: financing mechanism, KARM SCORE, CIBIL checker, application workflow and operations dashboard.

## Features

- Brand home with secured product lines (LAS, factoring, mortgage-backed, structured credit)
- **KARM SCORE** readiness calculator
- **CIBIL score checker** (demo / deterministic until bureau API is connected)
- Financing application workflow with reference IDs
- Sample CRM / sanction / disbursement dashboard
- Full 30-day roadmap + partner framework pages
- Motion scroll/entrance animations (opacity-safe)

## Demo data

On **CIBIL**, **KARM SCORE**, and **Apply**, use the **Demo data** bar to one-click fill sample profiles:

| Profile | Who | Use for |
| --- | --- | --- |
| Strong — manufacturing CFO | Neha Kapoor | High readiness / LAS |
| Fair — MSME promoter | Arjun Desai | Factoring path |
| Building — early growth | Meera Nair | Lower score / docs gap |

Submit Apply after filling to get a demo reference like `KF-…`. Dashboard shows sample pipeline cases.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3847

## Notes

- CIBIL results are **sample data** until a live bureau integration is bound
- Quote submissions log to the server (`POST /api/quote`) for CRM wiring later
