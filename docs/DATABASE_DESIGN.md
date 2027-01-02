# Database Design

**Revision:** 0.3 | **Status:** Learning-plan revision; implementation unverified | **Planning day:** 1

## Conceptual ERD (not migration-ready)
```mermaid
erDiagram
 USER ||--o{ USER_ROLE : has
 ROLE ||--o{ USER_ROLE : assigned
 ROLE ||--o{ ROLE_PERMISSION : grants
 PERMISSION ||--o{ ROLE_PERMISSION : defines
 PRODUCT ||--o{ VARIANT : contains
 VARIANT ||--o{ STOCK : stocked
 WAREHOUSE ||--o{ STOCK : holds
 USER ||--o{ CUSTOMER_ORDER : places
 CUSTOMER_ORDER ||--|{ ORDER_ITEM : contains
 CUSTOMER_ORDER ||--o{ PAYMENT : attempts
 CUSTOMER_ORDER ||--o| INVOICE : original_educational_invoice
 CUSTOMER_ORDER_ITEM_TAX }o--|| ORDER_ITEM : snapshots
 TAX_RULE ||--o{ CUSTOMER_ORDER_ITEM_TAX : basis
 CUSTOMER_ORDER ||--o{ SHIPMENT : fulfills
 VARIANT ||--o{ ORDER_ITEM : references
```
Additional entities: session, address, category, brand, media, cart/cart_item, reservation, inventory_transaction, promotion/redemption, refund, return, cms_section, notification, audit_event, outbox_event. Guest orders may have no user ID. Guest cart identified by opaque token.
## Conceptual tax and invoice design (FR-13/14; Days 86–105)
Educational simulated GST-style calculations only, not statutory compliance. Candidate entities and relationships (not a migration specification):
- TAX_RULE: configurable synthetic rate, applicability and effective dates/version. Exact scope, rounding mode and per-line vs order aggregation remain open D-07.
- CUSTOMER_ORDER_ITEM_TAX: tax snapshot associated with a purchased item, taxable base after allocated discount, applicable rate/rule version and computed amount in integer minor units or fixed precision. If order-level rounding is chosen, document deterministic allocation/remainder behavior.
- CUSTOMER_ORDER records currency, subtotal, discount, simulated delivery charge, tax total and grand total snapshots. Specify which charges are taxable as part of the approved educational policy.
- INVOICE: one original educational invoice per eligible order (unique invoice identifier and order association), immutable issued snapshot of item quantities/prices, allocated discounts, tax bases/rates/amounts, currency, totals and issue timestamp. Invoice updates or refund/correction records should not rewrite the original; detailed lifecycle deferred.
- Money consistency: use exact arithmetic, avoid floating point, and reconcile sum of components and tax breakdown with stored order and invoice totals. Replayed event must not create an additional original invoice. Future rate changes must not alter historical snapshots.

## Integrity rules
Unique SKU and order number; unique warehouse+variant stock; nonnegative quantities; foreign keys; immutable order item price snapshots; unique provider event ID and idempotency key in appropriate scope. Store timestamps in UTC. Separate order/payment/shipment/return states. Exact columns, indexes and isolation decisions deferred to module tickets; no migrations created today.
