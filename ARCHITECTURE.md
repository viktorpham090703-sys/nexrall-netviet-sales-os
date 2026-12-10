# Architecture Overview

## System context

Enterprise Sales OS is a full-stack B2B sales operations application delivered as a Progressive Web Application.

```text
Browser / PWA
    | HTTPS + REST
    v
Cloudflare Worker (server.js)
    |-- Authentication and session resolution
    |-- Feature/action authorization
    |-- Domain route handlers
    |-- Input, workspace and ownership validation
    |
    +--> Cloudflare D1 (relational operational data)
    +--> Cloudflare KV (shared configuration/cache binding)
    +--> Cloudflare R2 (documents and attachments)
    +--> Cron Trigger (scheduled automation)
    +--> Optional Gemini / Claude providers
```

## Frontend

- `src/` contains the browser application, views, state management, API client, localization, charts and PWA integration.
- `styles/` contains the responsive design system.
- `static/` contains the web manifest, service worker and static icons.
- The frontend calls the backend through `/api/*` REST endpoints.

## Backend

- `server.js` initializes the database, resolves the current session, enforces mandatory password rotation and dispatches requests to domain routers.
- `server/routes/` groups API handlers by business domain: core, CRM, deals, work, documents, plans, system and integrations.
- `server/lib/` contains authentication, database migrations, validation, permissions, KPI logic, rate limiting, AI and push helpers.
- `local/entry.js` adapts the application handler to the Cloudflare Worker module interface.
- `local/sync-assets.mjs` prepares static assets for local development/build.

## Data and workspace model

Cloudflare D1 stores operational entities such as users, customers, contacts, leads, deals, quotes, contracts, tasks, activities, reports, commissions, training progress, sessions, audit records and settings. Workspace separation distinguishes demo data from non-demo operational data. Server-side scope and ownership checks must be maintained when adding routes.

## Request lifecycle

1. Run ordered database migrations and verify critical schema objects.
2. Resolve the bearer session token to an active user.
3. If mandatory password rotation is pending, allow only the minimal password/bootstrap/logout routes.
4. Process API-key gateway requests where applicable.
5. Enforce feature/action permissions.
6. Dispatch to the domain route and apply route-level authorization, validation and workspace scoping.
7. Persist supported audit events and return JSON responses.

## External integrations

Gemini and Claude provider paths are optional and require environment credentials. Tender scanning and PBX call-log workflows are mock/sample integrations unless a live provider is separately configured. Web Push requires VAPID keys and browser permission. Do not describe mock paths as live integrations.
