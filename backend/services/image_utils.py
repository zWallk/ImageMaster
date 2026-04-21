import io
import uuid
import os
from pathlib import Path
from PIL import Image


STORAGE_BASE = Path(__file__).parent.parent / "storage"


def save_upload(file_bytes: bytes, original_filename: str) -> str:
    ext = Path(original_filename).suffix.lower() or ".jpg"
    filename = f"{uuid.uuid4()}{ext}"
    path = STORAGE_BASE / "uploads" / filename
    path.write_bytes(file_bytes)
    return str(path)


def save_output(img: Image.Image, suffix: str = "", fmt: str = "PNG") -> str:
    ext = "png" if fmt.upper() == "PNG" else "jpg"
    filename = f"{uuid.uuid4()}{suffix}.{ext}"
    path = STORAGE_BASE / "outputs" / filename
    if fmt.upper() == "JPEG":
        img = img.convert("RGB")
    img.save(str(path), format=fmt, quality=95)
    return f"/storage/outputs/{filename}"


def open_image(path: str) -> Image.Image:
    return Image.open(path).convert("RGBA")


def pil_to_bytes(img: Image.Image, fmt: str = "PNG") -> bytes:
    buf = io.BytesIO()
    if fmt.upper() == "JPEG":
        img = img.convert("RGB")
    img.save(buf, format=fmt)
    return buf.getvalue()
