# Site v2: Homepage & header plan

- **Branch:** `redesign/site-v2`
- **Status:** DRAFT. Agree this document before any homepage or header code is written.
- **Scope of phase 1:** design tokens, header, "Start a project" flow, homepage, footer.
  Other pages keep working on the old styling until they are rebuilt in later phases.
- **References:** Linear (linear.app) for overall cleanliness, product-led imagery and
  restraint. Clay (clay.global) for the header and how work is presented.

---

## 1. Why we are rebuilding

The current site looks like a generic 2025 AI template: centred hero, geometric
sans with one italic serif word per heading, WebGL glows, eyebrow labels, card
grids, and a blue banner with a 3D logo. It says "we do everything digital" and
doesn't show who we are for, what we sell, or proof that it works.

What we keep: the logo, blue `#1B46F4`, yellow `#FACC15`, black and `#111111`, the
blog writing, the contact and demo forms (`/api/contact`, `/api/demo`), first-party
analytics (`website-tracker.tsx` + Go backend) and the SEO plumbing (`lib/site.ts`,
sitemap, robots, JSON-LD).

What we drop: the Instrument Serif italic emphasis (everywhere), Figtree, and the
WebGL backgrounds (WebThreads, PixelBlast, Plasma, three.js/ogl/postprocessing).
We also drop generic illustrations (people with gears) and "we do everything" copy.

---

## 2. Positioning

### What GACKS sells (four lines of business)

| Service | What it is | Primary buyer |
|---|---|---|
| **Websites** | Hand-made websites and online stores (coded or built in Framer), from Rs 8,500 | Mauritian SMEs |
| **Asteli** (SaaS) | Shop software + online store on one system: storefront, POS, inventory, orders, deliveries, quotes and invoices | Mauritian retailers / SMEs |
| **Reservli** (SaaS) | Online presence + booking for barbers, salons and appointment businesses | Mauritian SMEs (service businesses) |
| **Custom development** | Bespoke platforms, ERPs, mobile apps and integrations, delivered in phases | Larger companies / enterprises / groups |
| **Design** | Branding, identity, business materials, digital & print | Both. Often the entry point to a website |

### Audiences

1. **SME owner in Mauritius** (shop, salon, restaurant, service business). Wants to get
   online, take orders or bookings, look professional, and not get ripped off. Price
   sensitive, mobile-first, lives on WhatsApp. Needs: clear prices, real local examples,
   a fast way to talk to a human.
2. **Enterprise / group decision maker** (operations director, owner of several
   companies). Has outgrown spreadsheets and off-the-shelf tools. Needs: evidence of
   complex delivered systems, a credible process, ownership/security answers, a proper
   enquiry form rather than only WhatsApp.

The homepage must let each one find their path within the first screen.

### Core message

Taken from our own blog ("Your business shouldn't have to adapt to its software"):

> **Software that fits how your business already works.**

Supporting line:

> Websites and ready-to-run software for Mauritian businesses, and custom systems for
> companies that have outgrown off-the-shelf tools.

Proof pillars, repeated across the page:
- **Real, live work.** Linkable client sites and shipped apps, not mock-ups.
- **Products we own.** Asteli and Reservli show we build lasting software, not one-offs.
- **Local.** Mauritian team, rupee pricing, same time zone, WhatsApp support,
  English & French.
- **Measured.** Projects delivered, page views served, leads and orders generated for clients.

---

## 3. Design direction

### Principles (the Linear lessons)

1. **The product is the picture.** Real UI screenshots and live sites replace
   illustrations and WebGL. Every visual on the homepage is something we built.
2. **Restraint.** One typeface family, a narrow neutral palette, colour used for actions
   and the logo only. Hairline borders, not heavy cards and shadows.
3. **Hierarchy through type and space**, not decoration. Big, tight headings; quiet
   supporting text; generous spacing.
4. **Every section ends in a link.** Each homepage block leads to its route (§5).
5. **Fast.** No WebGL, no full-screen animation libraries on load. Motion is short
   fades and small rises only (existing `lib/motion.ts`), and respects reduced motion.

### Typography: Geist only

- **Geist Sans** (`next/font/google` → `--font-geist`) for everything: headings, body, UI.
- **Geist Mono** (`--font-geist-mono`) for small labels, tags, stats units, URLs and
  numbers in tables. This gives the "technical studio" feel without decoration.
- Remove Figtree and Instrument Serif from `layout.tsx`. Remove every `font-serif` /
  `italic` emphasis in phase 1 so the italic look disappears sitewide at once, even on
  pages not yet rebuilt.

| Token | Size (desktop → mobile) | Weight | Tracking | Use |
|---|---|---|---|---|
| `display` | 64 → 40px, lh 1.0 | 600 | -0.035em | Hero headline only |
| `h2` | 44 → 30px, lh 1.08 | 600 | -0.03em | Section headings |
| `h3` | 22 → 19px, lh 1.25 | 550 | -0.015em | Card / feature titles |
| `body-lg` | 18 → 17px, lh 1.55 | 400 | -0.005em | Section intros |
| `body` | 15–16px, lh 1.6 | 400 | 0 | Default text |
| `label` | 12px mono, uppercase optional | 500 | 0.04em | Tags, eyebrows, stat units |

Headings are sentence case and plain. Emphasis comes from **muted colour on the second
half of a heading** (Linear's pattern: "Built for speed. <muted>Designed for focus.</muted>"),
never from italics or a coloured word.

### Colour: dark and light themes

Both themes are first-class. **Default: dark.** A toggle sits in the header and the footer,
and an explicit choice persists. No flash on load: the theme is set by an inline script
in `<head>` before paint, and the `data-theme` attribute goes on `<html>`.

All colours are CSS variables in `globals.css`, exposed to Tailwind via `@theme`.
Components never hard-code hex values.

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#000000` | `#FFFFFF` | Page background |
| `--surface` | `#111111` | `#F7F7F8` | Cards, header on scroll, panels |
| `--surface-2` | `#1A1A1A` | `#EFEFF1` | Hover, inputs |
| `--border` | `rgba(255,255,255,0.08)` | `rgba(17,17,17,0.08)` | Hairlines |
| `--border-strong` | `rgba(255,255,255,0.16)` | `rgba(17,17,17,0.16)` | Inputs, focused cards |
| `--text` | `#F5F5F5` | `#111111` | Primary text |
| `--text-muted` | `#A1A1A1` | `#5E6366` | Secondary text |
| `--text-faint` | `#6B6B6B` | `#8A8F93` | Captions, placeholders |
| `--brand` | `#1B46F4` | `#1B46F4` | Primary buttons (white text), focus rings |
| `--brand-text` | `#6E8BFF` | `#1B46F4` | Blue **text** links (raw blue fails contrast on black: ~3.2:1) |
| `--accent` | `#FACC15` | `#FACC15` | Logo, tiny highlights (status dots, "New" pill). Never body text on light |

Rules:
- Blue = action. One primary (blue) button per view; secondary buttons are outline/ghost.
- Yellow is rare: logo, a "New" / "Early access" pill, a single highlight in a chart.
- Screenshots get a 1px `--border` and a 12px radius. In dark mode, product shots use the
  product's dark theme where it exists.
- Allowed decoration: one soft radial blue glow behind the hero visual (CSS only,
  ≤ 12% opacity), and a faint grid or noise texture on dark. Nothing animated in the background.

### Components to create (phase 1)

`Container`, `Section` (spacing + optional top border), `SectionHeading` (label + h2 +
intro + link), `Button` (primary / secondary / ghost; sizes sm/md), `Pill`/`Tag`
(mono), `Card` (hairline), `Screenshot` (frame + optional browser chrome / phone
frame), `Stat`, `ThemeToggle`, `Header`, `MegaMenu`, `MobileMenu`,
`StartProjectDialog`, `Footer`. These live in `web/src/components/v2/` so they don't
clash with old components until each page is migrated. Old components are deleted as
pages move over.

---

## 4. Routing tree

```
/                               Home                                    (phase 1)
/websites                       Websites for SMEs: packages, live sites  (phase 2)
/products                       SaaS index: Asteli + Reservli            (phase 2)
  /products/asteli              Asteli product page: features, demo      (phase 2)
  /products/reservli            Reservli product page: waitlist/demo     (phase 2)
/custom-development             Enterprise: process, architecture, cases (phase 2)
/design                         Branding & design                        (phase 3)
/work                           All work, filterable                     (phase 3)
  /work/[slug]                  Case study                               (phase 3)
/about                          Team, Mauritius, how we work             (phase 3)
/blog, /blog/[slug]             Kept; restyled to v2 tokens              (phase 3)
/contact                        Full form + WhatsApp + email             (phase 1: restyle)
                                ?service=websites|asteli|reservli|custom|design pre-selects
/api/contact, /api/demo, /api/analytics   unchanged
```

Removed: `/proposal/[uuid]` (deleted on this branch along with all proposal components and data).

**Permanent redirects** (`next.config.mjs` → `redirects()`), so search rankings carry over:

| From | To |
|---|---|
| `/software` | `/custom-development` |
| `/portfolio` | `/work` |
| `/portfolio/software` | `/work?type=custom` |
| `/proposal/:uuid*` | `/` |

Until a phase-2/3 route exists, its header/home links point at the current page
(`/products/asteli` → `/contact?service=asteli`, for example). `lib/navigation.ts` stays
the single source for links, so switching is a one-line change.

---

## 5. Header

### Desktop (≥ 1024px)

```
[G GACKS]   Services ▾   Products ▾   Work   About   Blog          [◐]  [WhatsApp]  [Start a project]
```

- Sticky, 64px tall. Transparent at the top of the page; after 8px of scroll it gets a
  `--bg` background at 80% opacity with backdrop blur and a bottom hairline.
- Nav links: Geist 14px, `--text-muted`, hover `--text`. The current section is `--text`.
- **Services ▾** mega menu (Clay style): a full-width panel under the header, opens on
  hover (150ms intent delay) and on click/Enter. Three columns:

  | Websites | Custom development | Design |
  |---|---|---|
  | "For growing businesses" | "For larger companies" | "Brand, print & digital" |
  | One-line description | One-line description | One-line description |
  | Small preview (live client site) | Small preview (Fishly) | Small preview (brand board) |

  Footer row of the panel: "Not sure what you need? **Start a project →**"

- **Products ▾** panel: two rows, each with the product mark, name, one-liner, status pill
  (Asteli: "Early access", Reservli: "Coming soon") and a small screenshot.
  - Asteli: "Your shop and your online store, on one system."
  - Reservli: "Online booking for barbers, salons and studios."
- **Theme toggle** `◐`: icon button, aria-label "Switch to light/dark theme".
- **WhatsApp**: ghost button with the WhatsApp icon. Opens `whatsappUrl()` with a
  generic message. Tracked as `whatsapp_click {location:"header"}`.
- **Start a project**: primary blue button. Opens `StartProjectDialog` (§6).

### Tablet & mobile (< 1024px)

```
[G GACKS]                                   [Start a project]  [≡]
```

- The hamburger opens a full-screen sheet: grouped links (Services → 3 items, Products → 2,
  then Work, About, Blog, Contact), then the theme toggle, then two full-width buttons:
  **Message on WhatsApp** (green-tinted outline) and **Fill in a form**.
- Body scroll locks while the sheet is open. Escape / back closes it. Focus is trapped
  inside the sheet.
- The floating WhatsApp button (`contact-fab.tsx`) is **removed** on v2 pages: the header
  button and the end-of-page CTA replace it. It used to cover content on mobile.

### Accessibility

Real `<nav>`, `aria-expanded` on menu triggers, keyboard-operable panels, visible focus
ring (`--brand`, 2px offset), a skip-to-content link, and hit targets ≥ 44px on mobile.

---

## 6. "Start a project" flow

One entry point, two ways to reach us. Used by the header, the hero, service/product
sections and the final CTA. Each caller can pass a `service` so the dialog opens
pre-selected.

**Dialog (desktop: centred modal 560px; mobile: bottom sheet):**

```
Start a project
How would you like to reach us?

┌──────────────────────────────┐ ┌──────────────────────────────┐
│  WhatsApp                     │ │  Fill in a short form         │
│  Fastest. Usually a reply     │ │  Best for detailed or larger  │
│  within working hours.        │ │  projects. We reply by email  │
│  [Message us →]               │ │  or phone within 1 working day│
└──────────────────────────────┘ └──────────────────────────────┘
```

- **What do you need?** chips sit above both options (single select): Website · Asteli ·
  Reservli · Custom software · Design · Not sure. The choice changes the WhatsApp
  pre-filled message ("Hi GACKS, I'm interested in Asteli for my shop.") and pre-fills
  the form.
- **Form (step 2, same dialog):** Name, Phone *or* Email (one required), Company
  (optional), What you need (pre-filled), Budget range (optional select: < Rs 25k /
  25–100k / 100k–500k / 500k+ / Not sure), Message (optional), plus the honeypot.
  Posts to the existing `/api/contact` (extend its payload with `service`, `budget`,
  `source:"start-project-dialog"`).
- **Success state** in the dialog: "Thanks, {name}. We'll get back to you within one
  working day." plus a "Prefer WhatsApp? Message us →" link.
- **Analytics events:** `start_project_open {location, service}`,
  `start_project_choice {whatsapp|form}`, `lead_submit {service}`.
- No JavaScript? The button is a link to `/contact?service=…`, so it still works.

**Enterprise path:** when "Custom software" is chosen, the form option is shown first
and labelled "Recommended", because larger projects need a written brief.

---

## 7. Homepage, section by section

Overall order and rationale (CRO: clear value in 5 seconds → proof → choose a path →
evidence per path → objections → act):

| # | Section | Job | Links to |
|---|---|---|---|
| 1 | Hero | Say what we do and for whom; first CTA | Start a project, `/work` |
| 2 | Proof bar | Client logos + headline numbers | – |
| 3 | Services overview | Four paths, each labelled with its audience | `/websites`, `/products`, `/custom-development`, `/design` |
| 4 | Products | Asteli (main) + Reservli | `/products/asteli`, `/products/reservli` |
| 5 | Custom development | Fishly as flagship, enterprise process & guarantees | `/custom-development`, `/work/fishly` |
| 6 | Websites | Live client sites + "from Rs 8,500" | `/websites`, `/work?type=websites` |
| 7 | Selected work | Apps & platforms we've shipped | `/work`, `/work/[slug]` |
| 8 | Testimonials | Client voices (placeholders until collected) | – |
| 9 | Why GACKS | Point of view + Mauritius advantages | `/about` |
| 10 | From the blog | Show thinking | `/blog/[slug]` |
| 11 | FAQ | Handle objections | `/contact` |
| 12 | Final CTA | Start a project: WhatsApp or form | dialog |
| – | Footer | Navigation, contact, legal, theme | all |

Copy below is a **first draft** in the house voice (direct, second person, no buzzwords,
no italics).

### 7.1 Hero

**Layout:** left-aligned text block (max ~720px) on top, then a full-width product
composite underneath, Linear style. Not centred, no background effects other than the
CSS glow.

- Pill (mono, links to `/products/asteli`): `● New  Asteli early access is open →` (yellow dot)
- **H1 (`display`):** "Elevating businesses through powerful software."
- **Sub (`body-lg`, muted):** "GACKS is a Mauritian company that provides ready-made software at an affordable cost for businesses, and custom systems for companies that have outgrown off-the-shelf tools."
- **Buttons:** `Start a project` (primary → dialog) · `See our work →` (ghost → `/work`)
- **Visual:** a layered composite, slightly tilted (CSS 3D, static):
  1. Back: Asteli backoffice dashboard (desktop, dark theme, realistic demo data)
  2. Middle: a live client website (Chill Travel or Star Candle) in a browser frame
  3. Front: a Reservli booking screen in a phone frame
  It fades into `--bg` at the bottom edge. A light-theme version of the screenshots is
  used in light mode.


### 7.2 Proof bar

A single band with a hairline top and bottom.

- Left: "Trusted by businesses across Mauritius", then a client logo row (monochrome,
  `--text-faint`, colour on hover). Currently 3 logos (Computer Club, Chill, Star Candle);
  **need 6+ (i dont have 6 plus deal with it rn)**. Add Astra Prime and others as approved.
- Right / below on mobile: **3–4 stats** (`Stat` component, numbers in Geist 600, unit in mono):

  | Stat | Definition (shown in a tooltip / footnote) | Source |
  |---|---|---|
  | **{N}+ projects delivered** | Websites, apps and platforms launched for clients and for ourselves | Manual count, `lib/stats.ts` |
  | **{N} page views** | Page views across client websites we built and host, since launch | Analytics per client site, summed manually |
  | **{N} leads & orders** | Enquiries, bookings and orders our systems captured for clients | Client back offices (Asteli orders, contact forms) |
  | **{N} businesses online** *(optional)* | Clients with a live site or system today | Manual |

  Each figure carries an "as of {Month Year}" footnote. No made-up numbers: the values
  live in `web/src/lib/stats.ts` with `{ value, label, definition, asOf, placeholder }`.
  Placeholder values render with a visible "draft" marker outside production, and the
  production build fails if any stat is still a placeholder (prevents shipping fake numbers).

  Later (not phase 1): a read-only public endpoint on the Go backend
  (`GET /public/stats`) so the numbers update themselves, revalidated hourly.

### 7.3 Services overview

**SectionHeading:** label `What we do` · h2 "Four ways we help. <muted>Pick where you are.</muted>"

A 2×2 grid of hairline cards (one column on mobile). Each card has: an audience tag (mono
pill), title, two-line description, a small real visual in the lower half, and an
arrow link. The whole card is the link.

| Card | Tag | Title | Copy | Visual |
|---|---|---|---|---|
| 1 | `For SMEs` | Websites | "Hand-made websites and online stores that load fast and bring in enquiries. From Rs 8,500." | Crop of a live client site |
| 2 | `For SMEs` | Asteli & Reservli | "Ready-to-run software for shops, salons and barbers. Set up for you, supported locally." | Asteli + Reservli UI crops |
| 3 | `For enterprises` | Custom development | "ERPs, platforms and mobile apps built around your operation and delivered in phases." | Fishly dashboard crop |
| 4 | `For both` | Design | "Brand identity, business materials and digital & print design that make you recognisable." | Brand board crop |

### 7.4 Products (Asteli + Reservli)

**SectionHeading:** label `Our products` · h2 "Software we build, run and keep improving."
· intro "Products we own and maintain, so your business gets features we'd use ourselves."

**Asteli (large, full-width block):**
- Product mark + "Asteli" + pill `Early access`
- h3: "Your shop and your online store, on one system."
- Body: "Sell in-store and online from the same stock. Asteli gives you a bilingual
  storefront, a point of sale, inventory, orders, deliveries and invoices in one place,
  set up and supported by our team in Mauritius."
- **Feature tabs** (Linear's tabbed feature switcher; each tab swaps the screenshot):
  1. **Online store:** English & French storefront, your branding, guest checkout, promotions
  2. **Point of sale:** touch-friendly POS sharing stock with the website, receipts, daily totals (records card, Juice, blink, my.t money and cash)
  3. **Inventory:** one stock ledger, low-stock alerts, product variants per location
  4. **Orders & delivery:** dispatch, driver hand-over, cash collection tracking
  5. **Quotes & invoices:** printable documents, customer history, dashboard and CSV export
- CTAs: `Book a demo` (primary → dialog, service=asteli) · `Explore Asteli →`
- **Claim guardrails** (from `base-ecommerce/docs`): do **not** claim integrated card or
  payment gateways, MRA fiscalisation, offline POS or route optimisation. Payments are
  *recorded*, not processed. Re-check `GACKS-master-feature-list-reviewed.md` before launch.

**Reservli (smaller block beside / below):**
- Product mark + "Reservli" + pill `Coming soon`
- h3: "Online booking for barbers, salons and studios."
- Body: "Your own booking page, your services and prices online, and customers who book
  themselves instead of calling. Less back-and-forth, fewer no-shows."
  *(To confirm against what Reservli actually does; see open questions.)*
- Visual: phone frame showing a booking flow (service → time → confirm)
- CTA: `Join the waitlist` (dialog, service=reservli) · `Learn more →`

### 7.5 Custom development

**SectionHeading:** label `For larger companies` · h2 "When off-the-shelf stops fitting,
we build the system around you."

Two-column layout:
- **Left: flagship case, Fishly.** Large screenshot carousel (dashboard + phone),
  "Fishly · End-to-end seafood platform", tags (`ERP` `Mobile` `Web dashboard` `AI`),
  and a two-sentence summary from the portfolio data. Link: `Read the case study →`
  (`/work/fishly`).
- **Right: how we work with enterprises**, as a numbered list (mono numerals, no giant
  faded numbers):
  1. **Discovery:** we map your workflows, people and edge cases before writing code.
  2. **Architecture:** data model, integrations and access agreed up front.
  3. **Phased delivery:** short cycles, a pilot with one team, then rollout.
  4. **Run & support:** monitoring, maintenance and a named contact.
- **Strip under it:** "What you can expect": `You own your data` · `Role-based access` ·
  `Integrations with your existing tools` · `Documentation & training`.
  *(Source-code ownership terms are confirmed per contract; don't promise them on the homepage.)*
- CTA: `Discuss a project` (dialog, service=custom, form recommended) · `See custom work →`

//7.4 and 7.5 could be a bento grid lowkey


### 7.6 Websites

**SectionHeading:** label `Websites` · h2 "Websites for Mauritian businesses. <muted>Live, not
mock-ups.</muted>"

- A horizontal row (scroll-snap on mobile) of **live client sites**, each card showing:
  screenshot, name, type, real URL (mono) and a `Visit ↗` link:
  Chill Travel & Tours (chill.mu), Star Candle & Soap (starcandlesoap.com),
  Astra Prime, TripAlly, Servis. Framer builds are treated the same as coded ones; both
  are hand-made.
- **Price line:** "Packages from **Rs 8,500**. Online stores from **Rs 19,500**.
  Hosting & care from Rs 1,000/month."
  *(Confirm current prices; these come from the existing packages and proposals.)*
- Ticks (mono): `Mobile-first` · `Fast loading` · `SEO set up` · `English & French` ·
  `Online payments available`
- CTA: `Get a website` (dialog, service=websites) · `See packages →` (`/websites`)

### 7.7 Selected work

**SectionHeading:** label `Selected work` · h2 "Apps and platforms we've shipped."

A bento grid of 6 projects from `lib/work.ts` (one large, the rest medium). Each card shows
an image, name, one-liner, type tag and year. No "hackathon" or "student" labels: this
is our work.

Proposed set: **MauGuard** (civic infrastructure reporting, Mauritius), **TripAlly**
(travel planner), **Servis** (services marketplace), **Gently** (mental-health
companion), **AgreeCult** (AI CRM on Salesforce), **Buzz** (energy insights; fix its
tags, it's currently tagged "CryptoCurrency").

Design concepts (Aether, Capalyze…) are **not** shown on the homepage. They stay on
`/design` / `/work` with a `Concept` tag. Freshly Dropped and Deluxe Interiors are
concepts and must not be described as "built by GACKS" in alt text.

Link: `View all work →` (`/work`).

### 7.8 Testimonials (placeholders for now)

**SectionHeading:** label `Clients` · h2 "In their words."

- Layout: 1 large quote + 2 smaller ones (or a 3-up grid on desktop, swipeable on mobile).
- Each: quote, name, role, company, logo/photo, and optionally the related project link.
- Data in `web/src/lib/testimonials.ts`:
  `{ quote, name, role, company, avatar?, projectSlug?, placeholder: true }`.
- **Placeholders** show neutral lorem-style copy marked `[Placeholder]` in dev/preview.
  In production, placeholder entries are **hidden**, and the whole section hides if none
  are real. No fake testimonials go live.
- Targets to collect: Chill Travel, Star Candle & Soap, Astra Prime, the Fishly client,
  and one enterprise/group client.

### 7.9 Why GACKS

**h2:** "Your business shouldn't have to adapt to its software."

Two parts:
- **Statement** (`body-lg`, ~3 sentences, adapted from the blog): "Most businesses we meet
  aren't short on software; they're drowning in it. We start from how you already work
  and build the technology around it. Then we stay to look after it."
- **Four local advantages** (icon-less list with hairline dividers):
  - **Local team.** Based in Mauritius, same time zone, meet in person.
  //add about how we intgerate into local payment prociders, follow the data proetctionn act etc
  - **Clear pricing in rupees.** Packages up front; custom work quoted in phases.
  - **We stay after launch.** Hosting, care plans and real support on WhatsApp.
  - **English & French.** Sites and software for how Mauritius actually speaks.
- Link: `About us →`

### 7.10 From the blog

Linear-changelog style list (not cards): date (mono) · title · category · `→`. Two posts
today; it grows automatically from `lib/blog.ts`.
Link: `All articles →`. Also fix the mojibake ("â€”") in `lib/blog.ts` and the AI article.

### 7.11 FAQ

An accordion of 6–8 questions with `FAQPage` JSON-LD:
1. How much does a website cost? (packages + monthly care)
2. How long does it take? (websites 2–3 weeks; custom quoted per phase)
3. Do you host and maintain it?
4. Can I accept online payments? (yes, on websites via integrations such as MIPS; quote separately)
5. What is Asteli and who is it for?
6. Do you work with larger companies? (yes: custom development, phased)
7. Who owns the website / software / data? (website and datais yours but software is ours, you simply integrate into it as oru customers (you call our api))
8. Do you work outside Mauritius?

### 7.12 Final CTA

A full-width band (`--surface`, hairline border, subtle blue glow). Not the old blue
banner with the 3D logo.

- h2: "Have a project in mind?"
- Sub: "Tell us what you need. We usually reply the same working day."
- Two equal buttons: `Message us on WhatsApp` · `Fill in a short form` (opens the dialog
  on the form step). Plus a line: `info@gacksconsulting.com · +230 5801 8214` (copy buttons).

### 7.13 Footer

- Columns: **Services** (Websites, Custom development, Design) · **Products** (Asteli,
  Reservli) · **Company** (Work, About, Blog, Contact) · **Contact** (email, phone,
  WhatsApp, "Based in Mauritius").
- Bottom row: © {year} GACKS · socials (Instagram, Facebook, TikTok, LinkedIn) · theme toggle.
- Plain `--bg` with a top hairline. Not the floating rounded black box.

### Mobile behaviour (all sections)

Single column; the hero composite becomes a single stacked shot (dashboard + phone);
the product tabs become a horizontal tab scroller; the work grid becomes 1-up; the
logos scroll in a marquee; stats go 2×2. Test at 360, 390 and 768px. No horizontal
page scroll.

---

## 8. Data model (single source of truth)

New `web/src/lib/work.ts` replaces the separate lists in `portfolio-timeline.tsx`,
`portfolio-carousel.tsx`, `concepts.tsx` and `home/services.tsx`:

```ts
type WorkItem = {
  slug: string;
  name: string;
  kind: "website" | "custom" | "product" | "design" | "concept";
  oneLiner: string;
  description: string;
  sector?: string;
  year: string;
  tags: string[];
  liveUrl?: string;            // shown as a mono URL + "Visit ↗"
  images: { src: string; width: number; height: number; alt: string; device?: "desktop" | "phone" }[];
  featured?: { home?: boolean; order?: number };
  caseStudy?: boolean;         // has /work/[slug]
  clientLogo?: string;
};
```

Also new: `lib/stats.ts` (§7.2), `lib/testimonials.ts` (§7.8), `lib/products.ts`
(Asteli/Reservli name, one-liner, status, features, screenshots), and `lib/faq.ts`.
Update `lib/navigation.ts` to the new tree with grouped menu data.

---

## 9. Technical plan (phase 1)

1. **Tokens & fonts:** `layout.tsx` loads Geist + Geist Mono only. `globals.css` defines
   the theme variables (§3) plus `@theme` mappings. Add the no-flash theme script and
   `ThemeToggle`.
2. **Strip the italic serif sitewide:** remove `font-serif`/`italic` emphasis spans
   on every page.
3. **v2 primitives** in `components/v2/` (§3).
4. **Header + mega menu + mobile sheet + StartProjectDialog**, used by all pages
   (old pages get the new header too).
5. **Extend `/api/contact`** with `service`, `budget`, `source` (and Apps Script column
   mapping if needed).
6. **Data files:** `work.ts`, `stats.ts`, `testimonials.ts`, `products.ts`, `faq.ts`.
7. **Homepage** sections 7.1–7.12 + new footer.
8. **Redirects** in `next.config.mjs`.
9. **Remove the WebGL stack** from the homepage now. Delete the `WebThreads`,
   `PixelBlast`, `Plasma`, `three`, `ogl` and `postprocessing` dependencies once no
   remaining page imports them (expected end of phase 3).
10. **SEO:** new home metadata/OG image, `Organization` + `FAQPage` JSON-LD, and
    `SoftwareApplication` JSON-LD on product pages (phase 2).
11. **Verify:** `npm run lint`, `npm run build`; screenshots of home in dark & light at
    1440 / 768 / 390 (puppeteer workflow); Lighthouse mobile ≥ 90 performance, 100
    accessibility; keyboard pass through the header and dialog; reduced-motion check.

### Phases

| Phase | Scope |
|---|---|
| **1** | Tokens, fonts, header, Start-a-project dialog, homepage, footer, contact page restyle, redirects |
| **2** | `/websites`, `/products`, `/products/asteli`, `/products/reservli`, `/custom-development` |
| **3** | `/work` + `/work/[slug]` case studies, `/design`, `/about`, blog restyle, remove old components & WebGL deps |
| **4** | Live stats endpoint, real testimonials, more case studies, Reservli launch content |

---

## 10. Content & assets needed

| Item | For | Owner | Status |
|---|---|---|---|
| Asteli screenshots with realistic demo data (dashboard, storefront, POS, inventory, orders), dark + light, 2x | Hero, Products | GACKS (seed `atelier` demo profile) | Needed. Current manual screenshots are empty demo data with old green branding |
| Asteli logo/mark & product colour | Header menu, Products | GACKS | Needed |
| Reservli designs or screenshots (booking page, phone flow) + logo | Hero, Products | GACKS | Needed |
| Fishly screens | Custom dev | Exist: `public/portfolio/fishly-*`, `Documents/hero-fishly.png` | Have |
| Live client site captures (fresh, both themes not needed) | Websites | Puppeteer workflow | Refresh |
| Client logos (6+), with permission | Proof bar | GACKS | 3 of 6 |
| Stats: projects delivered, page views, leads/orders | Proof bar | GACKS | Needed |
| Testimonials (5 targets in §7.8) | Testimonials | GACKS | Placeholders until collected |
| Team photo(s) | Why GACKS / About | GACKS | Optional for phase 1 |
| Current website prices & care plan prices | Websites, FAQ | GACKS | Confirm |
| Astra Prime production domain | Websites | GACKS | Currently `astraprime.vercel.app` |

---

## 11. Open questions

1. **Reservli:** what does it do today (booking page, calendar, reminders, payments?),
   what stage is it at, and is there a waitlist or a demo? Is there a repo/design to look at?
2. **Asteli:** public pricing or "book a demo" only? Is "early access" accurate? Its
   docs still call it "GACKS Commerce". Confirm the public name is Asteli everywhere.
3. **Default theme:** dark by default with a toggle (proposed), or follow the device setting?
4. **Hero headline:** A, B or C (§7.1)?
5. **Stats:** which 3–4 to show, and can we get the numbers per client?
6. **Enterprise proof:** besides Fishly, can we name any larger client (with permission)?
7. **Contact data:** add `service`/`budget` columns to the Leads sheet (Apps Script) or
   fold them into the message like `/api/demo` does?

---

## 12. Acceptance criteria (phase 1)

- [ ] No Instrument Serif, Figtree, or italic emphasis anywhere on the site.
- [ ] Geist / Geist Mono only; all colours from theme variables; dark and light both pass
      WCAG AA (text ≥ 4.5:1, large text/UI ≥ 3:1).
- [ ] Theme choice persists with no flash of the wrong theme on load.
- [ ] Header works with mouse, keyboard and touch; the mega menu and mobile sheet are accessible.
- [ ] "Start a project" offers WhatsApp **or** form from every placement, pre-selects
      the service, submits to `/api/contact`, and tracks events.
- [ ] Every homepage section links to its route (or the temporary fallback in §4).
- [ ] Every homepage image is real GACKS work; concepts are labelled; no placeholder
      stats or testimonials render in production.
- [ ] No WebGL on the homepage; Lighthouse mobile performance ≥ 90.
- [ ] Old routes redirect (301) as listed in §4.
- [ ] Lint and build pass; screenshots reviewed in both themes at 1440 / 768 / 390.
