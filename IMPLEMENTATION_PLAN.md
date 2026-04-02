# Francesca AI — Production Architecture Implementation Plan

**Version:** 2.0  
**Date:** April 2, 2026  
**Status:** 🔴 Critical Security Issues Identified → 🟡 Migration Required

---

## Executive Summary

| | |
|---|---|
| **Current State** | Single-user prototype with flat-file storage, hardcoded passwords, and zero production hardening |
| **Target State** | Multi-tenant, DSGVO-compliant AI consultancy platform with horizontal scaling capacity |
| **Timeline** | 6–8 weeks for MVP migration, 12 weeks for full feature parity |

---

## Phase 1 — Security & Data Integrity (Week 1–2) 🔴 CRITICAL

### 🚨 Immediate Actions (Do Today)

- [ ] Change repository visibility to private if currently public (`leads.json` contains PII, hardcoded passwords exposed)
- [ ] Rotate exposed credentials: if `admin123` or Anthropic keys were ever pushed to Git history, treat them as compromised
- [ ] Disable search engine indexing on `/pipeline` and `/revenue` routes via `robots.txt` and meta tags

---

### Database Migration

**Hetzner PostgreSQL Setup**
- [ ] Setup PostgreSQL 15 on Hetzner Cloud (Frankfurt region)
- [ ] Create CX21 instance (2 vCPU, 4GB RAM, €8.20/month)
- [ ] Configure private network (`10.0.0.0/16`)
- [ ] Enable automated backups (7-day retention minimum)
- [ ] Setup firewall: Port 5432 open only to application server IP

**Prisma Initialization**
- [ ] Run `npm install prisma @prisma/client @auth/prisma-adapter`
- [ ] Create `prisma/schema.prisma` (see schema below)
- [ ] Run `npx prisma init`
- [ ] Add `DATABASE_URL` to `.env.local` (format: `postgresql://user:pass@10.0.1.2:5432/francesca`)

**Data Migration Script**
- [ ] Create `scripts/migrate-leads.ts` to port `leads.json` → PostgreSQL
- [ ] Validate email uniqueness (handle conflicts with timestamp suffixes)
- [ ] Create backup of `leads.json` before first migration run

---

### Authentication System (Replace Hardcoded Passwords)

**Install NextAuth v5**
- [ ] Run `npm install next-auth@beta bcryptjs @types/bcryptjs`
- [ ] Create `src/auth.ts` with Credentials provider + bcrypt
- [ ] Setup session strategy: JWT with 8-hour expiry
- [ ] Add middleware at `src/middleware.ts` for route protection

**Remove Hardcoded Passwords**
- [ ] Delete `const PASSWORD = "admin123"` from `/pipeline/page.tsx`
- [ ] Delete hardcoded auth from `/revenue/page.tsx`
- [ ] Replace with `auth()` check from NextAuth

---

### Schema Definition

Copy to `prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Consultant {
  id            String   @id @default(cuid())
  email         String   @unique
  name          String
  passwordHash  String
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  clients       Client[]
  conversations Conversation[]
  settings      ConsultantSettings?

  @@map("consultants")
}

model ConsultantSettings {
  id              String   @id @default(cuid())
  consultantId    String   @unique
  systemPrompt    String   @db.Text
  pricingTier1    Int      @default(800)
  pricingTier2    Int      @default(3500)
  pricingTier3    Int      @default(8000)
  pricingTier4    Int      @default(400)
  consultant      Consultant @relation(fields: [consultantId], references: [id], onDelete: Cascade)
}

model Client {
  id                 String        @id @default(cuid())
  consultantId       String
  companyName        String
  contactEmail       String
  contactPhone       String?
  industry           String?
  erpStack           String[]      @default([])
  aiMaturityScore    Int?
  pipelineStage      PipelineStage @default(PROSPECT)
  leadSource         String?
  gdprConsentGiven   Boolean       @default(false)
  gdprConsentDate    DateTime?
  dataRetentionUntil DateTime?
  createdAt          DateTime      @default(now())
  updatedAt          DateTime      @updatedAt
  consultant         Consultant    @relation(fields: [consultantId], references: [id])
  projects           Project[]
  conversations      Conversation[]
  auditDeliverables  AuditDeliverable[]

  @@index([consultantId, pipelineStage])
  @@index([contactEmail])
  @@map("clients")
}

enum PipelineStage {
  PROSPECT
  DISCOVERY_CALL
  AUDIT_DELIVERED
  PROPOSAL_SENT
  PILOT_ACTIVE
  RETAINER
  CHURNED
}

model Project {
  id             String        @id @default(cuid())
  clientId       String
  tier           ServiceTier
  status         ProjectStatus @default(PLANNED)
  startDate      DateTime?
  deliveryDate   DateTime?
  estimatedValue Decimal       @db.Decimal(10, 2)
  actualValue    Decimal?      @db.Decimal(10, 2)
  hoursLogged    Decimal       @default(0) @db.Decimal(6, 2)
  hostingVpsId   String?
  createdAt      DateTime      @default(now())
  client         Client        @relation(fields: [clientId], references: [id])
  complianceLogs ComplianceLog[]

  @@index([clientId, status])
  @@map("projects")
}

enum ServiceTier {
  AUDIT
  BUILD
  ENTERPRISE
  RETAINER
}

enum ProjectStatus {
  PLANNED
  IN_PROGRESS
  DELIVERED
  MAINTENANCE
  CANCELLED
}

model Conversation {
  id                 String     @id @default(cuid())
  clientId           String?
  consultantId       String
  sessionId          String     @unique @default(cuid())
  messages           Json       @default("[]")
  qualificationScore Int?
  isQualified        Boolean    @default(false)
  createdAt          DateTime   @default(now())
  updatedAt          DateTime   @updatedAt
  client             Client?    @relation(fields: [clientId], references: [id])
  consultant         Consultant @relation(fields: [consultantId], references: [id])

  @@index([consultantId, createdAt])
  @@index([clientId])
  @@map("conversations")
}

model ComplianceLog {
  id          String   @id @default(cuid())
  projectId   String
  logType     String   // AI_ACT_RISK_ASSESSMENT, DSGVO_IMPACT, DATA_BREACH
  severity    String   // LOW, MEDIUM, HIGH, CRITICAL
  description String   @db.Text
  documentUrl String?
  createdAt   DateTime @default(now())
  project     Project  @relation(fields: [projectId], references: [id])

  @@index([projectId, createdAt])
  @@map("compliance_logs")
}

model AuditDeliverable {
  id          String   @id @default(cuid())
  clientId    String
  fileUrl     String
  fileType    String   // PDF, DOCX, etc.
  generatedAt DateTime @default(now())
  expiresAt   DateTime?
  client      Client   @relation(fields: [clientId], references: [id])

  @@map("audit_deliverables")
}
```

---

## Phase 2 — API Hardening & AI Infrastructure (Week 2–3) 🟡

### Rate Limiting & Security

- [ ] Install Redis on Hetzner (CX11, €3.30/month, private network `10.0.1.3`)

**Rate Limiting Setup**
- [ ] Install `@upstash/redis` and `@upstash/ratelimit`
- [ ] Create `src/lib/ratelimit.ts`:

```typescript
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export const ratelimit = new Ratelimit({
  redis: new Redis({ url: process.env.REDIS_URL }),
  limiter: Ratelimit.slidingWindow(10, "1 m"), // 10 requests per minute
});
```

- [ ] Apply to `/api/chat` and `/api/leads` endpoints
- [ ] Return 429 status with `Retry-After` header

**Input Validation**
- [ ] Install `zod`
- [ ] Create schemas for all API inputs (prevent injection via JSON fields)
- [ ] Sanitize all user inputs before DB writes

---

### AI Gateway Setup (LiteLLM)

**Deploy LiteLLM Proxy on Hetzner**
- [ ] Create `docker-compose.litellm.yml`:

```yaml
version: "3.8"
services:
  litellm:
    image: ghcr.io/berriai/litellm:main-latest
    ports:
      - "4000:4000"
    environment:
      - DATABASE_URL=${DATABASE_URL}
      - ANTHROPIC_API_KEY=${ANTHROPIC_API_KEY}
    volumes:
      - ./litellm_config.yaml:/app/config.yaml
    command: --config /app/config.yaml
```

- [ ] Create `litellm_config.yaml` with model fallbacks (Claude 3.5 Sonnet → Haiku)
- [ ] Setup master key authentication
- [ ] Configure cost tracking (saves to PostgreSQL)

**Update Chat API**
- [ ] Change endpoint from direct Anthropic SDK to LiteLLM proxy
- [ ] Add caching layer (Redis) for common qualification questions
- [ ] Implement PII masking before sending to LLM (regex for emails/phones)

---

### API Route Refactoring

**Migrate `/api/leads`**
- [ ] Change from file-based to Prisma ORM
- [ ] Add duplicate detection (email uniqueness check)
- [ ] Auto-create `Client` record on lead capture
- [ ] Add GDPR consent checkbox to contact form (required for DSGVO)

**Create `/api/clients`**
- [ ] `GET`: List clients with filtering by `pipelineStage`
- [ ] `PATCH`: Update client stage (for Kanban drag-and-drop)
- [ ] `DELETE`: Soft delete (sets `dataRetentionUntil` to now + 30 days)

---

## Phase 3 — Frontend Architecture (Week 3–4) 🟢

### Route Structure Refactoring

```
app/
├── (marketing)/              # Public routes
│   ├── page.tsx              # Landing page
│   ├── demo/page.tsx         # Francesca chat (public demo)
│   ├── layout.tsx            # Marketing layout (no auth)
│   └── legal/
│       ├── privacy/page.tsx  # DSGVO privacy policy
│       └── imprint/page.tsx  # German legal requirement (Impressum)
├── (dashboard)/              # Protected routes (auth required)
│   ├── pipeline/page.tsx     # Server Component + Client Kanban
│   ├── revenue/page.tsx      # Analytics dashboard
│   ├── clients/page.tsx      # Client list management
│   ├── settings/page.tsx     # Consultant configuration
│   └── layout.tsx            # Dashboard shell with auth guard
├── (auth)/
│   └── login/page.tsx        # Login screen
├── api/                      # API routes (unchanged location)
└── layout.tsx                # Root layout with providers
```

### Authentication UI

- [ ] Create Login Page at `app/(auth)/login/page.tsx`
  - [ ] Email + password form
  - [ ] "Remember me" option (extends session to 30 days)
  - [ ] Error handling for invalid credentials
- [ ] Add Logout button to dashboard navigation
- [ ] Session management: show expiry warning at 5 minutes remaining

---

### Pipeline CRM (Replace localStorage)

**Install Dependencies**
- [ ] `@tanstack/react-query` (server state)
- [ ] `@dnd-kit/core` (drag and drop)
- [ ] `date-fns` (date formatting)

**Create Kanban Component** (`app/(dashboard)/pipeline/components/KanbanBoard.tsx`)
- [ ] Fetch clients from API using React Query
- [ ] Optimistic updates on stage change
- [ ] Drag-and-drop with `@dnd-kit`
- [ ] Real-time updates (refetch every 30s)

**Add Client Modal**
- [ ] Form to create new client (company, contact, industry)
- [ ] Auto-assign to consultant based on session

---

### Revenue Dashboard (Replace Static Projections)

**Dynamic Revenue Calculation**
- [ ] Query actual projects from database
- [ ] Calculate MRR from active retainers
- [ ] Calculate one-time revenue from delivered projects
- [ ] Show capacity utilization based on `hoursLogged`

**Add Date Filtering**
- [ ] Month/year selector
- [ ] Comparison to previous period

---

## Phase 4 — DSGVO & Compliance Automation (Week 4–5) 🟢

### Legal Requirements

**Privacy Policy Page** (`/legal/privacy`)
- [ ] Static page with actual company info
- [ ] List all data processing activities
- [ ] Contact details for data protection officer

**Consent Management**
- [ ] Add checkbox to contact form: *"Ich stimme der Verarbeitung meiner Daten für den AI Readiness Audit zu"*
- [ ] Store consent timestamp and IP address in `Client.gdprConsentDate`
- [ ] Block form submission if consent not given

**Data Retention Automation**
- [ ] Create `scripts/cleanup-expired-data.ts`
- [ ] Runs daily via cron job or GitHub Actions
- [ ] Hard-deletes clients where `dataRetentionUntil < now()`
- [ ] Logs deletions to `ComplianceLog`

---

### Audit Report Generation

- [ ] Install Puppeteer for PDF generation
- [ ] Create Report Template (`templates/audit-report.tsx`)
  - [ ] React PDF component with company branding
  - [ ] Dynamic content based on client industry/ERP stack
  - [ ] EU AI Act risk classification section

**Hetzner Object Storage (S3-compatible)**
- [ ] Install `@aws-sdk/client-s3`
- [ ] Create `src/lib/s3.ts` client
- [ ] Store generated PDFs in bucket `francesca-audits/{clientId}/`
- [ ] Generate presigned URLs for download (1-hour expiry)

---

## Phase 5 — Infrastructure & DevOps (Week 5–6) 🟢

### Terraform Setup

- [ ] Install Terraform locally
- [ ] Create `infrastructure/` folder in repo

**Define Resources (`infrastructure/main.tf`)**
- [ ] Hetzner VPC network
- [ ] PostgreSQL server (CX21)
- [ ] Redis server (CX11)
- [ ] LiteLLM servers (2× CPX11 with load balancer)
- [ ] Firewall rules (internal network only for DB/Redis)
- [ ] Volume attachments for persistent storage

**State Management**
- [ ] Setup Terraform Cloud or S3 backend for state
- [ ] Enable state locking (prevent concurrent modifications)

---

### Docker & Deployment

**Production Dockerfile** (`Dockerfile.prod`)

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx prisma generate
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/next.config.* ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/prisma ./prisma
RUN npx prisma generate
EXPOSE 3000
CMD ["node", "server.js"]
```

**Docker Compose Production** (`docker-compose.prod.yml`)
- [ ] App service (Next.js)
- [ ] Nginx reverse proxy (SSL termination)
- [ ] Automatic SSL via Let's Encrypt
- [ ] Volumes for persistent uploads

---

### CI/CD Pipeline

**GitHub Actions** (`.github/workflows/deploy.yml`) — trigger on push to `main`
- [ ] Run type checking (`npm run type-check`)
- [ ] Run `npm audit` for security
- [ ] Build Docker image
- [ ] SSH to Hetzner server
- [ ] Pull latest code
- [ ] Run `prisma migrate deploy`
- [ ] Restart Docker containers
- [ ] Health check (ping `/api/health`)

---

## Phase 6 — Multi-Tenancy & Scale Prep (Week 7–8) ⚪

### White-Label Architecture

**Subdomain Routing**
- [ ] Middleware to detect `*.francesca-ai.de` subdomains
- [ ] Load consultant-specific branding from `ConsultantSettings`
- [ ] Serve custom CSS variables per consultant

**Consultant Onboarding Flow**
- [ ] Registration page (initially invite-only)
- [ ] Stripe integration for subscription billing
- [ ] Automated Hetzner VPS provisioning for client workloads (optional)

---

### Monitoring & Alerting

- [ ] Install UptimeRobot (free tier) — monitor every 5 minutes
- [ ] Setup Sentry for error tracking (`@sentry/nextjs`)

**Health Check Endpoint** (`/api/health`)
- [ ] Check DB connectivity
- [ ] Check Redis connectivity
- [ ] Check LiteLLM proxy status
- [ ] Return `200` if all healthy, `503` if any degraded

---

## Daily Task Breakdown (Next 14 Days)

### Week 1 — Foundation

**Day 1 (Today)**
- [ ] Make repo private if public
- [ ] Create `production-rewrite` branch
- [ ] Setup Hetzner PostgreSQL instance
- [ ] Initialize Prisma with schema above
- [ ] Run first migration: `npx prisma migrate dev --name init`

**Day 2**
- [ ] Install NextAuth v5 dependencies
- [ ] Create `src/auth.ts` configuration
- [ ] Create `src/middleware.ts` for route protection
- [ ] Build login page UI

**Day 3**
- [ ] Migrate `/api/leads` to Prisma ORM
- [ ] Update contact form to write to DB
- [ ] Test lead capture end-to-end

**Day 4**
- [ ] Migrate `/pipeline` page: replace localStorage with Prisma queries
- [ ] Install React Query and setup provider
- [ ] Create client fetch API route

**Day 5**
- [ ] Install `@dnd-kit/core` for Kanban drag-and-drop
- [ ] Implement optimistic updates for stage changes
- [ ] Add client creation modal

**Weekend (Days 6–7)**
- [ ] Code review and bug fixes
- [ ] Write data migration script for existing `leads.json`
- [ ] Test migration in development environment

---

### Week 2 — Hardening

**Day 8**
- [ ] Setup Redis on Hetzner
- [ ] Implement rate limiting on all API routes
- [ ] Add input validation with Zod

**Day 9**
- [ ] Deploy LiteLLM proxy
- [ ] Update chat endpoint to use proxy
- [ ] Add response caching in Redis

**Day 10**
- [ ] Create GDPR consent flow
- [ ] Add privacy policy page (`/legal/privacy`)
- [ ] Implement data retention date calculation

**Day 11**
- [ ] Setup Hetzner Object Storage bucket
- [ ] Install Puppeteer
- [ ] Create PDF audit report template

**Day 12**
- [ ] Build revenue dashboard with real data
- [ ] Add date filtering and period comparisons
- [ ] Create compliance logging system

**Days 13–14**
- [ ] End-to-end testing
- [ ] Security audit (check for exposed env vars, `npm audit`)
- [ ] Documentation update

---

## File Checklist

### Configuration Files
- [ ] `prisma/schema.prisma` (provided above)
- [ ] `.env.example` (template with all required vars)
- [ ] `docker-compose.yml` (local development)
- [ ] `docker-compose.prod.yml` (production)
- [ ] `infrastructure/main.tf` (Terraform)
- [ ] `.github/workflows/deploy.yml` (CI/CD)

### Source Files (New)
- [ ] `src/auth.ts` — NextAuth config
- [ ] `src/middleware.ts` — route protection
- [ ] `src/lib/prisma.ts` — database client singleton
- [ ] `src/lib/ratelimit.ts` — rate limiting
- [ ] `src/lib/s3.ts` — object storage client
- [ ] `src/lib/compliance.ts` — GDPR helpers

### App Directory (App Router)
- [ ] `app/(marketing)/layout.tsx`
- [ ] `app/(marketing)/page.tsx` (move current landing)
- [ ] `app/(marketing)/demo/page.tsx`
- [ ] `app/(marketing)/legal/privacy/page.tsx`
- [ ] `app/(marketing)/legal/imprint/page.tsx`
- [ ] `app/(auth)/login/page.tsx`
- [ ] `app/(dashboard)/layout.tsx` (with auth check)
- [ ] `app/(dashboard)/pipeline/page.tsx` (Server Component)
- [ ] `app/(dashboard)/pipeline/components/KanbanBoard.tsx`
- [ ] `app/(dashboard)/revenue/page.tsx`
- [ ] `app/(dashboard)/clients/page.tsx`
- [ ] `app/(dashboard)/settings/page.tsx`
- [ ] `app/api/auth/[...nextauth]/route.ts`
- [ ] `app/api/chat/route.ts` (updated with rate limiting)
- [ ] `app/api/leads/route.ts` (updated with Prisma)
- [ ] `app/api/clients/route.ts` (new)
- [ ] `app/api/health/route.ts` (monitoring)

### Scripts
- [ ] `scripts/migrate-leads.ts` — data migration from `leads.json`
- [ ] `scripts/cleanup-expired-data.ts` — GDPR data retention
- [ ] `scripts/generate-audit-report.ts` — PDF generation

---

## Risk Mitigation Checklist

Before going live:

- [ ] **Database Backups** — Automated daily snapshots, tested restore process
- [ ] **Rollback Plan** — Keep old deployment active during DNS switch
- [ ] **Data Integrity** — Verify all `leads.json` data migrated successfully
- [ ] **Security Audit** — Run `npm audit`, check for secrets in git history (`git log -S "admin123"`)
- [ ] **Performance Test** — Load test `/api/chat` with 50 concurrent users
- [ ] **Compliance Review** — Legal review of privacy policy (IT lawyer recommended)
- [ ] **Monitoring** — Confirm alerts reach your phone/email if site goes down

---

## Success Metrics

| Milestone | Goal |
|---|---|
| **Week 2** | Zero hardcoded passwords · All data in PostgreSQL · Auth on all internal pages |
| **Week 4** | Pipeline CRM with drag-and-drop · LiteLLM proxy with cost tracking · GDPR consent flow |
| **Week 8** | 99.9% uptime · <200ms API response (p95) · Automated deploy pipeline · Compliance reports <5s |

---

## Status Legend

| Symbol | Meaning |
|---|---|
| 🔴 | Critical — do immediately |
| 🟡 | High priority — this week |
| 🟢 | Standard — next 2 weeks |
| ⚪ | Future — post-MVP |

---

*Francesca AI · Implementation Plan v2.0 · April 2, 2026 · Internal use only*
