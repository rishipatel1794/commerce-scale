# Incident Answers — Mentor-only reference / spoilers

**Learner: stop here during a mystery incident.** Start with INCIDENT_LOG.md (symptoms only). The following clues are fictional observations, not actual outputs. Mentor: first ask for the learner's prediction from symptoms. When the learner attempts a hypothesis or asks for help, release only the next numbered clue for that incident, then ask one question and wait. Do not show the next clue automatically. Do not name the cause in any clue. Withhold the answer until the learner has attempted the incident and requests the explanation or is ready to debrief; use the hint ladder and separate observed evidence from fictional clues. No automatic skill awards.

## INC-001 — Mentor reference
Prerequisite: COM-003/006.
### Clues (release individually)
1. Terminal A's startup line reads "Listening on 127.0.0.1:4000".
2. The test client's configured URL is "http://127.0.0.1:4001/health".
3. The client's attempt produces a connection error; the application request log has no entry for that attempt.
### Answer (withhold)
- Intended diagnosis: client targets the wrong local port.
- Confirm: compare bound address and client setting; inspect local listener and request log.
- Recover/prevent: correct the local test client setting; rerun the health check; document and validate port config.

## INC-002 — Mentor reference
Prerequisite: FR-05.
### Clues (release individually)
1. Initial stock in the fixture is one unit.
2. Trace A reads quantity 1; trace B reads quantity 1; both reads precede the recorded writes.
3. The fixture has two reservation rows for the same SKU; both requests return success.
### Answer (withhold)
- Intended diagnosis: read-check-write race without sufficient atomicity.
- Confirm: controlled interleaving and final stock/reservation records.
- Recover/prevent: restore seed; compare atomic conditional update or suitable lock/transaction; rerun concurrent check and enforce invariant with constraints where possible.

## INC-003 — Mentor reference
Prerequisite: FR-07.
### Clues (release individually)
1. The first delivery reports provider event ID evt-fixture-42 and order order-fixture-1.
2. The next delivery reports the same two identifiers.
3. The fixture has two processing log entries and two corresponding recorded business effects.
### Answer (withhold)
- Intended diagnosis: missing or ineffective event-processing idempotency.
- Confirm: compare delivery identities with durable effects and inspect the uniqueness/transaction boundary.
- Recover/prevent: reset mock state; enforce durable event deduplication with transactional business effects; replay and test retries.

## INC-004 — Mentor reference
Prerequisite: FR-01.
### Clues (release individually)
1. The synthetic account's recorded role is Customer.
2. The local stock modification request returns success.
3. The request trace contains the authenticated identity; the next recorded event is the stock-write operation.
### Answer (withhold)
- Intended diagnosis: authenticated route lacks authorization.
- Confirm: inspect route/middleware policy and role mapping with a negative test.
- Recover/prevent: reset fixture; add server action and ownership checks; verify denied and allowed cases. UI hiding alone is insufficient.

## INC-005 — Mentor reference
Prerequisites: FR-03, NFR-05.
### Clues (release individually)
1. The same filter returns the same matching rows before and after growing the test dataset.
2. The read-only query plan reports a sequential scan and a small match fraction.
3. Repeated runs show higher CPU activity as nonmatching rows are added to the fixture.
### Answer (withhold)
- Intended diagnosis: selective query scans more rows than needed; candidate missing/mismatched index.
- Confirm: read-only plan, predicate and existing indexes; repeat the controlled baseline.
- Recover/prevent: compare suitable index or query change in disposable DB; confirm identical results and measure write/read trade-offs. Keep only evidence-supported changes.

## INC-006 — Mentor reference
Prerequisites: FR-04/05/07.
### Clues (release individually)
1. Stock starts at 4 in the fixture; after checkout failure it is 3.
2. A constraint error is logged while the order write is attempted.
3. The trace shows two write operations; the first has a commit entry preceding the constraint error.
### Answer (withhold)
- Intended diagnosis: related writes lack a shared atomic database transaction.
- Confirm: transaction boundaries and before/after records.
- Recover/prevent: reset fixture; group related local writes, inject a test failure and verify rollback; handle external payment with idempotency/compensation separately.

These are plausible intended diagnoses, not real measurements. Confirm actual causes with evidence and record alternative findings. Ask the learner to explain and test recovery independently.
