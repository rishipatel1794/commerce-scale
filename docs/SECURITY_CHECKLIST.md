# Security Checklist

**Version:** 0.1 | **Status:** Draft for owner approval | **Day:** 1

## Initial threat model
Assets: accounts, sessions, customer PII, order/stock data, payment events, admin controls. Trust boundaries: browser/mobile → API → database/workers; external/mock webhooks → API. Threats: credential abuse, IDOR, privilege escalation, injection, XSS/CSRF, SSRF, unsafe uploads, replay, overselling, secret leakage.
## Controls to verify
- [ ] Password hashing and token rotation/revocation
- [ ] Server-side RBAC and ownership
- [ ] Validation, parameterized queries, rate limits
- [ ] Secure cookie/CORS/CSRF policy as applicable
- [ ] Webhook signature and idempotency
- [ ] Upload limits and file validation
- [ ] Secret handling, redacted logs, dependency checks
- [ ] Authorized local security tests
No controls have been verified yet.
