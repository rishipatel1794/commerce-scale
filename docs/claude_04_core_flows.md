# The Tricky Parts, Designed

These flows separate a serious shop from a tutorial. Build them slowly and test them hard.

> The SQL here was run once against an in-memory PostgreSQL (PGlite) for the simple cases. It has **not** been tested with simultaneous buyers. That experiment is yours, in Sprint 05.

## From cart to paid order
```mermaid
sequenceDiagram
  actor B as Buyer
  participant A as API
  participant D as PostgreSQL
  participant P as Mock payment
  B->>A: Checkout + idempotency key
  A->>D: Recheck price, reserve stock, create order
  A-->>B: Order is waiting for payment
  B->>P: Pay
  P->>A: Signed webhook
  A->>D: Save event, mark paid, use reservation
  A-->>P: 200 OK
  B->>A: What is my order status?
  A-->>B: Confirmed
```

Never call the payment provider while a database transaction is open. A slow provider would keep your locks waiting.

## Stock: the minimum tables
```sql
CREATE TABLE variant (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  sku text NOT NULL UNIQUE,
  price_paise bigint NOT NULL CHECK (price_paise >= 0)
);
CREATE TABLE stock (
  warehouse_id bigint NOT NULL,
  variant_id bigint NOT NULL REFERENCES variant(id),
  on_hand int NOT NULL CHECK (on_hand >= 0),
  reserved int NOT NULL DEFAULT 0,
  PRIMARY KEY (warehouse_id, variant_id),
  CHECK (reserved BETWEEN 0 AND on_hand)
);
CREATE TABLE reservation (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_id bigint NOT NULL,
  warehouse_id bigint NOT NULL,
  variant_id bigint NOT NULL,
  qty int NOT NULL CHECK (qty > 0),
  status text NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'consumed', 'released')),
  expires_at timestamptz NOT NULL,
  FOREIGN KEY (warehouse_id, variant_id) REFERENCES stock
);
CREATE INDEX reservation_expiry ON reservation (expires_at)
  WHERE status = 'active';
CREATE TABLE payment_event (
  provider text NOT NULL,
  event_id text NOT NULL,
  received_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (provider, event_id)
);
```

**Available stock is always on_hand minus reserved.** Calculate it; do not store it a third time.

### Reserve stock safely
```sql
UPDATE stock SET reserved = reserved + $1
WHERE warehouse_id = $2 AND variant_id = $3
  AND on_hand - reserved >= $1
RETURNING on_hand - reserved AS left_over;
```

If one row returns, the reservation worked. If none returns, answer 409 "not enough stock". The check and the change are one statement, so two buyers cannot both pass the check.

For a cart with several products, update stock in the same variant order every time. This reduces deadlocks. Insert the reservation rows in the same transaction as the stock updates.

### Release stock only once
```sql
WITH freed AS (
  UPDATE reservation SET status = 'released'
  WHERE id = $1 AND status = 'active'
  RETURNING warehouse_id, variant_id, qty
)
UPDATE stock s SET reserved = s.reserved - f.qty
FROM freed f
WHERE s.warehouse_id = f.warehouse_id AND s.variant_id = f.variant_id;
```

If the expiry worker runs twice, the second run changes nothing.

## Payment webhooks
Verify the signature using the **raw** request body. Then do all of this in one transaction:

1. Record the event. If it already exists, stop and return 200.
2. Lock the payment row and check that the change is allowed.
3. Update the payment, order and stock.
4. Commit, and only then return 200.

```sql
INSERT INTO payment_event (provider, event_id)
VALUES ($1, $2)
ON CONFLICT DO NOTHING
RETURNING event_id;
```

**An event ID alone is not enough.** Razorpay documents at-least-once delivery and does not guarantee order. Its documentation also says a manual retry gets a new event ID. Step 2 is what protects you: a payment that is already captured cannot be captured again.

## Four separate state machines

| Record | Main path | Other endings |
|---|---|---|
| Order | pending → confirmed → completed | cancelled |
| Payment | created → pending → captured | failed, then a new attempt |
| Shipment | preparing → shipped → delivered | delivery failed, returned to sender |
| Refund | requested → processing → succeeded | failed, then retried |

Do not create one giant status. "Paid, half shipped and one item refunded" is a normal order. Keep allowed changes in one function per record, and save a history row each time.

## The case most tutorials miss
A buyer starts to pay. The reservation expires. Someone else buys the item. Then the first payment succeeds.

```mermaid
flowchart LR
  A[Payment captured] --> B{Reservation still active?}
  B -- Yes --> C[Use it and confirm order]
  B -- No --> D{Can we reserve again?}
  D -- Yes --> C
  D -- No --> E[Cancel order]
  E --> F[Refund automatically]
  F --> G[Tell the buyer clearly]
```

Never throw this payment event away. The money moved, so your system must answer for it.

## Money rules
- Store paise as integers. ₹1,180.00 is 118000.
- For a tax-inclusive price, tax = round(total × rate ÷ (100 + rate)). For 118000 at 18%, tax is 18000 and the base price is 100000.
- Split a discount across items, then give leftover paise in a fixed order. ₹100 split equally across three items becomes 3334 + 3333 + 3333.
- Save the final price, discount, tax rate and tax on each order item. A refund uses the saved values, not today's price.
- Keep tax rates as data with start dates. Check the current GST rules before using real rates; this example is only arithmetic.

## Promotions: start small
Version 1 needs just three things: percentage off, amount off and free shipping. Use only one coupon per order.

Give each rule conditions, a reward, a priority, dates and usage limits. Put the calculation in one pure function: cart and rules go in; discount and explanation come out. That makes it easy to test. Add BOGO and stacking after v1.0.

## Tests I would insist on

| Test | Expected result |
|---|---|
| 50 simultaneous buyers, 1 item | 1 success, 49 clear refusals, stock never negative |
| Same checkout key, sent twice | Same order returned |
| Same key, different cart | 409 conflict |
| Same webhook, sent 5 times | One payment, one stock change |
| Success arrives before pending | Payment stays captured |
| Payment succeeds after expiry | New reservation, or automatic refund |
| Browser sends a price of ₹1 | Server ignores it |
| Customer opens another customer's order | 404, with no information leaked |
| Refunds exceed the amount paid | Refused |
| Expiry worker runs twice | Stock released once |
