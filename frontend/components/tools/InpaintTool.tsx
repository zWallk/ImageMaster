"use client";
import { useRef, useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { api, resolveUrl } from "@/lib/api";
import { Loader2, Eraser } from "lucide-react";

export default function InpaintTool() {
  const { originalUrl, addToQueue, updateQueue, setProcessedUrl, addToast } = useStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushSize, setBrushSize] = useState(20);
  const [loading, setLoading] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!originalUrl || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d")!;
    const img = new Image();
    img.src = originalUrl;
    img.onload = () => {
      const maxW = 260;
      const scale = Math.min(maxW / img.width, 1);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      imgRef.current = img;
    };
  }, [originalUrl]);

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d")!;
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "rgba(239,68,68,0.65)";
    ctx.beginPath();
    ctx.arc(x, y, brushSize / 2, 0, Math.PI * 2);
    ctx.fill();
  };

  const clearMask = () => {
    if (!canvasRef.current || !imgRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(imgRef.current, 0, 0, canvas.width, canvas.height);
  };

  const run = async () => {
    if (!canvasRef.current || !originalUrl) return;
    const canvas = canvasRef.current;
    const maskCanvas = document.createElement("canvas");
    maskCanvas.width = canvas.width;
    maskCanvas.height = canvas.height;
    const mctx = maskCanvas.getContext("2d")!;
    mctx.fillStyle = "black";
    mctx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);
    const imgData = canvas.getContext("2d")!.getImageData(0, 0, canvas.width, canvas.height);
    const orig = imgRef.current;
    if (!orig) return;
    const origCanvas = document.createElement("canvas");
    origCanvas.width = canvas.width;
    origCanvas.height = canvas.height;
    origCanvas.getContext("2d")!.drawImage(orig, 0, 0, canvas.width, canvas.height);
    const origData = origCanvas.getContext("2d")!.getImageData(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < imgData.data.length; i += 4) {
      const dr = Math.abs(imgData.data[i]   - origData.data[i]);
      const dg = Math.abs(imgData.data[i+1] - origData.data[i+1]);
      const db = Math.abs(imgData.data[i+2] - origData.data[i+2]);
      if (dr > 30 || dg > 20 || db > 20) {
        mctx.fillStyle = "white";
        const px = (i / 4) % canvas.width;
        const py = Math.floor((i / 4) / canvas.width);
        mctx.fillRect(px, py, 1, 1);
      }
    }

    const id = Math.random().toString(36).slice(2);
    addToQueue({ id, tool: "inpaint", status: "processing", progress: 50 });
    setLoading(true);
    try {
      const res = await api.inpaint(canvas.toDataURL(), maskCanvas.toDataURL());
      updateQueue(id, { status: "done", progress: 100, resultUrl: res.url });
      setProcessedUrl(res.url);
      addToast("Object removed", "success");
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      updateQueue(id, { status: "error", progress: 0, error: msg });
      addToast(`Error: ${msg}`, "error");
    } finally {
      setLoading(false);
    }
  };

  if (!originalUrl) return (
    <p style={{ color: "var(--text-muted)", fontSize: 13 }}>Load an image first.</p>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <label className="input-label" style={{ margin: 0 }}>Brush size</label>
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "var(--accent)",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {brushSize}px
          </span>
        </div>
        <input
          type="range"
          className="slider"
          min={5}
          max={80}
          value={brushSize}
          onChange={(e) => setBrushSize(Number(e.target.value))}
        />
      </div>

      <p style={{ fontSize: 12, color: "var(--text-muted)" }}>
        Paint over the area to remove:
      </p>

      <canvas
        ref={canvasRef}
        style={{
          borderRadius: 8,
          border: "1px solid var(--border)",
          cursor: "crosshair",
          maxWidth: "100%",
          display: "block",
        }}
        onMouseDown={() => setIsDrawing(true)}
        onMouseUp={() => setIsDrawing(false)}
        onMouseLeave={() => setIsDrawing(false)}
        onMouseMove={draw}
      />

      <div style={{ display: "flex", gap: 8 }}>
        <button
          className="btn btn-secondary"
          style={{ flex: 1, justifyContent: "center" }}
          onClick={clearMask}
        >
          <Eraser size={13} />
          Clear
        </button>
        <button
          className="btn btn-primary"
          style={{ flex: 2, justifyContent: "center" }}
          onClick={run}
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 size={14} style={{ animation: "spin 0.8s linear infinite" }} />
              Removing…
            </>
          ) : (
            "Remove Object"
          )}
        </button>
      </div>
    </div>
  );
}
