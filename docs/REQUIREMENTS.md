# Requirements

**Revision:** 0.2 | **Status:** Four conflict resolutions recorded; remaining baseline draft | **Day:** 1

## BRD
BR-01 Customers discover and purchase products. BR-02 Staff manage catalog, content, promotions, stock and orders without code changes. BR-03 Payments, inventory and orders remain consistent under retries and failures. BR-04 Operators monitor and recover the system. BR-05 Owner learns engineering through experiments.
## SRS / functional requirements
| ID | Requirement | Phase | Acceptance evidence |
|---|---|---|---|
| FR-01 | Register/login, sessions, RBAC, MFA | Core | Unauthorized requests denied; rotation tested |
| FR-02 | Catalog, categories, brands, variants, media, publish | Core | Admin changes visible to customer |
| FR-03 | Search, facets, autocomplete, fuzzy matching | Core | Indexed results and fallback verified |
| FR-04 | Guest/auth cart, merge, checkout, pricing | Core | Server revalidates price and stock |
| FR-05 | Warehouse stock, reservation, expiry | Core | Concurrent last-item test never oversells |
| FR-06 | Configurable discounts and coupons | Core | Stacking, limits and rounding tests |
| FR-07 | Orders, payment mock, signed webhooks, refunds | Core | Duplicate events do not duplicate effects |
| FR-08 | Shipping, tracking, notifications, returns | Post-MVP | Mock delivery and return workflow tested |
| FR-09 | Admin CMS, banners, scheduling, analytics | Post-MVP | Publish without redeploy; cache invalidation |
| FR-10 | Reviews, wishlist, comparison, support, recommendations | Later | Ownership and moderation tests |
| FR-11 | Vendor dashboards, commissions, settlements, loyalty, gift cards | Advanced | Vendor isolation and ledger reconciliation |
| FR-12 | Android/iOS customer app | Proposed | Same API, device tests; no store publishing required |
| FR-13 | Configurable simulated GST-style taxation | Core | Verify taxable base, configured rates, discount treatment, rounding and totals with synthetic examples |
| FR-14 | Order invoice generation (educational) | Core | Verify unique invoice identifiers and immutable price/tax snapshots; totals reconcile with order |

FR-13 and FR-14 are educational simulations, not claims of statutory GST compliance. Rates and rounding rules require owner review before implementation. No real financial transactions.
## NFR
NFR-01 Backend authorization and input validation on all protected operations. NFR-02 Monetary values in integer minor units or fixed precision; no raw card data. NFR-03 Accessible responsive UI, keyboard operation, visible focus, meaningful labels. NFR-04 Local setup reproducible, secrets excluded from Git. NFR-05 Measure P50/P95/P99, throughput, error rate and resources; targets established after baseline, not invented. NFR-06 Document backups, recovery and failure behavior; RTO/RPO to be set after drills. NFR-07 Audit privileged changes; redact secrets and PII. NFR-08 All required workflows have local alternatives.
## Roles
Super Admin, Admin, Product Manager, Inventory Manager, Marketing Manager, Order Manager, Finance Manager, Customer Support Executive, Warehouse Manager, Delivery Manager, Seller (advanced), Registered Customer, Guest. Multiple roles and resource ownership enforced server-side.
## Scope
MVP: auth, catalog, storefront, search, cart, stock, basic promotions, checkout, mock payment, orders, simulated tax and invoices (FR-13/14), basic admin. Full shipping, tracking, notifications, returns, CMS and analytics (FR-08/09) are Post-MVP; basic simulated delivery charges may be part of checkout. Subsequent: CMS, analytics, returns, shipping, notifications, mobile, marketplace, distributed infrastructure. Excluded: paid hosting, real payments, real customer data, mandatory public app publishing. Master prompt retains full advanced backlog.
## Traceability
BR-01 → FR-02–07,08,10,12,13,14; BR-02 → FR-01,02,05,06,08,09,11,13,14; BR-03 → FR-04–08,13,14; BR-04 → NFR-04–07; BR-05 → learning log and benchmark evidence.
