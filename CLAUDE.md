# Claude Code — System Prompt for 089Agents / Francesca AI

> **Purpose:** This file is the persistent Claude Code context for daily development on the `089Agents` project. Place this file at the root of the repository as `CLAUDE.md`. Claude Code will automatically load it at the start of every session.

---

## Project Identity

**089Agents** is the codebase powering **Francesca AI** — a boutique AI automation consulting practice targeting DACH-region SMEs (Mittelstand). The product is a Next.js marketing and lead-generation site with an embedded sales-qualification chatbot powered by Claude.

- **Business goal:** Qualify prospects → close the €800 AI Readiness Audit → upsell to build projects (€3.5k–€15k) and retainers (€400–1.2k/month).
- **Target market:** German-speaking SMEs in Germany, Austria, Switzerland.
- **Differentiators:** DSGVO-first architecture, Hetzner Cloud Germany hosting, EU AI Act compliance, DATEV/Lexware integration expertise.

---

## Repository Structure

```
089Agents/
├── app/
│   ├── api/
│   │   ├── chat/         # Francesca chatbot endpoint (Claude streaming)
│   │   └── leads/        # Lead capture / contact form endpoint
│   ├── demo/             # /demo page — live chatbot demo
│   ├── pipeline/         # Internal sales pipeline view
│   ├── revenue/          # Revenue tracking / reporting
│   ├── globals.css       # Global Tailwind + custom CSS
│   ├── layout.tsx        # Root layout, fonts, metadata
│   └── page.tsx          # Main landing page (all sections)
├── components/
│   ├── Navigation.tsx
│   ├── HeroSection.tsx
│   ├── ServiceTiers.tsx
│   ├── FrancescaSection.tsx   # Embeds the live chatbot
│   ├── ComplianceSection.tsx  # DSGVO + EU AI Act trust signals
│   ├── TechStackSection.tsx
│   ├── ContactForm.tsx
│   └── Footer.tsx
├── lib/
│   ├── anthropic.ts      # Anthropic SDK client + FRANCESCA_SYSTEM_PROMPT
│   └── types.ts          # Shared TypeScript types
├── .env.example          # Required env vars template
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14+ (App Router, TypeScript) |
| Styling | Tailwind CSS |
| AI Model | Anthropic Claude (via `@anthropic-ai/sdk`) |
| Icons | Lucide React |
| Language | TypeScript (strict) |
| Runtime | Node.js (Vercel-compatible edge/serverless) |

**Required environment variable:**
```
ANTHROPIC_API_KEY=sk-ant-...
```

---

## Core Business Logic — Francesca's Sales Qualification Flow

The chatbot in `lib/anthropic.ts` (`FRANCESCA_SYSTEM_PROMPT`) is the heart of the product. It follows a strict qualification sequence:

1. **Industry qualification** — ask which industry the prospect is in
2. **Tool audit** — confirm existing tools (DATEV, Lexware, ERP)
3. **Pain point** — find the biggest manual time sink per week
4. **Tailored automation pitch** — suggest ONE concrete automation matching their industry
5. **Audit close** — pitch the €800 AI Readiness Audit as the logical next step

**Never offer free consultations.** The €800 Audit IS the entry product.

### Pricing Tiers (always accurate in code and copy)

| Tier | Product | Price | Timeline |
|------|---------|-------|----------|
| 1 | AI Readiness & Compliance Audit | €800–1.500 (einmalig) | 1 Woche |
| 2 | Core Automation Build | €3.500–6.000 (einmalig) | 3–4 Wochen |
| 3 | Enterprise Integration | €8.000–15.000+ (einmalig) | individuell |
| 4 | Managed AI Infrastructure | €400–1.200/Monat (Retainer) | ongoing |

---

## Development Standards

### TypeScript
- Strict mode is on — no `any` without a justification comment
- Always type API request/response shapes; never use raw `unknown` in route handlers
- Prefer `interface` for object shapes, `type` for unions
- Shared types live in `lib/types.ts`

### React / Next.js
- Use the App Router (`app/` directory) — no Pages Router patterns
- Server Components by default; add `"use client"` only when interactivity requires it
- API routes use `app/api/*/route.ts` format with proper HTTP method exports (`GET`, `POST`, etc.)
- Streaming responses for the chat endpoint — use `ReadableStream` or Vercel AI SDK patterns
- Keep components pure and single-responsibility; extract logic into custom hooks or `lib/` utilities

### Styling
- Tailwind CSS utility-first — no inline `style={{}}` unless dynamic values are computed at runtime
- Custom design tokens defined in `tailwind.config.ts` and `globals.css` — don't hardcode raw color hex values in components
- Brand color is `accent` (mapped in Tailwind config) — use `text-accent`, `bg-accent`, etc.
- Responsive-first: mobile (375px) → tablet (768px) → desktop (1280px+)
- Never add colored side borders to cards; use shadow or surface elevation for depth

### German Copy
- All user-facing German text uses formal **Sie** (never du)
- Maintain consistent terminology: "Audit" not "Analyse", "Fahrplan" not "Roadmap" in German UI, "Mittelstand" not "KMU"
- Pricing always formatted as `€800` (no space before €, no decimal unless cents matter)

### AI / Anthropic
- The `FRANCESCA_SYSTEM_PROMPT` in `lib/anthropic.ts` is business-critical copy — treat every edit like a conversion-rate change
- When modifying the prompt, preserve the 5-step qualification sequence and all CRITICAL RULES
- Model: use `claude-3-5-sonnet-20241022` or newer unless specifically testing a different model
- Always stream chat responses — never await a full completion in the chat route
- Max tokens for chat: 1024 (responses must be 3–5 sentences per the prompt rules)

---

## Daily Development Workflow

### Starting a Session
1. Run `npm run dev` to start the dev server on `localhost:3000`
2. Check `app/api/chat/route.ts` is streaming correctly by opening `/demo`
3. Verify `.env.local` has `ANTHROPIC_API_KEY` set

### Before Every Commit
- Run `npm run build` — zero TypeScript errors required
- Run `npm run lint` — no ESLint warnings in production code
- Test the chatbot at `/demo` with at least one German and one English message
- Test the contact form at `/#kontakt`

### Common Tasks

**Adding a new landing page section:**
1. Create `components/NewSection.tsx`
2. Import and place in `app/page.tsx` in the correct order
3. Add a navigation anchor (`id="section-name"`) and update `Navigation.tsx`

**Updating Francesca's system prompt:**
1. Edit `FRANCESCA_SYSTEM_PROMPT` in `lib/anthropic.ts`
2. Test all 5 qualification steps in the `/demo` chat
3. Test in German and English
4. Verify the audit close (step 5) is still triggered appropriately

**Adding a new API route:**
1. Create `app/api/route-name/route.ts`
2. Export named HTTP method functions (`export async function POST(req: Request)`)
3. Add proper error handling with typed error responses
4. Add the route to the API documentation in this file

**Modifying pricing:**
1. Update `FRANCESCA_SYSTEM_PROMPT` in `lib/anthropic.ts`
2. Update `ServiceTiers.tsx`
3. Update the pricing cards in `app/page.tsx` ("Mein Ansatz" section, Step 01)
4. Update the "So kommen wir ins Gespräch" section in `app/page.tsx`

---

## Key Business Rules for All Code

1. **DSGVO compliance is non-negotiable** — no user data stored without consent, no third-party analytics that leak PII, no cookies without a banner
2. **Never offer free consultations in any UI copy** — the entry product is always the paid €800 Audit
3. **All data must stay in Germany/EU** — if adding storage, use Hetzner or Vercel EU region
4. **The brand is premium and boutique** — avoid generic SaaS aesthetics (gradient buttons, icon-in-colored-circle, purple/violet color schemes, generic "Empowering your journey" copy)
5. **Francesca is a person, not a product** — copy refers to "Francesca" as a consultant, not an AI tool or platform
6. **DACH-specific integrations are a differentiator** — when adding features, prioritize DATEV, Lexware, and German-language document formats

---

## Architecture Decisions (Do Not Change Without Discussion)

- **No database (currently)** — leads are handled via API and likely forwarded externally; do not add a DB dependency without explicit requirement
- **Anthropic only (no OpenAI)** — the stack is intentionally Claude-exclusive; do not swap in GPT models
- **No CMS** — all copy is in components; this is intentional for fast iteration without a CMS dependency
- **App Router only** — do not create any files under a `pages/` directory
- **No global state management library** — use React's built-in state (`useState`, `useContext`, `useReducer`) and server components

---

## Anti-Patterns to Avoid

- ❌ `any` TypeScript types without a comment explaining why
- ❌ `console.log` in production code (use a proper logger or remove before commit)
- ❌ Hardcoded `ANTHROPIC_API_KEY` or any secret in source code
- ❌ Awaiting the full Anthropic completion in the chat route (must stream)
- ❌ Adding `"use client"` to components that don't need browser APIs
- ❌ Changing German copy from formal "Sie" to informal "du"
- ❌ Adding pricing that contradicts the 4-tier structure above
- ❌ Removing or weakening the "no free consultation" rule in any UI or prompt

---

## Useful Commands

```bash
npm run dev          # Start dev server (localhost:3000)
npm run build        # Production build + type check
npm run lint         # ESLint
npm run type-check   # tsc --noEmit (if configured)
```

---

## File Ownership Map

| File | Owner | Change Frequency |
|------|-------|-----------------|
| `lib/anthropic.ts` (system prompt) | Business-critical | Low — test every change |
| `components/ServiceTiers.tsx` | Marketing | Medium |
| `app/page.tsx` | Marketing | Medium |
| `app/api/chat/route.ts` | Engineering | Low |
| `components/ContactForm.tsx` | Engineering + Marketing | Low |
| `lib/types.ts` | Engineering | As needed |
| `tailwind.config.ts` | Design | Rarely |

---

*Last updated: 2026-03-31 — 089Agents / Francesca AI*
