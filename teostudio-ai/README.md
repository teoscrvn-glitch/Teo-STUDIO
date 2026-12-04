# TeoStudio AI

Modular AI workspace for chat, image generation, coding assistance, and file outputs.

## Architecture

- **Frontend**: static web client in `frontend/`
- **Edge API**: Cloudflare Worker in `cloudflare/` for request validation and job dispatch
- **GPU worker**: separate Python service in `gpu-worker/` for model inference
- **Object storage**: Cloudflare R2 for generated outputs
- **Model registry**: Hugging Face or another model/artifact store; do not commit model weights to Git

GitHub stores source code; it does not run inference. Cloudflare Workers are for lightweight API orchestration, not hosting large LLM/diffusion weights. A GPU provider or self-hosted GPU machine must run inference.

## Quick start

1. Copy `.env.example` to local configuration and fill credentials locally.
2. Deploy the Cloudflare Worker using Wrangler from a supported desktop/Linux environment.
3. Deploy the Python GPU worker to a GPU-capable host.
4. Set Worker secrets `GPU_WORKER_URL` and `GPU_WORKER_TOKEN` using Wrangler.
5. Configure R2 and deploy the frontend.

The starter is an architectural scaffold. It does not contain model weights or a running GPU endpoint.

## Security

- Never commit API keys, tokens, passwords, or private model credentials.
- Protect the GPU endpoint with a strong bearer token and network restrictions.
- Enforce authentication, quotas, request limits, timeouts, and per-user rate limits.
- Add content checks before sending image prompts to inference.
- Review model licenses and usage restrictions before deployment.
- Keep generated files in private storage and use expiring access URLs.
