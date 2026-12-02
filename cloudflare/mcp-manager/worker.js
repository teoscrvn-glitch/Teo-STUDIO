const VERSION = "1.0.0";
const API = "https://api.cloudflare.com/client/v4";
const PREFIX = "teo-lab-";
const MAX_CODE = 256 * 1024;

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", ...headers } });
}
function rpc(id, result) { return json({ jsonrpc: "2.0", id, result }); }
function rpcError(id, code, message, data) { return json({ jsonrpc: "2.0", id, error: { code, message, ...(data === undefined ? {} : { data }) } }); }
function textResult(value) { return { content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value, null, 2) }] }; }
function safeName(name) { return typeof name === "string" && /^[a-z0-9][a-z0-9-]{1,58}[a-z0-9]$/.test(name) && name.startsWith(PREFIX); }

async function cf(env, path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { Authorization: `Bearer ${env.CF_API_TOKEN}`, ...(options.headers || {}) }
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload.success === false) {
    const message = (payload.errors || []).map(e => `${e.code}: ${e.message}`).join("; ") || `Cloudflare API HTTP ${response.status}`;
    throw new Error(message);
  }
  return payload.result;
}

const tools = [
  { name: "cloudflare_list_workers", description: "List Workers in the configured Cloudflare account. Read-only.", inputSchema: { type: "object", properties: { page: { type: "integer", minimum: 1, default: 1 }, per_page: { type: "integer", minimum: 1, maximum: 100, default: 50 } } } },
  { name: "cloudflare_get_worker", description: "Get metadata for one Worker. Only the isolated teo-lab-* namespace is accessible.", inputSchema: { type: "object", properties: { name: { type: "string" } }, required: ["name"] } },
  { name: "cloudflare_list_deployments", description: "List deployments for an isolated teo-lab-* Worker.", inputSchema: { type: "object", properties: { name: { type: "string" } }, required: ["name"] } },
  { name: "cloudflare_create_worker", description: "Create a new isolated Worker under teo-lab-*. Never overwrites an existing Worker. Uploads one JavaScript ES module without bindings or secrets.", inputSchema: { type: "object", properties: { name: { type: "string", description: "Unique Worker name beginning teo-lab-" }, code: { type: "string", description: "Complete JavaScript ES module source" }, confirm: { type: "boolean", description: "Must be true to create the Worker" } }, required: ["name", "code", "confirm"] } },
  { name: "cloudflare_deploy_worker", description: "Deploy an update to an existing teo-lab-* Worker. Requires explicit confirm=true. Does not modify production Workers outside this namespace.", inputSchema: { type: "object", properties: { name: { type: "string" }, code: { type: "string" }, confirm: { type: "boolean" } }, required: ["name", "code", "confirm"] } }
];

async function callTool(name, args, env) {
  const account = encodeURIComponent(env.CF_ACCOUNT_ID);
  if (name === "cloudflare_list_workers") {
    const page = Math.max(1, Number(args.page || 1));
    const per = Math.min(100, Math.max(1, Number(args.per_page || 50)));
    const result = await cf(env, `/accounts/${account}/workers/scripts?page=${page}&per_page=${per}`);
    return textResult(result);
  }
  if (name === "cloudflare_get_worker" || name === "cloudflare_list_deployments") {
    if (!safeName(args.name)) throw new Error(`Worker name must begin with ${PREFIX}; other Workers are intentionally blocked.`);
    const n = encodeURIComponent(args.name);
    const path = name === "cloudflare_get_worker"
      ? `/accounts/${account}/workers/scripts/${n}/script-settings`
      : `/accounts/${account}/workers/scripts/${n}/deployments`;
    return textResult(await cf(env, path));
  }
  if (name === "cloudflare_create_worker" || name === "cloudflare_deploy_worker") {
    if (args.confirm !== true) throw new Error("Operation not executed. Set confirm=true only after reviewing the intended change.");
    if (!safeName(args.name)) throw new Error(`Worker name must begin with ${PREFIX}; production and unrelated Workers are blocked.`);
    if (typeof args.code !== "string" || !args.code.trim()) throw new Error("code must be a non-empty JavaScript ES module string.");
    if (new TextEncoder().encode(args.code).byteLength > MAX_CODE) throw new Error("Source exceeds 256 KiB limit.");
    const n = encodeURIComponent(args.name);
    const exists = await cf(env, `/accounts/${account}/workers/scripts/${n}`).then(() => true).catch(err => {
      if (/HTTP 404|10007|not found/i.test(err.message)) return false;
      throw err;
    });
    if (name === "cloudflare_create_worker" && exists) throw new Error("Worker already exists. Nothing was changed; use cloudflare_deploy_worker only if you own this teo-lab-* Worker.");
    if (name === "cloudflare_deploy_worker" && !exists) throw new Error("Worker does not exist. Create it first with cloudflare_create_worker.");
    const form = new FormData();
    form.append("metadata", new Blob([JSON.stringify({ main_module: "index.js", compatibility_date: "2026-12-01", bindings: [] })], { type: "application/json" }), "metadata.json");
    form.append("index.js", new Blob([args.code], { type: "application/javascript+module" }), "index.js");
    const result = await cf(env, `/accounts/${account}/workers/scripts/${n}`, { method: "PUT", body: form });
    return textResult({ ok: true, action: name === "cloudflare_create_worker" ? "created" : "deployed", name: args.name, result });
  }
  throw new Error(`Unknown tool: ${name}`);
}

export default {
  async fetch(request, env) {
    if (request.method === "GET" && new URL(request.url).pathname === "/health") return json({ ok: true, service: "teostudio-cloudflare-mcp", version: VERSION });
    if (request.method !== "POST") return json({ error: "Use POST for MCP requests." }, 405, { Allow: "POST, GET" });
    if (!env.MCP_ACCESS_TOKEN || !env.CF_API_TOKEN || !env.CF_ACCOUNT_ID) return json({ error: "Server is not configured. Set MCP_ACCESS_TOKEN, CF_API_TOKEN and CF_ACCOUNT_ID." }, 503);
    const auth = request.headers.get("authorization") || "";
    if (auth !== `Bearer ${env.MCP_ACCESS_TOKEN}`) return json({ error: "Unauthorized" }, 401, { "WWW-Authenticate": "Bearer" });
    let body;
    try { body = await request.json(); } catch { return rpcError(null, -32700, "Parse error"); }
    const id = body.id ?? null;
    if (body.jsonrpc !== "2.0" || typeof body.method !== "string") return rpcError(id, -32600, "Invalid Request");
    if (body.method === "notifications/initialized") return new Response(null, { status: 202 });
    if (body.method === "initialize") return rpc(id, { protocolVersion: body.params?.protocolVersion || "2025-03-26", capabilities: { tools: {} }, serverInfo: { name: "teostudio-cloudflare-mcp", version: VERSION } });
    if (body.method === "ping") return rpc(id, {});
    if (body.method === "tools/list") return rpc(id, { tools });
    if (body.method === "tools/call") {
      try { return rpc(id, await callTool(body.params?.name, body.params?.arguments || {}, env)); }
      catch (e) { return rpc(id, { isError: true, content: [{ type: "text", text: e.message || "Tool failed" }] }); }
    }
    return rpcError(id, -32601, `Method not found: ${body.method}`);
  }
};
