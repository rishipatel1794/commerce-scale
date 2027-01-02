# Decision Log

**Revision:** 0.3 | **Status:** Learning-plan revision; implementation unverified | **Planning day:** 1

Only explicit owner decisions are recorded as confirmed. Implementation and test evidence are separate. For each open decision, compare options, predict a consequence and give your reason before choosing.

## Confirmed policies
| Decision | Owner instruction |
|---|---|
| Solo, learning-first; Copilot hints for core logic, UI/boilerplate help | Confirmed |
| ₹0, local-first, 16 GB Windows, modular monolith first; 2–3h/day, 14-day sprints | Fixed |
| Setup Day 2; planning baseline Day 1 | Approved conflict resolution |
| FR-08/09 Post-MVP | Approved conflict resolution |
| FR-13/14 simulated GST-style tax and invoices | Approved conflict resolution |
| Single-user smoke test, then 10 VUs; gradual measured increase | Approved conflict resolution |
| 15% catch-up reserve and evidence-based mastery (no points) | Approved policy |

## Confirmed decisions
| ID | Owner choice / reason | Consequence |
|---|---|---|
| D-06 | Foundation first — "I want enough time to build and understand each part." | COM-002–006 Days 2–12, Day 13 catch-up, COM-014 Day 14; COM-007–013 Sprint 02. |
| D-08 | Local disk behind storage interface first; no mandatory MinIO. Owner directs deferral of S3-compatible provider. | No extra storage service initially. Evaluate provider only when learning objective justifies it. |
| D-09 | Minimal Docker Compose PostgreSQL for COM-005. | Single DB service; configuration and proof to be provided by learner during ticket. |

## Open decisions (no selection implied)
| ID | Question and options | Trade-offs | Mentor recommendation | My choice / reason / date |
|---|---|---|---|---|
| D-01 | Start single-vendor then hybrid vs introduce sellers immediately | Lower initial complexity vs early vendor-isolation practice | Single-vendor first; revisit at marketplace phase | |
| D-02 | Electronics only vs electronics, fashion and home/lifestyle | Focused schema vs richer variants/catalog | Start with one category and add a second to test abstractions | |
| D-03 | Separate storefront/admin apps vs one app with route groups; both shared REST API | Independent builds vs simpler deployment | Separate apps in one workspace if resource checks allow | |
| D-04 | Native mobile after core vs earlier prototype | Focus on backend vs earlier device feedback | After core; optional device prototype | |
| D-05 | Blue/neutral light-first design vs alternate neutral design | Existing token consistency vs brand flexibility | Use proposed UI_GUIDELINES.md palette for prototype | |
| D-07 | Tax rounding per line vs at order total (educational rules) | Reproducibility per item vs possible rounding differences | Compare synthetic examples before selecting a rule | |

## New decision template
- ID / date / affected requirements or tickets:
- Problem and options:
- Prediction + trade-offs:
- Mentor recommendation:
- My decision and reason:
- Evidence / review trigger:
- Owner confirmation:
