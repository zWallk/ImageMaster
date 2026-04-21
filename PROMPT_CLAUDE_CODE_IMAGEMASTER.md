# 🎨 PROMPT MAESTRO PARA CLAUDE CODE
## Proyecto: ImageMaster Local - Editor de Imágenes con IA 100% Offline

---

## 📋 INSTRUCCIONES PARA CLAUDE CODE

Copia y pega TODO el siguiente bloque en Claude Code. Está diseñado para que construya la aplicación completa de forma autónoma.

---

## 🚀 PROMPT COMPLETO (COPIAR DESDE AQUÍ)

```
Hola Claude Code. Vas a construir una aplicación web LOCAL completa llamada "ImageMaster" 
que funciona 100% en mi máquina sin depender de APIs externas ni internet (salvo la 
descarga inicial de modelos). Es para uso personal mío.

## OBJETIVO DEL PROYECTO
Una web app local donde yo arrastre cualquier imagen y pueda hacer TODO con ella usando 
IA: mejorar calidad, escalar a 4K/8K, quitar fondo, restaurar, colorear, quitar objetos, 
convertir formatos, comprimir, y más.

## STACK TÉCNICO OBLIGATORIO

### Frontend:
- **Next.js 14** con App Router y TypeScript
- **TailwindCSS** + **shadcn/ui** para componentes
- **Lucide React** para iconos
- **react-dropzone** para drag & drop
- **react-compare-slider** para comparar antes/después
- **fabric.js** o **konva** para canvas de edición
- **zustand** para estado global
- **sonner** para notificaciones toast

### Backend (microservicio Python):
- **FastAPI** como servidor
- **Uvicorn** como ASGI server
- **Pillow (PIL)** para manipulación básica
- **OpenCV (cv2)** para procesamiento avanzado
- **NumPy** para arrays
- **Sharp** (vía Node) para conversiones rápidas

### Modelos de IA (TODOS LOCALES, descargados una vez):
- **Real-ESRGAN** → upscaling a 2x, 4x, 8x (Full HD, 4K, 8K)
- **GFPGAN** → restauración de rostros
- **CodeFormer** → restauración alternativa de rostros
- **rembg** (con U2Net) → quitar fondo
- **LaMa** (simple-lama-inpainting) → quitar objetos/inpainting
- **DeOldify** → colorear fotos en blanco y negro
- **NAFNet** → quitar ruido y desenfoque
- **Stable Diffusion** (opcional, solo si tengo GPU con >8GB VRAM) → outpainting y generación

### Librerías Python completas a instalar:
```
fastapi
uvicorn[standard]
python-multipart
pillow
opencv-python
numpy
torch
torchvision
realesrgan
gfpgan
basicsr
facexlib
rembg[cpu]  # o rembg[gpu] si tengo CUDA
simple-lama-inpainting
onnxruntime  # o onnxruntime-gpu
transformers
diffusers  # opcional para SD
accelerate
safetensors
scikit-image
imageio
tqdm
requests
```

### Almacenamiento local:
- **SQLite** con **Prisma** para historial de ediciones
- Sistema de archivos local para imágenes en `./storage/`

## ESTRUCTURA DEL PROYECTO

Crea esta estructura exacta:

```
imagemaster/
├── frontend/                      # Next.js app
│   ├── app/
│   │   ├── page.tsx              # Landing + editor principal
│   │   ├── layout.tsx
│   │   ├── history/page.tsx      # Historial de ediciones
│   │   ├── settings/page.tsx     # Configuración
│   │   └── api/
│   │       └── proxy/route.ts    # Proxy al backend Python
│   ├── components/
│   │   ├── ui/                   # Componentes shadcn
│   │   ├── ImageUploader.tsx
│   │   ├── ImageEditor.tsx
│   │   ├── ToolPanel.tsx
│   │   ├── BeforeAfterSlider.tsx
│   │   ├── ProcessingQueue.tsx
│   │   └── tools/
│   │       ├── UpscaleTool.tsx
│   │       ├── RemoveBgTool.tsx
│   │       ├── RestoreTool.tsx
│   │       ├── ColorizeTool.tsx
│   │       ├── DenoiseTool.tsx
│   │       ├── InpaintTool.tsx
│   │       ├── CropTool.tsx
│   │       ├── FiltersTool.tsx
│   │       ├── ConvertTool.tsx
│   │       └── CompressTool.tsx
│   ├── lib/
│   │   ├── api.ts                # Cliente del backend
│   │   ├── utils.ts
│   │   └── store.ts              # Zustand store
│   ├── prisma/
│   │   └── schema.prisma
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   └── next.config.js
│
├── backend/                       # FastAPI + IA
│   ├── main.py                   # Entry point FastAPI
│   ├── routers/
│   │   ├── upscale.py
│   │   ├── remove_bg.py
│   │   ├── restore.py
│   │   ├── colorize.py
│   │   ├── denoise.py
│   │   ├── inpaint.py
│   │   ├── convert.py
│   │   └── basic_edit.py
│   ├── services/
│   │   ├── model_loader.py       # Carga lazy de modelos
│   │   ├── image_utils.py
│   │   └── gpu_manager.py
│   ├── models/                   # Modelos descargados aquí
│   │   └── .gitkeep
│   ├── storage/
│   │   ├── uploads/
│   │   ├── outputs/
│   │   └── temp/
│   ├── requirements.txt
│   ├── download_models.py        # Script para descargar todos los modelos
│   └── .env
│
├── scripts/
│   ├── install.sh                # Instalación automática Linux/Mac
│   ├── install.bat               # Instalación Windows
│   ├── start.sh                  # Inicia frontend + backend
│   └── start.bat
│
├── README.md
├── .gitignore
└── docker-compose.yml            # Opcional, para empaquetar todo
```

## FUNCIONALIDADES A IMPLEMENTAR (TODAS)

### 1. Upload y gestión
- Drag & drop de imágenes (JPG, PNG, WEBP, HEIC, TIFF, BMP)
- Pegar desde portapapeles (Ctrl+V)
- Múltiples imágenes en batch
- Preview inmediato
- Historial persistente en SQLite

### 2. Mejora de calidad (Real-ESRGAN)
- Upscale 2x, 4x, 8x
- Presets: "Full HD (1080p)", "2K", "4K", "8K"
- Modelos: RealESRGAN_x4plus, RealESRGAN_x4plus_anime_6B, RealESRNet_x4plus
- Slider antes/después

### 3. Restauración de rostros (GFPGAN + CodeFormer)
- Restaurar fotos viejas
- Mejorar rostros borrosos
- Control de intensidad (0-100%)

### 4. Quitar fondo (rembg)
- Modelos: u2net, u2netp, u2net_human_seg, isnet-general-use, isnet-anime
- Fondo transparente, color sólido, o reemplazo con otra imagen
- Refinamiento de bordes

### 5. Colorear B/N (DeOldify)
- Modo artístico y estable
- Control de saturación

### 6. Quitar ruido (NAFNet)
- Denoise automático
- Control de fuerza

### 7. Quitar objetos (LaMa)
- Pincel para marcar área a eliminar
- Inpainting con IA

### 8. Edición básica
- Recortar (con presets: 1:1, 16:9, 4:3, 9:16, libre)
- Rotar 90°, voltear H/V
- Ajustes: brillo, contraste, saturación, exposición, temperatura, tinte
- Filtros preset: B/N, sepia, vintage, vívido, cálido, frío
- Nitidez y desenfoque

### 9. Conversión de formato
- JPG, PNG, WEBP, AVIF, TIFF, BMP, PDF
- Control de calidad (1-100)
- Preservar metadatos opcional

### 10. Compresión inteligente
- Comprimir sin pérdida visible
- Target por tamaño (MB/KB)
- Comparativa antes/después

### 11. Extras
- Generar marca de agua
- Texto sobre imagen con fuentes personalizadas
- Extraer paleta de colores
- Info EXIF completa
- Batch processing (aplicar mismo efecto a varias imágenes)

## REQUISITOS DE UI/UX

- **Tema oscuro por defecto** con toggle a claro
- **Layout tipo Photoshop/Figma**: panel de herramientas a la izquierda, canvas central, propiedades a la derecha
- **Responsive** pero optimizado para desktop
- **Shortcuts de teclado**: Ctrl+Z deshacer, Ctrl+S guardar, Ctrl+O abrir, etc.
- **Progress bars** reales para procesos de IA
- **Cola de procesamiento** visible
- **Animaciones suaves** con framer-motion
- **Estética moderna**: glassmorphism ligero, gradientes sutiles, bordes redondeados
- **Paleta**: neutros oscuros (#0a0a0a, #1a1a1a) con acento violeta/azul eléctrico

## INSTRUCCIONES DE EJECUCIÓN

### Paso 1: Verificación del entorno
Primero verifica qué tengo instalado:
- Node.js 18+ (`node --version`)
- Python 3.10+ (`python --version`)
- Git
- GPU NVIDIA con CUDA (opcional pero recomendado: `nvidia-smi`)
- Espacio en disco (mínimo 20GB para modelos)

Si falta algo, indícamelo antes de continuar.

### Paso 2: Crear la estructura
Crea toda la estructura de carpetas y archivos.

### Paso 3: Backend primero
1. Crea el entorno virtual Python (`python -m venv venv`)
2. Instala todas las dependencias
3. Crea `download_models.py` que descargue automáticamente TODOS los modelos necesarios
4. Implementa FastAPI con todos los routers
5. Prueba que el backend levante en `http://localhost:8000`

### Paso 4: Frontend
1. Inicializa Next.js con TypeScript y Tailwind
2. Instala shadcn/ui y todos los componentes necesarios
3. Implementa todas las páginas y componentes
4. Conecta con el backend vía fetch/axios
5. Levanta en `http://localhost:3000`

### Paso 5: Scripts de arranque
Crea `start.sh` y `start.bat` que:
1. Activen el venv de Python
2. Levanten FastAPI en background
3. Levanten Next.js
4. Abran el navegador automáticamente

### Paso 6: Documentación
Crea un README.md completo con:
- Requisitos del sistema
- Instrucciones de instalación paso a paso
- Cómo usar cada función
- Troubleshooting común
- Cómo añadir más modelos

## CONSIDERACIONES IMPORTANTES

1. **Detecta GPU automáticamente**: si hay CUDA usa GPU, si no CPU (más lento pero funcional)
2. **Lazy loading de modelos**: no cargues todos los modelos en RAM, solo el que se está usando
3. **Libera memoria GPU** después de cada proceso (`torch.cuda.empty_cache()`)
4. **Maneja imágenes grandes**: para imágenes de 8K, procesa en tiles para no saturar la VRAM
5. **Logs detallados** en el backend para debugging
6. **CORS configurado** para que frontend y backend se comuniquen
7. **Todo debe funcionar sin internet** tras la instalación inicial
8. **No uses APIs externas** como Replicate, remove.bg, OpenAI, etc.

## TAREAS PRIORITARIAS

Ejecuta en este orden:
1. ✅ Crear estructura de carpetas
2. ✅ Backend funcional con upscaling (Real-ESRGAN) — la función más importante
3. ✅ Frontend básico con upload y upscale funcionando
4. ✅ Añadir quitar fondo (rembg)
5. ✅ Añadir restauración (GFPGAN)
6. ✅ Resto de funciones una por una
7. ✅ Pulido de UI
8. ✅ Scripts de instalación y arranque
9. ✅ README completo

## EMPIEZA AHORA

Comienza verificando mi entorno y creando la estructura. Ve paso a paso, explicándome 
cada decisión importante. Si algo puede fallar en mi máquina (Windows/Mac/Linux), 
adviérteme antes. Quiero esta app completa y funcional.

Mi sistema operativo es: [ESCRIBE AQUÍ TU SO: Windows 11 / macOS / Ubuntu / etc.]
Mi GPU es: [ESCRIBE AQUÍ: NVIDIA RTX 3060 / AMD / Intel / Solo CPU]
RAM disponible: [ESCRIBE AQUÍ: 16GB / 32GB / etc.]

¡Manos a la obra!
```

---

## 📝 NOTAS DE USO

### Antes de pegar el prompt en Claude Code:

1. **Rellena los 3 datos del final** (SO, GPU, RAM) — esto le permite a Claude Code adaptar la instalación.

2. **Requisitos mínimos reales:**
   - 16 GB RAM (32 GB recomendado)
   - 20 GB libres en disco (los modelos pesan bastante)
   - GPU NVIDIA con 6GB+ VRAM para velocidad decente (sin GPU funciona, pero upscaling a 8K puede tardar minutos)
   - Python 3.10 o 3.11 (evita 3.12, algunas librerías aún no son compatibles)
   - Node.js 18+

3. **Modelos más pesados** (para que sepas qué se descargará):
   - Real-ESRGAN: ~70 MB por modelo
   - GFPGAN: ~350 MB
   - DeOldify: ~850 MB
   - rembg U2Net: ~170 MB
   - LaMa: ~200 MB
   - Total aproximado: **2-3 GB** sin Stable Diffusion, **~8 GB** con SD

### Si Claude Code se atasca o va muy rápido:

Puedes pedirle por partes:
- "Empieza solo por el backend con Real-ESRGAN"
- "Ahora añade el frontend básico"
- "Ahora añade rembg"

### Comandos útiles tras la instalación:

```bash
# Linux/Mac
cd imagemaster
./scripts/start.sh

# Windows
cd imagemaster
scripts\start.bat
```

### Si algo falla:

- **Error CUDA**: Claude Code debería detectarlo y usar CPU. Si no, dile: "cambia a modo CPU-only"
- **Error de memoria**: pídele que implemente procesamiento por tiles más pequeños
- **Modelos no descargan**: revisa tu firewall o pide que use mirrors alternativos

---

## 🎯 EXTRAS OPCIONALES

Si quieres ir más allá después del MVP, puedes pedirle a Claude Code:

- Integrar **ComfyUI** embebido para flujos avanzados de Stable Diffusion
- Añadir **SAM (Segment Anything)** de Meta para selección mágica
- Empaquetar todo en un **.exe con Electron** o **Tauri** para tener un solo ejecutable
- Añadir **plugins system** para que puedas agregar tus propios modelos

---

¿Quieres que te prepare también un segundo prompt más corto para añadir features específicas después, o un prompt de mantenimiento para cuando algo falle?