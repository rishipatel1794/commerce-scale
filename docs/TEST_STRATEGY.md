# Test Strategy

**Revision:** 0.3 | **Status:** Learning-plan revision; implementation unverified | **Planning day:** 1

## Test levels and safety
Unit tests for business rules; integration with isolated PostgreSQL; Supertest API tests; Playwright web journeys; OpenAPI contract checks; k6 gradual load; authorized OWASP ZAP only on our local app. Use synthetic data, disposable DB/branch, loopback targets, bounded concurrency, known reset, and no real credentials or payments. Never put knowingly flawed logic into the real project. Record expected vs observed separately; regression requires a passing actual rerun and owner confirmation.

## Postman API checks
Maintain the version-controlled Postman collection and a secret-free local environment in `postman/`. Every new or modified API must have corresponding collection requests, including assertions for relevant successful and failing cases. Derive request details and expected behavior from the existing API contracts; do not invent endpoints or response semantics. Keep secrets out of the collection, environment, logs and commits.

## Verification automation
Use `scripts/verify.bat` for formatting checks, type checking, linting, tests and building. Its optional `--fix` argument runs automatic formatting before the checks. Reusable Windows batch commands belong in `scripts/`. Automation must stop at the first failing step and return a non-zero exit code on failure. Never introduce paid dependencies.

Performance: first single-user smoke, then 10, 25, 50, 100, 250, 500, 1,000 VUs only if measured safe (§37.10). Above that only with evidence; stop at unsafe CPU/RAM/disk pressure, errors or latency deterioration. Measure environment, dataset, latency percentiles, throughput, errors and resources; no local-to-production capacity claim. See PERFORMANCE_REPORT.md.

## Predict → Break → Observe → Fix labs
Run only after relevant prerequisites are implemented. Start with recall, capture prediction before changes, then demonstrate a normal baseline. The failure intentionally uses fixture input, a disposable sandbox, or controlled test fault, not a committed application bug. If the application correctly rejects a request, no repair is necessary: restore test inputs, explain the control and rerun. All actual outcomes blank until measured.

### LAB-01 — Last-item purchase (FR-05; Days 66–85)
- Setup: synthetic SKU with stock 1, two distinct test customers, disposable database, controlled simultaneous requests; capture initial stock/reservations.
- Predict: if both requests reach reservation together, what invariant must hold?
- Break: in a labeled standalone race fixture only, coordinate two reads before writes; compare with implemented API under the same concurrent test.
- Observe: both request responses, transaction logs, final stock, reservation/order rows. Ask which evidence proves or refutes overselling.
- Fix: hypothesize the cause; choose a transaction/atomicity approach after comparing alternatives; restore seed and rerun bounded repetitions.
- Success: stock never below zero and at most one valid reservation/confirmed purchase; rejected request has clear behavior, no leaked partial state.
- Actual evidence/result:

### LAB-02 — Duplicate webhook (FR-07; Days 86–105)
- Setup: local payment mock, signed synthetic event, one unpaid order; record initial state.
- Predict: what should a second delivery of the same event ID do?
- Break: send the same valid test event twice (optionally concurrent) to the local endpoint.
- Observe: responses, event records, payment/order state, ledger/stock effects and log correlation IDs.
- Fix: investigate duplicate effects if any; compare deduplication boundaries, implement owner-chosen repair, reset and repeat.
- Success: exactly one business effect, deterministic retry behavior, invalid signature denied; no real financial operations.
- Actual evidence/result:

### LAB-03 — Forbidden access (FR-01; COM-011/013, Sprint 02 or carryover)
- Setup: two synthetic accounts/roles and one protected resource in isolated test app.
- Predict: what distinction should valid but unauthorized credentials produce versus missing credentials?
- Break: call protected local route as unauthorized user (including a different synthetic resource owner).
- Observe: HTTP status, redacted body, audit evidence and unchanged resource.
- Fix: inspect server authorization path; correct any gap, reset fixture and repeat allow/deny cases.
- Success: forbidden action denied (typically 403; unauthenticated 401; documented not-found policy for ownership if chosen), no data leakage or state change; authorized case works.
- Actual evidence/result:

### LAB-04 — Failed transaction (FR-04/05/07; Days 66–105)
- Setup: isolated checkout database, synthetic cart and stock; baseline row counts and totals.
- Predict: if second write fails after first, what should persist?
- Break: trigger deterministic test-only exception/constraint failure between writes before commit; no live provider.
- Observe: rollback/error logs, stock, orders and related records before/after.
- Fix: inspect transaction boundary; restore baseline, adjust if needed and compare success and failure paths.
- Success: no partial committed order or stock change when local transaction fails; normal retry succeeds without duplicate effects. External provider failures require separate recovery (not a DB rollback).
- Actual evidence/result:

### LAB-05 — Slow query (FR-03; NFR-05; Days 51–65 or 161–180)
- Setup: bounded seeded test catalog; measure idle resources and same selective read query; keep all other services stopped.
- Predict: what do you expect to change if the query loses a useful index in a disposable schema?
- Break: compare test table with/without candidate index (not production DB); begin small and stop if resource pressure grows.
- Observe: EXPLAIN/EXPLAIN ANALYZE for read-only query, row counts, plan, repeated timings and disk/CPU. Distinguish caching noise from plan improvement.
- Fix: choose one measured change, restore fixture, rerun under same settings and dataset.
- Success: results identical; explain measured difference or lack of improvement and write cost trade-off. Improvement is not assumed.
- Actual evidence/result:

### LAB-06 — Tax rounding and invoice snapshots (FR-13/14; Days 86–105)
- Setup: synthetic INR order with three separate taxable lines of ₹10.05 each, a fictional 10% rate, and no delivery charge or discount initially. Use exact minor-unit/rational or fixed-precision arithmetic. For the comparison only, use nearest-paise half-up; this is not an approved project rule or real GST rate.
- Predict: without code, predict the total if each line's tax rounds separately versus rounding once at order level. Will the invoice and order totals match if they use different policies? Keep your predictions before calculating.
- Break: in disposable fixture only, compare line-level and order-level aggregation, or simulate one component using a different rounding method. Try changing the configured rate after the order snapshot, and replay the same mock payment event.
- Observe: calculated bases, unrounded tax, rounded line/total tax, discount allocation if applicable, stored order totals, invoice snapshot and number of invoices. Use a hand calculation as independent evidence. Record actual results, not assumed outcomes.
- Fix: compare trade-offs and record the owner's D-07 choice before implementation; use consistent exact arithmetic and documented remainder allocation when needed. Rerun with synthetic discount and changed rate, confirm historical order/invoice immutability and retry safety.
- Success: exact minor-unit reconciliation across order and invoice; same policy produces repeatable totals for identical inputs; old snapshot unchanged when rates change; one original invoice for eligible order even on replay; access checked. No statutory tax claims.
- Actual evidence/result:

For each lab submit prediction, sanitized outputs, cause hypothesis, repair/reset, rerun result, teach-back and owner confirmation. No lab executed yet.
