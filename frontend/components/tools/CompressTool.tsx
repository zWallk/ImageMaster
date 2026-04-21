"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { api } from "@/lib/api";
import { Loader2 } from "lucide-react";

export default function CompressTool() {
  const { originalImage, addToQueue, updateQueue, setProcessedUrl, addToast } = useStore();
  const [quality, setQuality] = useState(70);
  const [loading, setLoading] = useState(false);

  const run = async () => {
    if (!originalImage) return;
    const id = Math.random().toString(36).slice(2);
    addToQueue({ id, tool: "compress", status: "processing", progress: 80 });
    setLoading(true);
    try {
      const res = await api.compress(originalImage, quality);
      updateQueue(id, { status: "done", progress: 100, resultUrl: res.url });
      setProcessedUrl(res.url);
      const kb = Math.round((res.size_bytes as number) / 1024);
      const origKb = Math.round(originalImage.size / 1024);
      addToast(`Compressed: ${origKb} KB → ${kb} KB`, "success");
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      updateQueue(id, { status: "error", progress: 0, error: msg });
      addToast(`Error: ${msg}`, "error");
    } finally {
      setLoading(false);
    }
  };

  const levelLabel =
    quality >= 80 ? "Low compression · best quality" :
    quality >= 50 ? "Balanced compression" :
    "High compression · smaller file";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {originalImage && (
        <div
          style={{
            padding: "10px 12px",
            background: "var(--bg-alt)",
            border: "1px solid var(--border)",
            borderRadius: 8,
          }}
        >
          <p style={{ fontSize: 12, color: "var(--text-muted)" }}>
            Original size:{" "}
            <span style={{ fontWeight: 600, color: "var(--text)" }}>
              {Math.round(originalImage.size / 1024)} KB
            </span>
          </p>
        </div>
      )}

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
          max={99}
          value={quality}
          onChange={(e) => setQuality(Number(e.target.value))}
        />
        <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 6 }}>{levelLabel}</p>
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
            Compressing…
          </>
        ) : (
          "Compress Image"
        )}
      </button>
    </div>
  );
}
