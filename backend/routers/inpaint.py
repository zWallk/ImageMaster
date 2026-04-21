import logging
import base64
import io
from fastapi import APIRouter, HTTPException
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from PIL import Image

from services.image_utils import save_output

logger = logging.getLogger(__name__)
router = APIRouter()


class InpaintRequest(BaseModel):
    image_b64: str
    mask_b64: str


def b64_to_image(b64: str) -> Image.Image:
    data = base64.b64decode(b64.split(",")[-1])
    return Image.open(io.BytesIO(data))


@router.post("/")
async def inpaint_image(req: InpaintRequest):
    img = b64_to_image(req.image_b64).convert("RGB")
    mask = b64_to_image(req.mask_b64).convert("L")

    result = None
    method = "opencv"

    try:
        import cv2
        import numpy as np
        np_img = cv2.cvtColor(np.array(img), cv2.COLOR_RGB2BGR)
        np_mask = np.array(mask)
        _, np_mask = cv2.threshold(np_mask, 127, 255, cv2.THRESH_BINARY)
        result_np = cv2.inpaint(np_img, np_mask, 3, cv2.INPAINT_TELEA)
        result = Image.fromarray(cv2.cvtColor(result_np, cv2.COLOR_BGR2RGB))
    except Exception as e:
        logger.error(f"Inpaint failed: {e}")
        raise HTTPException(500, f"Inpainting failed: {str(e)}")

    url = save_output(result, "_inpainted", fmt="JPEG")
    return JSONResponse({"url": url, "method": method})
