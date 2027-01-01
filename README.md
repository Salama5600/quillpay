# Quillpay — SaaS Marketing Landing Page

> **Concept Project Notice:** Quillpay is a fictional SaaS product created solely for a frontend developer portfolio. All company details, customer quotes, metrics (`18,000+` freelancers, `$240M+` invoiced, `9 days` faster payment, `4.8/5` rating), compliance badges, and policies are invented for demonstration purposes. Interactive product features (invoice demo, ROI calculator, dashboards) are front-end simulations—there is no real user account system or payment processing.

**Tagline:** *"Get paid faster. Chase invoices less."*

---

## Overview

A conversion-focused marketing website for **Quillpay**, an invoicing and payments platform built for independent freelancers and small creative studios. The site moves visitors from curiosity to a single clear call to action (**Start Free Trial**) with clean visual hierarchy, accessible components, code-built product mockups, and fast, subtle motion.

### Pages & Routes
| Route | Description |
| --- | --- |
| `/` | Long-form marketing landing page (Announcement bar, Navbar, Hero, Social strip, Problem, How it works, Features tabs + bento grid, Live Invoice Demo, Stats band, Testimonials, ROI Calculator, Security & Integrations, Pricing, FAQ, Final CTA, Footer, and Sticky Mobile CTA bar) |
| `/pricing` | Dedicated pricing page with monthly/annual toggle, full 11-row sticky-header comparison table, worked `$1,000` card vs. ACH fee example, guarantee block, and pricing FAQs |
| `/privacy` | Complete fictional Privacy Policy with sticky desktop table of contents |
| `/terms` | Complete fictional Terms of Service (Texas governing law) |
| `/cookies` | Complete fictional Cookie Notice |
| `/*` | Custom 404 page featuring a code-built `INV-404` invoice illustration |

---

## Tech Stack

- **Framework:** React 19, TypeScript (`strict: true`), Vite 8
- **Styling:** Tailwind CSS v4 with CSS-first `@theme` design tokens (`src/index.css`)
- **Typography:** Plus Jakarta Sans (headings) + Inter (body)
- **Motion:** Framer Motion (`motion/react`) with global `<MotionConfig reducedMotion="user">` and CSS-only hero animations
- **Accessible Primitives:** Radix UI (Accordion, Dialog, Tabs, Slider, Toggle Group) + `class-variance-authority`
- **Interactive Carousel:** Embla Carousel (desktop 3-column grid, mobile swipeable slider with dots)
- **Forms & Validation:** React Hook Form + Zod (client and server) + honeypot/timing spam checks
- **Backend & Email:** Vercel Serverless Function (`api/subscribe.ts`) for production `POST /api/subscribe` using Resend, plus Express (`server.ts`) for local development (in production, missing Resend env vars return HTTP `500` so the form displays its error fallback; in local dev, missing vars fall back to demo mode)
- **Routing & SEO:** Client-side SPA router with `vercel.json` fallback rewrite for non-`/api` routes, plus static `public/robots.txt` and `public/sitemap.xml`
- **Testing & Tooling:** Vitest (`src/lib/calculations.test.ts`), Prettier + `prettier-plugin-tailwindcss`

---

## Folder Structure

```text
├── api/
│   └── subscribe.ts             # Vercel serverless function (POST /api/subscribe via Resend)
├── docs/                        # Source-of-truth planning documents
│   ├── client-brief.md
│   ├── sitemap-and-landing-plan.md
│   └── architecture.md
├── public/                      # Static favicon, robots.txt, sitemap.xml
├── src/
│   ├── actions/                 # Client API helper (subscribe.ts)
│   ├── assets/images/           # Generated natural-light portraits & OG card
│   ├── components/
│   │   ├── forms/               # SignupProvider, SignupDialog, SignupForm, SignupTrigger
│   │   ├── layout/              # AnnouncementBar, Navbar, MobileMenu, Footer, StickyMobileCta
│   │   ├── legal/               # LegalLayout, LegalSection
│   │   ├── mockups/             # Code-built UI (InvoiceCard, DashboardCard, HeroMockup, StepSnippets, FeaturePanels)
│   │   ├── pricing/             # PricingToggle, PlanCard, ComparisonTable, FeeExample
│   │   ├── sections/home/       # Independent Home landing page sections
│   │   ├── seo/                 # Safe Schema.org JSON-LD injector
│   │   └── ui/                  # Generic primitives (Button, Card, Section, Reveal, CountUp, etc.)
│   ├── data/                    # Typed single-source-of-truth copy, prices, FAQs, legal policies, image registry
│   ├── hooks/                   # useScrollPosition
│   ├── lib/                     # utils, calculations (+ tests), format, validators, router, seo, schema
│   ├── pages/                   # HomePage, PricingPage, PrivacyPage, TermsPage, CookiesPage, NotFoundPage
│   ├── types/                   # Shared TypeScript types
│   ├── App.tsx
│   └── index.css                # Tailwind v4 @theme tokens & reduced-motion-safe hero keyframes
├── server.ts                    # Express server for local development only (Vite middleware + /api/subscribe)
├── vercel.json                  # SPA rewrite rule for non-/api routes on Vercel
├── .env.example                 # Required environment variable names (no secrets)
├── prettier.config.mjs
└── vitest.config.ts
```

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment variables (optional for local demo):**
   Copy `.env.example` to `.env.local` and fill in:
   ```env
   RESEND_API_KEY=
   SIGNUP_TO_EMAIL=
   SIGNUP_FROM_EMAIL=
   NEXT_PUBLIC_SITE_URL=https://your-deployed-url.example
   ```
   *Note:* With Resend's sandbox sender (`onboarding@resend.dev`), emails can only be sent to the address that owns the Resend account. In local development, omitting these variables makes `POST /api/subscribe` return `{ ok: true, mode: "demo" }`. In production (Vercel), missing variables return HTTP `500` with a clear JSON error so the form displays its error fallback message.
3. **Run development server (local Express + Vite middleware):**
   ```bash
   npm run dev
   ```

---

## Deploying to Vercel

Vercel builds the static Vite bundle (`dist/`) and automatically deploys `api/subscribe.ts` as a serverless function at `POST /api/subscribe`. `vercel.json` rewrites all non-`/api` routes to `/index.html` so `/pricing`, `/privacy`, `/terms`, and `/cookies` work on direct visit and refresh. `server.ts` is used for local development only and is not run by Vercel.

Set these environment variables in your Vercel project settings (**Settings → Environment Variables**) and redeploy:
- `RESEND_API_KEY`
- `SIGNUP_TO_EMAIL`
- `SIGNUP_FROM_EMAIL`
- `NEXT_PUBLIC_SITE_URL` (optional; update `public/robots.txt` and `public/sitemap.xml` with your live Vercel domain)

---

## Scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Starts local Express + Vite dev server on port `3000` |
| `npm run build` | Builds production bundle into `dist/` |
| `npm run start` | Runs `node server.ts` locally serving `dist/` and API routes |
| `npm run lint` | Runs `tsc --noEmit` |
| `npm run typecheck` | Runs `tsc --noEmit` in strict mode |
| `npm run test` | Runs Vitest unit tests (`src/**/*.test.ts`) |
| `npm run format` | Formats codebase with Prettier + Tailwind plugin |

---

## Pre-Launch Checklist

- [ ] Add `RESEND_API_KEY`, `SIGNUP_TO_EMAIL`, `SIGNUP_FROM_EMAIL`, and `NEXT_PUBLIC_SITE_URL` in Vercel, **redeploy**, and test both the dialog and Final CTA sign-up forms.
- [ ] Update `public/robots.txt` and `public/sitemap.xml` with your live Vercel production URL and verify both routes return HTTP `200`.
- [ ] Compress/resize images in `src/assets/images/` (e.g., 160px WebP/AVIF for avatars, 900px–1200px for feature photos) for optimal mobile LCP.
- [ ] Remove any source planning PDFs from `public/assets/aistudio/` before publishing publicly if you don't want them served statically.
- [ ] Capture and commit desktop (`1440px`) and mobile (`390px`) screenshots for your portfolio repo.
- [ ] Run Lighthouse on the production build across mobile and desktop (target: 90+ across all categories).

---

## Accessibility & Design Notes

- **WCAG AA contrast:** Mint action buttons (`#1FB58A`) always use dark Ink text (`#12122B`). Mint labels on light surfaces use Mint Dark (`#0E7F5E`).
- **Keyboard & screen readers:** Full Radix UI keyboard support across Dialog, Tabs, Slider, Toggle Group, and Accordion, plus a skip-to-content link, polite `aria-live` announcements for ROI and pricing changes, and `scroll-mt-[72px]` anchor offsets.
- **Reduced motion:** Honors `prefers-reduced-motion` globally across Framer Motion, CSS keyframes, and smooth scrolling.
- **Single source of truth:** Home and `/pricing` read from the same `src/data/plans.ts` and `src/lib/calculations.ts` files.
