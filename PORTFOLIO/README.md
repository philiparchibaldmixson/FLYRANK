# Filipe Reis — Portfolio

Phase 1 scaffold. Four routed pages, all sharing one CTA component wired to
a live Calendly link. Nothing here is decorative — every page exists to
move a visitor toward booking a call.

## Routes

- `/` — Home. Proof statement, single CTA above the fold.
- `/work` — Case study (Flyrank). Content placeholder, structure final.
- `/process` — How the work gets built.
- `/contact` — Single job: get the call booked.
- `/health` — Server-fetch check, not linked in nav.

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Visit `http://localhost:3000`.

## Deploy (Vercel)

1. Push this repo to GitHub.
2. Import the repo at vercel.com/new.
3. Framework preset: Next.js (auto-detected). No env vars required yet.
4. Deploy. Every subsequent push to `main` builds a new preview automatically.

## Design tokens

Defined in `tailwind.config.js`:

| Token   | Hex       | Role                     |
|---------|-----------|--------------------------|
| bg      | `#FAF9F6` | Background               |
| ink     | `#18181B` | Text, headings           |
| slate   | `#3F3F46` | Secondary text, borders  |
| accent  | `#059669` | Interactive states       |

Heading font: Plus Jakarta Sans (600/700). Body font: Inter (400/500).

## The one rule

The CTA link lives in exactly one place: `components/CTAButton.tsx`.
Every button on every page renders through it. If the Calendly link ever
changes, it changes there and nowhere else.
