# Architecture

**Revision:** 0.3 | **Status:** Learning-plan revision; implementation unverified | **Planning day:** 1

## HLD
```mermaid
flowchart TD
 W[Next.js storefront] --> A[Express REST API]
 D[Next.js admin] --> A
 M[Expo mobile - later] --> A
 S[Seller web - later] --> A
 A --> P[(PostgreSQL)]
 A --> T[Storage interface]
 T --> F[(Local disk)]
 T -. future adapter .-> O[S3-compatible store TBD]
 A -. later .-> R[(Redis)]
 A -. later .-> E[Elasticsearch]
 P -. outbox .-> K[Kafka]
 K --> B[Workers]
 B --> E
 B --> N[Mailpit / mock providers]
```
Start modular monolith, one primary database. Nginx, replicas, Kafka and Kubernetes introduced only after baseline and justified experiments. PostgreSQL is transactional source of truth; search is eventually consistent. Use outbox and idempotent consumers later. Local replicas share one failure domain.
## Initial LLD
Modules: identity, catalog, inventory, cart, promotions, checkout, orders, payments, shipping, CMS, notifications, audit. Each owns business rules; controllers validate/translate HTTP, services orchestrate, repositories persist. Keep cross-module interfaces explicit; no premature service extraction. Workers separate when needed.
## Stack
Next.js App Router, TypeScript, Tailwind, shadcn/ui, Redux Toolkit (client state), TanStack Query (server state), React Hook Form, Zod; Express, REST/OpenAPI, Prisma/raw SQL, PostgreSQL. Local disk storage behind an application-owned interface first. Later Redis/Valkey, Elasticsearch, Kafka, BullMQ, Mailpit; an S3-compatible provider is deferred until evaluated. JWT rotation, TOTP, Argon2id/bcrypt, OAuth/OIDC where applicable. Linux/WSL2, Docker Compose, Nginx, Kind/Minikube, GitHub Actions/local runners, OpenTofu. Prometheus, Grafana, Loki, OpenTelemetry, Jaeger. Vitest, Supertest, Playwright, k6, OWASP ZAP. Git, pnpm, Turborepo, ESLint, Prettier. Expo/React Native proposed. Check current official docs before naming or pinning versions and verify licenses on introduction; defer specific versions if unavailable.
## Repository proposal
apps/storefront, apps/admin, apps/api; later apps/mobile, apps/seller, apps/worker. packages/database, types, validation, api-client, config; infrastructure/, tests/, docs/, scripts/. Share contracts, not server secrets or business logic with clients.
## ADR-001
Modular monolith before microservices: simpler transactions and debugging for one developer; tradeoff is shared deployment. Revisit with measured bottlenecks.
## ADR-002
Shared REST API for web/mobile; version contracts, centralize authorization. Mobile native build/publishing not required.
## ADR-003
Local-first infrastructure; COM-005 begins with one minimal PostgreSQL Compose service, a named data volume and local-only binding. Future Compose profiles: core/cache/search/storage/messaging/workers/monitoring/tracing/logging/testing/scaling; storage profile is deferred. Stop unused services. Measure resource consumption before adding services.

## ADR-004 — Storage boundary (owner choice D-08)
Initial provider: local disk behind a storage interface (put/read/delete and metadata; concrete contract refined during catalog). Store opaque object keys and metadata in PostgreSQL, not machine-specific paths in shared contracts. Validate file size/type, generate server-owned keys, prevent traversal, store outside publicly writable/served directories, and authorize access. Define backup/cleanup behavior when database writes and files cannot share one transaction. Local disk is simplest for the solo learner but tied to one node and needs separate backup; multi-instance deployments need a shared storage strategy. Later compare maintained S3-compatible implementations for license, zero cost, security updates, API compatibility and RAM/disk usage before deciding. Do not choose a vendor now. MinIO's community repo is archived ([official repository](https://github.com/minio/minio)); it is not a mandatory project dependency.
