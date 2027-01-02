# Roadmap

**Revision:** 0.3 | **Status:** Learning-plan revision; implementation unverified | **Planning day:** 1

180 days is a flexible planning horizon, not a delivery promise. Sprint 01 = Days 1–14; later sprints are sequential 14-day blocks. Phase boundaries are thematic targets, not sprint boundaries. Day 1 initial docs; environment setup begins Day 2. D-06 confirmed: foundation first. Sprint 02 = Days 15–28; Sprint 03 begins Day 29.

## First two sprints
- Day 1: COM-001. Days 2–4: COM-002; 5–6: COM-003; 7–8: COM-004; 9–10: COM-005 (minimal PostgreSQL Compose); 11–12: COM-006; Day 13 catch-up; Day 14 COM-014 foundation-only Boss Challenge.
- Days 15–28: COM-007 to COM-013 in Sprint 02 (Day 28 catch-up/review); any unfinished work moves into Sprint 03. Days 29–30: stabilization/carryover. See SPRINT_BACKLOG.md for ticket estimates and exact slices.

## Capacity rule
Reserve 15% of actual available hours in each sprint for recall reviews, debugging, carryover and unexpected work. Example: 14 × 2.5h = 35h, reserve 5.25h, commit at most 29.75h; reduce committed scope if available time falls. Distribute reserve across days and use the last available sprint session for review/catch-up. If a prerequisite is missing, replan remaining tickets rather than skip verification. All demos and experiments below are planned, not achieved.

| Days / phase | Visible demo (success check) | Experiment (compare evidence) | Boss Challenge (observable check) | Interview question |
|---|---|---|---|---|
| 1 / planning | Explain approved scope on one diagram | Trace conflicting requirement to two sources | Defend one trade-off and trace it to a ticket | Why distinguish MVP from full scope? |
| 2–14 / foundation only | Local workspace builds, web shells start, health route responds, minimal Compose PostgreSQL connects; no authentication | Break a local workspace link or DB connection, recover | COM-014: demonstrate clean setup, diagnose isolated fault, prove checks | What does a workspace do that a task runner does not? |
| 15–28 / identity (Sprint 02) | Register, log in, refresh, deny unauthorized request | Replay test refresh token and compare responses | Independently diagnose expired session and forbidden route | Authentication vs authorization? |
| 29–30 / stabilization (Sprint 03 begins) | Re-run available foundation/auth checks | Reproduce one unfinished dependency in isolation | Explain and demonstrate a carryover fix, or record an honest blocker | How would you prioritize a release blocker? |
| 31–50 / catalog | Admin publishes variant and storefront displays it | Compare duplicate SKU handling and valid insert | Trace a product mutation through API to DB; verify invariant | Why separate product and variant? |
| 51–65 / search | Search and filters show seeded catalog | Change product, observe indexing lag and degraded fallback | Recover a local stale index without losing DB truth | Why is search eventually consistent? |
| 66–85 / commerce | Cart and stock reservation under concurrent purchases | Race two requests for one item; compare unsafe fixture and repair | Prove stock invariant plus coupon limit with concurrent tests | How can a database prevent overselling? |
| 86–105 / checkout | Mock checkout, refund, simulated tax FR-13 and invoice FR-14 reconcile | Replay webhook, roll back failed local transaction, compare rounding cases | Reconcile one order after a retried mock payment; verify one invoice | Why do we need idempotency as well as transactions? |
| 106–120 / Post-MVP operations | Admin publishes CMS; mock shipping/return flow (FR-08/09) | Reject invalid return transition; observe cache invalidation | Trace a return from request to refund and check audit trail | Why separate shipment and payment state? |
| 121–140 / distributed systems | Cache and worker process local event | Pause consumer; observe lag and recover without duplicate effects | Rebuild a projection after an interrupted consumer | When would you introduce a transactional outbox? |
| 141–160 / DevOps | Local reproducible deployment and health dashboard | Stop one disposable instance, observe routing and recovery | Restore service with documented rollback and health evidence | Why are local replicas not true high availability? |
| 161–180 / hardening | Show verified tests, local benchmark and incident record | Run smoke then 10 VUs and progress only if measured safe | Investigate mystery incident, improve one bottleneck and document repeated result | How do you tell a CPU bottleneck from a DB bottleneck? |
| 181+ proposed / mobile & marketplace | Same API on a mobile device; isolated seller view if approved | Compare same query on web/device; test seller access isolation | Trace a seller order and prevent cross-seller access | Why share API but not client business rules? |

Use LEARNING_LOG.md for spaced review and mastery evidence, TEST_STRATEGY.md for labs, PERFORMANCE_REPORT.md for measurements. Phase demo acceptance requires actual evidence and owner confirmation. Reserve time before each sprint review to recover or carry forward incomplete learning tasks.
