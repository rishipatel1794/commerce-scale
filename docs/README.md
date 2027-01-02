# CommerceScale — Learn by building

**Revision:** 0.3 | **Status:** Learning-plan revision; implementation unverified | **Planning day:** 1

One developer, one local shop, one goal: become capable of designing, building, debugging and explaining enterprise software independently.

## Do this now
Open [PROJECT_STATUS.md](PROJECT_STATUS.md). COM-001 is still In Progress: review the confirmed policy resolutions (including D-06: foundation first) and remaining open decisions in [DECISION_LOG.md](DECISION_LOG.md). Record your reasoning and evidence for the baseline. Then send **Start Day 2** when ready; the mentor will ask only the first recall question and wait. No application code is provided with this revision.

## How each day works
**Recall → Predict → Build → Break → Fix → Explain → Record.** One ticket slice at a time, one question at a time. Use Copilot for UI/boilerplate; work through core logic yourself with hints. Test only in a reversible, isolated local environment. Evidence and owner confirmation, not hours, define progress. Normal day 2–3 hours (150-minute example: 75 minutes BUILD, 25 flexible); **Short Day** 45 minutes. Keep ₹0/local-first, 16 GB Windows, modular monolith first, 14-day sprints and 15% catch-up reserve.

## Where to look
| Need | File |
|---|---|
| Mentor contract and commands | [MASTER_PROMPT_ECOMMERCE.md](MASTER_PROMPT_ECOMMERCE.md) |
| Scope and requirements | [PROJECT_CHARTER.md](PROJECT_CHARTER.md), [REQUIREMENTS.md](REQUIREMENTS.md) |
| Roadmap and tickets | [ROADMAP.md](ROADMAP.md), [SPRINT_BACKLOG.md](SPRINT_BACKLOG.md), [PRODUCT_BACKLOG.md](PRODUCT_BACKLOG.md) |
| Design | [ARCHITECTURE.md](ARCHITECTURE.md), [DATABASE_DESIGN.md](DATABASE_DESIGN.md), [API_CONTRACTS.md](API_CONTRACTS.md), [UI_GUIDELINES.md](UI_GUIDELINES.md) |
| Today's work and reviews | [PROJECT_STATUS.md](PROJECT_STATUS.md), [LEARNING_LOG.md](LEARNING_LOG.md) |
| Practice | [TEST_STRATEGY.md](TEST_STRATEGY.md), [INCIDENT_LOG.md](INCIDENT_LOG.md), [PERFORMANCE_REPORT.md](PERFORMANCE_REPORT.md) |
| Git and assistance | [CONTRIBUTING.md](CONTRIBUTING.md), [.github/copilot-instructions.md](.github/copilot-instructions.md) |

Play mystery incidents from INCIDENT_LOG.md (symptoms only). The separate INCIDENT_ANSWERS.md is a mentor reference: ask for a clue and receive it one at a time; do not read ahead.

## Talk to your mentor
Start Day X · Hint · Quiz Me · Break It · Teach Back · Short Day · Boss Challenge · I Am Stuck · Review My Code · End Day. See §35 for all commands. On End Day submit evidence and confirm status; update affected living docs, commit and push only verified safe changes. All documentation is a baseline, not proof of implementation. Keep real secrets and real customer data out of the public repository. Do not rely on AI subscriptions; keep Git as source of truth.
