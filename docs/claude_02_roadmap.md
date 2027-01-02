# A Roadmap You Can Actually Finish

Thirteen sprints. Each ends with something you can **show**, not just something you studied. Sprint 13 is slightly short, to finish on Day 180.

## The rules
1. Every sprint ends with a two-minute demo recording.
2. Keep the last two days of each sprint free for catching up. If nothing is late, rest or explore.
3. A missed day moves the calendar. It does not create double work tomorrow.
4. If a sprint is late, cut features. Do not cut tests for money, stock or permissions.

## The journey

| Sprint | Days | Build | Demo at the end |
|---|---|---|---|
| 1 | 1–14 | Walking skeleton | Buy one seeded product with a mock payment |
| 2 | 15–28 | Real catalog and basic admin | Add a product with variants and photos; see it in the shop |
| 3 | 29–42 | Accounts, sessions, roles, audit log | A customer is refused by the admin API |
| 4 | 43–56 | Storefront, filters, PostgreSQL search, SEO, editable banners | Find a product despite a typo |
| 5 | 57–70 | Warehouses, reservations, concurrency | 50 buyers, 1 item, exactly 1 success |
| 6 | 71–84 | Guest cart merge, coupons, tax | One cart, a clear price breakdown |
| 7 | 85–98 | Checkout, payment events, order states | Send the same webhook twice; one order is paid |
| 8 | 99–112 | Cancel, refund, return, mock shipping, invoice, email | Full purchase-to-refund story. **Tag v1.0** |
| 9 | 113–126 | Images, Nginx, metrics, traces, backups, load baseline | Restore a backup and show the dashboard |
| 10 | 127–140 | Query tuning, Redis, BullMQ, two API instances | Before-and-after graph for one real bottleneck |
| 11 | 141–154 | Outbox and Elasticsearch | Stop Elasticsearch; the shop still searches |
| 12 | 155–168 | Kafka week, then Kubernetes week | Replay events safely; roll back a bad release |
| 13 | 169–180 | Security tests, incident drills, portfolio | Explain the whole system in 15 minutes |

> **Day 112 is the real finish line.** Everything after v1.0 is advanced engineering on top of a shop that already works. If life gets busy, stopping there still gives you a strong portfolio project.

## Three lists

### Must have for v1.0
Catalog, search, accounts, roles, cart, one coupon type, stock reservation, checkout, mock payment, orders, refund, one return flow, basic admin, automated tests and a clear README.

### After v1.0
Redis, queues, Elasticsearch, Kafka, Kubernetes, full observability, a richer promotion engine and MFA for staff.

### Not in these 180 days
Marketplace, native mobile, gift cards, loyalty, referrals, A/B testing, multi-currency, a drag-and-drop page builder and personalised recommendations. Keep them in the backlog, without guilt.

## How to choose when time is short
Ask three questions about any feature:

1. Does it teach something new?
2. Can I demonstrate it?
3. Would I enjoy explaining it in an interview?

Two or more yes answers: build it. Otherwise: leave it in the backlog.
