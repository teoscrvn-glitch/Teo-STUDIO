# TeoStudio Cloudflare MCP (isolated Workers manager)

A remote MCP endpoint for ChatGPT to inspect and deploy **new isolated Cloudflare Workers**. It does not delete resources, edit Pages, access D1/R2, change DNS, or modify Workers outside the `teo-lab-*` namespace.

## Tools
- `cloudflare_list_workers` — list account Workers (read-only inventory).
- `cloudflare_get_worker` — inspect settings for a `teo-lab-*` Worker.
- `cloudflare_list_deployments` — list deployments for a `teo-lab-*` Worker.
- `cloudflare_create_worker` — create a new `teo-lab-*` Worker; refuses to overwrite an existing one.
- `cloudflare_deploy_worker` — update an existing `teo-lab-*` Worker; requires `confirm=true`.

## Secrets and configuration
Set these as Worker secrets/variables in Cloudflare Dashboard:
- `CF_ACCOUNT_ID` — account ID (ordinary variable).
- `CF_API_TOKEN` — API token secret, with only **Workers Scripts Read** and **Workers Scripts Write** on the intended account.
- `MCP_ACCESS_TOKEN` — a separate long random bearer secret used by the MCP client.

Do not use a Global API Key. Never commit tokens into Git or paste them into ChatGPT messages.

## Deploy
1. In Cloudflare Dashboard, open **Workers & Pages → Create → Worker** and create `teostudio-cloudflare-mcp`.
2. Open its editor and replace the starter code with `worker.js` from this package; deploy.
3. In **Settings → Variables and Secrets**, set `CF_ACCOUNT_ID`, then add encrypted secrets `CF_API_TOKEN` and `MCP_ACCESS_TOKEN`.
4. Redeploy if prompted. Test `https://teostudio-cloudflare-mcp.<your-subdomain>.workers.dev/health` — it should return `ok: true`.
5. The MCP endpoint is the Worker URL itself. Configure the ChatGPT custom connector with that URL and bearer token `MCP_ACCESS_TOKEN`.

## Safety model
- All write tools require `confirm=true`.
- Write tools only accept names matching `teo-lab-*`.
- Create refuses to replace an existing Worker.
- No delete tool is provided.
- No D1/R2 bindings are attached to created Workers.
- The Cloudflare API token is held only as an encrypted Worker secret.

## Important
This package is not connected or deployed until you complete the Cloudflare Dashboard steps and add the endpoint in ChatGPT. The API token must be created by you in your Cloudflare account. The MCP service currently manages Workers only; Pages, D1, R2 and DNS are intentionally out of scope.
