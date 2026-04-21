"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { api } from "@/lib/api";
import { RotateCw, FlipHorizontal, FlipVertical, Loader2 } from "lucide-react";

export default function CropTool() {
  const { originalImage, addToQueue, updateQueue, setProcessedUrl, addToast } = useStore();
  const [loading, setLoading] = useState(false);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);

  const apply = async (angle: number, fH = flipH, fV = flipV) => {
    if (!originalImage) return;
    const id = Math.random().toString(36).slice(2);
    addToQueue({ id, tool: "crop", status: "processing", progress: 80 });
    setLoading(true);
    try {
      const res = await api.rotate(originalImage, angle, fH, fV);
      updateQueue(id, { status: "done", progress: 100, resultUrl: res.url });
      setProcessedUrl(res.url);
      addToast("Applied", "success");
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
        <label className="input-label">Rotate</label>
        <div style={{ display: "flex", gap: 8 }}>
          {[90, 180, 270].map((d) => (
            <button
              key={d}
              className="btn btn-secondary"
              style={{ flex: 1, justifyContent: "center" }}
              onClick={() => apply(d)}
              disabled={loading || !originalImage}
            >
              <RotateCw size={13} />
              {d}°
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="input-label">Flip</label>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            className={`btn ${flipH ? "btn-primary" : "btn-secondary"}`}
            style={{ flex: 1, justifyContent: "center" }}
            onClick={() => setFlipH(!flipH)}
          >
            <FlipHorizontal size={13} />
            Horizontal
          </button>
          <button
            className={`btn ${flipV ? "btn-primary" : "btn-secondary"}`}
            style={{ flex: 1, justifyContent: "center" }}
            onClick={() => setFlipV(!flipV)}
          >
            <FlipVertical size={13} />
            Vertical
          </button>
        </div>
      </div>

      <button
        className="btn btn-primary"
        style={{ justifyContent: "center", width: "100%", height: 40 }}
        onClick={() => apply(0)}
        disabled={loading || !originalImage || (!flipH && !flipV)}
      >
        {loading ? (
          <>
            <Loader2 size={14} style={{ animation: "spin 0.8s linear infinite" }} />
            Applying…
          </>
        ) : (
          "Apply Flip"
        )}
      </button>
    </div>
  );
}
