# Contributing

## Pull request rules (also apply to AI-generated changes)
- Keep changes small and focused (no drive-by refactors)
- Add/adjust tests for behavior changes
- Run checks locally before pushing:
  - API: pytest
  - Web: lint

## Commit style
- Short, clear commits
- Prefer: "Add X", "Fix Y", "Refactor Z (no behavior change)"

## Security
- Never commit secrets (.env files stay local)
- MVP does NOT store PHI