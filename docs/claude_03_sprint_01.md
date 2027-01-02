# Sprint 01: Your First Sale in 14 Days

**Goal:** a visitor opens the shop, adds a product to the cart, pays with a fake payment and sees the order.

It may look plain. It must work from start to finish. This replaces the current Sprint 01 only if you approve it; registration and login move to Sprint 03.

## The tickets
The CS- prefix avoids clashing with your existing COM- numbers.

| Ticket | Day | Task | Done when |
|---|---|---|---|
| CS-001 | 1 | Approve scope and the six decisions | DECISION_LOG.md has your answers |
| CS-002 | 2 | Monorepo, TypeScript, lint, formatting | One command runs all checks |
| CS-003 | 3 | PostgreSQL in Compose, with a health check | Data survives a container restart |
| CS-004 | 4 | API skeleton: config, errors, request ID, health | Missing config stops startup with a clear message |
| CS-005 | 5 | First migration and 20 seeded products | A fresh database is ready with one command |
| CS-006 | 6 | Product list and detail API, plus CI | An unknown product returns 404; CI is green |
| CS-007 | 7 | Product list and detail pages | Loading, empty and error states are visible |
| CS-008 | 8 | Cart API with an opaque cookie token | Another visitor cannot read the cart |
| CS-009 | 9 | Cart page | Quantity changes survive a refresh |
| CS-010 | 10 | Create order in one transaction | Price is copied into the order; stock cannot go below zero |
| CS-011 | 11 | Mock payment: success and failure | A repeated request does not create a second order |
| CS-012 | 12 | Order confirmation, one Playwright test | The test buys a product from start to finish |
| CS-013 | 13 | Catch-up | Late tickets are finished or moved |
| CS-014 | 14 | Demo and retrospective | Recording saved; three lessons written down |

## Safe shortcuts for this sprint
- One seeded demo customer, enabled only in development and refused when the app runs in production mode.
- One warehouse, one currency and no discounts.
- No admin screens. The seed script provides the products.
- Take stock when the order is created. Reservations with expiry come in Sprint 05.

## Not a shortcut, even now
- The server calculates every price.
- Order creation is one database transaction.
- Secrets stay out of Git.
- The idempotency test is written, not postponed.

## Suggested folders
```text
commercescale/
  apps/
    web/            Next.js: store and admin areas
    api/            Express
      src/modules/
        catalog/  cart/  orders/  payments/  inventory/
  packages/
    contracts/      Zod schemas and shared types
    database/       Prisma schema, migrations, seed
  infrastructure/   compose.yaml
  docs/
```

Inside each API module, keep four files at first: routes, service, repository and tests. Add more only when a file becomes hard to read.

## A good two and a half hours

| Minutes | Do this |
|---|---|
| 0–10 | Read yesterday's note. Say today's goal in one sentence |
| 10–40 | Learn only the concept needed today |
| 40–120 | Build, with your own attempt before asking AI |
| 120–140 | Test the unhappy path |
| 140–150 | Commit. Write one thing learned and the next small step |
