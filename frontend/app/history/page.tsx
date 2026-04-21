"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  FolderOpen,
  Clock,
  ImageIcon,
  Wand2,
  Maximize2,
  Scissors,
  Palette,
  Sliders,
  Paintbrush,
  SlidersHorizontal,
  Crop,
  ArrowLeftRight,
  Package,
  ExternalLink,
} from "lucide-react";

interface EditRecord {
  id: string;
  tool: string;
  params: string;
  outputPath: string;
  processingTime: number;
  createdAt: string;
  image: {
    filename: string;
    originalPath: string;
  };
}

const TOOL_ICON: Record<string, React.ElementType> = {
  upscale:    Maximize2,
  "remove-bg": Scissors,
  restore:    Wand2,
  colorize:   Palette,
  denoise:    Sliders,
  inpaint:    Paintbrush,
  adjust:     SlidersHorizontal,
  crop:       Crop,
  convert:    ArrowLeftRight,
  compress:   Package,
};

const TOOL_LABEL: Record<string, string> = {
  upscale:    "AI Upscale",
  "remove-bg": "Remove BG",
  restore:    "Restore",
  colorize:   "Colorize",
  denoise:    "Denoise",
  inpaint:    "Remove Object",
  adjust:     "Adjustments",
  crop:       "Crop & Rotate",
  convert:    "Convert",
  compress:   "Compress",
};

function formatTime(ms: number) {
  if (ms < 1000) return `${ms}ms`;
  if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`;
  return `${Math.round(ms / 60000)}m`;
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const s = Math.floor(diff / 1000);
  if (s < 60) return "just now";
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

export default function HistoryPage() {
  const [edits, setEdits] = useState<EditRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/history")
      .then((r) => r.json())
      .then((data) => setEdits(data.edits ?? []))
      .catch(() => setEdits([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", fontFamily: "'Inter', sans-serif" }}>
      {/* Header */}
      <header
        style={{
          height: "var(--header-h)",
          background: "var(--white)",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          padding: "0 24px",
          gap: 16,
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: "var(--accent)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ImageIcon size={17} color="#fff" strokeWidth={2.5} />
        </div>
        <span
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 700,
            fontSize: 15,
            color: "var(--brand)",
          }}
        >
          ImageMaster
        </span>
        <div style={{ width: 1, height: 20, background: "var(--border)", margin: "0 4px" }} />
        <Link href="/editor" style={{ textDecoration: "none" }}>
          <button className="btn btn-ghost btn-sm">
            <ArrowLeft size={14} />
            Back to Editor
          </button>
        </Link>
      </header>

      <main style={{ maxWidth: 960, margin: "0 auto", padding: "40px 24px" }}>
        <div style={{ marginBottom: 32 }}>
          <h1
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: "1.75rem",
              fontWeight: 700,
              color: "var(--brand)",
              marginBottom: 8,
              letterSpacing: "-0.02em",
            }}
          >
            Edit History
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: 14 }}>
            Every processed image is recorded here with its parameters and output path.
          </p>
        </div>

        {/* Storage info */}
        <div
          className="card"
          style={{
            padding: "16px 20px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 24,
          }}
        >
          <FolderOpen size={16} color="var(--text-muted)" />
          <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
            Outputs saved at{" "}
            <code
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12,
                color: "var(--text)",
                background: "var(--bg-alt)",
                padding: "1px 6px",
                borderRadius: 4,
              }}
            >
              backend/storage/outputs/
            </code>
          </p>
        </div>

        {/* Edit list */}
        {loading ? (
          <div className="empty-state">
            <div className="spinner" />
            <p style={{ fontSize: 13 }}>Loading history…</p>
          </div>
        ) : edits.length === 0 ? (
          <div className="empty-state">
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                background: "var(--bg-alt)",
                border: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 8,
              }}
            >
              <Clock size={28} color="var(--text-light)" />
            </div>
            <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text-mid)" }}>No history yet</p>
            <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
              Process an image in the editor to see it recorded here.
            </p>
            <Link href="/editor" style={{ textDecoration: "none", marginTop: 8 }}>
              <button className="btn btn-primary">Open Editor</button>
            </Link>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {edits.map((edit) => {
              const Icon = TOOL_ICON[edit.tool] ?? Wand2;
              return (
                <div
                  key={edit.id}
                  className="card"
                  style={{
                    padding: "14px 18px",
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 8,
                      background: "var(--accent-muted)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={15} color="var(--accent)" strokeWidth={2} />
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text)" }}>
                        {TOOL_LABEL[edit.tool] ?? edit.tool}
                      </span>
                      <span
                        style={{
                          fontSize: 11,
                          color: "var(--text-muted)",
                          background: "var(--bg-alt)",
                          padding: "1px 6px",
                          borderRadius: 4,
                          fontFamily: "'JetBrains Mono', monospace",
                        }}
                      >
                        {formatTime(edit.processingTime)}
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: 11,
                        color: "var(--text-muted)",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {edit.image.filename}
                    </p>
                  </div>

                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>
                      {timeAgo(edit.createdAt)}
                    </p>
                    <a
                      href={`http://localhost:8000${edit.outputPath}`}
                      target="_blank"
                      rel="noreferrer"
                      style={{ textDecoration: "none" }}
                    >
                      <button className="btn btn-secondary btn-sm">
                        <ExternalLink size={11} />
                        View
                      </button>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
