"""File validation utilities for API endpoints."""
import logging
from fastapi import HTTPException, UploadFile

logger = logging.getLogger(__name__)

ALLOWED_MIME_TYPES = {
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
    "image/bmp",
    "image/tiff",
    "image/heic",
    "image/heif",
}

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".bmp", ".tiff", ".tif", ".heic", ".heif"}

MAX_FILE_SIZE = 50 * 1024 * 1024  # 50 MB


async def validate_image(file: UploadFile) -> bytes:
    """Read, validate type/size, and return raw bytes. Raises HTTP 400/413 on error."""
    data = await file.read()

    if len(data) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail={
                "success": False,
                "error": f"File too large ({len(data) // (1024*1024)} MB). Maximum allowed is 50 MB.",
                "code": "FILE_TOO_LARGE",
            },
        )

    ext = ""
    if file.filename:
        import os
        ext = os.path.splitext(file.filename)[1].lower()

    content_type = (file.content_type or "").lower()

    if content_type and content_type not in ALLOWED_MIME_TYPES:
        if ext not in ALLOWED_EXTENSIONS:
            raise HTTPException(
                status_code=400,
                detail={
                    "success": False,
                    "error": f"Unsupported file type: {content_type or ext}. Allowed: JPG, PNG, WEBP, BMP, TIFF, HEIC.",
                    "code": "INVALID_FILE_TYPE",
                },
            )

    return data
