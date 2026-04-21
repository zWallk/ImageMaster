"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { api } from "@/lib/api";
import { Loader2 } from "lucide-react";

const PRESETS = [
  { scale: 2, label: "2×", sublabel: "Full HD" },
  { scale: 4, label: "4×", sublabel: "4K" },
  { scale: 8, label: "8×", sublabel: "8K" },
];

export default function UpscaleTool() {
  const { originalImage, addToQueue, updateQueue, setProcessedUrl, addToast } = useStore();
  const [scale, setScale] = useState(4);
  const [loading, setLoading] = useState(false);

  const run = async () => {
    if (!originalImage) return;
    const id = Math.random().toString(36).slice(2);
    addToQueue({ id, tool: "upscale", status: "processing", progress: 30 });
    setLoading(true);
    try {
      const res = await api.upscale(originalImage, scale);
      updateQueue(id, { status: "done", progress: 100, resultUrl: res.url });
      setProcessedUrl(res.url);
      addToast(`Upscaled ${scale}× (${res.method})`, "success");
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      updateQueue(id, { status: "error", progress: 0, error: msg });
      addToast(`Upscale failed: ${msg}`, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <label className="input-label">Scale Factor</label>
        <div style={{ display: "flex", gap: 8 }}>
          {PRESETS.map((p) => (
            <button
              key={p.scale}
              onClick={() => setScale(p.scale)}
              style={{
                flex: 1,
                padding: "10px 0",
                borderRadius: 8,
                border: `1.5px solid ${scale === p.scale ? "var(--accent)" : "var(--border)"}`,
                background: scale === p.scale ? "var(--accent-muted)" : "var(--white)",
                cursor: "pointer",
                textAlign: "center",
                transition: "all var(--t-fast)",
              }}
            >
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: scale === p.scale ? "var(--accent)" : "var(--text)",
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                {p.label}
              </div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>
                {p.sublabel}
              </div>
            </button>
          ))}
        </div>
      </div>

      <button
        className="btn btn-primary"
        style={{ justifyContent: "center", width: "100%", height: 40 }}
        onClick={run}
        disabled={loading || !originalImage}
      >
        {loading ? (
          <>
            <Loader2 size={14} style={{ animation: "spin 0.8s linear infinite" }} />
            Processing…
          </>
        ) : (
          `Upscale ${scale}×`
        )}
      </button>

      <p style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.5 }}>
        Uses Real-ESRGAN when available, falls back to Lanczos. Large images may take 1–5 min on CPU.
      </p>
    </div>
  );
}
