# Contributing

## Development setup

1. Use Node.js 20 or newer.
2. Run `npm ci`.
3. Copy `.dev.vars.example` to `.dev.vars` and configure a unique local demo password.
4. Run `npm run dev`.

## Before submitting changes

Run:

```bash
npm run check
npm test
npm run build
```

## Database changes

- Never edit, reorder or delete an existing entry in `MIGRATIONS`.
- Append a new migration to the end of the list.
- Keep each migration statement compatible with the D1 batch migration runner.
- Add tests for behavior changes and update `SECURITY_HARDENING.md` or `ARCHITECTURE.md` when operational behavior changes.
- Do not test destructive migrations against production data. Use a local or staging D1 database and a verified backup.

## Secrets and data

- Never commit `.dev.vars`, `.env*`, personal Wrangler configuration, credentials, setup-link tokens or production data.
- Use synthetic data in tests, screenshots and issue reports.
- Do not include customer, employee or partner personal information in examples.
