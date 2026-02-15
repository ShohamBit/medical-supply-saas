# PRD — Medical Supply Inventory SaaS (MVP)

## Goal
Track medical supplies across locations (no patient data / no PHI).

## Users
- Clinic Admin: manages items, locations, reorder rules, user access
- Staff: receives/uses supplies, checks stock
- Auditor (read-only): views reports and movement history

## Core entities (MVP)
- Tenant (clinic)
- User + Role (admin, staff, auditor)
- Item (SKU, name, unit, category, optional barcode)
- Location (warehouse / cabinet / room)
- Stock movement (append-only ledger): RECEIVE, USE, ADJUST

## MVP workflows
1) Add items + locations
2) Receive supplies into a location
3) Use supplies from a location
4) Adjust counts (inventory correction)
5) View current stock per item/location
6) Low-stock alerts (min quantity)

## Non-goals (MVP)
- No patient linkage / no PHI
- No supplier purchasing integration
- No mobile scanning app (barcode optional later)

## Acceptance criteria (MVP)
- Every stock change creates a ledger entry (no in-place edits)
- Current stock is computed from ledger entries
- Cross-tenant access is blocked (tenant isolation)
- Basic automated tests exist for ledger correctness