import logging
from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from fastapi.responses import JSONResponse
from PIL import Image
import io
import uuid
from pathlib import Path

from services.image_utils import save_upload

logger = logging.getLogger(__name__)
router = APIRouter()

STORAGE_OUTPUTS = Path(__file__).parent.parent / "storage" / "outputs"

FORMAT_MAP = {
    "jpg": ("JPEG", "jpg"),
    "jpeg": ("JPEG", "jpg"),
    "png": ("PNG", "png"),
    "webp": ("WEBP", "webp"),
    "bmp": ("BMP", "bmp"),
    "tiff": ("TIFF", "tiff"),
    "avif": ("AVIF", "avif"),
}


@router.post("/")
async def convert_image(
    file: UploadFile = File(...),
    target_format: str = Form("webp"),
    quality: int = Form(85),
):
    target_format = target_format.lower()
    if target_format not in FORMAT_MAP:
        raise HTTPException(400, f"Unsupported format: {target_format}")

    data = await file.read()
    upload_path = save_upload(data, file.filename or "image.jpg")
    img = Image.open(upload_path)

    pil_fmt, ext = FORMAT_MAP[target_format]
    filename = f"{uuid.uuid4()}_converted.{ext}"
    out_path = STORAGE_OUTPUTS / filename

    save_kwargs = {}
    if pil_fmt in ("JPEG", "WEBP", "AVIF"):
        save_kwargs["quality"] = quality
        img = img.convert("RGB")
    elif pil_fmt == "PNG":
        img = img.convert("RGBA")

    try:
        img.save(str(out_path), format=pil_fmt, **save_kwargs)
    except Exception as e:
        raise HTTPException(500, f"Conversion failed: {str(e)}")

    return JSONResponse({
        "url": f"/storage/outputs/{filename}",
        "format": target_format,
        "size_bytes": out_path.stat().st_size,
    })
