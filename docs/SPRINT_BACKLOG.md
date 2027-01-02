# Sprint Backlog

**Revision:** 0.3 | **Status:** Learning-plan revision; implementation unverified | **Planning day:** 1

## Sprint 01 — Days 1–14: foundation only (D-06 confirmed)
Goal: review the baseline and establish a reliable local foundation without authentication. Owner reason: "I want enough time to build and understand each part." Estimates below are focused person-hours for the learning loop, implementation and checks, not guarantees; multi-day tickets are sliced across sessions. At 2.5h/day, 35h available − at least 5.25h reserve = at most 29.75h committed. The 26h estimated work leaves 9h for reviews, catch-up and uncertainty, including Day 13; reduce scope if actual capacity is lower.

| Ticket | Days | Mission | Est. | Depends on | Status |
|---|---|---|---:|---|---|
| COM-001 | 1 | Review baseline docs | 2h | None | In Progress |
| COM-002 | 2–4 | Initialize monorepo | 6h | 001 | To Do |
| COM-003 | 5–6 | Express foundation | 4h | 002 | Backlog |
| COM-004 | 7–8 | Web app shells | 4h | 002 | Backlog |
| COM-005 | 9–10 | PostgreSQL (Compose) and Prisma | 4h | 003 | Backlog |
| COM-006 | 11–12 | Config and errors | 4h | 003 | Backlog |
| — | 13 | Protected catch-up and review | Reserve | — | Planned |
| COM-014 | 14 | Foundation Boss Challenge + review/retro | 2h | Available foundation evidence | Backlog |

## Sprint 02 — Days 15–28: identity and security
All seven authentication tickets moved here unchanged in identity. Estimated 26–31h of focused work; target the smallest complete slices (26h base) and carry over any extra scope beyond the actual capacity cap. The upper estimate is a warning, not committed scope. Day 28 protected catch-up/review; Days 29–30 can absorb carryover in Sprint 03. Dates depend on verified prerequisites.

| Ticket | Days | Mission | Est. | Depends on | Status |
|---|---|---|---:|---|---|
| COM-007 | 15–16 | Identity schema | 4h | 005 | Backlog |
| COM-008 | 17–18 | Registration | 4h | 007 | Backlog |
| COM-009 | 19–20 | Login | 4h | 008 | Backlog |
| COM-010 | 21–22 | Refresh/session | 4–6h | 009 | Backlog |
| COM-011 | 23–24 | RBAC | 4–5h | 007,009 | Backlog |
| COM-012 | 25–26 | Web auth integration | 4–5h | 004,010 | Backlog |
| COM-013 | 27 | Auth security tests | 2–3h | 008–012 | Backlog |
| — | 28 | Protected catch-up and review | Reserve | — | Planned |

## Shared rules for every card
Priority P0 foundation and identity in their respective sprints; no authentication in Sprint 01. Follow §27 of MASTER_PROMPT_ECOMMERCE.md. Three no-notes recall questions one at a time, then prediction, independent build, one isolated break, evidence-led fix, teach-back, record. Mentor supplies one prompt at a time; these cards are reference, not a script to dump into chat. For Short Day choose one smallest observable slice; unfinished work carries forward. For each ticket choose branch and commit per CONTRIBUTING.md; no deliberate bug in real code, no real credentials/data, no public tests. Check rollback/reset first. Success requires the card acceptance check, redacted evidence, applicable DoD, and owner confirmation; a safe rejection can be correct behavior, not a defect.

### COM-001 — Review baseline docs
- **Mission:** Act as the shop owner; clarify the first release.
- **Shop example:** A shop cannot budget work if delivery and returns have unclear scope.
- **Predict (before execution):** If shipping is moved out of MVP, which customer action must still work?
- **Build:** Read requirements and roadmap; trace one business requirement to a feature and test; compare an open DECISION_LOG option; record your reason.
- **Break → observe → fix:** In a scratch copy, give one feature two different phase labels; identify the conflict and reconcile it without changing the canonical file.
- **Acceptance / evidence to submit:** Owner records decisions and can explain scope. Decision/reason and traceability link; before/after scratch comparison; remaining open decisions.
- **Teach back:** Why is a requirement different from acceptance evidence?
- **Optional bonus:** Sketch a second valid MVP boundary.

### COM-002 — Initialize monorepo
- **Planned slices:** Day 2: verify tools/resources and sketch workspace; Day 3: initialize boundaries and tasks; Day 4: shared-package check, controlled failure and review.
- **Mission:** Build a workspace that will host storefront, admin and API.
- **Shop example:** A shop’s sales screen and staff dashboard need consistent shared contracts.
- **Predict (before execution):** When a shared package changes, what tasks should rerun, and why?
- **Build:** Verify Git, Node, pnpm, WSL2 and resources; check official version docs; sketch app/package boundaries; initialize workspace and a minimal shared-package check; record branch and initial commit.
- **Break → observe → fix:** Choose A: invalid workspace package reference, or B: incorrect task configuration. In a disposable copy/branch, reproduce one error, inspect output, restore and rerun.
- **Acceptance / evidence to submit:** Versions recorded, workspace builds, initial commit. Redacted version/source links, directory tree, build/check output, failed and repaired output, commit.
- **Teach back:** How are pnpm workspaces different from Turborepo?
- **Optional bonus:** Compare cold vs repeated task timing with identical inputs.

### COM-003 — Express foundation
- **Planned slices:** Day 5: minimal server/health route; Day 6: negative path and checks.
- **Mission:** Create a reachable API with a health test.
- **Shop example:** A shop needs to know whether its order server is available.
- **Predict (before execution):** What response do you expect for a known route versus an unknown route?
- **Build:** Choose API boundaries; implement a minimal health route, not-found handling and an independent test; check status and payload.
- **Break → observe → fix:** Use a wrong local port or wrong test path; compare connection failure with HTTP response, then restore.
- **Acceptance / evidence to submit:** Health endpoint and test pass. Request/response, test output, failure and recovery evidence.
- **Teach back:** How does a request reach an Express handler?
- **Optional bonus:** Draw request flow through middleware.

### COM-004 — Web app shells
- **Planned slices:** Day 7: storefront shell; Day 8: admin shell and responsive/keyboard checks.
- **Mission:** Make two accessible responsive shells.
- **Shop example:** Customers browse on a phone; staff manage catalog on desktop.
- **Predict (before execution):** Which layout element will overflow first on a narrow screen?
- **Build:** Review UI_GUIDELINES; sketch both layouts; use Copilot for shell components; test at narrow and wide widths and with keyboard navigation.
- **Break → observe → fix:** Choose A: shrink viewport, or B: simulate a long product name in fixture. Inspect overflow/focus evidence and adjust in scratch/normal verified UI.
- **Acceptance / evidence to submit:** Storefront/admin start; responsive shells. Screenshots at two widths, keyboard check, start output, before/after issue.
- **Teach back:** Why separate component layout from server data?
- **Optional bonus:** Try a loading or empty state.

### COM-005 — PostgreSQL (Docker Compose) and Prisma
- **Planned slices:** Day 9: minimal Compose service, health and connection; Day 10: schema/migration and safe restart/recovery.
- **Mission:** Connect API to a disposable local DB.
- **Shop example:** Stock counts must survive server restarts.
- **Predict (before execution):** What difference will a stopped DB versus wrong credentials make to the error?
- **Build:** Measure resources and check free local Docker/Compose, PostgreSQL and Prisma compatibility from official docs. Create a minimal Compose file (proposed infrastructure/docker/compose.postgres.yml) with only PostgreSQL: a pinned supported image chosen at ticket time, local-only port binding, named data volume, test/dev credentials via ignored environment file, and a health check. Start only the DB; inspect Compose status/logs and health. Define a tiny synthetic schema and migration workflow; verify on a fresh test database. Stop the service safely after use, keeping the dev volume; never reset a real data volume.
- **Break → observe → fix:** Choose A: incorrect test connection setting, or B: stop disposable DB; inspect sanitized error; restore and reconnect.
- **Acceptance / evidence to submit:** Minimal Compose file reviewed, one DB service starts and becomes healthy, local DB connects, migration reproducible. Sanitized Compose status/logs, connection and migration outputs, fresh DB verification, restart/persistence and recovery evidence; never include credentials. No Compose services started or verified during planning.
- **Teach back:** What survives a container restart with a named volume? After your answer, explain what an ORM migration changes in that database.
- **Optional bonus:** Explain why migrations belong in source control.

### COM-006 — Config and errors
- **Planned slices:** Day 11: config validation and startup behavior; Day 12: error envelope and regression checks.
- **Mission:** Make config validation and consistent error responses observable.
- **Shop example:** A shop should not accept checkout when important settings are missing.
- **Predict (before execution):** Should the process start with invalid required config? Predict why.
- **Build:** List required settings and safe defaults; design startup checks and error envelope using API_CONTRACTS; implement and test a normal/error path.
- **Break → observe → fix:** Remove one required variable from a disposable process environment, not a real secret file; capture failure and restore.
- **Acceptance / evidence to submit:** Invalid config fails safely; error test. Redacted startup output, error shape and test result before/after.
- **Teach back:** Why separate operational errors from internal details?
- **Optional bonus:** Trace a request ID through one log.

### COM-014 — Boss Challenge + review/retro
- **Mission:** Operate the shop foundation as an independent engineer.
- **Shop example:** A shop needs reproducible startup and someone who can diagnose failures.
- **Predict (before execution):** Which dependency would you inspect first if the demo fails to start, and why?
- **Build:** Choose A: reproduce workspace, API and DB setup with a minimal Compose run, or B: demonstrate web shells, API health and config validation against the same local DB baseline. Start from documented setup, show actual checks, and review unfinished foundation work. No authentication required or in scope.
- **Break → observe → fix:** Mentor offers one isolated foundation mystery fault with symptoms only; reveals a single observational clue after your attempt or request; choose a safe reproduction, diagnose from evidence, restore and retest.
- **Acceptance / evidence to submit:** Demo, evidence, carryover and next sprint. Startup/demo evidence, test/repair trace, teach-back, skill evidence and honest carryover list; propose next sprint.
- **Teach back:** Explain the request/data path and one failure from symptom to root cause.
- **Optional bonus:** Reproduce setup in a fresh disposable workspace if resources permit.

## Sprint 02 learning cards

### COM-007 — Identity schema
- **Mission:** Model user, role, permission and relationships.
- **Shop example:** Cashiers and managers can have different rights.
- **Predict (before execution):** What should happen if two users share a unique email?
- **Build:** Sketch tables/keys and relationships; choose normalization; add migrations in a test schema; check uniqueness and referential integrity.
- **Break → observe → fix:** Choose A: duplicate synthetic email, or B: invalid role reference; observe constraint violation and correct input.
- **Acceptance / evidence to submit:** Constraints and migration reviewed. ERD, migration, constraint output and repair check.
- **Teach back:** Why enforce uniqueness in DB instead of only in API?
- **Optional bonus:** Compare join table with a role string.

### COM-008 — Registration
- **Mission:** Accept a synthetic customer without storing plaintext passwords.
- **Shop example:** A shop protects customers even if account data leaks.
- **Predict (before execution):** What should two simultaneous registrations with the same email produce?
- **Build:** Design input and error contract; select supported password hashing approach after docs review; implement validation, persistence and safe response; test duplicates.
- **Break → observe → fix:** Attempt duplicate synthetic registration; if surprising, inspect constraint and response; repair test/local implementation, rerun.
- **Acceptance / evidence to submit:** Hashing and duplicate validation tested. Redacted response, hash evidence without real secrets, duplicate and invalid-input tests.
- **Teach back:** Why is a password hash different from encryption?
- **Optional bonus:** Compare duplicate requests sent sequentially vs concurrently.

### COM-009 — Login
- **Mission:** Authenticate synthetic customers and return expected safe responses.
- **Shop example:** A shop must identify a customer before showing orders.
- **Predict (before execution):** Should unknown email and wrong password reveal different messages?
- **Build:** Plan login flow, password verification and token claims; implement and test valid and invalid inputs; inspect claims without exposing usable tokens.
- **Break → observe → fix:** Submit incorrect local credentials; inspect response/logs for leakage; correct any defect, or restore valid fixture and verify.
- **Acceptance / evidence to submit:** Correct/incorrect credentials tested. Sanitized status/error and claim summary, positive/negative tests.
- **Teach back:** What makes authentication different from authorization?
- **Optional bonus:** Compare expired vs malformed synthetic token handling.

### COM-010 — Refresh/session
- **Mission:** Design session rotation and logout.
- **Shop example:** A lost device should not retain indefinite shopping access.
- **Predict (before execution):** What should happen when a previously used refresh token is replayed?
- **Build:** Draw state transitions; plan storage/expiry and revocation; implement rotation and logout in test fixtures; check replay and independent sessions.
- **Break → observe → fix:** Choose A: reuse a stale fixture token, or B: simulate expiry with controlled test time; inspect state, reset fixture and retest.
- **Acceptance / evidence to submit:** Rotation/revocation tests. State diagram, redacted session transitions, replay/revocation tests.
- **Teach back:** Why can a signed access token still be valid after logout?
- **Optional bonus:** Discuss concurrent refresh requests.

### COM-011 — RBAC
- **Mission:** Enforce a permission and ownership boundary.
- **Shop example:** A customer must never change a shop’s stock count.
- **Predict (before execution):** If an admin button is hidden, can a customer still call its API?
- **Build:** Map role to action; implement server check using synthetic roles; compare authorized vs forbidden and owned vs unowned resource access.
- **Break → observe → fix:** Call local protected endpoint with a test customer; inspect decision evidence; fix if needed or restore admin fixture and retest.
- **Acceptance / evidence to submit:** Forbidden action denied server-side. Role/permission mapping, allow and deny checks, redacted decision trace.
- **Teach back:** Why is frontend hiding not authorization?
- **Optional bonus:** Try a second synthetic owner.

### COM-012 — Web auth integration
- **Mission:** Connect existing web shells to auth contract.
- **Shop example:** Customers should not see stale account pages after logout.
- **Predict (before execution):** What should a protected screen do when its access session expires?
- **Build:** Plan API client/session boundary; use Copilot for UI only; implement auth state integration; verify login, refresh and logout with synthetic user.
- **Break → observe → fix:** Expire a local test session or disconnect API; inspect network/UI states; restore service/session and rerun.
- **Acceptance / evidence to submit:** Login/logout flows verified. Redacted network evidence, screenshots, test results for login/logout and failure.
- **Teach back:** Which state belongs on client and which belongs on server?
- **Optional bonus:** Open two tabs and compare logout behavior.

### COM-013 — Auth security tests
- **Mission:** Prove boundaries and record gaps.
- **Shop example:** A real shop needs evidence that accounts and staff operations are protected.
- **Predict (before execution):** Which negative case would expose an authorization regression first?
- **Build:** List scenarios from SECURITY_CHECKLIST; create tests for invalid/expired credentials, forbidden roles and ownership; run only against your local app.
- **Break → observe → fix:** Choose a negative test expected to fail on a clearly labeled deliberate-bug snippet/test fixture (never real project code); observe and restore fixture; run actual regression checks.
- **Acceptance / evidence to submit:** Negative cases and findings recorded. Test report including failures and unresolved findings, fixture recovery, no secrets.
- **Teach back:** How does a passing negative test differ from a successful attack?
- **Optional bonus:** Add a session-revocation regression scenario.
