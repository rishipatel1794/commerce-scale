# Twelve Experiments Worth Showing Off

This is where the project becomes yours. For each one, write a guess **before** you run it. Being wrong is where the learning is.

| # | Experiment | Sprint | What you will understand |
|---|---|---|---|
| 1 | **Last Headphones:** 50 buyers, one item. First write the unsafe version and watch it fail | 5 | Race conditions |
| 2 | **Lock Race:** compare atomic update, optimistic and pessimistic locking | 5 | Trade-offs |
| 3 | **Deadlock Dance:** two carts lock items in opposite order | 5 | Lock ordering |
| 4 | **Echo Payment:** send one webhook five times, then out of order | 7 | Idempotency |
| 5 | **Closed Browser:** pay, close the tab and still get an order | 7 | Why webhooks matter |
| 6 | **Crash Test:** stop the API between two steps of checkout | 7 | Transactions |
| 7 | **Bring It Back:** delete a disposable test database and restore it | 9 | Recovery |
| 8 | **Slow Query Detective:** load 100,000 products and read EXPLAIN ANALYZE | 10 | Indexes |
| 9 | **Cache Stampede:** expire a popular product during traffic | 10 | Cache protection |
| 10 | **Blocked Kitchen:** run heavy CPU work on the API thread | 10 | The event loop |
| 11 | **Search Goes Dark:** stop Elasticsearch while people search | 11 | Graceful fallback |
| 12 | **Time Machine:** rebuild a report by replaying Kafka events | 12 | Event history |

## One-page lab note
```text
Name:
My guess:
Setup (code version, data size, users):
What happened (numbers):
Why:
What I changed:
Result after the change:
How I would explain it to a friend:
```

Run each measurement at least three times. The load generator shares your laptop, so compare runs with each other. Do not present the numbers as production capacity.

## Make progress visible
- **Demo diary:** one short recording per sprint.
- **Bug museum:** your five most interesting bugs, with cause and fix.
- **Before-and-after wall:** every graph where a change made a measurable difference.
- **Teach-back:** explain one idea aloud in two minutes, with no notes.

## Portfolio stories to collect
1. How I stopped two people buying the last item.
2. How I handled a payment that arrived too late.
3. How I found and fixed a slow query.
4. A tool I decided **not** to use, and why.

These four stories, with evidence, will say more than a long list of technologies.
