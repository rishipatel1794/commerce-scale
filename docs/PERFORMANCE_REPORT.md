# Performance Report

**Revision:** 0.2 | **Status:** Learning-plan revision; implementation unverified | **Planning day:** 1

No benchmark has been executed. Complete one sheet per hypothesis. Never report invented numbers, assumed improvement or production capacity. Use synthetic data and local resources only.

## Experiment sheet (copy per attempt)
- ID / actual date / ticket / commit:
- Question / shop problem:
- Hypothesis (before running):
- Setup: hardware/OS, actual CPU/RAM/disk availability, versions verified from current official docs, service profiles, DB size/seed, workload, concurrency, duration, warm-up, repetitions:
- Control variables (same dataset, requests, test duration, config except one change):
- Baseline evidence / logs:
- One change (why chosen):
- Stop conditions and reset:
- Result evidence:
- Conclusion (supports/refutes/inconclusive; limitations):
- Next experiment / lesson / owner confirmation:

| Metric | Baseline | After one change | Difference |
|---|---|---|---|
| VUs / duration | | | |
| Requests/s | | | |
| P50 latency | | | |
| P95 latency | | | |
| P99 latency | | | |
| Error rate | | | |
| CPU / RAM peak | | | |
| Disk / DB connections | | | |
| Relevant cache/queue/plan metric | | | |

First a single-user smoke test, then 10, 25, 50, 100, 250, 500 and 1,000 VUs only when measurements justify progression; higher levels optional. Stop before saturation makes laptop unusable, if errors/latency worsen unexpectedly or memory/disk headroom becomes unsafe. Confirm available resources before each run; exact stop thresholds are agreed for each workload. Use repeat trials and disclose noise, particularly shared load generator/app hardware. Keep raw redacted evidence and compare the same workload; no claim of real production HA or million-user scale.
