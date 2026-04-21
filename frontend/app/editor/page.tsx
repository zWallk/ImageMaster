"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import ImageUploader from "@/components/ImageUploader";
import ImageEditor from "@/components/ImageEditor";
import ToolPanel from "@/components/ToolPanel";
import ProcessingQueue from "@/components/ProcessingQueue";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
  Settings,
  Clock,
  Maximize2,
  Scissors,
  Wand2,
  Palette,
  Sliders,
  SlidersHorizontal,
  Paintbrush,
  Crop,
  ArrowLeftRight,
  Package,
} from "lucide-react";

import UpscaleTool from "@/components/tools/UpscaleTool";
import RemoveBgTool from "@/components/tools/RemoveBgTool";
import RestoreTool from "@/components/tools/RestoreTool";
import ColorizeTool from "@/components/tools/ColorizeTool";
import DenoiseTool from "@/components/tools/DenoiseTool";
import InpaintTool from "@/components/tools/InpaintTool";
import AdjustTool from "@/components/tools/AdjustTool";
import CropTool from "@/components/tools/CropTool";
import ConvertTool from "@/components/tools/ConvertTool";
import CompressTool from "@/components/tools/CompressTool";

const TOOL_MAP: Record<string, React.ComponentType> = {
  upscale: UpscaleTool,
  "remove-bg": RemoveBgTool,
  restore: RestoreTool,
  colorize: ColorizeTool,
  denoise: DenoiseTool,
  inpaint: InpaintTool,
  adjust: AdjustTool,
  crop: CropTool,
  convert: ConvertTool,
  compress: CompressTool,
};

const TOOL_META: Record<string, { label: string; Icon: React.ElementType; desc: string }> = {
  upscale:    { label: "AI Upscale",     Icon: Maximize2,        desc: "Enhance resolution with Real-ESRGAN" },
  "remove-bg":{ label: "Remove BG",      Icon: Scissors,         desc: "Transparent or custom background" },
  restore:    { label: "Restore",        Icon: Wand2,            desc: "Sharpen faces and fine details" },
  colorize:   { label: "Colorize",       Icon: Palette,          desc: "Convert B&W to vibrant color" },
  denoise:    { label: "Denoise",        Icon: Sliders,          desc: "Remove grain and noise" },
  inpaint:    { label: "Remove Objects", Icon: Paintbrush,       desc: "Paint mask over areas to erase" },
  adjust:     { label: "Adjustments",    Icon: SlidersHorizontal,desc: "Brightness, contrast, filters" },
  crop:       { label: "Crop & Rotate",  Icon: Crop,             desc: "Transform and flip image" },
  convert:    { label: "Convert Format", Icon: ArrowLeftRight,   desc: "Export as JPG, PNG, WEBP, AVIF" },
  compress:   { label: "Compress",       Icon: Package,          desc: "Reduce file size intelligently" },
};

function Toasts() {
  const { toasts, removeToast } = useStore();
  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        zIndex: 9999,
        pointerEvents: "none",
      }}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="animate-fade"
          onClick={() => removeToast(t.id)}
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 12,
            padding: "12px 16px",
            borderRadius: 8,
            background: "var(--white)",
            border: "1px solid var(--border)",
            borderLeft: `4px solid ${
              t.type === "error"   ? "var(--error)"   :
              t.type === "success" ? "var(--success)" :
              t.type === "warning" ? "var(--warning)" : "var(--info)"
            }`,
            boxShadow: "var(--shadow-lg)",
            maxWidth: 380,
            cursor: "pointer",
            pointerEvents: "all",
          }}
        >
          {t.type === "error" ? (
            <AlertCircle size={16} color="var(--error)" style={{ flexShrink: 0, marginTop: 1 }} />
          ) : t.type === "success" ? (
            <CheckCircle2 size={16} color="var(--success)" style={{ flexShrink: 0, marginTop: 1 }} />
          ) : (
            <Loader2 size={16} color="var(--info)" style={{ flexShrink: 0, marginTop: 1 }} />
          )}
          <p style={{ fontSize: 13, color: "var(--text)", flex: 1, lineHeight: 1.5 }}>{t.message}</p>
          <X size={14} color="var(--text-muted)" style={{ flexShrink: 0, marginTop: 1 }} />
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  const { originalUrl, activeTool, originalImage } = useStore();
  const [backendOk, setBackendOk] = useState<boolean | null>(null);

  useEffect(() => {
    fetch("http://localhost:8000/health")
      .then((r) => (r.ok ? setBackendOk(true) : setBackendOk(false)))
      .catch(() => setBackendOk(false));
  }, []);

  const ActiveTool = originalUrl ? TOOL_MAP[activeTool] : null;
  const toolMeta = TOOL_META[activeTool];

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", background: "var(--bg)" }}>
      <ToolPanel />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>
        {/* Header */}
        <header
          style={{
            height: "var(--header-h)",
            background: "var(--white)",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            padding: "0 20px",
            gap: 16,
            flexShrink: 0,
            boxShadow: "var(--shadow-sm)",
          }}
        >
          {originalImage && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "4px 10px",
                background: "var(--bg-alt)",
                borderRadius: 6,
                border: "1px solid var(--border)",
              }}
            >
              <span style={{ fontSize: 12, color: "var(--text-mid)", fontWeight: 500 }}>
                {originalImage.name}
              </span>
              <span
                style={{
                  fontSize: 11,
                  color: "var(--text-muted)",
                  borderLeft: "1px solid var(--border)",
                  paddingLeft: 6,
                }}
              >
                {Math.round(originalImage.size / 1024)} KB
              </span>
            </div>
          )}

          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "5px 10px",
                borderRadius: 6,
                border: "1px solid var(--border)",
                background: "var(--bg)",
              }}
            >
              <div
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background:
                    backendOk === null
                      ? "var(--warning)"
                      : backendOk
                      ? "var(--success)"
                      : "var(--error)",
                  flexShrink: 0,
                }}
              />
              <span style={{ fontSize: 12, color: "var(--text-mid)", whiteSpace: "nowrap" }}>
                {backendOk === null
                  ? "Connecting…"
                  : backendOk
                  ? "Backend ready"
                  : "Backend offline"}
              </span>
            </div>

            <Link href="/history" style={{ textDecoration: "none" }}>
              <button className="btn btn-ghost btn-icon" data-tooltip="History">
                <Clock size={16} />
              </button>
            </Link>
            <Link href="/settings" style={{ textDecoration: "none" }}>
              <button className="btn btn-ghost btn-icon" data-tooltip="Settings">
                <Settings size={16} />
              </button>
            </Link>
          </div>
        </header>

        {/* Body */}
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          {/* Canvas area */}
          <main
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "auto",
              padding: 24,
              background: "var(--bg)",
            }}
          >
            {originalUrl ? (
              <ImageEditor />
            ) : (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40, maxWidth: 560 }}>
                <div style={{ textAlign: "center" }}>
                  <h1
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontSize: "2rem",
                      fontWeight: 700,
                      color: "var(--brand)",
                      marginBottom: 10,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    AI Image Enhancement
                  </h1>
                  <p style={{ color: "var(--text-muted)", fontSize: 15, lineHeight: 1.6 }}>
                    Professional upscaling, restoration, and editing.<br />
                    100% local — no internet, no API keys, no limits.
                  </p>
                </div>
                <ImageUploader />
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: 12,
                    width: "100%",
                  }}
                >
                  {[
                    { label: "Upscale to 4K/8K",        desc: "Real-ESRGAN AI model" },
                    { label: "Restore & Sharpen",        desc: "GFPGAN face restoration" },
                    { label: "Remove Background",        desc: "U2Net segmentation" },
                  ].map((f) => (
                    <div
                      key={f.label}
                      className="card"
                      style={{ padding: "12px 14px", textAlign: "center" }}
                    >
                      <div
                        style={{
                          fontSize: 12,
                          fontWeight: 600,
                          color: "var(--text)",
                          marginBottom: 4,
                        }}
                      >
                        {f.label}
                      </div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{f.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </main>

          {/* Right panel */}
          {originalUrl && (
            <aside
              style={{
                width: "var(--props-w)",
                background: "var(--white)",
                borderLeft: "1px solid var(--border)",
                display: "flex",
                flexDirection: "column",
                flexShrink: 0,
                overflow: "hidden",
              }}
            >
              {/* Tool header */}
              {toolMeta && (
                <div
                  style={{
                    padding: "16px 20px",
                    borderBottom: "1px solid var(--border)",
                    flexShrink: 0,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 8,
                        background: "var(--accent-muted)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <toolMeta.Icon size={15} color="var(--accent)" strokeWidth={2} />
                    </div>
                    <div>
                      <h3
                        style={{
                          fontFamily: "'Poppins', sans-serif",
                          fontSize: 14,
                          fontWeight: 600,
                          color: "var(--text)",
                          lineHeight: 1.2,
                        }}
                      >
                        {toolMeta.label}
                      </h3>
                      <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 1 }}>
                        {toolMeta.desc}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Tool content */}
              <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px" }}>
                {ActiveTool && <ActiveTool />}
              </div>

              {/* Queue */}
              <div
                style={{
                  borderTop: "1px solid var(--border)",
                  padding: "12px 20px",
                  flexShrink: 0,
                }}
              >
                <ProcessingQueue />
              </div>
            </aside>
          )}
        </div>
      </div>

      <Toasts />
    </div>
  );
}
