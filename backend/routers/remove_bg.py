import logging
from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from fastapi.responses import JSONResponse
from PIL import Image

from services.image_utils import save_upload, save_output

logger = logging.getLogger(__name__)
router = APIRouter()


@router.post("/")
async def remove_background(
    file: UploadFile = File(...),
    model: str = Form("u2net"),
    bg_color: str = Form("transparent"),
):
    data = await file.read()
    upload_path = save_upload(data, file.filename or "image.jpg")

    try:
        from rembg import remove, new_session
        session = new_session(model)
        with open(upload_path, "rb") as f:
            input_bytes = f.read()
        output_bytes = remove(input_bytes, session=session)
        import io
        result = Image.open(io.BytesIO(output_bytes)).convert("RGBA")
    except Exception as e:
        logger.error(f"rembg failed: {e}")
        raise HTTPException(500, f"Background removal failed: {str(e)}")

    if bg_color != "transparent":
        bg = Image.new("RGBA", result.size, bg_color)
        bg.paste(result, mask=result.split()[3])
        result = bg.convert("RGB")

    fmt = "PNG" if bg_color == "transparent" else "JPEG"
    url = save_output(result, "_nobg", fmt=fmt)
    return JSONResponse({"url": url, "model": model})
