# Francesca AI – KI-Automatisierung für den Mittelstand

A production-ready Next.js 14 web application for an AI automation consulting solo practice targeting DACH (Germany, Austria, Switzerland) SMEs. Built from a 90-day launch plan and a detailed business strategy for the German Mittelstand market.

---

## What This Is

This is the complete digital product for a boutique AI automation consultancy. It combines a German-first marketing website, an interactive AI sales qualifier ("Francesca"), an internal CRM pipeline tracker, and an internal revenue projections dashboard — all in a single Next.js application.

The product is opinionated around one key strategic principle: **free consultations are abolished**. The entry product is a paid AI Readiness & Compliance Audit (€800), which filters serious buyers from tire-kickers and positions the consultant as a diagnostic authority rather than a commodity developer.

---

## Pages

| Route | Visibility | Description |
|-------|------------|-------------|
| `/` | Public | German-first landing page — hero, value props, use cases, 4-tier pricing, compliance positioning, tech architecture, case studies, contact form |
| `/demo` | Public | Interactive Francesca chat powered by Claude Haiku. She actively qualifies prospects, asks about DATEV/Lexware stack, and closes toward the €800 Audit |
| `/pipeline` | Internal (password) | Kanban CRM board — 6 stages, 4 service tiers, localStorage persistence |
| `/revenue` | Internal (password) | Revenue projections dashboard — Conservative vs Optimistic 12-month scenarios with capacity warnings |
| `/api/chat` | API | Streaming chat endpoint (POST). Sends conversation to Claude with Francesca's system prompt |
| `/api/leads` | API | Lead capture endpoint (POST/GET). Saves contact form submissions to `leads.json` |

Password for internal pages: `admin123`

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| AI | Anthropic SDK (`claude-haiku-4-5-20251001`) |
| Font | Inter (Google Fonts) |
| Data persistence | Flat-file JSON (`leads.json`) + localStorage (pipeline, revenue) |
| Hosting target | Hetzner VPS, Germany (DSGVO-compliant by design) |

---

## Service Tiers

The pricing ladder reflects the v2 strategy — four tiers replacing the original three, with a mandatory paid Audit as the entry point:

| Tier | Name | Price | Purpose |
|------|------|-------|---------|
| 1 | AI Readiness & Compliance Audit | €800–1.500 (once) | Entry product. Replaces free consultation. Delivers process analysis, DSGVO/EU AI Act compliance check, and a written automation roadmap. |
| 2 | Core Automation Build | €3.500–6.000 (once) | Main implementation. Deploys 2–4 AI agents/workflows on Hetzner VPS based on the Audit roadmap. |
| 3 | Enterprise Integration | €8.000–15.000+ (once) | Complex DATEV, Lexware, or legacy ERP integrations. OCR pipelines, multi-agent workflows, full compliance documentation. |
| 4 | Managed AI Infrastructure | €400–1.200/month | SLA-backed retainer. Hetzner hosting, monitoring, EU AI Act compliance logging, monthly optimization. |

---

## Project Structure

```
089Agents/
├── app/
│   ├── layout.tsx                  # Root layout, metadata, Inter font
│   ├── page.tsx                    # Landing page (assembles all sections)
│   ├── globals.css                 # Global styles, Tailwind base
│   ├── api/
│   │   ├── chat/route.ts           # POST — streams Claude responses
│   │   └── leads/route.ts          # POST/GET — saves leads to leads.json
│   ├── demo/
│   │   └── page.tsx                # Interactive Francesca chat UI
│   ├── pipeline/
│   │   └── page.tsx                # Password-protected Kanban CRM
│   └── revenue/
│       └── page.tsx                # Password-protected revenue dashboard
│
├── components/
│   ├── Navigation.tsx              # Sticky nav, scroll-aware background, mobile menu
│   ├── HeroSection.tsx             # Full-height hero, CTAs, floating stats card
│   ├── ServiceTiers.tsx            # 4-tier pricing cards (4-col xl, 2-col md)
│   ├── FrancescaSection.tsx        # Demo teaser with chat preview mockup
│   ├── ComplianceSection.tsx       # DSGVO · EU AI Act · Hetzner data sovereignty
│   ├── TechStackSection.tsx        # OpenClaw → MCP → Hetzner architecture diagram
│   ├── ContactForm.tsx             # Lead capture form → /api/leads
│   └── Footer.tsx                  # 4-column footer, social links, package links
│
├── lib/
│   ├── anthropic.ts                # Anthropic SDK init + FRANCESCA_SYSTEM_PROMPT
│   └── types.ts                    # TypeScript interfaces (Lead, PipelineClient, etc.)
│
├── .env.example                    # Environment variable template
├── .gitignore
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- An Anthropic API key ([console.anthropic.com](https://console.anthropic.com))

### Installation

```bash
git clone https://github.com/101plutos/089Agents
cd 089Agents
npm install
```

### Environment Setup

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

The build produces 7 routes, all compiling cleanly with zero TypeScript errors.

---

## Key Components

### Francesca — Active Sales Qualifier (`lib/anthropic.ts`)

Francesca is not a passive FAQ bot. Her system prompt drives a structured qualification sequence:

1. **Industry** — "Darf ich fragen, in welcher Branche Ihr Unternehmen tätig ist?"
2. **Software stack** — "Nutzen Sie DATEV, Lexware oder ein anderes ERP-System?"
3. **Biggest bottleneck** — "Was ist aktuell Ihr größter manueller Zeitfresser?"
4. **Personalized use case** — based on the three answers, she names a specific automation scenario
5. **Close** — always pitches the €800 AI Readiness Audit as the logical next step

She never offers a free call. If asked, she explains why the paid Audit is more valuable than an unstructured conversation. She responds in the language the user writes in (German or English, formal "Sie" for German).

The chat endpoint (`/api/chat`) streams her responses using `anthropic.messages.stream()` with `claude-haiku-4-5-20251001`.

### Pipeline Tracker (`/pipeline`)

A browser-side Kanban board with 6 stages:

```
Prospect → Discovery Call → Audit Delivered → Proposal Sent → Pilot Active → Retainer
```

- All data stored in `localStorage` under key `francesca_pipeline_clients`
- Password: `admin123`
- 6 pre-populated sample clients demonstrating a realistic sales funnel
- Each card: company, contact, email, package tier, deal value, notes
- Features: add client modal, advance stage, delete card, header stats (total pipeline value, active MRR)

### Revenue Dashboard (`/revenue`)

Internal 12-month revenue projections with two scenarios from the strategy:

- **Scenario A (Konservativ)** — Project-heavy, ~25% retainer conversion. Steady growth, no capacity risks.
- **Scenario B (Optimistisch)** — Retainer-heavy, ~80% conversion. Strong MRR growth; M4 approaches capacity ceiling.

Each scenario shows month-by-month: audits sold, builds sold, active retainers, monthly revenue, cumulative revenue, and capacity utilization (hours). Rows color-code automatically: green below 40h, yellow 40–50h, red above 50h. Based on assumptions: Audit avg €1.000, Build avg €4.000, Retainer avg €500/month, capacity ceiling 64h/month.

### Lead Capture (`/api/leads`)

Contact form submissions POST to `/api/leads`, which:
- Validates required fields (name, email, message)
- Validates email format
- Generates a unique lead ID (`lead_{timestamp}_{random}`)
- Appends to `leads.json` in the project root
- Returns `201` with a confirmation message

To retrieve all leads: `GET /api/leads` returns `{ leads: [...], count: N }`.

---

## Landing Page Sections

The landing page (`/`) assembles sections in this order:

1. **Navigation** — sticky, scroll-aware, mobile hamburger
2. **HeroSection** — headline, two CTAs ("Demo starten" / "AI Audit anfragen"), trust signals, floating stats
3. **Value Proposition** — 3 cards: fast delivery, measurable ROI, no IT project needed
4. **Use Cases** — 6 automation categories (Kundenservice, E-Mail, Dokumente, Wissens-Assistent, Lead-Qualifizierung, Workflow)
5. **ServiceTiers** — 4-tier pricing grid
6. **FrancescaSection** — demo teaser with chat preview
7. **ComplianceSection** — DSGVO + EU AI Act + Hetzner data sovereignty (dark background)
8. **TechStackSection** — OpenClaw → MCP Skills → Hetzner architecture diagram + 3 tech cards
9. **Über mich** — consultant profile, stats, skills, 4-step process
10. **Zusammenarbeit** — 3-option CTA section (Demo / AI Audit / Contact Form)
11. **ContactForm** — 6-field lead form → `/api/leads`
12. **Footer**

---

## Compliance Positioning

A key differentiator for the DACH market is the EU AI Act (enforcement August 2026) and DSGVO compliance. The application reflects this through:

- **ComplianceSection** — dedicated landing page section explaining DSGVO-by-design, EU AI Act readiness, and Hetzner data sovereignty
- **Francesca's system prompt** — trained to reference compliance and Hetzner hosting when data privacy questions arise
- **Contact form framing** — replaced "free consultation" with the Audit which explicitly includes a "DSGVO & EU AI Act Compliance-Check" as a deliverable
- **TechStackSection** — Hetzner described with ISO 27001, no US-cloud transfer, EU jurisdiction

The recommended deployment target is a Hetzner VPS in Germany (Frankfurt or Nürnberg), which ensures all data stays within the EU and provides a credible compliance story to conservative DACH SMEs.

---

## Customization Guide

### Changing the Consultant Identity

The branding is set in several places:

| Location | What to change |
|----------|---------------|
| `app/layout.tsx` | `metadata.title`, `metadata.description`, OpenGraph/Twitter tags |
| `components/Navigation.tsx` | Logo text ("Francesca AI") |
| `app/page.tsx` | "Über mich" section (bio, stats, skills) |
| `components/ContactForm.tsx` | Contact info box (email, region) |
| `components/Footer.tsx` | Brand name, email, social links |

### Changing Pricing

All pricing lives in `components/ServiceTiers.tsx` inside the `TIERS` array. Each tier has `price` and `priceNote` string fields — edit those directly.

Francesca's pricing knowledge is in `lib/anthropic.ts` inside `FRANCESCA_SYSTEM_PROMPT`. Update both in sync.

### Changing the Pipeline Password

The password is hardcoded in `app/pipeline/page.tsx` and `app/revenue/page.tsx` as `const PASSWORD = "admin123"`. Change both to the same value. For production, move this to an environment variable.

### Adding a Real Database

`leads.json` is a flat file suitable for early-stage validation. To migrate to a real database:
1. Replace `app/api/leads/route.ts` with a database client (e.g., Prisma + PostgreSQL)
2. Update the `Lead` type in `lib/types.ts` if needed
3. Add a proper admin UI or connect to an existing CRM

---

## Revenue Model Summary

Based on the 90-day launch strategy:

**First 6 months target:** €500–1.500/month
Path: 2–3 Tier 1 Audits/month at €800–1.500 each, plus 1–2 early retainers at €400–600/month

**24-month target:** €3.000–6.000/month
Path: 1–2 Tier 2/3 builds per quarter + 4–6 active Tier 4 retainers at €600–1.200/month

**Capacity constraint:** 12–16 hours/week (≈ 50–65 hours/month). The retainer model is designed so each active client requires under 1 hour/month of maintenance, making the Tier 4 retainer the highest-margin revenue stream.

See `/revenue` (password: `admin123`) for the full month-by-month projections.

---

## Deployment

### Hetzner VPS (Recommended)

```bash
# On your Hetzner VPS (Ubuntu 22.04)
git clone https://github.com/101plutos/089Agents
cd 089Agents
npm install
npm run build

# Run with pm2
npm install -g pm2
pm2 start npm --name "francesca" -- start
pm2 save
```

Set `ANTHROPIC_API_KEY` in your server environment or a `.env.local` file.

### Vercel

The app deploys to Vercel with zero configuration. Add `ANTHROPIC_API_KEY` in the Vercel dashboard under Project Settings → Environment Variables.

Note: `leads.json` file persistence does not work on Vercel's serverless filesystem. Replace with a database (Vercel Postgres, PlanetScale, etc.) for production lead storage.

---

## Development Notes

- The `leads.json` file is gitignored (contains submitted contact data)
- `node_modules/`, `.next/`, and `tsconfig.tsbuildinfo` are gitignored
- The app is German-first — `<html lang="de">`, German copy throughout, formal "Sie" tone
- All monetary amounts use German number formatting (`de-DE` locale) via `Intl.NumberFormat`
- Tailwind accent color is `#3B82F6` (blue-500), primary dark is `#0F172A` (slate-900)
- No third-party charting libraries — revenue tables use pure HTML/CSS

---

## Branch

Active development: `claude/ai-consulting-launch-plan-Wf3Fj`
