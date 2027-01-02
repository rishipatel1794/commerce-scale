# Contributing

**Revision:** 0.2 | **Status:** Learning-plan revision; implementation unverified | **Planning day:** 1

One primary ticket at a time. Branch from main: feat/COM-xxx-description, fix/COM-xxx-description or docs/COM-xxx-description. Conventional commits. Use PR for self-review and mentor feedback; do not claim independent reviewer approval. Definition of Done: acceptance criteria, code review evidence, applicable automated/manual tests, security checks, docs updated, no unresolved critical defects, owner verification and explicit confirmation; link the daily prediction, safe-break/fix evidence, teach-back, highest assistance used and next review date. Skill mastery requires its own evidence in LEARNING_LOG.md; ticket Done does not imply Built alone. Never commit deliberate bugs, test credentials or unredacted logs. No paid tools mandatory. GitHub Issues/Projects optional free workflow; local Markdown fallback. Never commit secrets.

## API and verification workflow
- Maintain the version-controlled Postman collection and a secret-free local environment in `postman/`. Add or update Postman requests for every new or modified API, with assertions for relevant success and failure behavior. Follow the existing API contracts; do not invent endpoints or expected responses.
- Put reusable Windows batch scripts in `scripts/`. Run `scripts/verify.bat` for formatting checks, type checking, linting, tests and build. Use `scripts/verify.bat --fix` to format automatically before those checks.
- Verification automation must fail fast and return a non-zero exit code when a step fails. Never commit secrets or introduce paid dependencies.
