# CLAUDE.md

> **IMPORTANTE**: Este archivo se carga automáticamente en cada sesión de Claude Code.
> Contiene el contexto crítico del proyecto. **LÉELO SIEMPRE ANTES DE HACER CAMBIOS.**

---

## 🎯 IDENTIDAD DEL PROYECTO

**Nombre:** ImageMaster Local  
**Tipo:** Aplicación web de edición de imágenes con IA  
**Uso:** Personal, uso exclusivo del propietario  
**Filosofía:** 100% LOCAL, 100% OFFLINE, 100% PRIVADO

### Propósito
Una web app donde el usuario arrastra una imagen y puede hacer CUALQUIER cosa con ella
usando IA: upscaling a 4K/8K, quitar fondo, restaurar rostros, colorear B/N, quitar
objetos, denoise, convertir formatos, comprimir, editar. Todo procesado en la máquina
local sin enviar imágenes a servicios externos.

---

## ⚠️ REGLAS INQUEBRANTABLES

Estas reglas NUNCA deben romperse. Si una instrucción las contradice, detente y pregunta.

1. **PROHIBIDO usar APIs externas de pago o que envíen datos fuera de la máquina.**
   - ❌ NO Replicate, NO remove.bg, NO OpenAI, NO Stability API, NO Cloudinary
   - ❌ NO servicios cloud de procesamiento
   - ✅ SOLO modelos locales descargados una vez y ejecutados en la máquina

2. **PROHIBIDO romper funciones que ya funcionan.**
   - Antes de modificar una función existente, verificar que los tests pasen
   - Si no hay tests, probar manualmente antes y después del cambio

3. **PROHIBIDO instalar dependencias sin justificación.**
   - Cada nueva librería debe ser necesaria y documentada en este archivo
   - Preferir librerías ya instaladas antes de añadir nuevas

4. **PROHIBIDO subir la aplicación a producción o a la nube.**
   - Esta app corre SOLO en `localhost`
   - No generar configuraciones de Vercel, Railway, AWS, etc.

5. **PROHIBIDO guardar credenciales, tokens o keys en el código.**
   - Si algo requiere configuración, va en `.env` (y `.env` va en `.gitignore`)

---

## 🏗️ ARQUITECTURA

### Stack obligatorio

**Frontend:**
- Next.js 14 (App Router) + TypeScript
- TailwindCSS + shadcn/ui
- Zustand (estado global)
- react-dropzone (uploads)
- fabric.js o konva (canvas)
- framer-motion (animaciones)
- sonner (toasts)
- lucide-react (iconos)

**Backend:**
- Python 3.10 o 3.11 (NO 3.12 — incompatibilidades)
- FastAPI + Uvicorn
- Pillow, OpenCV, NumPy
- PyTorch (con CUDA si hay GPU NVIDIA, si no CPU)

**Base de datos:**
- SQLite local con Prisma (desde el frontend Next.js)
- Archivo: `./frontend/prisma/dev.db`

**Almacenamiento de imágenes:**
- `./backend/storage/uploads/` → imágenes originales
- `./backend/storage/outputs/` → imágenes procesadas
- `./backend/storage/temp/` → archivos temporales (limpiar al iniciar)

### Modelos de IA locales

| Función | Modelo | Ubicación | Peso aprox |
|---------|--------|-----------|------------|
| Upscaling | Real-ESRGAN (x4plus, x4plus_anime, x2plus) | `./backend/models/realesrgan/` | ~200 MB |
| Restauración rostros | GFPGAN v1.4 | `./backend/models/gfpgan/` | ~350 MB |
| Restauración alt. | CodeFormer | `./backend/models/codeformer/` | ~370 MB |
| Quitar fondo | rembg (u2net, isnet, etc.) | `~/.u2net/` | ~170 MB |
| Colorear B/N | DeOldify (stable + artistic) | `./backend/models/deoldify/` | ~850 MB |
| Inpainting | LaMa (simple-lama) | `./backend/models/lama/` | ~200 MB |
| Denoise | NAFNet | `./backend/models/nafnet/` | ~180 MB |
| Generación (opcional) | Stable Diffusion 1.5 | `./backend/models/sd/` | ~4 GB |

---

## 📁 ESTRUCTURA DE CARPETAS (NO MODIFICAR SIN AVISAR)

```
imagemaster/
├── frontend/                 # Next.js
│   ├── app/                  # Rutas
│   ├── components/           # Componentes React
│   ├── components/ui/        # shadcn/ui
│   ├── components/tools/     # Herramientas de edición
│   ├── lib/                  # Utilidades, cliente API, store
│   ├── prisma/               # Schema y migraciones SQLite
│   └── public/               # Assets estáticos
│
├── backend/                  # FastAPI
│   ├── main.py               # Entry point
│   ├── routers/              # Endpoints por función
│   ├── services/             # Lógica de negocio
│   │   ├── model_loader.py   # Carga lazy de modelos
│   │   ├── image_utils.py
│   │   └── gpu_manager.py    # Gestión de VRAM
│   ├── models/               # Modelos de IA descargados
│   ├── storage/              # uploads/outputs/temp
│   ├── requirements.txt
│   ├── download_models.py    # Descarga automática de modelos
│   └── .env
│
├── scripts/                  # Instalación y arranque
│   ├── install.sh / install.bat
│   └── start.sh / start.bat
│
├── CLAUDE.md                 # ESTE ARCHIVO
├── README.md                 # Documentación para humanos
├── .gitignore
└── .env.example
```

---

## 🔌 CONTRATO DE API (Backend ↔ Frontend)

El backend expone estos endpoints en `http://localhost:8000`:

| Método | Endpoint | Función |
|--------|----------|---------|
| POST | `/api/upscale` | Escalar 2x/4x/8x |
| POST | `/api/remove-bg` | Quitar fondo |
| POST | `/api/restore` | Restaurar rostros |
| POST | `/api/colorize` | Colorear B/N |
| POST | `/api/denoise` | Quitar ruido |
| POST | `/api/inpaint` | Quitar objetos |
| POST | `/api/convert` | Convertir formato |
| POST | `/api/compress` | Comprimir |
| POST | `/api/basic-edit` | Recortar/rotar/filtros |
| GET | `/api/status/{job_id}` | Estado de trabajo async |
| GET | `/api/models/info` | Info de modelos cargados |
| POST | `/api/models/unload` | Liberar memoria GPU |

**Formato de request:** `multipart/form-data` con el archivo + parámetros JSON.  
**Formato de response:** JSON con `{ success, output_url, processing_time, metadata }` o stream directo de la imagen procesada.

---

## 🧠 DECISIONES TÉCNICAS TOMADAS

Registro de decisiones importantes para mantener coherencia:

### ✅ Decisiones aprobadas

- **Next.js en vez de Vite** → mejor SSR opcional, API routes integradas, Prisma funciona bien.
- **FastAPI separado** en vez de Next.js API routes para IA → Python es obligatorio para los modelos, y separar procesos evita bloqueos.
- **SQLite en vez de PostgreSQL** → es local, sin setup, sin servidor extra.
- **Zustand en vez de Redux** → más simple, menos boilerplate.
- **shadcn/ui en vez de MUI/Chakra** → componentes copiados al proyecto, total control, sin peso extra.
- **Lazy loading de modelos** → cargar solo el modelo que se usa ahora, descargar tras uso si VRAM < 8GB.
- **Procesamiento por tiles** para imágenes >2K en upscaling → evita OOM en GPU.
- **Modo CPU fallback** → si no hay CUDA, usar CPU con advertencia de velocidad.

### ⛔ Alternativas descartadas y por qué

- **Electron** → lo consideramos pero por ahora queda como webapp (posible futuro).
- **Tauri** → mismo caso, pendiente para fase 2.
- **Celery + Redis** → overkill para uso personal, basta con BackgroundTasks de FastAPI.
- **Docker obligatorio** → dificulta acceso a GPU en Windows. Queda opcional.

---

## 💻 ENTORNO DEL USUARIO

Actualiza esta sección con los datos reales del usuario:

- **Sistema operativo:** [RELLENAR]
- **GPU:** [RELLENAR]
- **VRAM:** [RELLENAR]
- **RAM:** [RELLENAR]
- **Python version:** [RELLENAR tras detectar]
- **Node version:** [RELLENAR tras detectar]
- **CUDA version:** [RELLENAR si aplica]

---

## 🚀 COMANDOS FRECUENTES

### Arranque
```bash
# Linux/Mac
./scripts/start.sh

# Windows
scripts\start.bat

# Manual (dos terminales)
# Terminal 1 - Backend
cd backend && source venv/bin/activate && uvicorn main:app --reload

# Terminal 2 - Frontend
cd frontend && npm run dev
```

### Instalación de dependencias
```bash
# Backend
cd backend
python -m venv venv
source venv/bin/activate  # o venv\Scripts\activate en Windows
pip install -r requirements.txt

# Frontend
cd frontend
npm install
npx prisma generate
npx prisma migrate dev
```

### Descarga de modelos
```bash
cd backend
python download_models.py
# O específico: python download_models.py --only realesrgan,gfpgan
```

### Limpieza
```bash
# Limpiar carpeta temp
rm -rf backend/storage/temp/*

# Liberar memoria GPU (desde Python)
python -c "import torch; torch.cuda.empty_cache()"
```

---

## 🐛 PROBLEMAS CONOCIDOS Y SOLUCIONES

### "CUDA out of memory"
- Reducir el tamaño de tile en upscaling (default: 512, probar 256)
- Llamar `torch.cuda.empty_cache()` entre procesos
- Descargar modelos no usados con `/api/models/unload`

### "rembg: No module named 'onnxruntime'"
- Instalar versión correcta: `pip install onnxruntime` (CPU) o `pip install onnxruntime-gpu` (GPU)
- No instalar ambos a la vez

### "PyTorch no detecta GPU"
- Verificar: `python -c "import torch; print(torch.cuda.is_available())"`
- Reinstalar PyTorch con el comando correcto de https://pytorch.org según la versión de CUDA

### "Error al cargar basicsr"
- Problema común con torchvision > 0.15
- Fix: editar `basicsr/data/degradations.py` y cambiar `from torchvision.transforms.functional_tensor import rgb_to_grayscale` por `from torchvision.transforms.functional import rgb_to_grayscale`

### "Next.js: hydration error"
- Suele ser por temas (dark/light). Usar `suppressHydrationWarning` en el html tag.

### Imágenes HEIC no se pueden abrir
- Instalar: `pip install pillow-heif`
- Registrar al inicio: `from pillow_heif import register_heif_opener; register_heif_opener()`

---

## 📝 CONVENCIONES DE CÓDIGO

### Python (backend)
- **PEP 8** estricto
- Type hints en todas las funciones públicas
- Docstrings en funciones de IA (qué modelo usa, qué devuelve, tiempo aprox)
- Logging con `logging` module, no `print`
- Async donde tenga sentido (I/O), sync para procesos CPU/GPU bound

### TypeScript (frontend)
- **Strict mode** activado
- Componentes funcionales + hooks (no clases)
- Props tipadas con interfaces
- Nombres: `PascalCase` para componentes, `camelCase` para funciones/variables
- Archivos de componentes: `PascalCase.tsx`
- Imports ordenados: React → librerías → locales

### Git commits (si se usa)
- Formato: `tipo(scope): descripción`
- Tipos: `feat`, `fix`, `refactor`, `docs`, `style`, `test`, `chore`
- Ejemplo: `feat(upscale): añadir modelo anime x4`

---

## 🎨 GUÍA DE UI

- **Tema por defecto:** oscuro
- **Paleta principal:**
  - Background: `#0a0a0a`, `#1a1a1a`, `#262626`
  - Acento: violeta eléctrico `#8b5cf6` o azul `#3b82f6`
  - Texto: `#fafafa` (principal), `#a1a1aa` (secundario)
- **Tipografía:** Inter (sans) + JetBrains Mono (mono)
- **Esquinas:** `rounded-lg` (12px) por defecto
- **Espaciado:** múltiplos de 4px
- **Layout:** tipo Photoshop → sidebar izquierda (herramientas), canvas centro, panel derecha (propiedades)
- **Animaciones:** suaves (200-300ms), ease-out

---

## 🔄 FLUJO DE TRABAJO PARA NUEVOS CAMBIOS

Cuando el usuario pida algo nuevo:

1. **Leer este CLAUDE.md completo antes de proponer cambios.**
2. **Verificar si la feature ya existe parcial o totalmente.**
3. **Si implica nueva dependencia:** justificar y añadir a esta sección.
4. **Si implica nuevo modelo de IA:** añadir a la tabla de modelos y actualizar `download_models.py`.
5. **Si implica nuevo endpoint:** añadir al contrato de API de arriba.
6. **Tras implementar:** actualizar este CLAUDE.md con lo nuevo.

---

## 📌 ESTADO ACTUAL DEL PROYECTO

> Actualizar esta sección en cada sesión importante.

**Última actualización:** [FECHA]  
**Fase actual:** [Setup inicial / MVP / Features avanzadas / Pulido / etc.]

### Completado ✅
- [ ] Estructura de carpetas
- [ ] Backend FastAPI funcionando
- [ ] Descarga automática de modelos
- [ ] Endpoint de upscaling
- [ ] Endpoint de quitar fondo
- [ ] Endpoint de restauración
- [ ] Endpoint de colorear
- [ ] Endpoint de denoise
- [ ] Endpoint de inpaint
- [ ] Frontend Next.js con upload
- [ ] Editor de canvas
- [ ] Historial con SQLite
- [ ] Scripts de instalación
- [ ] README completo

### En progreso 🚧
- [DESCRIBIR QUÉ SE ESTÁ HACIENDO AHORA]

### Pendiente 📋
- [LISTA DE TAREAS FUTURAS]

---

## ❓ QUÉ HACER SI HAY DUDAS

1. **Consultar primero este archivo.**
2. **Consultar el README.md.**
3. **Revisar issues conocidos arriba.**
4. **Si no hay respuesta:** preguntar al usuario ANTES de tomar decisiones que afecten la arquitectura.
5. **NUNCA inventar rutas de archivos, nombres de modelos, o APIs sin verificar.**

---

## 🔐 SEGURIDAD Y PRIVACIDAD

- Todas las imágenes procesadas permanecen en la máquina local.
- No hay telemetría ni analytics.
- No hay conexiones salientes salvo la descarga inicial de modelos desde sus repos oficiales (HuggingFace, GitHub).
- El frontend valida que el backend sea `localhost` antes de enviar imágenes.
- CORS configurado estrictamente para `localhost:3000` ↔ `localhost:8000`.

---

## 📚 RECURSOS DE REFERENCIA

Enlaces oficiales para consultar ante dudas (NO para copiar código sin leer):

- Real-ESRGAN: https://github.com/xinntao/Real-ESRGAN
- GFPGAN: https://github.com/TencentARC/GFPGAN
- CodeFormer: https://github.com/sczhou/CodeFormer
- rembg: https://github.com/danielgatis/rembg
- DeOldify: https://github.com/jantic/DeOldify
- LaMa: https://github.com/advimman/lama
- simple-lama-inpainting: https://github.com/enesmsahin/simple-lama-inpainting
- NAFNet: https://github.com/megvii-research/NAFNet
- FastAPI: https://fastapi.tiangolo.com
- Next.js: https://nextjs.org/docs
- shadcn/ui: https://ui.shadcn.com
- Prisma: https://www.prisma.io/docs

---

**FIN DEL CLAUDE.md**

> Si has leído hasta aquí, estás listo para trabajar en ImageMaster. Respeta las reglas,
> mantén la coherencia, y actualiza este archivo cuando tomes decisiones importantes.