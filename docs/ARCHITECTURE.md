# Architecture (Initial)

## Repo layout
- apps/api: FastAPI backend (Python)
- apps/web: Next.js frontend (TypeScript)
- infra: local docker compose services
- docs: PRD, architecture, decisions (ADRs)

## High-level design
- Multi-tenant SaaS: every record includes tenant_id
- Inventory modeled as an append-only stock ledger (stock_movements)
- Current stock is computed by aggregating movements

## Tech stack (initial)
- API: FastAPI + pytest
- DB: Postgres (Docker locally)
- Web: Next.js (App Router)
- CI: GitHub Actions (tests + lint)

## Dev rules
- Small diffs; avoid unrelated refactors
- Every feature: acceptance criteria + at least 1 test
- Never store PHI in MVP scope