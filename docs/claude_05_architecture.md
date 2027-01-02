# Simple Architecture, Clear Reasons

## Start with this
```mermaid
flowchart LR
  U[Buyer and admin] --> W[Next.js web app]
  W --> A[Express API]
  A --> D[(PostgreSQL)]
  A --> F[Local image folder]
  J[Worker] --> D
  J --> M[Mailpit]
```

The worker arrives when you first need expiry or email. It can read jobs from PostgreSQL at first, using FOR UPDATE SKIP LOCKED.

## Three rules that keep it tidy
1. **A module owns its tables.** Orders asks Inventory to reserve stock. It does not edit stock rows itself.
2. **Routes are thin.** A route checks input and identity, then calls a service.
3. **The core does not know the provider.** Payments, storage, email and shipping sit behind small interfaces, with a local version of each.

One database transaction may cross modules while this is a monolith. Pass the transaction explicitly, so the boundary is visible.

## Add a tool only when it has a job

| Tool | Add it when | Prove its value with |
|---|---|---|
| Redis | A measured read is slow or repeated often | Response time and hit rate, before and after |
| BullMQ | PostgreSQL jobs need better scheduling or retry controls | A failed job recovers without duplicate effects |
| Elasticsearch | You have a baseline for PostgreSQL search | Search quality on 30 fixed queries, plus speed |
| Kafka | Several consumers need the same event history | Replay events into a new consumer |
| Kubernetes | v1.0 runs well in Compose | A rollout, a failed health check and a rollback |

If the new tool does not improve the result, write that down. "I tested it and removed it" is an excellent interview story.

## Fit it on your laptop
Your notes recorded about 4.7 GB of free RAM. These are my planning estimates, not measurements. Replace them with your own docker stats results.

| Mode | Running | Rough extra RAM |
|---|---|---|
| Daily | Web, API, PostgreSQL | 1.5–2.5 GB |
| Search | Daily plus Elasticsearch, 1 GB heap | 3–4.5 GB |
| Events | API, PostgreSQL, Kafka | 2–3 GB |
| Monitoring | Daily plus Prometheus, Grafana | 2–3.5 GB |
| Kubernetes | Small cluster, Compose stopped | 3–4.5 GB |

Run one special mode at a time. Close the browser tabs you are not using before Search or Kubernetes. If free RAM falls below 1.5 GB, stop and reduce the experiment.

## Security that grows with the project

| When | Add |
|---|---|
| Sprint 1 | Input validation, secrets outside Git, server-side prices |
| Sprint 2 | Upload type and size checks, generated file names |
| Sprint 3 | Argon2id, HttpOnly cookies, CSRF defence, login limits, permission tests |
| Sprint 7 | Signed webhooks, replay tests, idempotency |
| Sprint 9 | Security headers, dependency scan, redacted logs |
| Sprint 13 | Local ZAP scan and a full ownership test |

## Provisional targets
Treat these as hypotheses. Revise them after your first baseline in Sprint 09.

- Product pages: API P95 below 300 ms at 25 virtual users.
- Checkout: P95 below 800 ms, excluding payment.
- Errors under expected load: below 1%.
- Oversold items and duplicate charges: **zero, always**.
- Restore from backup: under 30 minutes, proven by a drill.
