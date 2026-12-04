# Deployment

## Cloudflare Worker gateway

From `teostudio-ai/cloudflare` on Linux/macOS/Windows:

```bash
npm install -g wrangler
wrangler login
wrangler secret put GPU_WORKER_URL
wrangler secret put GPU_WORKER_TOKEN
wrangler deploy
```

Enter secret values interactively. Do not commit them.

## GPU worker

Build and deploy the Docker image to a GPU-capable provider. Set `GPU_WORKER_TOKEN` to a long random secret and `PORT` to the provider's required port.

The starter currently returns explicit "model not configured" responses. Connect a supported inference runtime before exposing it to users.

## Frontend

Host `frontend/` as static assets. Set `window.TEOSTUDIO_API_BASE` to the deployed Worker URL before loading `app.js`. For production, restrict CORS to the exact frontend origin and add authentication and quotas.

## Storage

Use a private R2 bucket for generated outputs. Return short-lived signed URLs or serve files through an authenticated Worker route. Never expose bucket credentials in browser code.

## Production checklist

- Authentication and per-user authorization
- Rate limits and usage quotas
- Prompt and output moderation
- GPU job queue, status polling, and cancellation
- Timeouts, retries, and observability
- Private object storage and retention policy
- Model license and acceptable-use review
