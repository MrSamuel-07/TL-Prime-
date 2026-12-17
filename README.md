# TL Prime Service Management — Website Concept

A responsive HVAC service website concept for **TL Prime Service Management**, serving Gwinnett County and the Atlanta metro area. Its layout helps visitors scan service options, recognize common system symptoms, and find a way to get in touch.

## Highlights

- Heating and cooling service information with symptom-led guidance
- Reviews/trust section, FAQs, and booking/contact calls to action
- Mobile-friendly navigation and quick-contact UI
- Content organized in `src/data/hvacData.ts`

This repository is the customer-facing website UI; it does not implement dispatch or appointment management. Check current service-area, business, review, and contact information before publishing.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Use `npm run build` to build and `npm run preview` to preview the production output.

## Project map

- `src/data/hvacData.ts` — site content and service data
- `src/components/` — page sections and reusable interactions
- `src/index.css` — styling

Runtime variables are documented in `.env.example`. Keep real credentials out of source control.