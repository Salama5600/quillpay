# Sitemap & Landing Page Plan — Quillpay

**Every page, every section: content, layout, colors and behavior**

---

## The Core Idea

A SaaS landing page has one job: **move a skeptical visitor from "What is this?" to "Start Free Trial"**. Visitors arrive with four silent questions, and the page order below answers them in sequence:

- **What is it, and is it for me?** Hero, social strip.
- **Does it solve my real problem?** Problem, How it works, Features, Interactive demo.
- **Can I trust it, and does it pay off?** Results, Testimonials, ROI calculator, Security.
- **What does it cost, and what if I change my mind?** Pricing, FAQ, Final call to action.

**Scope reminder:** we are building the marketing website only. Interactive pieces (invoice demo, ROI calculator, product mockups) are front-end simulations built with code. There is no real account system or payment processing.

---

## 1. Sitemap

```text
Quillpay (quillpay.example)
|-- Home  /                  Long-form landing page (16 sections)
|   Anchors: #features  #how-it-works  #demo  #pricing  #faq
|-- Pricing  /pricing        Full plan detail, comparison table, fees
|-- Privacy Policy  /privacy
|-- Terms of Service  /terms
|-- Cookie Notice  /cookies
`-- 404 page  (not-found)

Overlays (no separate page):
|-- Sign-up dialog           Email-only capture, opens from any "Start Free Trial" button
`-- Mobile menu panel
```

### Why this structure?

| Decision | Reasoning |
| --- | --- |
| **Almost everything lives on one Home page** | Single-page landing pages convert best because the visitor follows one uninterrupted story and every section is one scroll away from a call to action. |
| **A dedicated /pricing page as well** | Visitors who are ready to buy want plan details, a full comparison table and the fee explanation without scrolling through the story. It also gives search engines a page for pricing queries. |
| **Sign-up opens in a dialog** | The visitor never leaves the page, so the momentum of the story is not broken. |
| **No "Log in" link in the navigation** | The Quillpay application is out of scope, so a login link would be a dead end. Every link on the site must lead somewhere real. |
| **Only real pages in the footer** | No empty "About", "Careers" or "Blog" links. Broken or placeholder links hurt trust and Lighthouse results. |

### Navigation (top menu)
**Logo | Features | How it works | Pricing | FAQ | [Start Free Trial]**. The menu items scroll to the matching Home section (and link to the Home anchors from other pages). The Start Free Trial button is always visible and uses the mint call-to-action color.

---

## 2. Design System (Applies to Every Section)

### Color palette

| Name | Hex | Use |
| --- | --- | --- |
| **Indigo (primary)** | `#2F2E9E` | Brand color: headings accents, links, outlines, dark sections |
| **Indigo Dark** | `#1E1D6B` | Dark section backgrounds, announcement bar, gradient end |
| **Indigo Light** | `#5A55E0` | Gradient highlights, charts, active states |
| **Indigo Tint** | `#EEF0FF` | Soft section backgrounds, icon circles, selected states |
| **Mint (action)** | `#1FB58A` | Primary call-to-action buttons, success, "Paid" status |
| **Mint Dark** | `#0E7F5E` | Mint text on light backgrounds (passes contrast), hover state |
| **Mint Tint** | `#E6F8F2` | Success chip backgrounds, check-icon circles |
| **Ink** | `#12122B` | Main text, footer background |
| **Slate (token: muted)** | `#5B5F7A` | Secondary text, captions |
| **Surface** | `#F7F8FD` | Alternate section background |
| **Border (token: line)** | `#E3E5F3` | Card borders, dividers |
| **Amber (token: star)** | `#F5A524` | Star ratings, "Pending" status |
| **Coral (token: danger)** | `#E5484D` | "Overdue" status, form errors |

**Contrast rule:** mint is a light color, so white text on a mint button fails accessibility contrast. Mint buttons therefore use **dark Ink text (`#12122B`)**. On light backgrounds, mint text must use **Mint Dark (`#0E7F5E`)**. All other text pairs must pass WCAG AA (4.5:1).

### Typography

| Element | Font | Desktop | Mobile |
| --- | --- | --- | --- |
| **H1 (Hero only)** | Plus Jakarta Sans, 800 | 56px / 64px line height | 38px / 44px |
| **H2 (section titles)** | Plus Jakarta Sans, 700 | 40px / 48px | 30px / 36px |
| **H3 (card titles)** | Plus Jakarta Sans, 700 | 22px / 30px | 20px / 28px |
| **Body large (hero subtitle)** | Inter, 400 | 19px / 30px | 17px / 28px |
| **Body** | Inter, 400 | 16px / 26px | 16px / 26px |
| **Overline label (above H2)** | Inter, 600, uppercase, letter-spacing 0.08em | 13px, Mint Dark | 12px |
| **Buttons** | Inter, 600 | 16px | 16px |

### Layout, shape and components
- **Container:** max width 1200px, centered, 24px side padding on mobile, 12-column grid on desktop.
- **Section spacing:** 96px top and bottom on desktop, 64px on mobile. Consistent across all sections.
- **Cards:** white, 1px Border color, 16px radius, soft shadow (`0 8px 30px rgba(47,46,158,0.08)`). Hover: lift 4px.
- **Buttons:** 12px radius, 52px tall (large) or 44px (small). **Primary** = Mint background, Ink text. **Secondary** = white background, Indigo 1.5px border, Indigo text. **Ghost** = Indigo text only.
- **Status chips (used in mockups):** Paid = Mint Tint background with Mint Dark text; Pending = amber tint with dark amber text; Overdue = coral tint with dark coral text.
- **Icons:** one consistent line-icon set (`lucide-react`), 24px, Indigo on Indigo Tint circles.
- **Section background rhythm:** alternates White, Surface and Indigo Tint, with two dark Indigo sections (stats band and final call to action) to create visual peaks and keep scrolling interesting.

---

## 3. Home Page: Sections in Order

All copy shown is final copy to be used on the page (no placeholder text).

### 0. Announcement Bar (optional, thin strip)
- **Purpose:** A single, quiet news item that adds freshness and drives people to the features.
- **Layout:** Full-width strip, 40px tall, centered text, small close (X) button on the right.
- **Content:** "New: clients can now pay with Apple Pay." followed by a text link "See what's new" that scrolls to `#features`.
- **Colors:** Background Indigo Dark `#1E1D6B`, text white 14px, link underlined in Mint `#1FB58A`.
- **Behavior:** Dismissible; once closed it stays hidden for that visitor. Must not shift the page layout after load.
- **Mobile:** Text shortens to one line; the link remains tappable.
- **Why:** Adds a sense of an active, evolving product, which supports trust.

### 1. Header / Navbar
- **Purpose:** Orient the visitor and keep the main call to action permanently reachable.
- **Layout:** 72px tall. Logo left, four links centered, Start Free Trial button right. Sticky at the top while scrolling.
- **Content:** Logo (wordmark "Quillpay" plus a small feather-nib icon). Links: Features, How it works, Pricing, FAQ. Button: "Start Free Trial" (small).
- **Colors:** White background at 80% opacity with a blur effect; a 1px Border line appears after scrolling. Links Ink, hover Indigo. Button Mint with Ink text.
- **Mobile:** Logo, a compact Start Free Trial button and a hamburger icon. The menu opens as a full-height panel with large tappable links and the same button at the bottom.
- **Why:** A sticky header with one clear button means the visitor can convert at any moment without scrolling back up.

### 2. Hero Section (the most important section)
- **Purpose:** In five seconds the visitor must understand what Quillpay is, who it is for, why to trust it, and how to start.
- **Layout:** Two columns on desktop (55% text, 45% product visual), vertically centered, minimum 640px tall. On mobile the text comes first, then the product visual below.
- **Left column:**
  - Badge pill: "Invoicing built for freelancers"
  - H1: "Get paid faster. Chase invoices less." (the words "Get paid faster." use an Indigo to Indigo Light gradient)
  - Subtitle: "Create beautiful invoices in 60 seconds, let clients pay online in one click, and let Quillpay send the friendly reminders for you."
  - Buttons: [Start Free Trial] (primary, mint) and [See How It Works] (secondary, scrolls to `#how-it-works`)
  - Microcopy: three small checkmark items: "14-day free trial", "No credit card required", "Cancel anytime"
  - Social proof row: a stack of five real portrait photos, five amber stars, and the text "4.8/5 from 1,200+ reviews | 18,000+ freelancers"
- **Right column (product visual):** A composition built entirely in HTML and CSS (not an image):
  - **Main card:** an invoice "INV-1042" from "Okafor Design Studio" to "Harbor & Pine Co." with two line items (Brand identity design $2,400; Website design $3,600), total $6,000.00, due date, and a green "Paid" chip.
  - **Behind it, offset:** a small dashboard card with three figures: Paid this month $12,480, Outstanding $3,200, Overdue $450, plus a tiny bar chart.
  - **Two floating chips:** "Payment received: $2,400" (mint) and "Reminder sent to Harbor & Pine" (indigo).
- **Colors:** Background: soft gradient from Surface `#F7F8FD` to Indigo Tint `#EEF0FF`, with two large blurred orbs (Indigo at 18% opacity top right, Mint at 14% bottom left) and a faint dot-grid pattern. Text: Ink headings, Slate subtitle. Mockup cards are white with Border outlines and soft shadows.
- **Motion:** Text fades up in sequence (headline, subtitle, buttons) within 0.6 seconds. The floating chips drift slowly (4px up and down). Nothing may delay the first paint of the headline.
- **Why:** The headline states the benefit, the subtitle explains how, the buttons give two commitment levels, the microcopy removes risk, and the rating row adds proof, all in the first screen. Building the mockup in code keeps the largest visual element fast and sharp on every screen.

### 3. Social Proof Strip
- **Purpose:** Immediate reassurance that people like the visitor already use the product.
- **Layout:** Slim full-width band (about 120px). Centered caption above a single row of labels with icons; wraps to two rows on mobile.
- **Content:** Caption: "Trusted by 18,000+ freelancers and small studios". Labels with small icons: Designers, Developers, Writers, Photographers, Consultants, Video editors.
- **Colors:** White background, 1px Border lines at top and bottom. Caption Slate 14px; labels Ink 16px semibold with Indigo icons.
- **Imagery:** No third-party logos. Text labels with icons only.
- **Why:** Visitors identify with their own profession, which is more relevant than a row of unfamiliar company logos.

### 4. Problem Section
- **Purpose:** Make the visitor feel understood. People buy once they recognize their own frustration.
- **Layout:** Centered heading block, then two columns: a large photo on the left (about 45%) and three stacked pain cards on the right. Mobile: photo first (shorter), then cards.
- **Content:**
  - Overline: "The problem"
  - H2: "Invoicing shouldn't feel like a second job"
  - Subtitle: "Between spreadsheets, bank details and awkward follow-up emails, getting paid takes more effort than the work itself."
  - **Card 1, Slow:** "Hours lost every month. Building invoices by hand in documents and spreadsheets eats the evenings that should be yours."
  - **Card 2, Awkward:** "Chasing money feels uncomfortable. Every reminder email risks the relationship you worked hard to build."
  - **Card 3, Messy:** "Records scattered everywhere. Bank transfers, emails and spreadsheets make it hard to know who owes what, especially at tax time."
- **Colors:** Surface `#F7F8FD` background. Cards white with Border outline. Each card has a 44px Indigo Tint circle with an Indigo icon (clock, message, folder). Overline Mint Dark.
- **Imagery:** A real photo of a freelancer at a desk with a laptop and paperwork looking busy or overwhelmed (Unsplash). 24px rounded corners, soft shadow.
- **Motion:** Cards slide in one after another as they enter the viewport.
- **Why:** Naming the pain precisely builds trust and sets up the next section as the relief.

### 5. How It Works
- **Purpose:** Show that the solution is simple: three steps.
- **Layout:** Centered heading, then three equal columns connected by a dashed line (desktop). Mobile: a vertical timeline. Each step card has a number, title, text and a small code-built interface snippet.
- **Content:**
  - Overline: "How it works" | H2: "From invoice to paid in three simple steps"
  - **Step 1, Create your invoice:** "Pick a template, add your client and line items. Your logo and colors are applied automatically." (snippet: template picker)
  - **Step 2, Send it in one click:** "Email the invoice or share a secure link. Your client can pay right from it." (snippet: send dialog with link)
  - **Step 3, Get paid and relax:** "Quillpay tracks payment status and sends polite reminders until the invoice is paid." (snippet: status timeline ending in Paid)
  - Below: text link "Start your free trial" with an arrow.
- **Colors:** White background. Step numbers in 48px Indigo circles with white numerals. Dashed connector in Indigo at 30% opacity. Snippets use white cards on Indigo Tint panels.
- **Motion:** Steps reveal left to right; the dashed line draws itself as the section enters.
- **Why:** Three steps lowers perceived effort, the biggest objection to switching tools.

### 6. Features Showcase
- **Purpose:** Prove the product is complete without overwhelming the visitor.
- **Layout:**
  - **Part A (tabbed showcase):** left, a vertical list of four tabs; right, a large interface panel that changes with the active tab. On mobile the tabs become a horizontally scrollable pill row above the panel.
  - **Part B (bento grid):** below, five smaller feature cards in an asymmetric grid (two wide, three narrow).
- **Heading:** Overline: "Features" | H2: "Everything you need to invoice and get paid" | Subtitle: "Powerful where it matters, simple everywhere else."
- **Part A tabs:**
  - **Invoice Builder:** "Professional invoices in 60 seconds." Pick a template, add your logo and brand colors once, and every invoice looks like it came from an established studio. Checks: reusable templates and saved line items; logo, colors and payment terms applied automatically; preview exactly what your client sees.
  - **Online Payments:** "Let clients pay in one click." Every invoice includes a secure payment link. Clients pay by card, bank transfer or Apple Pay without creating an account. Checks: card, ACH and Apple Pay; confirmation the moment money lands; funds deposited in as little as 2 business days.
  - **Automatic Reminders:** "Never send an awkward follow-up again." Quillpay sends polite, customizable reminders before and after the due date, and can add late fees automatically. Checks: schedule reminders in your own tone; optional late fees; reminders stop once the invoice is paid.
  - **Recurring & Time Tracking:** "Bill retainers and hours without effort." Set recurring invoices for monthly clients, and turn tracked hours into an invoice in one click. Checks: weekly, monthly or custom schedules; time tracked per project and client; logged hours become line items.
- **Part B cards:**
  - **Estimates:** "Send a quote, then turn it into an invoice with one click when your client approves."
  - **Client Portal:** "One secure link where clients see every invoice and pay, no account needed."
  - **Multi-currency:** "Invoice in more than 30 currencies for international clients."
  - **Reports:** "Income, outstanding balances and tax-ready summaries whenever you need them."
  - **Integrations:** "Connect QuickBooks, Google Calendar, Slack and Zapier." (text chips, no logos)
- **Colors:** Surface background. Active tab: white card with a 3px Indigo left border and Indigo title; inactive tabs Slate. Interface panel: white card on an Indigo Tint to white gradient. Bento cards white with Border outline; one wide card uses the Indigo Dark to Indigo gradient with white text for visual contrast. Check icons: Mint Dark on Mint Tint circles.
- **Motion:** Tab change uses a 0.25 second crossfade. Bento cards lift on hover.
- **Why:** Leading with the four features that matter most keeps the story focused, while the bento grid shows depth at a glance.

### 7. Interactive Invoice Demo
- **Purpose:** Let the visitor experience the product's core promise in 10 seconds, which is far more convincing than describing it.
- **Layout:** Large rounded white container on an Indigo Tint background. Heading centered above. Two columns: input form on the left, live invoice preview on the right. Mobile: form first, preview below.
- **Content:**
  - Overline: "Try it yourself" | H2: "See your invoice take shape in seconds" | Subtitle: "Type a client name and an amount. Nothing is saved or sent."
  - **Form fields (with real default values):** Client name ("Harbor & Pine Co."), What was the work? ("Brand identity design"), Amount in USD (2400), Payment terms (Net 7, Net 14, Net 30), toggle "Send automatic reminders".
  - **Preview:** a branded invoice that updates on every keystroke: client name, description, subtotal, a total, due date calculated from the terms, a status chip "Awaiting payment", and a disabled-looking mint "Pay now" button. If reminders are on, a small line shows "Reminders: 3 days before and 2 days after the due date".
  - **Footer note:** "This is a demo. Create a free account to send real invoices." with a [Start Free Trial] button.
- **Colors:** Container background white; page section background Indigo Tint `#EEF0FF`. Form inputs white with Border outline, Indigo focus ring. Preview card has an Indigo top bar with the Quillpay wordmark in white.
- **Validation:** Amount accepts numbers only, with a sensible minimum (1) and maximum (1,000,000). Empty client name falls back to the default. No data leaves the browser.
- **Why:** Interaction creates ownership. A visitor who has "made" an invoice is much more likely to start the trial.

### 8. Results / Stats Band
- **Purpose:** A high-contrast visual peak that delivers the key numbers in one glance.
- **Layout:** Full-width band, four equal columns separated by thin vertical dividers. Mobile: 2 by 2 grid.
- **Content:** **18,000+** freelancers using Quillpay | **$240M+** in invoices sent | **9 days** faster payment on average | **4.8/5** average rating from 1,200+ reviews
- **Colors:** Background gradient Indigo Dark `#1E1D6B` to Indigo `#2F2E9E`. Numbers white 48px bold Plus Jakarta Sans; labels `#C9CBF5` 15px; dividers white at 15% opacity.
- **Motion:** Numbers count up once when the band enters the viewport (respecting reduced-motion settings, in which case they show final values immediately).
- **Why:** Large numbers on a dark background break the light rhythm of the page and make the social proof memorable.

### 9. Testimonials
- **Purpose:** Let real-sounding customers say what the visitor is thinking.
- **Layout:** Centered heading, then three cards in a row. Mobile: a swipeable slider with dots.
- **Content:**
  - Overline: "Loved by freelancers" | H2: "Freelancers get paid faster with Quillpay"
  - **Card 1:** "My invoices finally look as polished as my design work. Clients comment on it, and I get paid days earlier than before." **Maya Okafor**, Freelance UX Designer, Brooklyn, NY. Result chip: "Branded invoices"
  - **Card 2:** "I log my hours during the month and turn them into an invoice in one click. It saves me an evening of admin every month." **Daniel Reyes**, Freelance Full-Stack Developer, Denver, CO. Result chip: "Saves an evening a month"
  - **Card 3:** "The automatic reminders are a lifesaver. I never have to send an awkward follow-up email again." **Priya Nair**, Brand Consultant, Seattle, WA. Result chip: "No more chasing"
- **Colors:** Surface background, white cards. Stars Amber `#F5A524`. Quote text Ink 17px. Name Ink bold, role Slate. Result chip: Mint Tint background with Mint Dark text.
- **Imagery:** A real portrait photo (56px circle) for every person, matching their profession and tone. No initials-in-a-circle fallbacks.
- **Why:** Each testimonial maps to one persona and one benefit (look professional, save time, stop chasing), so every visitor finds someone like themselves.

### 10. ROI Calculator
- **Purpose:** Turn the benefit into a number the visitor can feel, which helps justify the subscription.
- **Layout:** Two-column rounded card on a white section. Left: three sliders. Right: results panel. Mobile: results panel below the sliders.
- **Content:**
  - Overline: "Your savings" | H2: "How much time and money could you save?" | Subtitle: "Adjust the sliders to match your business."
  - **Sliders:** Invoices per month (1 to 50, default 12); Average invoice value ($100 to $10,000, step $50, default $1,500); Minutes you spend per invoice today (10 to 90, default 45).
  - **Results:** "Hours saved per month", "Hours saved per year", and "Cash arriving about 9 days sooner on $X per month".
  - **Footnote:** "Estimates based on average Quillpay customer results." followed by a [Start Free Trial] button.
- **Formulas:** `Hours saved per month = invoices × (minutes today - 1) / 60` (Quillpay invoicing takes about 1 minute). `Hours per year = monthly hours × 12`. Monthly invoiced amount = `invoices × average value`, shown as the volume paid about 9 days sooner.
- **Colors:** Sliders: Indigo track and thumb, Mint filled portion. Results panel: Indigo Dark background, results in Mint `#1FB58A` at 44px, labels white. Left panel: Indigo Tint.
- **Why:** Concrete numbers shift the question from "Is it worth paying?" to "How much am I losing without it?".

### 11. Security & Integrations
- **Purpose:** Remove the fear of handing over money and client data.
- **Layout:** Heading, then four security cards in a row (2 by 2 on mobile), then a slim integrations row underneath.
- **Content:**
  - Overline: "Secure by design" | H2: "Your clients' payments and your data are safe"
  - **Cards:** Bank-grade encryption (256-bit in transit and at rest); PCI DSS compliant payments (card details never stored on Quillpay servers); Two-factor authentication; Daily backups and data export.
  - **Badges:** pills reading "PCI DSS", "SOC 2 Type II" and "99.99% uptime".
  - **Integrations row:** caption "Works with the tools you already use" and text chips: QuickBooks, Google Calendar, Slack, Zapier, "More coming soon".
- **Colors:** White background. Cards use Indigo Tint icon circles and Border outlines. Badges: white pills with an Indigo 1px border. Integration chips: Surface background with Slate text.
- **Imagery:** Custom-drawn icons only; no real certification logos or third-party brand logos.
- **Why:** Placing trust right before pricing answers the last safety concern before the visitor sees the cost.

### 12. Pricing Section
- **Purpose:** Make the decision easy by showing simple plans, an obvious best choice, and no hidden costs.
- **Layout:** Centered heading and toggle, then three plan cards in a row. The middle card (Pro) is slightly larger. Mobile: cards stack with Pro first.
- **Content:**
  - Overline: "Pricing" | H2: "Simple pricing. No surprises." | Subtitle: "Start free. Upgrade when you're ready. Save about 20% with annual billing."
  - **Toggle:** Monthly | Annual (annual selected by default) with a "Save 20%" mint badge.
  - **Free ($0):** "For getting started." Features: 3 clients; 5 invoices per month; online payments; basic branding; secure payment link. Button: [Start for free] (secondary).
  - **Pro ($9/month billed yearly, or $12 monthly), badge "Most popular":** "For solo freelancers who invoice regularly." Features: everything in Free; unlimited clients and invoices; full custom branding; automatic reminders and late fees; recurring invoices; time tracking and estimates; basic reports; email support. Button: [Start Free Trial] (primary).
  - **Business ($24/month billed yearly, or $29 monthly):** "For small agencies." Features: everything in Pro; up to 5 team members; multi-currency (30+); advanced reports and tax summaries; priority email and chat support. Button: [Start Free Trial] (secondary).
  - **Below the cards:** "Card payments: 2.9% + $0.30. ACH bank transfers: 0.8%, capped at $5." with a link "See full comparison" to `/pricing`. Guarantee line with a shield icon: "Cancel anytime. If you're not satisfied, we'll refund your first paid month."
- **Colors:** Background: Indigo Tint to white vertical gradient. Cards white with Border outline. Pro card: 2px Indigo border, larger shadow, and a small Indigo "Most popular" badge with white text. Feature check icons Mint Dark on Mint Tint circles. Prices in Ink 48px bold; "per month" in Slate.
- **Behavior:** Toggling animates the price numbers with a quick fade and updates the billing line ("billed $108 yearly" for Pro, "billed $288 yearly" for Business). The toggle is keyboard accessible and announces changes to screen readers.
- **Why:** One highlighted plan guides the choice, the annual default raises average revenue, and stating fees and the guarantee up front builds trust.

### 13. FAQ
- **Purpose:** Answer the last objections before the visitor decides.
- **Layout:** Two columns on desktop: a left block with heading and contact line, and the accordion on the right. Mobile: stacked.
- **Content:**
  - Overline: "FAQ" | H2: "Questions, answered" | Left note: "Still have questions? Email support@quillpay.example and we'll reply within 4 business hours."
  - The 8 questions (full answers are in `docs/client-brief.md`).
- **Colors:** White background. Question rows separated by Border lines; question text Ink 18px semibold; answers Slate 16px. A plus icon in Indigo rotates to a minus when open. The first item is open by default.
- **Behavior:** Built with an accessible accordion (keyboard navigation, proper ARIA). One item open at a time. FAQ structured data is added for search results.

### 14. Final Call to Action
- **Purpose:** Catch everyone who scrolled to the bottom, they are interested.
- **Layout:** Full-width dark section. Two columns on desktop: text and form on the left, a rounded photo on the right. Mobile: text and form first, photo hidden or reduced.
- **Content:**
  - H2: "Send your first invoice in 60 seconds." | Subtitle: "Join 18,000+ freelancers who spend less time on admin and get paid sooner."
  - Inline form: an email field and a [Start Free Trial] button.
  - Microcopy: "14-day free trial. No credit card required. Cancel anytime."
  - Success state: the form is replaced by a confirmation: "You're in! Check your inbox for next steps."
- **Colors:** Background gradient Indigo Dark `#1E1D6B` to Indigo `#2F2E9E` with soft Mint and Indigo Light orbs. Headline white, subtitle `#C9CBF5`. Input white; button Mint with Ink text.
- **Imagery:** A real photo of a relaxed freelancer with a laptop and coffee, supporting the "get paid and relax" message (Unsplash). 24px rounded corners.
- **Why:** This is the second dark peak on the page and the strongest emotional close. The form is inline, so signing up takes no extra clicks.

### 15. Footer
- **Purpose:** Provide navigation, contact details and legal links, and reinforce credibility.
- **Layout:** Four columns on desktop (brand, product, legal, contact); stacked on mobile. A bottom bar with the copyright line.
- **Content:**
  - **Brand:** wordmark and the line "Invoicing and payments for freelancers."
  - **Product:** Features, How it works, Pricing, FAQ.
  - **Legal:** Privacy Policy, Terms of Service, Cookie Notice.
  - **Contact:** hello@quillpay.example, support@quillpay.example, 1200 Lamar Blvd, Suite 210, Austin, TX 78703.
  - **Bottom bar:** "(c) 2026 Quillpay, Inc. All rights reserved." and "Quillpay is a fictional product created for a portfolio concept project."
- **Colors:** Background Ink `#12122B`. Headings white, links `#C9CBF5` with white hover, bottom bar separated by a white 10% line.

### + Sticky Mobile Call-to-Action Bar
- **Purpose:** Keep the main action one tap away on phones.
- **Behavior:** Appears after the visitor scrolls past the hero and hides again when the Final Call to Action section is in view, so it never covers it.
- **Content:** A full-width Mint [Start Free Trial] button with the small text "14 days free" beside it.
- **Colors:** White bar with a soft top shadow; button Mint with Ink text. Keeps safe-area spacing for phones with a bottom gesture bar.

---

## 4. Other Pages

### A. Pricing Page (`/pricing`)
1. **Compact hero:** H1 "Pricing that grows with you" and the monthly/annual toggle.
2. **Plan cards:** same three cards as the Home pricing section.
3. **Full comparison table:** all features by plan. Plan header row stays visible while scrolling; scrolls horizontally inside its own container on small screens.
4. **Fees explained:** a simple worked example: a $1,000 invoice paid by card costs $29.30 in processing (2.9% + $0.30); the same invoice paid by ACH costs $5.00 (0.8% is $8, capped at $5).
5. **Guarantee block:** cancel anytime and the first paid month refund.
6. **Short FAQ:** the four pricing-related questions.
7. **Final call to action** (same component as Home).

### B. Legal Pages (`/privacy`, `/terms`, `/cookies`)
- Simple readable layout: page title, last-updated date, a sticky table of contents on desktop, and text in a narrow column (about 720px).
- Complete, believable policy text written for the fictional company (no filler).
  - **Privacy:** information collected, how it is used, payment data handling, cookies, user rights, retention, contact.
  - **Terms:** account use, subscriptions and billing, refunds, acceptable use, liability, termination, governing law (Texas).
  - **Cookies:** what cookies are used, categories, how to manage them.
- White background, Ink text at 17px / 28px, Indigo headings and links.

### C. 404 Page
- Friendly message: "This page doesn't exist" with the line "The link may be broken or the page may have moved." and two buttons: [Back to Home] (primary) and [View Pricing] (secondary).
- Small invoice-style illustration with a "Not found" stamp, built in code.
- Indigo Tint to white background; stamp in Coral at low opacity; same header and footer as other pages.

---

## 5. Conversion & Expert Notes

- **One primary action.** Every Start Free Trial button is the same mint color and wording. Secondary actions never compete with it.
- **The call to action appears in six places:** header, hero, demo, ROI calculator, pricing and final section, plus the sticky bar on mobile.
- **One idea per section.** Each section has a single heading and a single job; no section tries to do two things.
- **The first screen must contain the value proposition, a button, and proof (the rating row).** Non-negotiable.
- **Keep JavaScript light.** Mockups are static HTML and CSS. Only the real interactive pieces are client components.
- **Motion is subtle.** Fade and short slide only, durations under 0.6s, respecting reduced-motion.
- **No hero carousel and no auto-playing video.**
- **Every number on the page must match the Client Brief** (18,000+, $240M+, 9 days, 4.8/5, prices, fees).
- **Mobile is designed first.** Test at 360px, 390px, 768px and desktop widths.

---

## 6. Mandatory Content & Image Rules

- **No Lorem Ipsum** and no meaningless, filler or "text goes here" content anywhere.
- **No placeholder images and no empty image areas.** Every image slot contains a real, topic-matched photograph from Unsplash or a similar free-license source.
- **Product interface visuals are built in code.**
- **Photos share a consistent style** (natural light, realistic, modern workspaces, diverse people).
- **Every photo has meaningful alt text.**
- **No real third-party brand logos or certification badges.**

### Photo slots
- **Hero social-proof avatars (5):** portrait smiling freelancer, creative professional portrait, young designer portrait, developer portrait, photographer portrait
- **Problem section (1):** freelancer overwhelmed paperwork laptop, stressed working from home desk, messy desk invoices
- **Testimonials (3 portraits):** portrait woman designer, portrait man developer, portrait woman consultant
- **Final call to action (1):** freelancer relaxing coffee laptop, happy remote worker home office, creative workspace morning
- **Open Graph / social image:** built from the product mockup and headline (designed in code or exported), not a stock photo

---

## 7. Working Assumptions

- Sign-up emails are delivered to the developer's personal inbox in the demo (Resend).
- `/pricing` is built as a separate page.
- Legal pages contain complete, believable text for Privacy, Terms and Cookies.
- The announcement bar is kept.
