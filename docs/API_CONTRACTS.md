# Api Contracts

**Revision:** 0.3 | **Status:** Learning-plan revision; implementation unverified | **Planning day:** 1

## Standards (proposed)
Base /api/v1; JSON; OpenAPI contract; validate body/query/params; request IDs; consistent errors with code, message, requestId and optional field errors. Use 201 for creation, 400 validation, 401 unauthenticated, 403 forbidden, 404 absent, 409 conflicts, 429 throttling. Paginate lists and cap page size. Server computes totals; idempotency keys on checkout/payment operations. Verify webhook signatures before processing; preserve raw body where required.
## Candidate endpoints
POST /auth/register, /auth/login, /auth/refresh, /auth/logout; GET /products, /products/:id; POST /admin/products; GET /cart; POST /cart/items; POST /checkout; GET /orders/:id; POST /payments/webhooks/:provider. Paths and payloads reviewed before implementation. No endpoint currently exists.


## Conceptual FR-13/14 contracts (Days 86–105)
Candidate surface only; no endpoints implemented. Base /api/v1 applies. All monetary fields use integer minor units (e.g., INR paise) or a documented fixed-precision representation.

| Candidate / existing operation | Conceptual behavior | Evidence to verify |
|---|---|---|
| POST /checkout/quote (proposed, FR-13) | Server derives prices, discounts, tax treatment and applicable synthetic rate from cart and approved rules; response contains currency, line breakdown, subtotal, discounts, simulated delivery, tax and grand total. | Same inputs/rule version produce consistent total; invalid client-provided totals ignored or rejected by documented policy. |
| POST /checkout (FR-13) | Revalidate quote, availability and prices; persist exact price/tax snapshots using idempotency boundary. Return authoritative breakdown and order reference, or a clear stale quote/conflict response. | Rounding and reconciliation; retry doesn't duplicate order effects. |
| GET /orders/:id (FR-13/14) | Authorized customer/admin receives persisted order breakdown and invoice availability/reference. | Historical totals unchanged after tax-rule change; access enforced. |
| GET /orders/:id/invoice (proposed, FR-14) | Return issued immutable educational invoice snapshot/document only to authorized owner/staff; guest access requires a reviewed secure mechanism or explicit denial. | Unique invoice identifier, totals match order, repeated retrieval stable; unauthorized access denied. |

Invoice issuance is tied to a documented eligible order state (proposed after confirmed mock payment; final trigger decided at ticket time), not an untrusted client callback. Repeated eligible events must not create another original invoice. Detailed payloads, tax rate/discount/rounding policy D-07, statuses and invoice state reviewed before implementation. This is an educational simulation; no legal-compliance or real transaction claims.
