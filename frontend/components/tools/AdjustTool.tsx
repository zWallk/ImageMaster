"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { api } from "@/lib/api";
import { Loader2 } from "lucide-react";

const FILTERS = ["none", "grayscale", "sepia", "vintage", "vivid", "warm", "cool"];

interface Params {
  brightness: number;
  contrast: number;
  saturation: number;
  sharpness: number;
  filter_name: string;
}
const DEFAULTS: Params = { brightness: 1, contrast: 1, saturation: 1, sharpness: 1, filter_name: "none" };

function SliderRow({
  label,
  value,
  min = 0.5,
  max = 2,
  step = 0.05,
  onChange,
}: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <label className="input-label" style={{ margin: 0 }}>{label}</label>
        <span
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: "var(--accent)",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {value.toFixed(2)}
        </span>
      </div>
      <input
        type="range"
        className="slider"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

export default function AdjustTool() {
  const { originalImage, addToQueue, updateQueue, setProcessedUrl, addToast } = useStore();
  const [params, setParams] = useState<Params>(DEFAULTS);
  const [loading, setLoading] = useState(false);

  const set = (key: keyof Params, val: number | string) =>
    setParams((p) => ({ ...p, [key]: val }));

  const run = async () => {
    if (!originalImage) return;
    const id = Math.random().toString(36).slice(2);
    addToQueue({ id, tool: "adjust", status: "processing", progress: 60 });
    setLoading(true);
    try {
      const res = await api.adjust(originalImage, params as unknown as Record<string, number | string>);
      updateQueue(id, { status: "done", progress: 100, resultUrl: res.url });
      setProcessedUrl(res.url);
      addToast("Adjustments applied", "success");
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      updateQueue(id, { status: "error", progress: 0, error: msg });
      addToast(`Error: ${msg}`, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <SliderRow label="Brightness" value={params.brightness} onChange={(v) => set("brightness", v)} />
      <SliderRow label="Contrast"   value={params.contrast}   onChange={(v) => set("contrast", v)} />
      <SliderRow label="Saturation" value={params.saturation} onChange={(v) => set("saturation", v)} />
      <SliderRow label="Sharpness"  value={params.sharpness}  min={0} max={3} onChange={(v) => set("sharpness", v)} />

      <div>
        <label className="input-label">Filter</label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => set("filter_name", f)}
              style={{
                padding: "5px 10px",
                borderRadius: 6,
                border: `1.5px solid ${params.filter_name === f ? "var(--accent)" : "var(--border)"}`,
                background: params.filter_name === f ? "var(--accent-muted)" : "var(--white)",
                color: params.filter_name === f ? "var(--accent)" : "var(--text-mid)",
                fontSize: 12,
                cursor: "pointer",
                textTransform: "capitalize",
                fontWeight: params.filter_name === f ? 600 : 400,
                transition: "all var(--t-fast)",
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <button
          className="btn btn-secondary"
          style={{ flex: 1, justifyContent: "center" }}
          onClick={() => setParams(DEFAULTS)}
        >
          Reset
        </button>
        <button
          className="btn btn-primary"
          style={{ flex: 2, justifyContent: "center", height: 36 }}
          onClick={run}
          disabled={loading || !originalImage}
        >
          {loading ? (
            <>
              <Loader2 size={14} style={{ animation: "spin 0.8s linear infinite" }} />
              Applying…
            </>
          ) : (
            "Apply"
          )}
        </button>
      </div>
    </div>
  );
}
