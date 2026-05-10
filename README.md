# MTP Platform

Base service for [mtpark.ai](https://mtpark.ai). One Next.js app, deployed on Vercel, backed by Neon Postgres.

> **Stack picks (approved on MTP-3):** Next.js 15 (App Router) · TypeScript strict · Drizzle ORM · Neon Postgres · Clerk auth · Sentry errors · Axiom logs · Biome · Vitest · GitHub Actions · pnpm.

## Run locally

```bash
pnpm install
cp .env.example .env.local   # fill in values; the app degrades gracefully if any are missing
pnpm db:generate             # if you changed src/db/schema.ts
pnpm db:migrate              # apply migrations to the DATABASE_URL
pnpm dev                     # http://localhost:3000
```

Then hit:

- `/` — hello world page with feature flags
- `/api/health` — DB ping + structured log
- `/api/debug/log` — emits a structured log line to Axiom
- `/api/debug/error` — throws on purpose; verifies Sentry capture

## Feature flags

`src/env.ts` validates `process.env` with zod and exports a `features` object. Routes degrade gracefully when an integration is not configured:

| Flag | Set when | Behaviour when off |
| --- | --- | --- |
| `db` | `DATABASE_URL` set | `/api/health` reports `db: { ok: false, reason: "DATABASE_URL not set" }` |
| `auth` | both Clerk keys set | `middleware.ts` short-circuits to passthrough; no auth wall |
| `errors` | `SENTRY_DSN` or `NEXT_PUBLIC_SENTRY_DSN` set | Sentry is not initialised; errors still hit stderr |
| `logs` | `AXIOM_TOKEN` set | Logs go to stdout only |

## Deploy

Production target is **Vercel**, push-to-`main` deploys. PRs get preview URLs automatically.

1. Push the repo to GitHub (`gh repo create` or via the UI).
2. In Vercel: **Add new project → Import GitHub repo → mtp-platform**. Default Next.js settings work.
3. Set env vars in **Vercel → Project → Settings → Environment Variables** (one set for `Production`, copy to `Preview` and `Development`):

   - `DATABASE_URL` — Neon connection string
   - `CLERK_SECRET_KEY`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `SENTRY_DSN`, `NEXT_PUBLIC_SENTRY_DSN`
   - `AXIOM_TOKEN`, `AXIOM_DATASET=mtp-platform`, optional `AXIOM_ORG_ID`

4. Attach domain `mtpark.ai` in **Vercel → Project → Settings → Domains**.
5. Push to `main`. CI runs lint + typecheck + tests + build; Vercel deploys on green.

### Provisioning the managed services (one-time)

| Service | Where | What we need |
| --- | --- | --- |
| Neon Postgres | <https://console.neon.tech/> | New project `mtp-platform`. Copy pooled connection string. Free tier is fine. |
| Clerk | <https://dashboard.clerk.com/> | New app `mtp-platform`. Copy publishable + secret key. Free tier is fine up to 10k MAU. |
| Sentry | <https://sentry.io/> | New project `mtp-platform` (Next.js). Copy the DSN. Free tier covers 5k events/mo. |
| Axiom | <https://app.axiom.co/> | New dataset `mtp-platform`. Create an ingest token. Free up to 500 GB/mo. |
| Vercel | <https://vercel.com/new> | Import the GitHub repo, paste env vars, attach `mtpark.ai`. Hobby tier is free. |

## Repo layout

```
src/
  app/                  Next.js App Router routes (UI + API)
  db/                   Drizzle client + schema (pings table)
  lib/log.ts            Structured logger → stdout + Axiom
  env.ts                zod-validated env + features map
  middleware.ts         Clerk middleware (no-op when auth disabled)
  instrumentation.ts    Sentry init for server runtimes
tests/                  Vitest suites
.github/workflows/ci.yml CI: lint, typecheck, vitest, next build
drizzle.config.ts       Drizzle Kit migration config
```

## Day-to-day

- New tests go in `tests/`. Run `pnpm test` or `pnpm test:watch`.
- New columns/tables: edit `src/db/schema.ts`, then `pnpm db:generate` (commit the SQL under `drizzle/`) and `pnpm db:migrate` against the target DB.
- Lint/format: `pnpm lint` (Biome). Auto-fix with `pnpm format`.
- Secrets never get committed. Local secrets live in `.env.local`. Production secrets live in Vercel env vars.
