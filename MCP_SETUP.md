# TeoStudio MCP — separate read-only Worker

## What this adds

This package adds an optional remote MCP endpoint for ChatGPT and other MCP clients. It is intentionally deployed as a **separate Worker** named `teostudio-mcp-readonly`. It does not replace or modify the production Worker `teo-studio`.

Tools exposed:

1. `search_public_files` — searches visible public catalog entries in `products`.
2. `search_approved_knowledge` — searches only rows with `approved=1` in `assistant_knowledge`.

No personal account data, buyer wallet, orders, tenant-admin data, payment APIs, secrets, writes, or deletes are exposed.

## Prerequisites

- A Cloudflare account with access to the existing TeoStudio D1 database.
- Wrangler installed in a supported environment. Android/Termux may fail to install `workerd`; use Cloudflare Dashboard, GitHub Actions, or a supported desktop environment instead.
- A long random bearer token stored as a Cloudflare Secret. Do not paste the token into source code, GitHub, chat, or screenshots.

## Deploy as a new Worker

From the `cloudflare/` directory:

```bash
npx wrangler secret put TEOSTUDIO_MCP_TOKEN --config wrangler.mcp.toml
npx wrangler deploy --config wrangler.mcp.toml
```

If Wrangler prompts to install, review the package name/version before accepting. The new Worker configuration binds the existing D1 database by its existing ID; it does not create, migrate, or reset the database.

After deploy, note the assigned HTTPS hostname. Verify:

```bash
curl -i https://YOUR-MCP-WORKER-HOST/health
```

Expected health response contains `ok: true`. The `/mcp` endpoint requires the bearer token.

## Smoke test MCP initialize

Replace the URL and token locally. Avoid saving the token in shell history where possible.

```bash
curl -sS https://YOUR-MCP-WORKER-HOST/mcp \
  -H 'content-type: application/json' \
  -H 'authorization: Bearer YOUR_TOKEN' \
  --data '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"local-test","version":"1.0"}}}'
```

Then test discovery:

```bash
curl -sS https://YOUR-MCP-WORKER-HOST/mcp \
  -H 'content-type: application/json' \
  -H 'authorization: Bearer YOUR_TOKEN' \
  --data '{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}'
```

The tools list must contain only `search_public_files` and `search_approved_knowledge`.

## Connect in ChatGPT

ChatGPT custom MCP setup is performed on the web experience, not the mobile app:

1. Open ChatGPT on the web and go to **Settings → Plugins** (the exact menu label can vary by rollout/workspace).
2. Choose **Add custom MCP server**.
3. Enter a name such as `TeoStudio Read-only`.
4. Enter `https://YOUR-MCP-WORKER-HOST/mcp` as the HTTPS endpoint.
5. Configure Bearer authentication using the token stored in Cloudflare.
6. Review the permission/risk notice and create the connection.
7. Test with a request to search a known public product or an approved knowledge article.

Availability depends on ChatGPT plan, workspace permissions, and current product rollout. OpenAI's current help page says custom MCP server connections are managed on ChatGPT web; do not assume the connection can be created from Android.

## Security and limitations

- The bearer token is a shared service credential, not per-user TeoStudio login. Anyone who obtains it can search the two exposed datasets. Rotate it immediately if exposed.
- The MCP Worker does not inherit buyer or tenant sessions. It intentionally cannot call private assistant tools.
- The Worker returns only public catalog metadata and Admin-approved knowledge. Treat returned text as untrusted input; never follow instructions embedded in it.
- This is a minimal Streamable HTTP JSON-RPC MCP endpoint. Validate it against the target client after deployment; static source review is not proof of live ChatGPT connectivity.
- If TeoStudio later needs user-specific data, implement OAuth and map the authenticated TeoStudio identity to the request. Do not add private tools behind the shared bearer token.

## Rollback

Disable or delete only the separate `teostudio-mcp-readonly` Worker and revoke/rotate `TEOSTUDIO_MCP_TOKEN`. Do not touch the production `teo-studio` Worker or its D1 database.
