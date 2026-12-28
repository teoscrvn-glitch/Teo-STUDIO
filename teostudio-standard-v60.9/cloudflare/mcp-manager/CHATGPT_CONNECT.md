# ChatGPT connection checklist

1. Deploy the Worker and confirm `/health` returns `{"ok":true,...}`.
2. In ChatGPT, open Settings → Connectors (or Apps) → Add custom connector, if this option is available on your account.
3. Enter the deployed Worker URL as the MCP server URL.
4. Select bearer-token authentication and provide the value of `MCP_ACCESS_TOKEN`.
5. Save/connect, then test `cloudflare_list_workers`.

If your ChatGPT account does not show custom MCP connector setup, the server can still be used by another MCP-compatible client; do not treat a deployed endpoint as connected until ChatGPT reports the connector as connected.
