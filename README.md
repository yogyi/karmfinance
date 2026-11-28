# KARM Finance

Customer-facing web app for **KARM Finance** — transparent vehicle loans for new cars, used cars, two-wheelers, and commercial vehicles across India.

Built from the KARM Finance brand and 30-day execution roadmap: loan product pages, EMI calculator, quote capture, partner story, and a public roadmap view.

## Features

- Full-bleed brand home with clear CTA into quote / EMI
- Loan products with rates, tenure, and highlights
- Interactive EMI calculator (amount + tenure sliders)
- Multi-field loan quote form with validation and success state
- Partners, about, and 30-day execution roadmap pages
- Mobile-friendly layout and accessible form controls

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3847](http://localhost:3847).

Production build:

```bash
npm run build
npm start
```

## Quote API

`POST /api/quote` accepts JSON (`name`, `phone`, `city`, `product`, `amount`, `tenure`, `employment`, `notes`). Requests are validated and logged locally — wire this to your CRM or WhatsApp webhook when ready.

## Notes

- Contact defaults: `+91 99967 30066`, `support@karmfinance.in`
- Indicative rates are sample starting points for UX; replace with live lender tables as partners finalize
- Re-attach the original PDF / WhatsApp voice note if you want week-level roadmap tasks refined further
