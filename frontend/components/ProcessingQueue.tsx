"use client";
import { useStore } from "@/lib/store";
import { resolveUrl } from "@/lib/api";
import { CheckCircle2, AlertCircle, Clock, Loader2, ExternalLink } from "lucide-react";

const STATUS_ICON: Record<string, React.ReactNode> = {
  pending:    <Clock    size={12} color="var(--text-muted)" />,
  processing: <Loader2  size={12} color="var(--accent)"     style={{ animation: "spin 0.8s linear infinite" }} />,
  done:       <CheckCircle2 size={12} color="var(--success)" />,
  error:      <AlertCircle  size={12} color="var(--error)"   />,
};

const STATUS_LABEL: Record<string, string> = {
  pending: "Queued",
  processing: "Processing",
  done: "Done",
  error: "Error",
};

const TOOL_LABEL: Record<string, string> = {
  upscale: "Upscale",
  "remove-bg": "Remove BG",
  restore: "Restore",
  colorize: "Colorize",
  denoise: "Denoise",
  inpaint: "Inpaint",
  adjust: "Adjust",
  crop: "Crop",
  convert: "Convert",
  compress: "Compress",
};

export default function ProcessingQueue() {
  const { queue, setProcessedUrl } = useStore();

  if (queue.length === 0) return null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <p
        style={{
          fontSize: 11,
          fontWeight: 600,
          color: "var(--text-muted)",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          marginBottom: 4,
        }}
      >
        Queue · {queue.length}
      </p>

      {queue.slice(0, 6).map((item) => (
        <div
          key={item.id}
          style={{
            background: "var(--bg)",
            border: "1px solid var(--border)",
            borderRadius: 6,
            padding: "8px 10px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: item.status !== "done" ? 6 : 0,
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 500, color: "var(--text)" }}>
              {TOOL_LABEL[item.tool] ?? item.tool}
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              {STATUS_ICON[item.status]}
              <span
                style={{
                  fontSize: 11,
                  color:
                    item.status === "done"
                      ? "var(--success)"
                      : item.status === "error"
                      ? "var(--error)"
                      : item.status === "processing"
                      ? "var(--accent)"
                      : "var(--text-muted)",
                }}
              >
                {STATUS_LABEL[item.status]}
              </span>
            </div>
          </div>

          {(item.status === "processing" || item.status === "pending") && (
            <div className="progress" style={{ height: 4 }}>
              <div
                className="progress-fill"
                style={{ width: `${item.progress}%` }}
              />
            </div>
          )}

          {item.status === "done" && item.resultUrl && (
            <button
              className="btn btn-secondary btn-sm"
              style={{ marginTop: 6, width: "100%", justifyContent: "center", fontSize: 11 }}
              onClick={() => setProcessedUrl(item.resultUrl!)}
            >
              <ExternalLink size={11} />
              View Result
            </button>
          )}

          {item.error && (
            <p style={{ color: "var(--error)", fontSize: 11, marginTop: 4, lineHeight: 1.4 }}>
              {item.error}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
