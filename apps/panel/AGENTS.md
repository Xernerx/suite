<!-- @format -->

# Xernerx Panel — Agent Guidelines (`apps/panel/AGENTS.md`)

`apps/panel` (`panel.xernerx.com`, port `4014`) is the native **Xernerx Suite Multi-Server Hosting Control Plane**, deployed on Vercel so it stays online 24/7 independently of VPS uptime.

## Architectural Rules

1. **Outgoing Server Connections:** Each VPS runs the standalone Wings Docker WebSocket daemon (`github.com/Xernerx/hosting`, default port `8090`). `api.xernerx.com/secure/panel/*` manages server records, projects, services, and SSH keys in MongoDB, and mints 60-second HMAC-SHA256 WebSocket tickets (`POST /secure/panel/nodes/[id]` `{ action: 'ticket' }`) for direct browser-to-daemon live metrics, file editing, container logs, and interactive terminals.
2. **Strict Suite Invariants:** Follow root [`AGENTS.md`](../../AGENTS.md) and [`DESIGN.md`](../../DESIGN.md):
    - Only `@xernerx/ui` primitives (never raw form controls or native `alert()`/`confirm()`/`prompt()`).
    - Localize every user-facing string via `useDictionary()` (`t('panel.*')` in `packages/lib/src/dictionaries/en-GB.json`).
    - Keep every component under 500 lines inside `src/components/`.
    - Only the 3 allowed local API routes (`/api/auth/[...nextauth]`, `/api/changelog`, `/api/version`) live inside `src/app/api/`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
