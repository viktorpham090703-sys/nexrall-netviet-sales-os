# Run Enterprise Sales OS locally

This repository includes a local Cloudflare Worker wrapper around the application handler, plus scripts for preparing static assets.

## Prerequisites

- Node.js 20 or newer
- npm

## Setup

```bash
npm ci
cp .dev.vars.example .dev.vars
```

Edit `.dev.vars` and set a unique local demo password of at least 12 characters:

```dotenv
APP_MODE=demo
DEMO_ACCOUNT_PASSWORD=replace-with-a-unique-local-demo-password
```

Keep `.dev.vars` private. It is ignored by Git. Do not use a production password or a password shared with a real employee account.

Start the local Worker:

```bash
npm run dev
```

Open <http://localhost:8787>.

## Environment modes

`APP_MODE=demo` explicitly enables synthetic demo data. `DEMO_ACCOUNT_PASSWORD` is required when the app provisions demo accounts. Demo data is kept in the demo workspace.

Any mode other than the exact value `demo`, including a missing value, is treated as `production`. Production bootstrap creates one administrator only when `nv_users` is empty and both `BOOTSTRAP_ADMIN_EMAIL` and `BOOTSTRAP_ADMIN_PASSWORD` are configured. Use secrets, not committed files, for deployed environments. Remove bootstrap secrets after the first administrator has changed the initial password.

For local production-mode smoke tests, use a disposable local D1 database and unique test credentials. Never point a local destructive command at a remote/production database.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Prepare assets and start Wrangler on `localhost:8787`. |
| `npm run assets` | Prepare/sync static assets. |
| `npm run build` | Copy application and PWA assets into `public/`. |
| `npm run check` | Run JavaScript syntax checks. |
| `npm test` | Run Node.js regression tests. |
| `npm run reset-db` | Delete the local Wrangler D1 state so the next run initializes a fresh local database. |
| `npm run clean` | Remove generated `public/` and `.wrangler/` directories. |

`reset-db` and `clean` are destructive to local generated state. Do not run them against any remote database.

## Cloudflare bindings

The committed `wrangler.toml` contains generic placeholder identifiers for D1 and KV. Wrangler local development uses local state under `.wrangler/`. Before deploying to any Cloudflare account, create resources in that account and replace the placeholder D1/KV identifiers and R2 bucket name with the resources you own. Do not commit personal or company-specific Wrangler configuration.

The application expects these bindings:

- `DB`: Cloudflare D1 database
- `SHARED_KV`: Cloudflare KV namespace
- `DOCS`: Cloudflare R2 bucket

The scheduled Worker trigger invokes the application's cron route. Set a unique `CRON_SECRET` in the environment for deployed environments.

## Optional integrations

- Gemini and Claude provider paths require their respective API keys.
- Web Push requires a VAPID key pair and browser permission.
- Tender scanning and PBX call-log workflows are mock/sample paths unless a live provider is separately integrated.

## Repository layout

- `src/`: browser SPA, views, state, API client, localization and PWA integration.
- `server/`: Worker API routes and backend libraries.
- `local/`: Worker entry point and asset preparation scripts.
- `static/`: manifest, service worker and icons.
- `styles/`: application styles.
- `tests/`: Node.js regression tests.

## Troubleshooting

If a migration fails, the Worker now fails closed and reports the migration version. Inspect the error and the local D1 schema before retrying. Do not manually advance `nv_meta.schema_version` to bypass a failed migration.
