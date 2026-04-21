import io
import logging
from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from fastapi.responses import JSONResponse
from PIL import Image

from services.image_utils import save_upload, save_output, open_image

logger = logging.getLogger(__name__)
router = APIRouter()

_realesrgan_model = None


def get_realesrgan(scale: int = 4):
    global _realesrgan_model
    try:
        from realesrgan import RealESRGANer
        from basicsr.archs.rrdbnet_arch import RRDBNet
        import torch

        if _realesrgan_model is None:
            model = RRDBNet(num_in_ch=3, num_out_ch=3, num_feat=64, num_block=23, num_grow_ch=32, scale=4)
            _realesrgan_model = RealESRGANer(
                scale=4,
                model_path="models/RealESRGAN_x4plus.pth",
                model=model,
                tile=256,
                tile_pad=10,
                pre_pad=0,
                half=False,
                device=torch.device("cpu"),
            )
        return _realesrgan_model
    except Exception as e:
        logger.warning(f"RealESRGAN not available: {e}")
        return None


def simple_upscale(img: Image.Image, scale: int) -> Image.Image:
    new_w = img.width * scale
    new_h = img.height * scale
    return img.resize((new_w, new_h), Image.LANCZOS)


@router.post("/")
async def upscale_image(
    file: UploadFile = File(...),
    scale: int = Form(4),
    use_ai: bool = Form(True),
):
    if scale not in [2, 4, 8]:
        raise HTTPException(400, "Scale must be 2, 4, or 8")

    data = await file.read()
    upload_path = save_upload(data, file.filename or "image.jpg")
    img = open_image(upload_path)
    img_rgb = img.convert("RGB")

    output_img = None
    method = "lanczos"

    if use_ai:
        try:
            import numpy as np
            model = get_realesrgan(scale)
            if model:
                import cv2
                np_img = np.array(img_rgb)
                np_img = cv2.cvtColor(np_img, cv2.COLOR_RGB2BGR)
                output_np, _ = model.enhance(np_img, outscale=scale)
                output_np = cv2.cvtColor(output_np, cv2.COLOR_BGR2RGB)
                output_img = Image.fromarray(output_np)
                method = "realesrgan"
        except Exception as e:
            logger.warning(f"AI upscale failed, falling back to Lanczos: {e}")

    if output_img is None:
        output_img = simple_upscale(img_rgb, scale)

    url = save_output(output_img, f"_upscale_{scale}x")
    return JSONResponse({
        "url": url,
        "method": method,
        "original_size": [img.width, img.height],
        "output_size": [output_img.width, output_img.height],
        "scale": scale,
    })
