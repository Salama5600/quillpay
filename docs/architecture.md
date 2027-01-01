# Project Architecture — Quillpay

**Quillpay SaaS landing page | Vite + React + Express (local dev) + Vercel Serverless Function**

---

## 1. Goals of This Structure

Quillpay is a **conversion-focused landing page** with rich interactive pieces, built around these principles:

- **One long page, composed of independent sections.** The Home page is a list of section components in order. Reordering, adding or removing a section is a one-line change.
- **Static SPA bundle + serverless API route.** Vite builds the front end into `dist/`. On Vercel, `vercel.json` rewrites non-`/api` paths to `index.html`, and `api/subscribe.ts` runs as a serverless function. Express (`server.ts`) is kept for local development only.
- **Content separated from layout.** Every piece of copy, every number, every price lives in typed data files. The Home page and the `/pricing` page read from the same pricing data, so they can never disagree.
- **Pure logic is separated from UI.** Calculations (ROI, invoice totals, due dates) are plain TypeScript functions that can be tested without any React.
- **Built-in lessons:** descriptive link text, accessible color contrast, static `robots.txt` and `sitemap.xml` in `public/`, and explicit HTTP `500` errors when required email environment variables are missing in production.

---

## 2. Tech Stack & Tools

| Tool | Purpose | Why we chose it |
| --- | --- | --- |
| **React 19 + Vite 8** | Framework & bundler | Fast SPA build into `dist/`, clean client-side routing with `vercel.json` fallback rewrite. |
| **TypeScript (strict)** | Language | Typed content and typed calculations prevent mistakes. |
| **Tailwind CSS v4** | Styling | CSS-first design tokens in `src/index.css`; fast, consistent styling. |
| **Framer Motion (`motion`)** | Animation | Reveal, count-up, tab and price transitions. Imported from `motion/react`. |
| **Radix UI primitives** | Accessible components | Accordion (FAQ), Dialog (sign-up), Tabs (features), Slider (ROI), Toggle Group (pricing). |
| **class-variance-authority** | Component variants | Clean Button and Badge variants (primary, secondary, ghost). |
| **React Hook Form + Zod** | Forms | Shared validation (`src/lib/validators.ts`) on client and server. |
| **Vercel Serverless Function + Resend** | Production sign-up email | `api/subscribe.ts` handles `POST /api/subscribe` in production on Vercel. |
| **Express (`server.ts`)** | Local dev server | Serves Vite middleware, `/api/subscribe`, `/robots.txt`, and `/sitemap.xml` locally only. |
| **Embla Carousel** | Testimonials slider | Small and touch-friendly; disabled on desktop with a breakpoint option. |
| **lucide-react** | Icons | One consistent line-icon set. |
| **clsx + tailwind-merge** | Class utility | The `cn()` helper. |
| **Google Fonts (`index.html`)** | Typography | Loads Inter (body) and Plus Jakarta Sans (headings). |
| **Static image assets (`src/assets/images/`)** | Photos & OG card | Registered in `src/data/images.ts` with explicit width, height, and alt text. |
| **TypeScript (`tsc --noEmit`) + Prettier** | Code quality | Strict typecheck/lint script; Prettier Tailwind plugin sorts classes. |
| **Vitest** | Unit tests | Tests for the calculation functions. |
| **Git, GitHub, Vercel** | Tooling and hosting | Clean history, static Vite build + serverless `api/subscribe.ts` deployment. |

---

## 3. Folder Structure

```text
quillpay/
|-- api/
|   `-- subscribe.ts          Vercel serverless function (POST /api/subscribe via Resend)
|-- docs/                     The planning documents (source of truth)
|-- public/                   Static files copied to dist/ (favicon.svg, robots.txt, sitemap.xml)
|-- src/
|   |-- actions/              subscribe.ts (client fetch wrapper for /api/subscribe)
|   |-- assets/images/        Photos and designed OG image
|   |-- components/
|   |   |-- ui/               button, container, section, section-heading, card, badge, icon-circle, check-list, star-rating, avatar-stack, reveal, count-up, logo
|   |   |-- layout/           announcement-bar, navbar, navbar-shell, mobile-menu, footer, sticky-mobile-cta
|   |   |-- mockups/          invoice-card, dashboard-card, floating-chip, status-chip, hero-mockup, step-snippets, feature-panels
|   |   |-- sections/home/    hero, social-strip, problem, how-it-works, features, feature-tabs, feature-bento, invoice-demo, stats-band, testimonials, testimonials-slider, roi-calculator, security-integrations, pricing-section, faq, final-cta
|   |   |-- pricing/          pricing-toggle, plan-card, comparison-table, fee-example
|   |   |-- forms/            signup-provider, signup-dialog, signup-form, signup-trigger
|   |   |-- legal/            legal-layout, legal-section
|   |   `-- seo/              json-ld
|   |-- data/                 site, navigation, hero, problems, steps, features, stats, testimonials, plans, fees, security, integrations, faqs, roi, demo, legal/{privacy,terms,cookies}, images
|   |-- hooks/                use-scroll-position.ts
|   |-- lib/                  utils, calculations, calculations.test, format, validators, router, seo, schema
|   |-- pages/                home-page, pricing-page, privacy-page, terms-page, cookies-page, not-found-page
|   |-- types/                plan, feature, testimonial, faq, image
|   |-- App.tsx               Route switch, global MotionConfig, layout shell, SEO sync
|   `-- index.css             Tailwind v4 @theme design tokens & hero keyframes
|-- .Ai/rules/                Project rules for the coding agent
|-- .env.example              Variable names only (committed)
|-- index.html                Vite HTML entry, Google Fonts, base OG/Twitter meta tags
|-- server.ts                 Express server for local development only
|-- vercel.json               SPA rewrite rule for non-/api routes on Vercel
|-- prettier.config.mjs
|-- vitest.config.ts
|-- vite.config.ts
|-- tsconfig.json
`-- README.md
```

---

## 4. Routing Map

| URL | Route | Content source |
| --- | --- | --- |
| `/` | Home | Sections composed from `data/*` |
| `/pricing` | Pricing | `plans.ts`, `fees.ts`, `faqs.ts` |
| `/privacy` | Privacy Policy | `data/legal/privacy.ts` |
| `/terms` | Terms of Service | `data/legal/terms.ts` |
| `/cookies` | Cookie Notice | `data/legal/cookies.ts` |
| `(404)` | Not Found | Static |
| `/sitemap.xml`, `/robots.txt` | SEO | Static files in `public/` (copied to `dist/`) |
| `/api/subscribe` | API | Vercel serverless function (`api/subscribe.ts`) in production; Express (`server.ts`) locally |
| Open Graph image | Social Image | Static image asset in `src/assets/images/` referenced in `index.html` and `src/lib/seo.ts` |

In-page navigation uses stable section ids: `#features`, `#how-it-works`, `#demo`, `#pricing`, `#faq`.

---

## 5. Data Layer & Single Source of Truth

**The rule is simple: no copy, number or price is typed inside a component.** Components receive data and render it.

```ts
export type PlanId = "free" | "pro" | "business";

export type Plan = {
  id: PlanId;
  name: string;
  tagline: string;
  monthlyPrice: number;        // 12
  annualPricePerMonth: number; // 9
  annualTotal: number;         // 108
  highlighted: boolean;        // "Most popular"
  cta: { label: string; variant: "primary" | "secondary" };
  features: string[];
};

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};
```

---

## 6. Component Architecture & Client Islands

- `ui/`: generic blocks with no company content.
- `mockups/`: product visuals built in code from props (pure, server-rendered).
- `sections/`, `pricing/`, `forms/`: compose the layers below. Sections read from `data/`.
- Pages: only compose sections; no styling logic and no hard-coded content.

### Interactive ("client") islands
- `AnnouncementBar` (dismiss state)
- `NavBarShell`, `MobileMenu` (scroll state, open/close)
- `StickyMobileCta` (shows after hero, hides near final CTA)
- `SignupProvider`, `SignupDialog`, `SignupForm`, `SignupTrigger`
- `FeatureTabs` (active tab + crossfade)
- `InvoiceDemo` (live inputs + derived preview)
- `CountUp` (animates once when visible)
- `TestimonialsSlider` (Embla carousel on mobile)
- `RoiCalculator` (slider values + derived results)
- `PricingSection` (billing period state)
- `Faq` (Radix Accordion state)
- `Reveal` (scroll-in animation wrapper)

Everything else (`Hero`, `SocialStrip`, `Problem`, `HowItWorks`, `StatsBand` shell, `Testimonials` cards, `SecurityIntegrations`, `FinalCta` text, `Footer`, all mockups, comparison table) stays static/presentational.

---

## 7. Interactive Components in Detail

- **InvoiceCard (shared):** Pure presentational component reused in both `HeroMockup` (fixed data) and `InvoiceDemo` (live data).
- **InvoiceDemo:** Inputs for client name, work description, amount, payment terms (Net 7, 14, 30), and reminders toggle. Everything derived during render via pure functions in `src/lib/calculations.ts`. Zod validates amount (1 to 1,000,000). Empty text falls back to defaults from `data/demo.ts`.
- **RoiCalculator:** Three Radix sliders with ranges/defaults from `data/roi.ts`. Results derived from pure functions (`hoursSavedPerMonth`, `monthlyVolume`, `dueDate`). Polite `aria-live` region on results. Visible labels and current values.
- **PricingSection & PricingToggle:** Radix Toggle Group (single selection), annual selected by default with "Save 20%" badge. Billing state lives in `PricingSection` and passes to `PlanCard`. Polite screen-reader announcements on change.
- **FeatureTabs:** Radix Tabs with arrow-key navigation and 0.25s crossfade. Mobile converts to horizontally scrollable pill row.
- **CountUp & Reveal:** Viewport detection via `motion`, animate once, respect `prefers-reduced-motion`.
- **TestimonialsSlider:** Embla breakpoint option disables carousel from `md` upward so a single markup renders a desktop grid and mobile slider.
- **SignupProvider, Dialog & Form:** Context exposes `openSignup(source)`. Single Radix Dialog traps focus, closes on Escape, restores focus. Same `SignupForm` reused in dialog and `FinalCta`.

---

## 8. Sign-up Form & Email Delivery

- Zod email schema in `src/lib/validators.ts` validates on client (React Hook Form) and again on the server (`api/subscribe.ts` and `server.ts`).
- Sends notification email via Resend including email address and `source`, with HTML-escaped values.
- Spam protection: hidden honeypot field and minimum-time check (`isLikelyBot`).
- Missing env vars: in production (`NODE_ENV === "production"` or `VERCEL_ENV === "production"`), returns HTTP `500` with a clear JSON error so the form shows its support email fallback. In local development, returns `{ ok: true, mode: "demo" }`.
- States: idle, submitting (button disabled), success ("You're in! Check your inbox for next steps."), error (readable message + support email fallback).
- Required env vars (`.env.example`):
  ```env
  RESEND_API_KEY=
  SIGNUP_TO_EMAIL=
  SIGNUP_FROM_EMAIL=
  NEXT_PUBLIC_SITE_URL=https://your-site.vercel.app
  ```

---

## 9. Images & Mockups

- Photos exist in only four places: hero proof-row avatars (5 portraits), problem section photo (1), testimonial portraits (3), final CTA photo (1). Everything else is built in code.
- Registered in `data/images.ts` with meaningful alt text and dimensions.
- No placeholders, no empty image slots, no grey initials circles.

---

## 10. SEO & Accessibility Architecture

- `buildMetadata()` generates title, description, canonical URL and social metadata for every page (`"Pricing | Quillpay"`).
- Structured data: `SoftwareApplication` (with 3 offers from `plans.ts`), `Organization`, `FAQPage`, `BreadcrumbList`.
- Exactly one `<h1>` (hero), `<h2>` per section, `<h3>` for cards. Proper landmarks and `aria-labelledby`.
- Descriptive links (add `sr-only` context on generic labels).
- WCAG AA contrast (mint buttons use dark Ink text; mint text on light uses Mint Dark).
- Visible focus styles, labeled controls, keyboard accessibility, reduced motion respected.

---

## 11. Styling & Design Tokens

```css
@import "tailwindcss";

@theme {
  --color-brand: #2f2e9e;
  --color-brand-dark: #1e1d6b;
  --color-brand-light: #5a55e0;
  --color-brand-tint: #eef0ff;
  --color-mint: #1fb58a;
  --color-mint-dark: #0e7f5e;
  --color-mint-tint: #e6f8f2;
  --color-ink: #12122b;
  --color-muted: #5b5f7a;
  --color-surface: #f7f8fd;
  --color-line: #e3e5f3;
  --color-star: #f5a524;
  --color-danger: #e5484d;
  --font-sans: var(--font-inter);
  --font-heading: var(--font-jakarta);
}
```

- Mobile-first: base styles for phones, then `md:` and `lg:` overrides.
- `Section` component controls spacing (64px mobile, 96px desktop) and background tone.
- `Button` variants defined with `class-variance-authority`.
- No inline styles and no one-off colors outside the tokens.

---

## 12. Animation Guidelines

- Hero animation uses CSS only (short fade-up with delays) so headline paints immediately. Floating chips drift slowly via CSS keyframes wrapped in `prefers-reduced-motion`.
- Everything else uses shared `Reveal` wrapper: fade + small upward slide, animating `opacity` and `transform` only, under 0.6s.
- Count-up numbers, tab crossfade, and price fade are the only other animations.
- No parallax, no auto-playing carousels, no scroll-jacking.

---

## 13. Naming Conventions & Code Standards

| Item | Convention | Example |
| --- | --- | --- |
| Files and folders | kebab-case | `invoice-demo.tsx` |
| Components | PascalCase, named exports | `export function InvoiceDemo()` |
| Functions and hooks | camelCase | `hoursSavedPerMonth`, `useScrollPosition` |
| Types | PascalCase | `Plan`, `ImageAsset` |
| Data constants | camelCase | `export const plans = [...]` |
| Imports | Absolute with `@/` alias | `import { cn } from "@/lib/utils"` |
| Commits | Conventional Commits | `feat: add ROI calculator` |

- One component per file; split files growing past ~150 lines.
- Props are typed; no `any`.
- No hard-coded business content in components.
- No Lorem Ipsum or placeholder images at any stage.

---

## 14. Quality Tooling & Performance Targets

- TypeScript strict mode, Prettier + Tailwind plugin, Vitest unit tests for `calculations.ts`.
- Lighthouse 90+ across all categories on mobile and desktop.
- LCP < 2.5s, CLS near 0.
- Test at 360px, 390px, 768px and desktop.

---

## 15. Build Order (18 Milestones)

| Step | Milestone | Result |
| --- | --- | --- |
| **1** | Project setup, tooling, design tokens, fonts, docs folder and agent rules | Empty project that builds and lints cleanly |
| **2** | UI primitives: Button, Container, Section, SectionHeading, Card, Badge, Reveal, CountUp | Reusable foundation |
| **3** | Types, data files with final copy and numbers, calculations with tests, image registry and photos | All content exists before sections are built |
| **4** | Layout shell: AnnouncementBar, Navbar and mobile menu, Footer, SignupProvider and Dialog UI, StickyMobileCta | Navigation and sign-up entry work everywhere |
| **5** | Mockups: InvoiceCard, DashboardCard, chips, step snippets, feature panels | Product visuals ready |
| **6** | Hero and SocialStrip | First screen complete |
| **7** | Problem and HowItWorks | Story set-up complete |
| **8** | Features (tabs and bento) | Feature showcase complete |
| **9** | InvoiceDemo | Live demo working |
| **10** | StatsBand, Testimonials and slider, RoiCalculator | Proof and savings complete |
| **11** | SecurityIntegrations, PricingSection with toggle, Faq, FinalCta | Home page complete |
| **12** | `/pricing` page: comparison table and fee example | Pricing page complete |
| **13** | Legal pages and 404 | All pages exist |
| **14** | Email delivery (`api/subscribe.ts` serverless function + local `server.ts`), Resend, environment variables | Sign-ups reach your inbox |
| **15** | SEO: metadata, JSON-LD, sitemap, robots, generated OG image | Search-ready |
| **16** | Polish: animations, reduced motion, responsive review | Smooth and consistent |
| **17** | QA: Lighthouse on the production build, accessibility, real-device testing | 90+ scores, no bugs |
| **18** | README, screenshots, deploy, add variables, redeploy, test form | Live, portfolio-ready project |

---

## 16. Working Assumptions

- Sign-up emails delivered to developer's personal inbox in the demo.
- `/pricing` built as a separate page.
- Legal pages contain complete, believable text.
- Announcement bar is kept.
