import os
import secrets
from typing import Literal

from fastapi import FastAPI, Header, HTTPException
from pydantic import BaseModel, Field

app = FastAPI(title="TeoStudio AI GPU Worker", version="0.1.0")
TOKEN = os.getenv("GPU_WORKER_TOKEN", "")

class ChatRequest(BaseModel):
    prompt: str = Field(min_length=1, max_length=6000)

class ImageRequest(BaseModel):
    prompt: str = Field(min_length=1, max_length=6000)
    aspect_ratio: Literal["1:1", "3:4", "9:16", "16:9"] = "1:1"

def authorize(authorization: str | None):
    if not TOKEN:
        raise HTTPException(status_code=503, detail="GPU_WORKER_TOKEN is not configured")
    if not authorization or not secrets.compare_digest(authorization, f"Bearer {TOKEN}"):
        raise HTTPException(status_code=401, detail="Unauthorized")

@app.get("/health")
def health():
    return {"ok": True, "service": "teostudio-ai-gpu-worker"}

@app.post("/v1/chat")
def chat(data: ChatRequest, authorization: str | None = Header(default=None)):
    authorize(authorization)
    # TODO: connect a licensed LLM runtime such as vLLM or llama.cpp server.
    return {"reply": "GPU worker đã nhận yêu cầu. Chưa cấu hình model chat."}

@app.post("/v1/images")
def images(data: ImageRequest, authorization: str | None = Header(default=None)):
    authorize(authorization)
    # TODO: connect an image pipeline such as ComfyUI API or Diffusers.
    return {"job_id": None, "message": "GPU worker đã nhận prompt. Chưa cấu hình model tạo ảnh.", "model": None}
