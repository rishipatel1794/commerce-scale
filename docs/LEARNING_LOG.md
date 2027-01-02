# Learning Log

**Revision:** 0.2 | **Status:** Learning-plan revision; implementation unverified | **Planning day:** 1

No learning assessment has been verified. Day 1 targets remain BRD vs SRS, MVP, modular monolith, shared API, ADR, acceptance criteria and docs-as-code. Record evidence, never assume that reading or attending proves a skill.

## Day 2 entry — 2 January 2027
- Actual date / learning day / sprint / ticket: 2 January 2027 / Day 2 / Sprint 01 / COM-002.
- Concepts covered:
  - Traditional monoliths deploy as one application; modular monoliths keep a single deployable while enforcing internal module boundaries; microservices split independently deployable services and introduce distributed-system trade-offs.
  - A monorepo keeps related projects in one repository; polyrepos keep projects in separate repositories.
  - pnpm workspaces organize packages in one repository; `workspace:*` links local workspace packages; shared packages hold reusable code; Turborepo orchestrates package tasks and caching.
  - Shared TypeScript configuration centralizes compiler conventions; shared API response types help consumers agree on response shapes.
  - Prettier formats code, ESLint identifies and enforces code-quality rules, and TypeScript checks types.
  - Native executable failures can surface through Node.js child processes; Windows Code Integrity and digital signatures can affect executable launch policy.
  - Dependency compatibility includes supported version ranges; peer dependencies express compatibility expectations with a host package rather than bundling it.
- Environment / hardware: Intel Core Ultra 5 322, 6 cores / 6 logical processors; 15.61 GB available physical memory capacity, 5.61 GB free at measurement; C: 109.87 GB free, D: 196.65 GB free. Node.js 24.20.0, npm 11.19.0, pnpm 11.24.0, Git 2.55.0.windows.5. Turborepo 2.11.19 verified working. WSL2 configured as default; Ubuntu installed.
- Debugging incidents:
  1. Turbo initially failed with `spawn UNKNOWN` (errno -4094). Direct execution was blocked by Windows Application Control; Code Integrity Events 3077 and 3033 confirmed the restriction, Authenticode status was `NotSigned`, and the policy was identified as Windows Smart App Control. Later, `pnpm exec turbo --version` returned 2.11.19 successfully. No security-settings change is assumed or recorded.
  2. TypeScript 7.1.2 was incompatible with the installed typescript-eslint 8.79.0 standard setup. ESLint 10.17.0 was installed. The proposed command was `pnpm add -Dw -E typescript@6.0`; the owner reported completion. The local root manifest currently pins TypeScript 6.0.3. The owner did not supply the exact resolved patch version or test output at the time of reporting; see the separately recorded Day 2 validation results in PROJECT_STATUS.md.
- Preferred learning format: batch explanations, practical commands, debugging exercises and answers rather than waiting for individual quiz responses.
- Engineering practices recorded for Day 2: keep API requests and relevant success/failure assertions in the version-controlled Postman collection, with a secret-free local environment under `postman/`; use reusable Windows batch scripts under `scripts/` and `scripts/verify.bat` (or `scripts/verify.bat --fix`) for fail-fast formatting, typecheck, lint, test and build verification; never commit secrets or introduce paid dependencies. Recording a practice is not evidence of mastery.
- RECALL / PREDICT / BUILD / BREAK / FIX / EXPLAIN: No separate answer, prediction, exercise, or teach-back evidence recorded.
- RECORD: Day 2 concepts and setup are recorded above; repository validation and commit evidence are in PROJECT_STATUS.md.
- Confidence (self-rated 1–5, not mastery):
- Skill and proposed level / qualifying evidence / owner confirmation:
- Review dates (+1, +3, +7, +21 calendar days): 3 January 2027, 5 January 2027, 9 January 2027, 23 January 2027.
- Ticket status / unmet checks / owner confirmation: COM-002 In Progress; acceptance and owner confirmation remain pending.

## COM-005 Part A — 2 January 2027
- Configuration inspected: local Docker Compose PostgreSQL 17 service, loopback host port 5433 by default mapped to container port 5432, `postgres_data` named volume, and a `pg_isready` health check. `POSTGRES_PORT` can override the host port.
- Environment and scripts: `.env.example` lists the PostgreSQL settings; the ignored local `.env` supplies them. `scripts/db-start.bat` invokes Compose with `up -d --wait postgres`; `scripts/db-stop.bat` invokes `stop postgres` without deleting the volume. Never record or commit credentials.
- Verification: Docker was unavailable in the documentation environment, so no container start, health, connection, stop or persistence test was performed during this update. Configuration inspection is not runtime verification.
- Developer learning observations / confidence / skill level: No new observations or self-rating supplied; no mastery level awarded.
- Ticket status / next step: COM-005 In Progress; Prisma integration, API database connectivity and owner acceptance remain pending.

## Daily entry (copy for each actual session)
- Actual date / learning day / sprint / ticket:
- RECALL: three prompts, my answers and corrections (no notes before answer):
- PREDICT: my prediction and reason (record before running):
- BUILD: my attempt, challenge choice and highest hint/Copilot assistance used:
- BREAK: isolated fault and expected behavior:
- FIX: what happened (actual output/evidence); why (cause supported by evidence); my mistake; repair and rerun:
- EXPLAIN: my explanation, shop example and mentor follow-up:
- RECORD: one lesson, evidence links (redacted logs/tests/commit), one next step:
- Confidence (self-rated 1–5, not mastery):
- Skill and proposed level / qualifying evidence / owner confirmation:
- Review dates (+1, +3, +7, +21 calendar days):
- Ticket status / unmet checks / owner confirmation:

## Skill map (levels are cumulative, not based on points or hours)
| Level | Evidence needed before moving up |
|---|---|
| Seen | Correct no-notes recall plus one own-word shop example |
| Built with help | Working attempt and acceptance output; disclose help/hint level |
| Built alone | Independent comparable exercise without solution help, verified output and reasoning |
| Can debug | Diagnose an unfamiliar isolated fault; evidence before, cause hypothesis, repair and retest |
| Can teach | Explain principle, trade-offs and limits, answer a follow-up and transfer to a new shop scenario |

Every new skill starts Not assessed until evidence and owner confirmation; each level needs its own evidence. A ticket may be completed with help without proving Built alone. If later review reveals a gap, record a review need, not a fabricated skill change.

| Skill | Ticket/phase | Current level | Evidence / confirmed date |
|---|---|---|---|
| Requirements/MVP/ADR | COM-001 | Not assessed | |
| Workspace & task pipeline | COM-002 | Not assessed | |
| HTTP / middleware | COM-003/006 | Not assessed | |
| Responsive UI | COM-004 | Not assessed | |
| Relational schema/migrations | COM-005/007 | Not assessed | |
| Registration/login/session | COM-008–010 | Not assessed | |
| Authorization & ownership | COM-011–013 | Not assessed | |
| Concurrency / transactions | Days 66–85 | Not assessed | |
| Idempotency, totals/invoices | Days 86–105 | Not assessed | |
| Distributed systems | Days 121–140 | Not assessed | |
| Deployment, performance, incidents | Days 141–180 | Not assessed | |

## Spaced review queue
For each actual first learning date D, schedule D+1, D+3, D+7 and D+21 calendar days (local Asia/Kolkata dates). Prioritize due/overdue items in RECALL, one question at a time. Suggested checks: +1 recall, +3 explain, +7 apply, +21 retest/teach. If skipped, retain original due date and record actual review date or reschedule with reason; do not mark passed without response.

| Skill / evidence | Learning date D | +1 due | +3 due | +7 due | +21 due | Actual review date + outcome | Next action |
|---|---|---|---|---|---|---|---|
| COM-002 concepts and workspace/tooling learning session | 2 Jan 2027 | 3 Jan 2027 | 5 Jan 2027 | 9 Jan 2027 | 23 Jan 2027 | Pending | Recall, explain, apply and retest/teach; record evidence and owner confirmation |

Update PROJECT_STATUS.md with the due/overdue items each session. Reviews remain pending until attempted and supported by evidence.
