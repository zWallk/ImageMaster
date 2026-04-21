# 🎯 PROMPT REDISEÑO PROFESIONAL IMAGEMASTER
## Para Claude Code - Rehacer la UI/UX completamente

---

## INSTRUCCIONES GENERALES

Claude Code, todo lo que se construyó antes estaba bien en funcionalidad, pero visualmente 
era mediocre y amateurista. Ahora vamos a rehacerlo completamente con estética CORPORATIVA, 
PROFESIONAL y de AGENCIA PREMIUM. Esto es lo que vería un cliente enterprise. Sin compromisos.

---

## 🎨 REDISEÑO VISUAL OBLIGATORIO

### 1. PALETA DE COLORES - Profesional Corporativo

**Color primario (Brand):** Azul marino profundo
- Hex: #0F172A (casi negro azulado)
- RGB: 15, 23, 42

**Color secundario (Acento):** Azul eléctrico moderno
- Hex: #0EA5E9 (cyan/sky blue corporativo)
- RGB: 14, 165, 233

**Neutros elegantes:**
- Blanco puro: #FFFFFF
- Gris plateado (fondo): #F8FAFC (muy ligero, casi blanco)
- Gris carbón (texto): #1E293B (casi negro, legible)
- Gris neutralidad: #94A3B8, #CBD5E1, #E2E8F0

**Colores de estado:**
- Success: #10B981 (verde esmeralda corporativo)
- Error: #EF4444 (rojo profesional)
- Warning: #F59E0B (ámbar ejecutivo)
- Info: #3B82F6 (azul información)

**Fondos:**
- Fondo principal: #FFFFFF (blanco limpio, no gris)
- Paneles/Cards: #F8FAFC (gris ultra ligero)
- Secciones alternas: #F1F5F9 (gris ligero)
- Fondos input: #FFFFFF con borde #E2E8F0

### 2. TIPOGRAFÍA - Premium y Legible

**Familia principal (UI):** Inter o Poppins (sin serif, moderno)
- Headlines (H1): Poppins Bold 36px, letter-spacing: -0.02em
- Subheaders (H2): Poppins SemiBold 24px
- Títulos sección (H3): Poppins SemiBold 18px
- Body text: Inter Regular 14px, line-height: 1.6
- Small text: Inter Regular 12px
- Código/Monoespaciado: JetBrains Mono 12px

**Pesos:**
- Bold: 700 (títulos)
- SemiBold: 600 (subtítulos)
- Medium: 500 (botones destacados)
- Regular: 400 (cuerpo)
- Light: 300 (texto secundario)

### 3. ESPACIADO Y GRID - Consistencia Total

**Unidad base:** 4px (múltiplos siempre)
- xs: 4px (spacing entre elementos inline)
- sm: 8px (espaciado compacto)
- md: 12px (espaciado estándar)
- lg: 16px (espaciado generoso)
- xl: 24px (espaciado entre secciones)
- 2xl: 32px (espaciado macro)
- 3xl: 48px (espaciado vertical grande)

**Grid:** 12 columnas en desktop, 6 en tablet, 4 en mobile

### 4. BORDES Y ESQUINAS - Elegancia Sutil

- Esquinas: 8px (rounded-lg) para cards/modals, 6px para buttons, 4px para inputs
- Bordes: 1px sólido #E2E8F0 en elementos sutiles
- Sombras:
  - `shadow-sm`: 0 1px 2px 0 rgba(0,0,0,0.05)
  - `shadow-md`: 0 4px 6px -1px rgba(0,0,0,0.1)
  - `shadow-lg`: 0 10px 15px -3px rgba(0,0,0,0.1)
  - `shadow-xl`: 0 20px 25px -5px rgba(0,0,0,0.1) — solo en highlights
  - Sin exceso de sombra (no estamos haciendo Material Design)

### 5. COMPONENTES VISUALES - Estilo Corporativo

#### Botones
- **Primario (CTA):** Fondo #0EA5E9, texto blanco, padding 12px 24px, sin borde
- **Secundario:** Fondo transparent, borde 1px #0EA5E9, texto #0EA5E9, hover: fondo #0EA5E9 light
- **Terciario (Ghost):** Sin borde ni fondo, solo texto #1E293B, hover: fondo #F1F5F9
- **Deshabilitado:** Opacidad 50%, cursor not-allowed
- **Transición:** 200ms ease-in-out
- **Estado hover:** ligero cambio de brillo/sombra, NO cambios drásticos

#### Cards/Paneles
- Fondo: #F8FAFC
- Borde: 1px #E2E8F0
- Padding: 16px/24px según contexto
- Esquinas: 8px
- Sombra: shadow-sm solo en hover
- Sin fondo de gradiente innecesario

#### Inputs y Fields
- Fondo: #FFFFFF
- Borde: 1px #E2E8F0
- Focus: borde 2px #0EA5E9, sombra suave azul
- Padding: 10px 12px
- Placeholder: color #94A3B8
- Label: 12px, SemiBold, color #1E293B

#### Tablas
- Encabezado: fondo #F1F5F9, border-bottom 2px #0EA5E9
- Filas: alternadas #FFFFFF y #F8FAFC
- Bordes: 1px #E2E8F0
- Padding: 12px

#### Badges/Tags
- Fondo: color al 10% de opacidad
- Texto: color al 100%
- Padding: 4px 8px
- Esquinas: 6px
- Font: 12px SemiBold

#### Toasts/Notificaciones
- Esquina inferior derecha (preferencia moderna)
- Ancho máximo: 400px
- Padding: 16px
- Fondo: blanco con borde de color (no colorido)
- Borrador izquierdo grueso de 4px del color
- Ícono + texto + botón cerrar
- Auto-close: 4 segundos

---

## 🏗️ REDISEÑO DE LAYOUT Y NAVEGACIÓN

### Layout Principal - Estilo SaaS Enterprise

**Estructura:** 
```
┌─────────────────────────────────────────────┐
│  HEADER - Logo + Nav + User Account         │ ← 64px altura
├────────┬────────────────────────┬───────────┤
│ SIDEBAR│    MAIN CANVAS AREA    │  PANEL    │
│ Tools  │    (Image editor)      │  Props    │
│ (240px)│                        │ (320px)   │
│        │                        │           │
│        │                        │           │
├────────┴────────────────────────┴───────────┤
│  FOOTER/STATUS BAR - Queue, info            │ ← 48px altura
└────────────────────────────────────────────┘
```

**Header (Fijo, top):**
- Logo ImageMaster (símbolo + texto) izquierda
- Navegación: Home | Proyectos | Ajustes | Docs
- Search bar en el centro (opcional)
- User menu derecha (avatar, settings, logout)
- Altura: 64px
- Fondo: blanco con borde inferior 1px #E2E8F0
- Shadow mínima bajo el header

**Sidebar (Izquierda, colapsable):**
- Herramientas en categorías desplegables
- Ícono + texto (o solo ícono si colapsado)
- Active state con indicador azul a la izquierda
- Fondo: #F8FAFC
- Borde derecho 1px #E2E8F0
- Ancho: 240px (normal) / 64px (colapsado)
- Scrolleable si hay muchas tools

**Canvas central:**
- El corazón de la aplicación
- Fondo: #FFFFFF
- Área de drop: sutil, borrador de línea azul punteada al hover
- Grid opcional visible si está vacío
- Zoom/pan controls en la esquina inferior izquierda (iconos pequeños)
- Barra de herramientas flotante sobre la imagen: undo/redo/reset/download

**Panel derecho (Propiedades):**
- Muestra configuración de la herramienta activa
- Sliders, inputs, checkboxes, dropdowns
- Espacio bien ventilado
- Scrolleable si hay muchas opciones
- Ancho: 320px

**Footer/Status bar:**
- Información: "Procesando upscaling: 45%"
- Queue de trabajos en progreso
- Estadísticas: tamaño original vs procesado, tiempo
- Info de GPU si está en uso

### Navegación Secundaria

**Breadcrumbs** si hay navegación anidada (Editor → Proyecto → Imagen actual)

**Tabs** para cambiar entre:
- Editor
- Historial
- Ajustes
- Acerca de

---

## 🎭 REDISEÑO DE COMPONENTES ESPECÍFICOS

### 1. Pantalla de Upload/Bienvenida

**Antes:** Era feo, mediocre, amateurista.  
**Ahora:**

```
┌──────────────────────────────────────┐
│  📦 IMAGEMASTER                      │
│  Professional Image Enhancement      │
│                                      │
│  ┌────────────────────────────────┐  │
│  │  Arrastra imagen aquí          │  │
│  │  o clica para seleccionar      │  │
│  │                                │  │
│  │  [Formatos: JPG, PNG, WEBP]   │  │
│  └────────────────────────────────┘  │
│                                      │
│  ✨ Capacidades:                     │
│  • Upscaling hasta 8K                │
│  • Restauración de rostros           │
│  • Eliminación de fondo              │
│  • Colorizado inteligente            │
│  • Y mucho más...                    │
│                                      │
│  [Ver demostración] [Cargar imagen]  │
└──────────────────────────────────────┘
```

**Estilo:**
- Fondo: blanco o gris muy suave
- Zona de drop: border 2px dashed #0EA5E9, fondo #F0F9FF al hover
- Texto instructivo: color #64748B (gris medio)
- Iconos: color #0EA5E9, 48px
- Botones: primario azul, secundario gris
- Centrado verticalmente
- Muestra ejemplos: 3-4 imágenes de "antes/después" abajo

### 2. Editor Principal - Limpio y Profesional

**Canvas:**
- Área blanca pura
- Imagen centrada
- Zoom level en esquina inferior izquierda (pequeño, 12px)
- Controles flotantes en esquina inferior derecha: fit-to-screen, zoom-in, zoom-out

**Barra de herramientas flotante (sobre la imagen):**
```
┌─────────────────────────────────┐
│ ↶ Deshacer  ↷ Rehacer  🔄 Reset │  ← Flotante, arriba
│                                 │
│          [IMAGEN AQUÍ]          │
│                                 │
│                                 │
│  100%  🔍- 🔍+ 📏 [Panel props]  │  ← Flotante, abajo
└─────────────────────────────────┘
```

**Sidebar de herramientas (izquierda):**
- Categorías: Mejorar, Editar, Convertir, Restaurar
- Cada categoría expandible
- Ícono + texto
- Color azul para herramienta activa
- Contador de herramientas disponibles

**Panel de propiedades (derecha):**
- Título de herramienta activa
- Descripción breve
- Sliders con valores exactos
- Dropdowns de presets
- Checkboxes para opciones
- Botón "Aplicar" grande y destacado
- Botón "Cancelar" secundario

### 3. Herramienta de Upscaling - Ejemplo Premium

```
PANEL DERECHO:
┌────────────────────────────────┐
│ 📈 MEJORAR RESOLUCIÓN          │
│                                │
│ Tipo de escala:               │
│ ◉ Real-ESRGAN (recomendado)   │
│ ○ CodeFormer (para rostros)   │
│ ○ BSRGAN (fotos viejas)       │
│                                │
│ Factor de escala:             │
│ ┌──────────────────────────┐  │
│ │ 2x (1080p)               │  │
│ │ 4x (4K)           [SEL]  │  │
│ │ 8x (8K)                  │  │
│ └──────────────────────────┘  │
│                                │
│ Tile size (VRAM):            │
│ ┌──────────────────────────┐  │
│ │ Automático               │  │
│ │ 256px (bajo VRAM)        │  │
│ │ 512px                    │  │
│ │ 1024px (mucho VRAM)      │  │
│ └──────────────────────────┘  │
│                                │
│ 📊 Información:              │
│ Entrada: 1280 × 720          │
│ Salida estimada: 5120 × 2880 │
│ Tiempo estimado: ~45s        │
│ VRAM requerida: 4.2 GB       │
│                                │
│ [APLICAR MEJORA]  [Cancelar]  │
└────────────────────────────────┘
```

### 4. Comparador Antes/Después

**Estilo professional:**
- Slider horizontal invisible pero funcional
- Overlay sutil: "Antes" / "Después" en esquinas
- Shadow line en el centro del slider
- Zoom sincronizado
- Toggle para cambiar orientación (horizontal/vertical/4-cuadrantes)

### 5. Cola de Procesamiento

```
┌─────────────────────────────────────────┐
│ ⏳ PROCESANDO 3 TAREAS                  │
├─────────────────────────────────────────┤
│ 1. photo.jpg → upscale 4x               │
│    ████████░░░░░░░░░░  45%  ~30s        │
│                                         │
│ 2. vacation.png → remove background     │
│    ██░░░░░░░░░░░░░░░░  12%  ~2m 15s   │
│                                         │
│ 3. family.webp → colorizar              │
│    ░░░░░░░░░░░░░░░░░░   0%  Esperando  │
│                                         │
│ [Pausar todos]  [Limpiar completados]  │
└─────────────────────────────────────────┘
```

---

## 🎬 ANIMACIONES Y TRANSICIONES - Sutil pero Premium

- **Duración estándar:** 300ms
- **Easing:** ease-in-out (suave, profesional)
- **No exceso:** 2-3 animaciones máximo por interacción
- **Ejemplos:**
  - Hover en botones: cambio sutil de color/sombra
  - Apertura de modales: fade-in + scale from 0.95 (no brusco)
  - Progreso de carga: barra de progreso suave
  - Cambio de tabs: fade-in del nuevo contenido
  - Despliegue de menú: slide-down suave
- **NUNCA:** transiciones de color brillantes, rotaciones innecesarias, springy animations

---

## 📱 RESPONSIVE - Perfecto en Todos los Tamaños

**Desktop (1440px+):**
- Layout completo como se describe
- Sidebar completo 240px
- Panel propiedades 320px

**Tablet (768px - 1440px):**
- Sidebar colapsable a ícono-only (64px)
- Panel propiedades se muestra debajo del canvas
- Canvas más grande

**Mobile (< 768px):**
- Sidebar: drawer/hamburger menu
- Panel propiedades: modal inferior deslizable
- Canvas fullscreen
- Header optimizado (solo logo + menu)

---

## 🎨 ESPECIFICACIONES DETALLADAS POR PÁGINA

### Página: HOME / LANDING

```
HEADER
├─ Logo + "ImageMaster"
├─ Nav: Features | Pricing | Docs | GitHub
└─ CTA: [Get Started]

HERO SECTION
├─ Headline: "Mejora imágenes con IA profesional"
├─ Subheadline: "Upscaling, restauración, edición inteligente. 100% local."
├─ Grande CTA: [Comenzar Ahora]
└─ Demo visual: Slider antes/después de upscaling

FEATURES GRID (3 columnas)
├─ Card: Icono + "Upscaling Profesional" + descripción + link
├─ Card: Icono + "Restauración Inteligente" + descripción + link
└─ Card: Icono + "Edición Completa" + descripción + link

COMPARISON SECTION
├─ Comparador antes/después de varios casos de uso
├─ Captions explicativas
└─ CTA: [Probar Ahora]

PRICING (opcional)
├─ Tabla: Features x Planes (Free / Pro)
└─ CTA por plan

FAQ
├─ Acordeones con preguntas comunes
├─ Respuestas claras y breves
└─ Link a docs

FOOTER
├─ Links: Docs | GitHub | Twitter | Email
├─ Copyright
└─ "Hecho con ❤️ | Privacidad | Términos"
```

### Página: EDITOR (Principal)

**Como se describe arriba.** Layout tipo Photoshop.

### Página: HISTORY / PROYECTOS

```
HEADER
├─ Título: "Historial de Ediciones"
├─ Search bar
└─ Filtros: Hoy | Esta semana | Todos

GRID DE PROYECTOS
├─ Card por proyecto:
│  ├─ Thumbnail de imagen original
│  ├─ Nombre del archivo
│  ├─ Fecha + hora
│  ├─ Lista de ediciones aplicadas
│  ├─ Tamaño original → final
│  └─ Actions: Abrir | Descargar | Eliminar

PAGINATION si hay muchos
```

### Página: SETTINGS

```
SECCIONES:
├─ Preferencias de aplicación
│  ├─ Tema: Claro / Oscuro / Auto
│  ├─ Idioma: English / Español / etc.
│  └─ Calidad por defecto: Alta / Media / Baja

├─ Configuración de GPU
│  ├─ Usar GPU: On/Off
│  ├─ Tile size: Auto / 256 / 512 / 1024
│  └─ Info: GPU detectada: NVIDIA RTX 3060 | VRAM: 12 GB

├─ Almacenamiento
│  ├─ Limpiar caché
│  ├─ Limpiar historial
│  └─ Tamaño usado: 2.3 GB

└─ Acerca de
   ├─ Versión
   ├─ Modelos disponibles
   └─ Links a documentación
```

---

## 🌈 TEMA OSCURO (Versión Alternativa)

Si el usuario activa tema oscuro:

**Paleta invertida:**
- Fondo: #0F172A (azul marino muy oscuro)
- Cards/Panels: #1E293B (gris oscuro azulado)
- Texto: #F1F5F9 (gris muy claro)
- Bordes: #334155 (gris oscuro)
- Acento: #0EA5E9 (mismo azul, pero destaca más)

**Reglas:**
- NO usar fondo totalmente negro (causa fatiga ocular)
- Suficiente contraste para accesibilidad WCAG AA
- Sombras más sutiles en tema oscuro

---

## ✨ DETALLES PREMIUM OBLIGATORIOS

1. **Cursor personalizado:** Cambiar a Hand/Grab al arrastrar, crosshair en herramientas de selección
2. **Loading states:** Spinners elegantes, no booleanos básicos
3. **Empty states:** Ilustraciones/ícono + texto motivador cuando no hay proyectos
4. **Error states:** Mensajes claros en rojo, con sugerencias de solución
5. **Success confirmations:** Checkmark verde + mensaje, auto-dismiss en 3s
6. **Tooltips:** en hover de botones, 200ms delay, fondo oscuro, texto blanco
7. **Keyboard shortcuts:** Mostrar en tooltips (Ctrl+Z, Ctrl+S, etc.)
8. **Accessibility:**
   - Contrast ratio mínimo 4.5:1 para texto
   - Focus visible en todos los interactivos
   - ARIA labels donde sea necesario
   - Keyboard navigable completamente
9. **Microinteracciones:**
   - Botones "press" ligeramente al hacer click
   - Inputs focus con cambio suave de color
   - Hover en links subraya
   - Checkboxes tienen pequeña animación de check

---

## 🎯 PROCESO DE REDISEÑO PARA CLAUDE CODE

1. **Frontend UI primero:** Rehacer todos los componentes en `components/` con nueva paleta
2. **Páginas:** Rediseñar `app/page.tsx`, `app/history/`, `app/settings/`
3. **Globals:** Actualizar `globals.css` con nueva paleta y variables Tailwind
4. **shadcn/ui:** Regenerar componentes con nuevos colores (o customizar)
5. **Animaciones:** Añadir transiciones suaves con Framer Motion
6. **Responsive:** Prueba en 1440px, 1024px, 768px, 480px
7. **Accesibilidad:** Verificar contrast, focus states, ARIA
8. **Imágenes/Iconos:** Usar Lucide React, todos los mismos (azul #0EA5E9)
9. **Fonts:** Importar Poppins e Inter desde Google Fonts

---

## 🚫 QUÉ NO HACER (Anti-patrones)

- ❌ Gradientes de arco iris
- ❌ Sombras enormes
- ❌ Animaciones spinning/rotating
- ❌ Fuentes decorativas
- ❌ Colores fluorescentes
- ❌ Bordes redondeados extremos
- ❌ Hover states que cambian el layout
- ❌ Iconografía inconsistente
- ❌ Demasiados niveles de jerarquía visual
- ❌ Espaciado inconsistente
- ❌ Botones con demasiado padding
- ❌ Modales sin overlay
- ❌ Inputs sin label claro
- ❌ Colores para diferenciar (usar forma/posición)

---

## 📐 GUÍA DE IMPLEMENTACIÓN

### Paso 1: Configurar Tailwind
Editar `tailwind.config.ts` con colores custom:
```javascript
colors: {
  brand: '#0F172A',
  accent: '#0EA5E9',
  // resto de paleta
}
```

### Paso 2: Crear archivo de estilos globales
`app/globals.css` con:
- Variables CSS de colores
- Tipografía base
- Resets de normalization
- Clases utility personalizadas

### Paso 3: Actualizar componentes shadcn/ui
Descargar/regenerar componentes y customizar colores.

### Paso 4: Rehacer componentes custom
- ImageUploader.tsx
- ImageEditor.tsx
- ToolPanel.tsx
- Todos los tools/

### Paso 5: Diseñar páginas
- Home (landing)
- Editor (main)
- History
- Settings

### Paso 6: Añadir animaciones
Framer Motion en transiciones clave.

### Paso 7: Testing responsivo y accesibilidad

---

## 🎬 COMIENZA AHORA

Espero que este prompt sea suficientemente detallado. Quiero que el resultado sea algo 
que pudiera mostrar en una agencia premium, no en un portfolio de un junior.

Rediseña TODO. No dejes nada como estaba. Haz que sea moderno, profesional, elegante 
y que el código sea limpio.

Cuando termines, dame un resumen de los cambios principales que hiciste.