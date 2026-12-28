# TeoStudio V61.0 — merged release

## Release composition
- Base: TeoStudio V60.9 full source archive.
- Frontend: V61.0 patch files applied at their exact `frontend/...` paths.
- Existing TeoStudio read-only MCP adapter retained: `cloudflare/mcp-worker.js` + `cloudflare/wrangler.mcp.toml`.
- Optional Cloudflare Workers manager MCP added separately: `cloudflare/mcp-manager/`.

## Two different MCP services — do not confuse them
1. **TeoStudio Read-only MCP** (`teostudio-mcp-readonly`): queries public TeoStudio catalog and Admin-approved knowledge through the existing D1 binding. It is not a Cloudflare account manager.
2. **Cloudflare Workers Manager MCP** (`teostudio-cloudflare-mcp`): uses a narrowly scoped Cloudflare API token to inventory Workers and create/update only `teo-lab-*` Workers. It does not access TeoStudio D1/R2/Pages/DNS and has no delete tool.

Both are optional, separately deployed Workers. Neither replaces the production Worker `teo-studio`.
