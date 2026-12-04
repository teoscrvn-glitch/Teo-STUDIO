const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": "*", "access-control-allow-methods": "POST, OPTIONS", "access-control-allow-headers": "content-type, authorization" }
});

async function forwardToGpu(request, env, route) {
  if (!env.GPU_WORKER_URL || !env.GPU_WORKER_TOKEN) return json({ error: "GPU worker is not configured." }, 503);
  const payload = await request.json().catch(() => null);
  if (!payload || typeof payload.prompt !== "string" || !payload.prompt.trim()) return json({ error: "A non-empty prompt is required." }, 400);
  if (payload.prompt.length > 6000) return json({ error: "Prompt is too long." }, 413);

  const upstream = await fetch(new URL(route, env.GPU_WORKER_URL), {
    method: "POST",
    headers: { "content-type": "application/json", "authorization": "Bearer " + env.GPU_WORKER_TOKEN },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(90000)
  });
  const body = await upstream.text();
  return new Response(body, { status: upstream.status, headers: { "content-type": upstream.headers.get("content-type") || "application/json" } });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { headers: {
      "access-control-allow-origin": "*", "access-control-allow-methods": "POST, OPTIONS",
      "access-control-allow-headers": "content-type, authorization"
    }});
    const url = new URL(request.url);
    if (request.method !== "POST") return json({ error: "Method not allowed." }, 405);
    if (url.pathname === "/api/chat") return forwardToGpu(request, env, "/v1/chat");
    if (url.pathname === "/api/images") return forwardToGpu(request, env, "/v1/images");
    return json({ error: "Not found." }, 404);
  }
};
