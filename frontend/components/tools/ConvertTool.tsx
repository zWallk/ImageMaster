"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { api } from "@/lib/api";
import { Loader2 } from "lucide-react";

const FORMATS = ["webp", "jpg", "png", "avif", "bmp", "tiff"];
const LOSSY = ["jpg", "webp", "avif"];

export default function ConvertTool() {
  const { originalImage, addToQueue, updateQueue, setProcessedUrl, addToast } = useStore();
  const [format, setFormat] = useState("webp");
  const [quality, setQuality] = useState(85);
  const [loading, setLoading] = useState(false);

  const run = async () => {
    if (!originalImage) return;
    const id = Math.random().toString(36).slice(2);
    addToQueue({ id, tool: "convert", status: "processing", progress: 70 });
    setLoading(true);
    try {
      const res = await api.convert(originalImage, format, quality);
      updateQueue(id, { status: "done", progress: 100, resultUrl: res.url });
      setProcessedUrl(res.url);
      const kb = Math.round((res.size_bytes as number) / 1024);
      addToast(`Converted to ${format.toUpperCase()} (${kb} KB)`, "success");
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      updateQueue(id, { status: "error", progress: 0, error: msg });
      addToast(`Error: ${msg}`, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <label className="input-label">Output Format</label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {FORMATS.map((f) => (
            <button
              key={f}
              onClick={() => setFormat(f)}
              style={{
                padding: "6px 12px",
                borderRadius: 6,
                border: `1.5px solid ${format === f ? "var(--accent)" : "var(--border)"}`,
                background: format === f ? "var(--accent-muted)" : "var(--white)",
                color: format === f ? "var(--accent)" : "var(--text-mid)",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                textTransform: "uppercase",
                transition: "all var(--t-fast)",
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {LOSSY.includes(format) && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <label className="input-label" style={{ margin: 0 }}>Quality</label>
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "var(--accent)",
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {quality}%
            </span>
          </div>
          <input
            type="range"
            className="slider"
            min={10}
            max={100}
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
          />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Smaller file</span>
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Best quality</span>
          </div>
        </div>
      )}

      <button
        className="btn btn-primary"
        style={{ justifyContent: "center", width: "100%", height: 40 }}
        onClick={run}
        disabled={loading || !originalImage}
      >
        {loading ? (
          <>
            <Loader2 size={14} style={{ animation: "spin 0.8s linear infinite" }} />
            Converting…
          </>
        ) : (
          `Convert to ${format.toUpperCase()}`
        )}
      </button>
    </div>
  );
}
