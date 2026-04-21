import logging
import numpy as np
from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from fastapi.responses import JSONResponse
from PIL import Image

from services.image_utils import save_upload, save_output, open_image

logger = logging.getLogger(__name__)
router = APIRouter()

_gfpgan = None


def get_gfpgan():
    global _gfpgan
    if _gfpgan is not None:
        return _gfpgan
    try:
        from gfpgan import GFPGANer
        _gfpgan = GFPGANer(
            model_path="models/GFPGANv1.4.pth",
            upscale=1,
            arch="clean",
            channel_multiplier=2,
            bg_upsampler=None,
        )
        return _gfpgan
    except Exception as e:
        logger.warning(f"GFPGAN unavailable: {e}")
        return None


def pillow_sharpen(img: Image.Image, strength: float = 1.0) -> Image.Image:
    from PIL import ImageFilter, ImageEnhance
    sharpened = img.filter(ImageFilter.SHARPEN)
    enhanced = ImageEnhance.Sharpness(sharpened).enhance(1.0 + strength)
    return enhanced


@router.post("/")
async def restore_image(
    file: UploadFile = File(...),
    strength: float = Form(0.5),
):
    data = await file.read()
    upload_path = save_upload(data, file.filename or "image.jpg")
    img = open_image(upload_path).convert("RGB")

    result = None
    method = "sharpen"

    try:
        import cv2
        model = get_gfpgan()
        if model:
            np_img = cv2.cvtColor(np.array(img), cv2.COLOR_RGB2BGR)
            _, _, restored = model.enhance(np_img, has_aligned=False, only_center_face=False, paste_back=True)
            result = Image.fromarray(cv2.cvtColor(restored, cv2.COLOR_BGR2RGB))
            method = "gfpgan"
    except Exception as e:
        logger.warning(f"GFPGAN enhance failed: {e}")

    if result is None:
        result = pillow_sharpen(img, strength)

    url = save_output(result, "_restored", fmt="JPEG")
    return JSONResponse({"url": url, "method": method})
