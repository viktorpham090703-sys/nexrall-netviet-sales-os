# Changelog

## Unreleased — 2026-12-10

### Security
- Removed hardcoded initial staff passwords and the production migration that overwrote staff password hashes with a shared value.
- Added a credential-rotation migration for identified non-demo staff accounts; it requires password changes without assigning a password in source code.
- Enforced mandatory password changes at the API boundary.
- Reworked login attempt accounting into a single atomic D1 UPSERT.
- Made database migrations fail fast and update schema versions transactionally with each migration.

### Developer experience
- Added `.dev.vars.example` with placeholders only and required per-environment demo credentials.
- Added syntax-check and Node.js test scripts, targeted regression tests, CI workflow and architecture/security documentation.
- Replaced account-specific Wrangler identifiers with generic local-development placeholders.
