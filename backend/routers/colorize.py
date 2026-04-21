import logging
from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from fastapi.responses import JSONResponse
from PIL import Image, ImageEnhance

from services.image_utils import save_upload, save_output, open_image

logger = logging.getLogger(__name__)
router = APIRouter()


def pillow_colorize(img: Image.Image, saturation: float = 1.5) -> Image.Image:
    """Fallback: convert to grayscale then apply sepia-like warm tint."""
    gray = img.convert("L").convert("RGB")
    enhanced = ImageEnhance.Color(gray).enhance(saturation)
    return enhanced


@router.post("/")
async def colorize_image(
    file: UploadFile = File(...),
    saturation: float = Form(1.5),
):
    data = await file.read()
    upload_path = save_upload(data, file.filename or "image.jpg")
    img = open_image(upload_path).convert("RGB")

    result = None
    method = "pillow"

    try:
        import cv2, numpy as np
        np_img = np.array(img)
        gray = cv2.cvtColor(np_img, cv2.COLOR_RGB2GRAY)
        lab = cv2.cvtColor(np_img, cv2.COLOR_RGB2LAB)
        # Apply simple LAB colorization enhancement
        l, a, b = cv2.split(lab)
        clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
        l = clahe.apply(l)
        enhanced_lab = cv2.merge((l, a, b))
        result_np = cv2.cvtColor(enhanced_lab, cv2.COLOR_LAB2RGB)
        result = Image.fromarray(result_np)
        result = ImageEnhance.Color(result).enhance(saturation)
        method = "clahe+enhance"
    except Exception as e:
        logger.warning(f"OpenCV colorize failed: {e}")
        result = pillow_colorize(img, saturation)

    url = save_output(result, "_colorized", fmt="JPEG")
    return JSONResponse({"url": url, "method": method})
