# Risk Register

**Revision:** 0.2 | **Status:** Learning-plan revision; implementation unverified | **Planning day:** 1

| Risk | Impact | Mitigation |
|---|---|---|
| Scope exceeds solo capacity | High | MVP first, defer extensions |
| Laptop resource exhaustion | High | Profiles, limits, progressive tests, measure before startup |
| AI dependence | High | Independent core implementation, hint ladder, evidence-based teach-back |
| Subscription changes | Medium | Git docs as source of truth, local alternatives |
| Payment/stock inconsistency | High | Transactions, idempotency, failure tests |
| Security flaws | High | Threat model, backend RBAC, negative tests |
| iOS build limitations | Medium | Expo device testing where available; no publishing mandate |
| Dependency licensing/cost | Medium | Verify versions/licenses/terms before adoption |
| Unsafe learning experiments | High | Disposable local fixtures, known reset, synthetic data, stop on unsafe resource use; never commit deliberate bugs |
| Data loss | High | Backup and restore drills; no destructive cleanup without approval |
Owner reviews risks each sprint.
