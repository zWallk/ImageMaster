import logging
from fastapi import APIRouter, UploadFile, File, Form
from fastapi.responses import JSONResponse
from PIL import Image, ImageFilter

from services.image_utils import save_upload, save_output, open_image

logger = logging.getLogger(__name__)
router = APIRouter()


@router.post("/")
async def denoise_image(
    file: UploadFile = File(...),
    strength: float = Form(0.5),
):
    data = await file.read()
    upload_path = save_upload(data, file.filename or "image.jpg")
    img = open_image(upload_path).convert("RGB")

    result = None
    method = "pillow"

    try:
        import cv2
        import numpy as np
        np_img = np.array(img)
        np_bgr = cv2.cvtColor(np_img, cv2.COLOR_RGB2BGR)
        h = int(strength * 10) + 3
        result_bgr = cv2.fastNlMeansDenoisingColored(np_bgr, None, h, h, 7, 21)
        result = Image.fromarray(cv2.cvtColor(result_bgr, cv2.COLOR_BGR2RGB))
        method = "nlm"
    except Exception as e:
        logger.warning(f"OpenCV denoise failed: {e}")
        radius = max(1, int(strength * 2))
        result = img.filter(ImageFilter.MedianFilter(size=radius * 2 + 1))

    url = save_output(result, "_denoised", fmt="JPEG")
    return JSONResponse({"url": url, "method": method})
