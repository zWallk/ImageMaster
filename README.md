# ImageMaster

[![CI](https://github.com/zWallk/imagemaster/actions/workflows/ci.yml/badge.svg)](https://github.com/zWallk/imagemaster/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Python](https://img.shields.io/badge/Python-3.11-3776AB?logo=python)](https://python.org)

> Professional AI image enhancement — 100% local, no API keys, no cloud.

---

## What it does

ImageMaster is a self-hosted web application that lets you drag any image and process it with AI tools — all running on your own machine. Nothing is sent to external servers.

**9 tools included:** AI Upscaling · Face Restoration · Background Removal · Color Enhancement · Denoising · Object Removal · Adjustments & Filters · Format Conversion · Compression

---

## Quick start — Docker (recommended)

```bash
git clone https://github.com/zWallk/imagemaster.git
cd imagemaster
docker compose up
```

Open **http://localhost:3000**

> **First run:** AI models are downloaded on first use from their official repos (HuggingFace / GitHub). Total ~1–2 GB depending on which tools you use.

---

## Quick start — Manual

**Requirements:** Python 3.10 or 3.11 · Node.js 18+ · CUDA 11.8+ (optional)

```bash
git clone https://github.com/zWallk/imagemaster.git
cd imagemaster

# Backend
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Frontend
cd ../frontend
npm install
npx prisma generate
npx prisma migrate deploy

# Start everything
cd ..
./scripts/start.sh              # Windows: scripts\start.bat
```

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/editor` | Main AI editor |
| `/history` | Edit history (SQLite, paginated) |
| `/settings` | Backend URL, GPU info, storage |

---

## Project structure

```
imagemaster/
├── frontend/                    # Next.js 16 + TypeScript
│   ├── app/
│   │   ├── page.tsx             # Landing
│   │   ├── editor/page.tsx      # Editor
│   │   ├── history/page.tsx     # History (cursor pagination)
│   │   ├── settings/page.tsx    # Settings
│   │   └── api/history/         # REST: GET (paginated) / POST
│   ├── components/
│   │   ├── ui/                  # Button, Card, Badge, Input, Slider, Skeleton
│   │   ├── ToolPanel.tsx        # Left sidebar with 3 tool categories
│   │   ├── ImageUploader.tsx    # Drag & drop + clipboard paste
│   │   ├── ImageEditor.tsx      # Canvas with zoom controls
│   │   ├── BeforeAfterSlider.tsx
│   │   └── tools/               # 10 tool panels
│   ├── lib/
│   │   ├── api.ts               # Typed backend client with offline detection
│   │   ├── store.ts             # Zustand global state
│   │   └── prisma.ts            # Prisma singleton
│   └── prisma/schema.prisma     # Project · Image · Edit models
│
├── backend/                     # FastAPI + Python 3.11
│   ├── main.py                  # CORS · global error handler · rate limiter
│   ├── routers/                 # One router per tool
│   ├── services/
│   │   ├── file_validator.py    # Type + 50 MB size validation
│   │   └── image_utils.py
│   └── requirements.txt
│
├── docker-compose.yml
├── pyproject.toml               # ruff config
└── .github/workflows/ci.yml    # Python lint · TS typecheck · ESLint
```

---

## AI tools

| Tool | Model | Notes |
|------|-------|-------|
| AI Upscale | Real-ESRGAN x4plus | 2×/4×/8×, tile processing |
| Face Restore | GFPGAN v1.4 | Falls back to Pillow sharpening |
| Remove BG | rembg (U2Net) | 5 model options |
| Color Enhancement | CLAHE + saturation | **Not** true B&W colorization — see Roadmap |
| Denoise | OpenCV NLMeans | Adjustable strength |
| Remove Object | OpenCV TELEA inpainting | LaMa planned |
| Adjustments | Pillow | B/C/S/Sharpness + 7 filters |
| Crop & Rotate | Pillow | Rotate 90°/180°/270°, flip H/V |
| Convert | Pillow | JPG, PNG, WEBP, AVIF, BMP, TIFF |
| Compress | Pillow | Quality slider 10–99% |

> **Color Enhancement note:** The current implementation boosts existing colors via CLAHE and saturation — it does NOT perform true AI colorization of grayscale photos. DeOldify integration is on the roadmap.

---

## Backend API

`http://localhost:8000` — all endpoints return `{ success, url, ... }` or `{ success: false, error, code }`.

| Method | Endpoint | Rate limit |
|--------|----------|-----------|
| GET | `/health` | — |
| POST | `/api/upscale/` | 10/min |
| POST | `/api/remove-bg/` | 10/min |
| POST | `/api/restore/` | 10/min |
| POST | `/api/colorize/` | 20/min |
| POST | `/api/denoise/` | 20/min |
| POST | `/api/inpaint/` | 10/min |
| POST | `/api/edit/adjust` | 20/min |
| POST | `/api/edit/rotate` | — |
| POST | `/api/convert/` | — |
| POST | `/api/edit/compress` | — |

File upload limit: **50 MB**. Supported types: JPG, PNG, WEBP, BMP, TIFF, HEIC.

---

## Environment

**`backend/.env`**
```env
CUDA_VISIBLE_DEVICES=0    # -1 for CPU only
TILE_SIZE=512              # Reduce to 256 if CUDA out-of-memory
```

**`frontend/.env.local`**
```env
DATABASE_URL="file:./prisma/dev.db"
NEXT_PUBLIC_API_URL="http://localhost:8000"
```

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| CUDA out of memory | Set `TILE_SIZE=256` in `backend/.env` |
| `onnxruntime` missing | `pip install onnxruntime` (CPU) or `onnxruntime-gpu` |
| PyTorch no GPU | Reinstall from https://pytorch.org with correct CUDA version |
| `basicsr` import error | Replace `functional_tensor` → `functional` in `basicsr/data/degradations.py` |
| Backend offline toast | Run `./scripts/start.sh` and wait ~5 seconds for models to initialize |

---

## Roadmap

- [ ] Real DeOldify / DDColor B&W colorization
- [ ] Batch processing (multiple images at once)
- [ ] WebSocket progress streaming (real-time %)
- [ ] LaMa deep inpainting replacement
- [ ] PWA support (install as desktop app)
- [ ] CodeFormer as alternative face restoration model
- [ ] Stable Diffusion image generation (optional, ~4 GB)

---

## Contributing

1. Fork the repo
2. Create a branch: `git checkout -b feat/your-feature`
3. Commit with conventional commits: `feat:`, `fix:`, `chore:`, `docs:`
4. Open a pull request

Please keep the project **100% local** — no cloud APIs, no telemetry.

---

## License

MIT
