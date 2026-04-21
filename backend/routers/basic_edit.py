import logging
from fastapi import APIRouter, UploadFile, File, Form
from fastapi.responses import JSONResponse
from PIL import Image, ImageEnhance, ImageFilter, ImageOps

from services.image_utils import save_upload, save_output, open_image

logger = logging.getLogger(__name__)
router = APIRouter()

FILTERS = {
    "none": lambda img: img,
    "grayscale": lambda img: ImageOps.grayscale(img).convert("RGB"),
    "sepia": lambda img: _sepia(img),
    "vintage": lambda img: _vintage(img),
    "vivid": lambda img: ImageEnhance.Color(img).enhance(1.8),
    "warm": lambda img: _colorshift(img, r=1.1, g=1.0, b=0.85),
    "cool": lambda img: _colorshift(img, r=0.85, g=0.95, b=1.15),
}


def _sepia(img: Image.Image) -> Image.Image:
    gray = ImageOps.grayscale(img).convert("RGB")
    r, g, b = gray.split()
    from PIL import ImageChops
    r = r.point(lambda x: min(255, int(x * 1.1)))
    b = b.point(lambda x: int(x * 0.8))
    return Image.merge("RGB", (r, g, b))


def _vintage(img: Image.Image) -> Image.Image:
    img = ImageEnhance.Color(img).enhance(0.7)
    img = ImageEnhance.Contrast(img).enhance(0.85)
    return img


def _colorshift(img: Image.Image, r=1.0, g=1.0, b=1.0) -> Image.Image:
    rc, gc, bc = img.split()[:3]
    rc = rc.point(lambda x: min(255, int(x * r)))
    gc = gc.point(lambda x: min(255, int(x * g)))
    bc = bc.point(lambda x: min(255, int(x * b)))
    return Image.merge("RGB", (rc, gc, bc))


@router.post("/adjust")
async def adjust(
    file: UploadFile = File(...),
    brightness: float = Form(1.0),
    contrast: float = Form(1.0),
    saturation: float = Form(1.0),
    sharpness: float = Form(1.0),
    filter_name: str = Form("none"),
):
    data = await file.read()
    upload_path = save_upload(data, file.filename or "image.jpg")
    img = open_image(upload_path).convert("RGB")

    img = ImageEnhance.Brightness(img).enhance(brightness)
    img = ImageEnhance.Contrast(img).enhance(contrast)
    img = ImageEnhance.Color(img).enhance(saturation)
    img = ImageEnhance.Sharpness(img).enhance(sharpness)

    fn = FILTERS.get(filter_name, FILTERS["none"])
    img = fn(img)

    url = save_output(img, "_adjusted", fmt="JPEG")
    return JSONResponse({"url": url})


@router.post("/crop")
async def crop(
    file: UploadFile = File(...),
    x: int = Form(0),
    y: int = Form(0),
    width: int = Form(...),
    height: int = Form(...),
):
    data = await file.read()
    upload_path = save_upload(data, file.filename or "image.jpg")
    img = open_image(upload_path).convert("RGB")
    cropped = img.crop((x, y, x + width, y + height))
    url = save_output(cropped, "_cropped", fmt="JPEG")
    return JSONResponse({"url": url})


@router.post("/rotate")
async def rotate(
    file: UploadFile = File(...),
    angle: int = Form(90),
    flip_h: bool = Form(False),
    flip_v: bool = Form(False),
):
    data = await file.read()
    upload_path = save_upload(data, file.filename or "image.jpg")
    img = open_image(upload_path).convert("RGB")

    if flip_h:
        img = ImageOps.mirror(img)
    if flip_v:
        img = ImageOps.flip(img)
    if angle:
        img = img.rotate(-angle, expand=True)

    url = save_output(img, "_rotated", fmt="JPEG")
    return JSONResponse({"url": url})


@router.post("/compress")
async def compress(
    file: UploadFile = File(...),
    quality: int = Form(75),
):
    data = await file.read()
    upload_path = save_upload(data, file.filename or "image.jpg")
    img = open_image(upload_path).convert("RGB")
    url = save_output(img, "_compressed", fmt="JPEG")

    import io, uuid
    from pathlib import Path
    buf = io.BytesIO()
    img.save(buf, format="JPEG", quality=quality, optimize=True)
    out_path = Path(__file__).parent.parent / "storage" / "outputs" / f"{uuid.uuid4()}_compressed.jpg"
    out_path.write_bytes(buf.getvalue())

    return JSONResponse({
        "url": f"/storage/outputs/{out_path.name}",
        "size_bytes": len(buf.getvalue()),
        "quality": quality,
    })
