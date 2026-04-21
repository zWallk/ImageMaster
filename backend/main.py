import os
import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from contextlib import asynccontextmanager

from routers import upscale, remove_bg, restore, colorize, denoise, inpaint, convert, basic_edit

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
logger = logging.getLogger(__name__)

os.makedirs("storage/uploads", exist_ok=True)
os.makedirs("storage/outputs", exist_ok=True)
os.makedirs("storage/temp", exist_ok=True)
os.makedirs("models", exist_ok=True)


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("ImageMaster backend starting...")
    yield
    logger.info("ImageMaster backend shutting down...")


app = FastAPI(
    title="ImageMaster API",
    description="Local AI Image Processing API",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/storage", StaticFiles(directory="storage"), name="storage")

app.include_router(upscale.router, prefix="/api/upscale", tags=["upscale"])
app.include_router(remove_bg.router, prefix="/api/remove-bg", tags=["remove-bg"])
app.include_router(restore.router, prefix="/api/restore", tags=["restore"])
app.include_router(colorize.router, prefix="/api/colorize", tags=["colorize"])
app.include_router(denoise.router, prefix="/api/denoise", tags=["denoise"])
app.include_router(inpaint.router, prefix="/api/inpaint", tags=["inpaint"])
app.include_router(convert.router, prefix="/api/convert", tags=["convert"])
app.include_router(basic_edit.router, prefix="/api/edit", tags=["edit"])


@app.get("/health")
async def health():
    return {"status": "ok", "version": "1.0.0"}


@app.get("/api/status")
async def status():
    import onnxruntime as ort
    providers = ort.get_available_providers()
    has_gpu = "CUDAExecutionProvider" in providers
    return {
        "gpu_available": has_gpu,
        "providers": providers,
        "status": "ready",
    }
