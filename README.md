# Solridge E2E (Playwright)

QA-owned E2E for Solridge bug regressions across both portals.

## Install

```bash
npm install
```

## Environment

Copy `.env.example` to `.env` and set:

- `CUSTOMER_PORTAL_BASE_URL` (default staging URL in `.env.example`)
- `PARTNER_PORTAL_BASE_URL` (default staging URL in `.env.example`)
- Portal credentials via env vars only (no secrets in git)

## Run

```bash
npm test
npm run test:ui
```

## Scope Guardrails (Phase 1)

- E2E covers bug regressions only for now: one Playwright regression test per fixed bug.
- Coverage applies to both portals: SolEase (`customer-portal`) and SolDesk (`partner-portal`).
- Core application flow coverage is Phase 2 (separate ticket).
- RSpec system specs are not replaced and remain developer-owned for feature coverage.

## Organization

- `tests/customer-portal` and `tests/partner-portal` for portal-specific tests
- `fixtures` and `helpers` for shared test infrastructure (auth, data setup)

## MCP Foundation

Playwright MCP is the baseline authoring workflow for tests, fixtures, and helpers.

```bash
npm run mcp:playwright
```

Validation baseline committed: `tests/customer-portal/BUG-000-foundation-account-page.spec.ts` (foundation page regression generated from a whole-page analysis exercise).

## Lightweight Traceability

After a regression run, attach the HTML report (or link) from `playwright-report` to the related Jira bug ticket.
