"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { api } from "@/lib/api";
import { Loader2 } from "lucide-react";

const MODELS = [
  { id: "u2net",               label: "U2Net",              desc: "General purpose" },
  { id: "u2netp",              label: "U2Net-P",            desc: "Faster, lighter" },
  { id: "u2net_human_seg",     label: "U2Net Human",        desc: "People & portraits" },
  { id: "isnet-general-use",   label: "IS-Net General",     desc: "High accuracy" },
  { id: "isnet-anime",         label: "IS-Net Anime",       desc: "Anime / illustrations" },
];

const BG_OPTIONS = [
  { value: "transparent", label: "None",   color: "transparent" },
  { value: "#ffffff",      label: "White",  color: "#ffffff" },
  { value: "#000000",      label: "Black",  color: "#000000" },
  { value: "#00ff00",      label: "Green",  color: "#00ff00" },
];

export default function RemoveBgTool() {
  const { originalImage, addToQueue, updateQueue, setProcessedUrl, addToast } = useStore();
  const [model, setModel] = useState("u2net");
  const [bgColor, setBgColor] = useState("transparent");
  const [loading, setLoading] = useState(false);

  const run = async () => {
    if (!originalImage) return;
    const id = Math.random().toString(36).slice(2);
    addToQueue({ id, tool: "remove-bg", status: "processing", progress: 50 });
    setLoading(true);
    try {
      const res = await api.removeBg(originalImage, model, bgColor);
      updateQueue(id, { status: "done", progress: 100, resultUrl: res.url });
      setProcessedUrl(res.url);
      addToast("Background removed", "success");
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
        <label className="input-label">Segmentation Model</label>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {MODELS.map((m) => (
            <button
              key={m.id}
              onClick={() => setModel(m.id)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 12px",
                borderRadius: 6,
                border: `1.5px solid ${model === m.id ? "var(--accent)" : "var(--border)"}`,
                background: model === m.id ? "var(--accent-muted)" : "var(--white)",
                cursor: "pointer",
                transition: "all var(--t-fast)",
                textAlign: "left",
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 500, color: model === m.id ? "var(--accent)" : "var(--text)" }}>
                {m.label}
              </span>
              <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{m.desc}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="input-label">Background Color</label>
        <div style={{ display: "flex", gap: 8 }}>
          {BG_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setBgColor(opt.value)}
              title={opt.label}
              style={{
                flex: 1,
                height: 36,
                borderRadius: 6,
                cursor: "pointer",
                border: `2px solid ${bgColor === opt.value ? "var(--accent)" : "var(--border)"}`,
                background:
                  opt.value === "transparent"
                    ? "repeating-conic-gradient(#ddd 0% 25%, #fff 0% 50%) 0 0 / 14px 14px"
                    : opt.color,
                transition: "border-color var(--t-fast)",
              }}
            />
          ))}
        </div>
        <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 6 }}>
          {BG_OPTIONS.find((o) => o.value === bgColor)?.label ?? bgColor}
        </p>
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
            Removing…
          </>
        ) : (
          "Remove Background"
        )}
      </button>

      <p style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.5 }}>
        First run downloads the model (~170 MB). Subsequent runs are instant.
      </p>
    </div>
  );
}
