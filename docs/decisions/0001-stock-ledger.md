# ADR 0001 — Use an append-only stock ledger

## Decision
We store inventory changes as immutable stock movement records (RECEIVE/USE/ADJUST).
We do not directly store “current stock” as a mutable number.

## Why
- Full audit trail (who/when/why)
- Easy to correct mistakes (add a correcting movement)
- Safer for compliance / reporting

## Consequences
- Current stock queries aggregate movements (can add caching/materialized views later)
- Must enforce validations (e.g., preventing negative stock if desired)