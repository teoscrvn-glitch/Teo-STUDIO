# TeoStudio — Project source (V60.9 baseline)

This README replaces the stale V58.11/V58.10/V58.4 headings that remained in the previous archive.

## Version baseline

- **Source archive baseline:** V60.9.
- **Latest version evidence in this archive:** `CHANGELOG_V60.9.md`, `MERGE_NOTES_V60.9.md`, and `TEST_REPORT_V60.9.md`.
- **Production Worker configuration:** `cloudflare/wrangler.toml` (`name = "teo-studio"`).
- **Frontend assets:** `frontend/`.
- **Main Worker:** `cloudflare/worker.js`.
- **D1 binding:** `DB`; database name `teo-studio`.
- **Build validation:** `bash scripts/check-build.sh`.

Version labels are based on the newest release artifacts present in this source archive. They do not prove which commit or build is currently deployed to Cloudflare Production.

## Architecture

TeoStudio is a Cloudflare Workers application with static frontend assets, a Worker API/backend, and a D1 database. The main Worker owns authentication, account/tenant access, catalog, AI assistant, wallet, seller/admin workflows, payment integrations, notifications, and other application routes.

The current Téo AI backend already has authenticated chat/agent routes and bounded tool calling. Its available tools are assembled according to the active session and permission context. Personal wallet/order/Studio lookups require the authenticated buyer and explicit AI-personalization opt-in. Tenant overview is scoped to the authenticated tenant administrator. Do not bypass these checks or expose private tools through a global MCP credential.

## AI and MCP

- Existing in-site assistant: `/api/assistant/chat` and `/api/assistant/agent` (verify route behavior in `cloudflare/worker.js` before changing).
- Existing AI provider configuration: `AI_API_URL` and `AI_MODEL` in `cloudflare/wrangler.toml`; `AI_API_KEY` remains a Cloudflare Secret.
- Optional web search uses a separate secret configured in the Cloudflare dashboard.
- **New optional MCP adapter:** `cloudflare/mcp-worker.js`, configured by `cloudflare/wrangler.mcp.toml`. It is a separate Worker and exposes only:
  - `search_public_files`
  - `search_approved_knowledge`
- The MCP adapter is read-only. It does not expose buyer records, wallets, purchases, Studio admin data, payment actions, secrets, writes, or deletes.
- MCP deployment is optional and separate from the production site. Follow `MCP_SETUP.md`.

## Production safety rules

1. Do not rename or replace the production Worker `teo-studio`.
2. Do not change the existing D1 database ID, delete/recreate the database, or run destructive migrations.
3. Preserve Cloudflare dashboard Variables, Secrets, and Bindings. Never commit secret values.
4. Keep `ADMIN_KEY`, `AI_API_KEY`, payment credentials, SMTP credentials, Telegram tokens, Turnstile secrets, and encryption keys in Cloudflare Secrets only.
5. Test on a Preview/staging Worker and a separate test database before production deployment.
6. Back up D1 before any production migration.
7. Do not infer that a successful static build proves payment callbacks, auth/session ownership, email delivery, or production D1 behavior.

## Repository guide

- `CHANGELOG_V*.md`: release-level change history.
- `DEPLOY_*.md`: deployment instructions for individual releases.
- `TEST_REPORT_*.md`: checks actually reported for each release.
- `cloudflare/`: Worker source and Wrangler configurations.
- `frontend/`: browser application and static assets.
- `scripts/`: build, parity, reference, and source checks.

For the latest source-specific details, read `CHANGELOG_V60.9.md`, `MERGE_NOTES_V60.9.md`, and `TEST_REPORT_V60.9.md`. Older version documents remain historical records; they are not the current release overview.


## V61.0 merged package

See `RELEASE_V61.0_MERGED.md` for the exact composition. V61.0 frontend files are already overlaid into this source tree. Two optional MCP Workers are kept separate from production: the TeoStudio read-only data adapter (`cloudflare/mcp-worker.js`) and the Cloudflare Workers manager (`cloudflare/mcp-manager/worker.js`).
