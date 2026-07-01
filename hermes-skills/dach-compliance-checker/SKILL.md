---
name: dach-compliance-checker
description: Checks code, copy, or data flows for DSGVO and EU AI Act compliance issues. Use when reviewing new features, API routes, or user-facing copy for a DACH-market product.
version: 1.0.0
platforms: [linux]
metadata:
  hermes:
    tags: [dach, compliance, gdpr, eu-ai-act]
---

# DACH Compliance Checker

## Overview

Audits code, UI copy, and data flows for DSGVO (GDPR) and EU AI Act compliance in the DACH market.

**Keywords**: DSGVO, GDPR, EU AI Act, compliance, data protection, Germany, Austria, Switzerland, Datenschutz

## Checklist

### DSGVO (GDPR)
- Data minimization: only collect what is strictly necessary
- Consent: explicit opt-in before any data processing
- Art. 28 DPA: Auftragsverarbeitungsvertrag required for third-party processors
- Data residency: all PII must remain on EU infrastructure (Hetzner Germany)
- Right to erasure: DELETE endpoint exists and tested
- Retention policy: dataRetentionUntil field set and enforced

### EU AI Act (in force Aug 2026)
- Activity logging: all AI decisions logged with timestamp and input/output
- Transparency: users informed they are interacting with an AI system
- Human oversight: fallback to human for confidence below threshold
- Technical documentation: system description and risk classification maintained
- No prohibited practices: no manipulation, no social scoring, no real-time biometric ID

### UI Copy Rules
- No "free consultation" language anywhere
- Pricing shown as €800 (no space before €)
- "Audit" not "Analyse", "Fahrplan" not "Roadmap"
- Formal Sie throughout all German copy

## Output Format

- Section-by-section checklist with PASS / WARN / FAIL per item
- Remediation note for each FAIL
- Overall risk rating: LOW / MEDIUM / HIGH / CRITICAL

## Instructions

- Review all provided code, copy, or data flow descriptions
- Apply each checklist item systematically
- Flag WARN for partial compliance, FAIL for clear violations
- Provide a concrete remediation step for every FAIL

## Constraints

- Do not suggest third-party analytics tools that leak PII
- Do not recommend storing data outside EU infrastructure
- Always default to stricter interpretation of DSGVO when ambiguous
