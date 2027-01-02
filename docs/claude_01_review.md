# My Honest Review of the Plan

Your plan is unusually good at one thing: it is honest. It says "no tests executed", "no endpoint exists", "never claim millions of users". Keep that habit. The weak spot is size and order: too much is planned, and the exciting part arrives too late.

## What to keep
- Modular monolith first, with PostgreSQL as the source of truth.
- Zero cost, local first, with a mock payment provider.
- Money in integer paise, and totals calculated only by the server.
- Learning before speed, and evidence before marking anything Done.

## The big problem: the arithmetic
180 days at 2 to 3 hours is **360 to 540 hours**, including study, debugging and documentation. The master prompt describes work that a team would normally share. You cannot finish all of it alone in that time, and that is not a personal failure.

> **My main suggestion:** build one thin, complete purchase in the first 14 days. Then make each part of it better. You will always have a working shop to show.

## What I would change

| # | Current plan | My suggestion | Why |
|---|---|---|---|
| 1 | Auth fills most of Sprint 01 | Build browse, cart, mock payment and order first, using a seeded demo customer | You see a working shop early, and learn the core flow first |
| 2 | CI/CD arrives around Day 141 | Run lint, types and tests in CI from the first week | It costs an hour now and saves days later |
| 3 | Docker arrives around Day 141 | Use Compose for PostgreSQL from Day 3; learn image building later | You need a database immediately |
| 4 | Two Next.js apps | One Next.js app with separate store and admin areas; split later if needed | Less setup and less RAM. The API still enforces every permission |
| 5 | Redux Toolkit from the start | TanStack Query for server data, URL for filters, React state for the rest | Cart data lives on the server. Add Redux only when a real need appears |
| 6 | JWT with refresh rotation for web | Server-side sessions in a secure HttpOnly cookie first | Simple to understand and to revoke. Study JWT rotation when a mobile client needs it |
| 7 | Elasticsearch at Day 51 | PostgreSQL search first, Elasticsearch at Day 141 | You get a real before-and-after comparison, and a ready fallback |
| 8 | Redis, BullMQ and Kafka close together | One at a time, each solving a problem you have measured | Otherwise you learn setup, not reasons |
| 9 | 24 documents, many nearly empty | Actively maintain 6; let the rest wait until there is something to say | Empty documents cost attention |

## Gaps and conflicts I found in the documents
1. **MVP conflict.** In REQUIREMENTS.md, refunds (FR-07), shipping and returns (FR-08) and CMS (FR-09) are marked "Core", but the Scope section puts returns, shipping and CMS after the MVP. Choose one meaning for "Core".
2. **Tax and invoices are missing.** The master prompt asks for both, and invoices appear in the roadmap, but no functional requirement covers them. Add FR-13 for tax-inclusive prices and invoices.
3. **Two timelines.** ROADMAP.md starts setup on Day 2; the master prompt starts it on Day 15. Approve one.
4. **Two load-test ladders.** Section 18 starts at 100 virtual users; section 37.10 starts at 10. Section 37 wins, so use 10.
5. **No rule for late payment.** What happens if payment succeeds after the stock reservation expired? See claude_04_core_flows.md for my answer.
6. **"Order confirmed" is undefined.** Decide exactly which event confirms an order. I suggest a verified payment event, never the browser redirect.

## Tools that have changed
Checked on 31 December 2026. Check again before you adopt them.

- **MinIO:** the community repository is archived and no longer maintained. Start with local disk behind a small storage interface. If you want to practise the S3 API, compare SeaweedFS, Garage and RustFS then.
- **ingress-nginx for Kubernetes:** retired in March 2026. Learn the Gateway API with a maintained controller instead. This does not affect ordinary Nginx as a reverse proxy.
- **Node.js:** use an LTS version and pin it. Your laptop has Node 24.12.0, which is fine to start with. Node 26 was scheduled to become LTS in October 2026.

## Decisions for you

| Decision | My recommendation |
|---|---|
| Shop category | Electronics only at first. Variants, warranty and price filters give enough variety |
| Business model | Single vendor. Leave the marketplace out of the 180 days |
| Mobile app | Not in the 180 days. A responsive website is enough |
| Web apps | One app, two areas |
| Login method | Cookie sessions first |
| Roadmap | The one in claude_02_roadmap.md |
