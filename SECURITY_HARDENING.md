# Security Hardening and Operational Runbook

This document describes security controls implemented in the repository and the operator actions required before a production release. It is not an independent security certification or penetration-test report.

## Authentication and credentials

- User passwords are hashed with PBKDF2-SHA-256 and a per-password random salt.
- Session tokens are generated with the Web Crypto API and stored server-side in D1.
- Password setup links use random tokens; only a SHA-256 hash is stored in D1. Links expire and are single-use.
- Production bootstrap requires `BOOTSTRAP_ADMIN_EMAIL` and `BOOTSTRAP_ADMIN_PASSWORD` when the user table is empty. Remove bootstrap secrets after the first administrator has been created and has changed the initial password.
- Demo accounts require `DEMO_ACCOUNT_PASSWORD` in the environment. The application no longer embeds a shared staff password in source code. Use a unique value per demo environment and never reuse a production credential.
- `.dev.vars` is local-only and must never be committed. Commit `.dev.vars.example` only; it contains placeholders.

## Credential-rotation migration

The appended security migration marks the previously provisioned, non-demo staff accounts for mandatory password rotation, deletes their existing sessions, invalidates outstanding setup links, and revokes API keys acting as those accounts. It does **not** set, overwrite, or disclose a password.

After deploying this migration to an authorized environment:

1. Each affected user signs in with their current credential and is required to set a new password before any other authenticated API operation is allowed.
2. If a user cannot sign in, an authorized account manager should create a one-time reset link from the account administration workflow and deliver it through an approved private channel.
3. Verify that each affected account has completed rotation. Do not send setup links to shared channels or record their token values in tickets or logs.
4. Recreate any required API keys only after the account owner has rotated the password and an administrator has reviewed the key scopes.
5. If the administrator account cannot authenticate, use the organization's approved Cloudflare/account recovery process. Do not run ad-hoc SQL password updates against production.

The migration targets the legacy staff IDs already identified in the source history and only affects active, non-demo accounts. Review this target list against the production account roster before deployment.

## Mandatory password-change enforcement

`server.js` enforces `must_change_password` on the server. While the flag is set, only session restoration (`GET /api/bootstrap`), logout (`DELETE /api/session`), password change (`POST /api/account/password`), and one-time password setup-link endpoints are allowed. The SPA redirect is a usability layer, not the security boundary.

## Login rate limiting

Login attempts are reserved using one D1 UPSERT with `RETURNING`, keyed by normalized account identifier and Cloudflare client IP. The update is atomic, so concurrent requests cannot all pass a separate read-before-increment check. Five attempts are allowed in a 15-minute window; subsequent attempts are temporarily blocked. A successful login clears the counter.

## Database migrations

- Migrations are append-only and run in order.
- Each migration statement and its schema-version update execute in one D1 batch. A failed migration stops startup and does not advance the version.
- The migration promise is shared within a Worker isolate; the completion flag is set only after schema migrations, critical schema checks, and post-migration initialization succeed.
- Startup validates the presence of core authentication/session/rate-limit tables and columns. A mismatch fails closed for operator investigation instead of silently claiming the database is current.
- Do not edit or reorder historical migration entries. Append a new migration for future schema changes.

## Historical repository exposure and personal data

Removing a credential from the current source tree does not remove it from earlier Git commits, clones, forks, caches or downloaded archives. Rotate any credential that was ever committed before attempting history cleanup. If the repository owner approves, use a coordinated history-rewrite process (for example, `git filter-repo`) and force-push the rewritten refs; notify collaborators to re-clone. History rewriting is not a substitute for credential rotation.

The legacy migration history also contains organization-specific staff identifiers and personal data used by historical data migrations. Those entries have been preserved in this working copy to avoid silently changing append-only production migration behavior. Before publishing a sanitized public portfolio, obtain authorization for that historical data or create a separate public baseline with synthetic identities and a clean migration history. Do not simply edit already-deployed migration entries in the production branch.

## Cloudflare configuration and secrets

- The committed `wrangler.toml` contains generic local-development placeholders, not account-specific IDs.
- Replace D1 and KV identifiers with resources owned by the deploying account before deployment. Keep personal/company-specific Wrangler configuration in an ignored local file.
- Store `CRON_SECRET`, AI provider keys, VAPID private key, and bootstrap credentials as environment secrets. Never put them in source files, screenshots, README content, or CI logs.
- Use separate resources and secrets for local, staging, and production environments.

## Pre-deployment checklist

- [ ] Confirm the legacy account-ID target list against the authorized production roster.
- [ ] Back up the production D1 database and confirm a tested restore procedure.
- [ ] Confirm an administrator can authenticate before credential rotation begins.
- [ ] Configure unique production secrets outside Git.
- [ ] Review the migration plan and expected sign-out/forced-rotation impact with system owners.
- [ ] Deploy to staging first and test password rotation, reset links, logout, and rate limiting.
- [ ] Verify all affected users have rotated credentials after production rollout.
- [ ] Review Cloudflare logs for migration failures; never log passwords or setup tokens.
- [ ] Perform authenticated end-to-end tests and an independent security assessment before claiming production assurance.

## Known limitations

- Browser session tokens are held in `localStorage`; this increases exposure if an XSS vulnerability is introduced. A future architecture review should evaluate HttpOnly, Secure, SameSite cookies and CSRF controls.
- Not all business relationships are enforced by database foreign keys; server-side ownership and workspace validation remains important.
- The automated tests in this repository are targeted regression tests, not a substitute for Cloudflare D1 integration tests, authenticated browser E2E tests, or a penetration test.
