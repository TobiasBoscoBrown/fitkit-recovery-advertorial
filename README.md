# Fit Kit Recovery — Advertorial Landing Page

A production-quality, mobile-first **advertorial / listicle CRO landing page** built as a sales-demo
for **Fit Kit Bodycare** (a UK DTC recovery-toiletries brand). It reads like an editorial article and
is engineered to convert cold paid-social traffic (Meta/Instagram) into shop visits.

> Independent advertorial design concept created for Fit Kit Bodycare by Tobias Brown.
> Not affiliated. Prices and reviews shown for demonstration.

## Stack

- **Vite** + **React** + **TypeScript**
- **Tailwind CSS 3.4.17**
- **framer-motion** (available; reveals use a lightweight IntersectionObserver hook)
- No backend — every CTA links to `https://fitkitbodycare.com/collections/all`

## What's on the page

Sticky trust bar → header → advertorial hero → story hook → the DOMS problem →
the magnesium + CBD mechanism → 5-reason listicle → social proof (4.8★ / 1,126 reviews) →
bestseller bundle offers (with SAVE badges) → objection-handling FAQ (accessible accordions) →
founder story → final teal CTA band → footer → sticky bottom mobile CTA bar.

Mobile-first (looks great at 390px, article body capped at ~720px, CTA/offer bands wider),
semantic HTML, keyboard-accessible accordions, tasteful scroll reveals, `prefers-reduced-motion`
respected.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build      # tsc -b && vite build  → outputs to dist/
npm run preview
```

## Deploy (Vercel)

Auto-detected as a Vite app:

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Install command:** `npm install`
