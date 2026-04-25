<!-- ╔══════════════════════════════════════════════════════════════╗ -->
<!-- ║                          HERO BANNER                         ║ -->
<!-- ╚══════════════════════════════════════════════════════════════╝ -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://capsule-render.vercel.app/api?type=waving&color=0:1F2937,50:7C3AED,100:8B5CF6&height=240&section=header&text=ImageMaster&fontSize=82&fontColor=ffffff&fontAlignY=38&desc=Professional%20AI%20image%20enhancement%20·%20100%25%20local&descAlignY=60&descSize=18&animation=fadeIn" />
  <source media="(prefers-color-scheme: light)" srcset="https://capsule-render.vercel.app/api?type=waving&color=0:A78BFA,50:8B5CF6,100:6D28D9&height=240&section=header&text=ImageMaster&fontSize=82&fontColor=ffffff&fontAlignY=38&desc=Professional%20AI%20image%20enhancement%20·%20100%25%20local&descAlignY=60&descSize=18&animation=fadeIn" />
  <img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=12&height=240&section=header&text=ImageMaster&fontSize=82&fontColor=ffffff&fontAlignY=38&desc=Professional%20AI%20image%20enhancement%20·%20100%25%20local&descAlignY=60&descSize=18&animation=fadeIn" alt="ImageMaster" />
</picture>

<div align="center">

<a href="https://github.com/zWallk/imagemaster">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=24&pause=1100&color=8B5CF6&center=true&vCenter=true&width=680&lines=Drop+an+image.;AI+enhances+it+locally.;Nothing+ever+leaves+your+machine." alt="Typing SVG" />
</a>

<br />

<!-- ── Status badges ─────────────────────────────────── -->

[![CI](https://img.shields.io/github/actions/workflow/status/zWallk/imagemaster/ci.yml?branch=main&style=for-the-badge&label=CI&logo=githubactions&logoColor=white&color=8B5CF6&labelColor=1F2937)](https://github.com/zWallk/imagemaster/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/MIT-License-8B5CF6?style=for-the-badge&logo=opensourceinitiative&logoColor=white&labelColor=1F2937)](LICENSE)
[![Stars](https://img.shields.io/github/stars/zWallk/imagemaster?style=for-the-badge&logo=github&color=8B5CF6&logoColor=white&labelColor=1F2937)](https://github.com/zWallk/imagemaster/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/zWallk/imagemaster?style=for-the-badge&logo=git&logoColor=white&color=8B5CF6&labelColor=1F2937)](https://github.com/zWallk/imagemaster/commits)

<br />

<!-- ── Nav buttons ────────────────────────────────────── -->

<a href="#-quick-start">
  <img src="https://img.shields.io/badge/▶_Quick_Start-8B5CF6?style=for-the-badge&logoColor=white&labelColor=1F2937" alt="Quick Start" />
</a>
&nbsp;
<a href="#-ai-tools">
  <img src="https://img.shields.io/badge/🛠_Tools-1F2937?style=for-the-badge&logoColor=white" alt="Tools" />
</a>
&nbsp;
<a href="#-architecture">
  <img src="https://img.shields.io/badge/🏗_Architecture-1F2937?style=for-the-badge" alt="Architecture" />
</a>
&nbsp;
<a href="#-backend-api">
  <img src="https://img.shields.io/badge/🔌_API-1F2937?style=for-the-badge" alt="API" />
</a>
&nbsp;
<a href="#-roadmap">
  <img src="https://img.shields.io/badge/🗺_Roadmap-1F2937?style=for-the-badge" alt="Roadmap" />
</a>

</div>

<br />

<!-- ╔══════════════════════════════════════════════════════════════╗ -->
<!-- ║                            WHY                               ║ -->
<!-- ╚══════════════════════════════════════════════════════════════╝ -->

## ✨ Why ImageMaster?

> Most AI image tools send your photos to someone else's servers, charge per image, and watermark your output.
> **ImageMaster runs entirely on your machine.** You drop a file, the AI processes it locally, and the result never leaves your computer.

<div align="center">

|  | Cloud SaaS | <img src="https://img.shields.io/badge/ImageMaster-8B5CF6?style=flat-square&labelColor=1F2937" /> |
|:---|:---:|:---:|
| **Privacy** | Photos uploaded to remote servers | 🔒 100% local, fully offline |
| **Cost** | Subscriptions / per-image fees | 🆓 Free, MIT licensed |
| **API keys** | Required, often paid | ❌ None ever needed |
| **Limits** | Quotas, watermarks, file caps | ♾️ Unlimited |
| **Speed** | Network round-trip per image | ⚡ Local GPU acceleration |

</div>

<br />

<!-- ── Section divider ────────────────────────────────── -->
<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=12&height=2&section=header" width="100%" alt="" />

<br />

<!-- ╔══════════════════════════════════════════════════════════════╗ -->
<!-- ║                       HOW IT WORKS                           ║ -->
<!-- ╚══════════════════════════════════════════════════════════════╝ -->

## 🌀 How it works

```mermaid
flowchart LR
    A([📥 Drop image]):::input --> B{🎯 Pick a tool}:::choice
    B -->|Upscale| C[🔍 Real-ESRGAN]:::ai
    B -->|Faces| D[👤 GFPGAN]:::ai
    B -->|BG| E[✂️ rembg]:::ai
    B -->|More| F[🎨 9 tools total]:::ai
    C --> G([💾 Download]):::output
    D --> G
    E --> G
    F --> G

    classDef input fill:#8B5CF6,stroke:#6D28D9,color:#fff,stroke-width:2px
    classDef choice fill:#1F2937,stroke:#8B5CF6,color:#fff,stroke-width:2px
    classDef ai fill:#312E81,stroke:#A78BFA,color:#fff,stroke-width:1px
    classDef output fill:#10B981,stroke:#059669,color:#fff,stroke-width:2px
```

<br />

<!-- ╔══════════════════════════════════════════════════════════════╗ -->
<!-- ║                          AI TOOLS                            ║ -->
<!-- ╚══════════════════════════════════════════════════════════════╝ -->

## 🧰 AI Tools

<table>
<tr>
<td align="center" width="33%" valign="top">
<br />
🔍<br />
<b>AI Upscale</b><br /><br />
Real-ESRGAN x4plus<br />
<sub>2× / 4× / 8× · tile processing</sub>
<br /><br />
</td>
<td align="center" width="33%" valign="top">
<br />
👤<br />
<b>Face Restore</b><br /><br />
GFPGAN v1.4<br />
<sub>Old / blurry portraits</sub>
<br /><br />
</td>
<td align="center" width="33%" valign="top">
<br />
✂️<br />
<b>Remove BG</b><br /><br />
rembg (U2Net)<br />
<sub>5 model options</sub>
<br /><br />
</td>
</tr>
<tr>
<td align="center" valign="top">
<br />
🎨<br />
<b>Color Boost</b><br /><br />
CLAHE + saturation<br />
<sub>Pop existing colors</sub>
<br /><br />
</td>
<td align="center" valign="top">
<br />
🧹<br />
<b>Denoise</b><br /><br />
OpenCV NLMeans<br />
<sub>Adjustable strength</sub>
<br /><br />
</td>
<td align="center" valign="top">
<br />
🪄<br />
<b>Remove Object</b><br /><br />
TELEA inpainting<br />
<sub>LaMa coming soon</sub>
<br /><br />
</td>
</tr>
<tr>
<td align="center" valign="top">
<br />
🎛️<br />
<b>Adjustments</b><br /><br />
Pillow filters<br />
<sub>B/C/S + 7 filters</sub>
<br /><br />
</td>
<td align="center" valign="top">
<br />
🔄<br />
<b>Convert</b><br /><br />
Format conversion<br />
<sub>JPG · PNG · WEBP · AVIF</sub>
<br /><br />
</td>
<td align="center" valign="top">
<br />
📦<br />
<b>Compress</b><br /><br />
Quality control<br />
<sub>Slider 10–99%</sub>
<br /><br />
</td>
</tr>
</table>

> [!NOTE]
> **Color Boost** enhances existing colors via CLAHE — it does **not** colorize grayscale photos. True AI colorization (DeOldify) is on the [roadmap](#-roadmap).

<br />

<!-- ── Section divider ────────────────────────────────── -->
<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=12&height=2&section=header" width="100%" alt="" />

<br />

<!-- ╔══════════════════════════════════════════════════════════════╗ -->
<!-- ║                         QUICK START                          ║ -->
<!-- ╚══════════════════════════════════════════════════════════════╝ -->

## 🚀 Quick Start

<details open>
<summary><b>🐳 &nbsp;Docker — recommended (3 commands)</b></summary>

<br />

```bash
git clone https://github.com/zWallk/imagemaster.git
cd imagemaster
docker compose up
```

Then open <kbd>**http://localhost:3000**</kbd> 🎉

> [!TIP]
> First run downloads AI models on demand from HuggingFace / GitHub. Total ~1–2 GB depending on which tools you actually use.

</details>

<details>
<summary><b>🛠️ &nbsp;Manual install</b></summary>

<br />

**Requirements:** Python 3.10/3.11 · Node.js 18+ · CUDA 11.8+ *(optional, GPU only)*

```bash
git clone https://github.com/zWallk/imagemaster.git
cd imagemaster
```

**Backend**
```bash
cd backend
python -m venv venv
source venv/bin/activate         # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

**Frontend**
```bash
cd ../frontend
npm install
npx prisma generate
npx prisma migrate deploy
```

**Run everything**
```bash
cd ..
./scripts/start.sh               # Windows: scripts\start.bat
```

</details>

<br />

<!-- ╔══════════════════════════════════════════════════════════════╗ -->
<!-- ║                        ARCHITECTURE                          ║ -->
<!-- ╚══════════════════════════════════════════════════════════════╝ -->

## 🏗️ Architecture

```mermaid
flowchart TB
    subgraph Browser ["🌐 Browser"]
        UI["Next.js 16 UI<br/>React + Tailwind"]
        ZS["Zustand state"]
        PR[("Prisma + SQLite<br/>edit history")]
        UI <--> ZS
        UI <--> PR
    end

    subgraph Server ["⚙️ FastAPI server :8000"]
        RT["Routers<br/>/upscale /restore /…"]
        FV["File validator<br/>type + 50 MB cap"]
        RL["Rate limiter<br/>10–20 req/min"]
        RT --> FV
        RT --> RL
    end

    subgraph Models ["🧠 AI Models — local"]
        M1["Real-ESRGAN"]
        M2["GFPGAN"]
        M3["rembg / U2Net"]
        M4["OpenCV pipelines"]
    end

    UI -- "HTTP multipart" --> RT
    RT --> M1
    RT --> M2
    RT --> M3
    RT --> M4

    style UI fill:#8B5CF6,stroke:#6D28D9,color:#fff
    style RT fill:#1F2937,stroke:#8B5CF6,color:#fff
    style M1 fill:#312E81,stroke:#A78BFA,color:#fff
    style M2 fill:#312E81,stroke:#A78BFA,color:#fff
    style M3 fill:#312E81,stroke:#A78BFA,color:#fff
    style M4 fill:#312E81,stroke:#A78BFA,color:#fff
```

<br />

<!-- ╔══════════════════════════════════════════════════════════════╗ -->
<!-- ║                          TECH STACK                          ║ -->
<!-- ╚══════════════════════════════════════════════════════════════╝ -->

## 💎 Tech stack

<div align="center">

<img src="https://skillicons.dev/icons?i=ts,nextjs,tailwind,react,prisma&theme=dark" alt="Frontend stack" />

<sub><b>Frontend</b> · Next.js 16 · TypeScript · Tailwind · Zustand · Prisma + SQLite</sub>

<br /><br />

<img src="https://skillicons.dev/icons?i=python,fastapi,pytorch,opencv,docker&theme=dark" alt="Backend stack" />

<sub><b>Backend</b> · FastAPI · Python 3.11 · PyTorch · OpenCV · Docker</sub>

</div>

<br />

<!-- ╔══════════════════════════════════════════════════════════════╗ -->
<!-- ║                            PAGES                             ║ -->
<!-- ╚══════════════════════════════════════════════════════════════╝ -->

## 🗺️ Pages

| Route | What lives here |
|:------|:----------------|
| `/` | Landing page |
| `/editor` | Main AI editor |
| `/history` | Edit history (SQLite, paginated) |
| `/settings` | Backend URL, GPU info, storage |

<br />

<!-- ╔══════════════════════════════════════════════════════════════╗ -->
<!-- ║                       PROJECT STRUCTURE                      ║ -->
<!-- ╚══════════════════════════════════════════════════════════════╝ -->

## 📁 Project structure

```text
imagemaster/
├── 🎨 frontend/                  Next.js 16 + TypeScript
│   ├── app/
│   │   ├── page.tsx              Landing
│   │   ├── editor/page.tsx       Editor
│   │   ├── history/page.tsx      History (cursor pagination)
│   │   ├── settings/page.tsx     Settings
│   │   └── api/history/          REST: GET (paginated) / POST
│   ├── components/
│   │   ├── ui/                   Button, Card, Badge, Input, Slider, Skeleton
│   │   ├── ToolPanel.tsx         Left sidebar with 3 tool categories
│   │   ├── ImageUploader.tsx     Drag & drop + clipboard paste
│   │   ├── ImageEditor.tsx       Canvas with zoom controls
│   │   ├── BeforeAfterSlider.tsx
│   │   └── tools/                10 tool panels
│   ├── lib/
│   │   ├── api.ts                Typed backend client w/ offline detection
│   │   ├── store.ts              Zustand global state
│   │   └── prisma.ts             Prisma singleton
│   └── prisma/schema.prisma      Project · Image · Edit models
│
├── ⚙️  backend/                  FastAPI + Python 3.11
│   ├── main.py                   CORS · global error handler · rate limiter
│   ├── routers/                  One router per tool
│   ├── services/
│   │   ├── file_validator.py     Type + 50 MB size validation
│   │   └── image_utils.py
│   └── requirements.txt
│
├── 🐳 docker-compose.yml
├── 🔧 pyproject.toml             ruff config
└── 🤖 .github/workflows/ci.yml   Python lint · TS typecheck · ESLint
```

<br />

<!-- ── Section divider ────────────────────────────────── -->
<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=12&height=2&section=header" width="100%" alt="" />

<br />

<!-- ╔══════════════════════════════════════════════════════════════╗ -->
<!-- ║                          BACKEND API                         ║ -->
<!-- ╚══════════════════════════════════════════════════════════════╝ -->

## 🔌 Backend API

**Base URL:** `http://localhost:8000`
**Response:** `{ success, url, ... }` or `{ success: false, error, code }`

<table>
  <tr>
    <th>Method</th>
    <th>Endpoint</th>
    <th align="center">Rate limit</th>
  </tr>
  <tr><td><img src="https://img.shields.io/badge/GET-10B981?style=flat-square&labelColor=1F2937" /></td><td><code>/health</code></td><td align="center">—</td></tr>
  <tr><td><img src="https://img.shields.io/badge/POST-3B82F6?style=flat-square&labelColor=1F2937" /></td><td><code>/api/upscale/</code></td><td align="center"><kbd>10/min</kbd></td></tr>
  <tr><td><img src="https://img.shields.io/badge/POST-3B82F6?style=flat-square&labelColor=1F2937" /></td><td><code>/api/remove-bg/</code></td><td align="center"><kbd>10/min</kbd></td></tr>
  <tr><td><img src="https://img.shields.io/badge/POST-3B82F6?style=flat-square&labelColor=1F2937" /></td><td><code>/api/restore/</code></td><td align="center"><kbd>10/min</kbd></td></tr>
  <tr><td><img src="https://img.shields.io/badge/POST-3B82F6?style=flat-square&labelColor=1F2937" /></td><td><code>/api/colorize/</code></td><td align="center"><kbd>20/min</kbd></td></tr>
  <tr><td><img src="https://img.shields.io/badge/POST-3B82F6?style=flat-square&labelColor=1F2937" /></td><td><code>/api/denoise/</code></td><td align="center"><kbd>20/min</kbd></td></tr>
  <tr><td><img src="https://img.shields.io/badge/POST-3B82F6?style=flat-square&labelColor=1F2937" /></td><td><code>/api/inpaint/</code></td><td align="center"><kbd>10/min</kbd></td></tr>
  <tr><td><img src="https://img.shields.io/badge/POST-3B82F6?style=flat-square&labelColor=1F2937" /></td><td><code>/api/edit/adjust</code></td><td align="center"><kbd>20/min</kbd></td></tr>
  <tr><td><img src="https://img.shields.io/badge/POST-3B82F6?style=flat-square&labelColor=1F2937" /></td><td><code>/api/edit/rotate</code></td><td align="center">—</td></tr>
  <tr><td><img src="https://img.shields.io/badge/POST-3B82F6?style=flat-square&labelColor=1F2937" /></td><td><code>/api/convert/</code></td><td align="center">—</td></tr>
  <tr><td><img src="https://img.shields.io/badge/POST-3B82F6?style=flat-square&labelColor=1F2937" /></td><td><code>/api/edit/compress</code></td><td align="center">—</td></tr>
</table>

> [!IMPORTANT]
> **File limit:** 50 MB · **Supported types:** JPG, PNG, WEBP, BMP, TIFF, HEIC

<br />

<!-- ╔══════════════════════════════════════════════════════════════╗ -->
<!-- ║                         ENVIRONMENT                          ║ -->
<!-- ╚══════════════════════════════════════════════════════════════╝ -->

## ⚙️ Environment

<details>
<summary><b><code>backend/.env</code></b></summary>

```env
CUDA_VISIBLE_DEVICES=0    # -1 for CPU only
TILE_SIZE=512             # Reduce to 256 if CUDA out-of-memory
```
</details>

<details>
<summary><b><code>frontend/.env.local</code></b></summary>

```env
DATABASE_URL="file:./prisma/dev.db"
NEXT_PUBLIC_API_URL="http://localhost:8000"
```
</details>

<br />

<!-- ╔══════════════════════════════════════════════════════════════╗ -->
<!-- ║                       TROUBLESHOOTING                        ║ -->
<!-- ╚══════════════════════════════════════════════════════════════╝ -->

## 🩹 Troubleshooting

<details>
<summary><b>💥 CUDA out of memory</b></summary>

<br />

Lower the tile size in `backend/.env`:
```env
TILE_SIZE=256
```
</details>

<details>
<summary><b>📦 <code>onnxruntime</code> missing</b></summary>

<br />

```bash
pip install onnxruntime           # CPU
pip install onnxruntime-gpu       # GPU
```
</details>

<details>
<summary><b>🎮 PyTorch doesn't see the GPU</b></summary>

<br />

Reinstall PyTorch from <https://pytorch.org> with the matching CUDA version.
</details>

<details>
<summary><b>🐛 <code>basicsr</code> import error</b></summary>

<br />

Open `basicsr/data/degradations.py` and replace `functional_tensor` → `functional`.
</details>

<details>
<summary><b>🔌 Frontend shows "Backend offline"</b></summary>

<br />

Run `./scripts/start.sh` and wait ~5 seconds while models initialize.
</details>

<br />

<!-- ── Section divider ────────────────────────────────── -->
<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=12&height=2&section=header" width="100%" alt="" />

<br />

<!-- ╔══════════════════════════════════════════════════════════════╗ -->
<!-- ║                           ROADMAP                            ║ -->
<!-- ╚══════════════════════════════════════════════════════════════╝ -->

## 🗺️ Roadmap

```mermaid
gantt
    title  ImageMaster — Next features
    dateFormat  YYYY-MM-DD
    axisFormat  %b
    section AI Models
    DeOldify / DDColor colorization     :a1, 2026-05-01, 30d
    LaMa deep inpainting                :a2, after a1, 30d
    CodeFormer face restoration         :a3, after a2, 21d
    Stable Diffusion (optional)         :a4, after a3, 45d
    section UX
    Batch processing                    :b1, 2026-05-01, 21d
    WebSocket progress streaming        :b2, after b1, 14d
    PWA support                         :b3, after b2, 14d
```

<br />

<!-- ╔══════════════════════════════════════════════════════════════╗ -->
<!-- ║                         CONTRIBUTING                         ║ -->
<!-- ╚══════════════════════════════════════════════════════════════╝ -->

## 🤝 Contributing

Contributions welcome! The only hard rule: keep the project **100% local** — no cloud APIs, no telemetry.

```bash
# 1. Fork & clone
# 2. Create your branch
git checkout -b feat/your-feature

# 3. Commit (conventional commits)
git commit -m "feat: add awesome thing"

# 4. Push & open a PR
```

**Accepted prefixes:**
<img src="https://img.shields.io/badge/feat-10B981?style=flat-square&labelColor=1F2937" />
<img src="https://img.shields.io/badge/fix-EF4444?style=flat-square&labelColor=1F2937" />
<img src="https://img.shields.io/badge/chore-6B7280?style=flat-square&labelColor=1F2937" />
<img src="https://img.shields.io/badge/docs-3B82F6?style=flat-square&labelColor=1F2937" />
<img src="https://img.shields.io/badge/refactor-F59E0B?style=flat-square&labelColor=1F2937" />
<img src="https://img.shields.io/badge/test-8B5CF6?style=flat-square&labelColor=1F2937" />

<br />

<div align="center">

### 💜 Contributors

<a href="https://github.com/zWallk/imagemaster/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=zWallk/imagemaster" alt="Contributors" />
</a>

</div>

<br />

<!-- ╔══════════════════════════════════════════════════════════════╗ -->
<!-- ║                           LICENSE                            ║ -->
<!-- ╚══════════════════════════════════════════════════════════════╝ -->

## 📜 License

Released under the [MIT License](LICENSE) © [zWallk](https://github.com/zWallk)

<br />

<!-- ╔══════════════════════════════════════════════════════════════╗ -->
<!-- ║                         FOOTER BANNER                        ║ -->
<!-- ╚══════════════════════════════════════════════════════════════╝ -->

<div align="center">

### If this project helped you, give it a ⭐ — it really helps.

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://capsule-render.vercel.app/api?type=waving&color=0:8B5CF6,50:7C3AED,100:1F2937&height=140&section=footer&text=Built%20with%20%E2%9D%A4%EF%B8%8F%20for%20people%20who%20care%20about%20their%20data&fontSize=16&fontColor=ffffff&fontAlignY=72&animation=fadeIn&reversal=true" />
  <source media="(prefers-color-scheme: light)" srcset="https://capsule-render.vercel.app/api?type=waving&color=0:6D28D9,50:8B5CF6,100:A78BFA&height=140&section=footer&text=Built%20with%20%E2%9D%A4%EF%B8%8F%20for%20people%20who%20care%20about%20their%20data&fontSize=16&fontColor=ffffff&fontAlignY=72&animation=fadeIn&reversal=true" />
  <img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=12&height=140&section=footer&text=Built%20with%20%E2%9D%A4%EF%B8%8F%20for%20people%20who%20care%20about%20their%20data&fontSize=16&fontColor=ffffff&fontAlignY=72&animation=fadeIn&reversal=true" alt="Footer" />
</picture>

</div>
