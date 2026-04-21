# ImageMaster — Professional AI Image Enhancement

> 100% local · 100% offline · 100% private  
> No API keys. No cloud. No data leaves your machine.

---

## Overview

ImageMaster is a full-stack web application for AI-powered image enhancement that runs entirely on your local machine. It provides a professional Photoshop-style interface with 9 AI tools backed by open-source models (Real-ESRGAN, GFPGAN, rembg, DeOldify, LaMa, NAFNet).

**Stack:** Next.js 16 (frontend) + FastAPI (backend) + SQLite (history)

---

## Quick Start

### 1. Install dependencies

**Requirements:** Python 3.10/3.11 · Node.js 18+ · CUDA 11.8+ (optional)

```bash
git clone https://github.com/YOUR_USERNAME/imagemaster.git
cd imagemaster

# Backend
cd backend
python -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Frontend
cd ../frontend
npm install
npx prisma generate
npx prisma migrate deploy
```

### 2. Download AI models

```bash
cd backend
python download_models.py
# Or specific models: python download_models.py --only realesrgan,gfpgan
```

### 3. Start

```bash
# Linux/Mac
./scripts/start.sh

# Manual (two terminals)
cd backend && source venv/bin/activate && uvicorn main:app --reload
cd frontend && npm run dev
```

Open **http://localhost:3000**

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page — features overview |
| `/editor` | Main AI editor (Photoshop-style layout) |
| `/history` | Edit history backed by SQLite |
| `/settings` | Backend URL, GPU config, storage |

---

## Project Structure

```
imagemaster/
├── frontend/                     # Next.js 16
│   ├── app/
│   │   ├── page.tsx              # Landing page
│   │   ├── editor/page.tsx       # Main editor
│   │   ├── history/page.tsx      # Edit history (Prisma)
│   │   ├── settings/page.tsx     # Settings
│   │   └── api/history/route.ts  # REST: GET/POST edit history
│   ├── components/
│   │   ├── ui/                   # Design system (Button, Card, Badge, Input, Slider)
│   │   ├── ToolPanel.tsx         # Left sidebar — 3 categories, collapsible
│   │   ├── ImageUploader.tsx     # Drag & drop + clipboard paste
│   │   ├── ImageEditor.tsx       # Canvas with zoom controls
│   │   ├── BeforeAfterSlider.tsx # Before/after comparison
│   │   └── tools/                # 10 tool panels (Upscale, RemoveBg, Restore…)
│   ├── lib/
│   │   ├── store.ts              # Zustand global state
│   │   ├── api.ts                # FastAPI client
│   │   └── prisma.ts             # Prisma singleton
│   └── prisma/
│       ├── schema.prisma         # Models: Project, Image, Edit
│       └── dev.db                # SQLite database (gitignored)
│
├── backend/                      # FastAPI + Python
│   ├── main.py                   # Entry + CORS + health check
│   ├── routers/                  # One router per tool
│   ├── services/                 # model_loader, image_utils, gpu_manager
│   ├── models/                   # Downloaded AI models (gitignored)
│   ├── storage/uploads|outputs/  # Image files (gitignored)
│   └── download_models.py        # Model downloader
│
└── scripts/start.sh / start.bat
```

---

## AI Tools

| Tool | Model | Size |
|------|-------|------|
| AI Upscale | Real-ESRGAN x4plus | ~200 MB |
| Face Restore | GFPGAN v1.4 | ~350 MB |
| Remove BG | rembg (U2Net) | ~170 MB |
| Colorize | CLAHE + saturation | — |
| Denoise | OpenCV NLMeans | — |
| Remove Object | LaMa inpainting | ~200 MB |
| Adjustments | Pillow | — |
| Crop & Rotate | Pillow | — |
| Convert Format | Pillow | — |
| Compress | Pillow | — |

---

## Backend API

Base URL: `http://localhost:8000`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Status check |
| POST | `/api/upscale` | 2×/4×/8× upscaling |
| POST | `/api/remove-bg` | Background removal |
| POST | `/api/restore` | Face restoration |
| POST | `/api/colorize` | Color enhancement |
| POST | `/api/denoise` | Noise removal |
| POST | `/api/inpaint` | Object removal |
| POST | `/api/basic-edit` | Adjustments + filters |
| POST | `/api/convert` | Format conversion |
| POST | `/api/compress` | Compression |
| GET | `/api/models/info` | Loaded models |
| POST | `/api/models/unload` | Free GPU memory |

**Request:** `multipart/form-data` — `file` + params  
**Response:** `{ success, output_url, processing_time, metadata }`

---

## Database

Edit history is stored in SQLite via Prisma at `frontend/prisma/dev.db`.

```prisma
model Edit {
  id             String   @id
  imageId        String
  tool           String   // "upscale", "restore", etc.
  params         String   // JSON string
  outputPath     String
  processingTime Int      // milliseconds
  createdAt      DateTime
}
```

The frontend API route `POST /api/history` records each successful operation automatically.

---

## Environment

### Backend — `backend/.env`
```env
CUDA_VISIBLE_DEVICES=0    # GPU index, -1 for CPU only
TILE_SIZE=512              # Reduce to 256 if OOM errors
```

### Frontend — `frontend/.env.local`
```env
DATABASE_URL="file:./prisma/dev.db"
NEXT_PUBLIC_API_URL="http://localhost:8000"
```

---

## Troubleshooting

**CUDA out of memory** → Reduce TILE_SIZE to 256 in backend .env  
**onnxruntime missing** → `pip install onnxruntime` (CPU) or `onnxruntime-gpu`  
**PyTorch no GPU** → Reinstall from https://pytorch.org with correct CUDA version  
**basicsr import error** → Replace `functional_tensor` with `functional` in degradations.py  

---

## Tech Stack

**Frontend:** Next.js 16 · TypeScript · TailwindCSS 4 · Zustand · Prisma 5 · Lucide React · Framer Motion  
**Backend:** FastAPI · Uvicorn · PyTorch · Pillow · OpenCV · NumPy  
**Models:** Real-ESRGAN · GFPGAN · rembg · LaMa · NAFNet

---

## License

MIT — free for personal and commercial use.
