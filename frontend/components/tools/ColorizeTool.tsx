"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { api } from "@/lib/api";
import { Loader2 } from "lucide-react";

export default function ColorizeTool() {
  const { originalImage, addToQueue, updateQueue, setProcessedUrl, addToast } = useStore();
  const [saturation, setSaturation] = useState(1.5);
  const [loading, setLoading] = useState(false);

  const run = async () => {
    if (!originalImage) return;
    const id = Math.random().toString(36).slice(2);
    addToQueue({ id, tool: "colorize", status: "processing", progress: 50 });
    setLoading(true);
    try {
      const res = await api.colorize(originalImage, saturation);
      updateQueue(id, { status: "done", progress: 100, resultUrl: res.url });
      setProcessedUrl(res.url);
      addToast("Colorized", "success");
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
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <label className="input-label" style={{ margin: 0 }}>Saturation</label>
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "var(--accent)",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {saturation.toFixed(1)}×
          </span>
        </div>
        <input
          type="range"
          className="slider"
          min={0.5}
          max={3}
          step={0.1}
          value={saturation}
          onChange={(e) => setSaturation(Number(e.target.value))}
        />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
          <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Muted</span>
          <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Vivid</span>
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
            Colorizing…
          </>
        ) : (
          "Enhance Color"
        )}
      </button>

      <p style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.5 }}>
        Enhances colors via CLAHE and saturation. Ideal for B&W photos and faded images.
      </p>
    </div>
  );
}
