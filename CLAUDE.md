# Amanda's CRM

Small CRM for a real estate office with five agents, one boss and a sales assistant (Amanda).
Teaching version: fictional data only, runs on one computer.

## Commands

- `npm install`: install dependencies
- `npm run dev`: run locally at http://localhost:5173
- `npm run build`: type check and build to `dist/`

## Structure

- `src/pages/`: one file per screen (Pipeline, Leads, LeadForm, LeadDetail, Listings, Reminders)
- `src/data/`: types, sample data (`seed.ts`) and the store, saved in the browser (localStorage)
- `src/i18n.tsx`: every text on screen, in English and Portuguese
- `src/whoami.ts`: the "I am" selector
- `src/ds/`: copy of the Win the AI Shift design system; do not edit it here
- `src/styles.css`: layout of the CRM

## Conventions

- Every visible text goes through `t()`, with the key in both languages.
- Colors and fonts only from the design system tokens (`var(--cor-*)`, `var(--texto-*)`); no hex values.
- Sample data is fictional: phones `555-01xx`, emails `@example.com`.
- Routes use the hash: `#/pipeline`, `#/leads`, `#/leads/new`, `#/leads/:id`, `#/listings`, `#/reminders`.

## Limits of this version

- No login. "I am" is not authentication: anyone picks any profile, and everyone sees every lead.
- Data lives only in this browser. Nothing is shared between computers, and nothing is backed up.
