"use client";
import { useStore } from "@/lib/store";
import BeforeAfterSlider from "./BeforeAfterSlider";
import { resolveUrl } from "@/lib/api";
import { Download, X, ZoomIn, ZoomOut, Maximize } from "lucide-react";
import { useState } from "react";

export default function ImageEditor() {
  const { originalUrl, processedUrl, originalImage, clearImage } = useStore();
  const [zoom, setZoom] = useState(1);

  if (!originalUrl) return null;

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 0,
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top action bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 16px",
          background: "linear-gradient(to bottom, rgba(248,250,252,0.95), transparent)",
          zIndex: 10,
          pointerEvents: "none",
        }}
      >
        <div style={{ display: "flex", gap: 6, pointerEvents: "all" }}>
          <button
            className="btn btn-ghost btn-sm btn-icon"
            onClick={() => setZoom((z) => Math.min(z + 0.25, 3))}
            data-tooltip="Zoom in"
          >
            <ZoomIn size={14} />
          </button>
          <button
            className="btn btn-ghost btn-sm btn-icon"
            onClick={() => setZoom((z) => Math.max(z - 0.25, 0.25))}
            data-tooltip="Zoom out"
          >
            <ZoomOut size={14} />
          </button>
          <button
            className="btn btn-ghost btn-sm btn-icon"
            onClick={() => setZoom(1)}
            data-tooltip="Fit to screen"
          >
            <Maximize size={14} />
          </button>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              padding: "0 8px",
              fontSize: 11,
              color: "var(--text-muted)",
              background: "var(--white)",
              border: "1px solid var(--border)",
              borderRadius: 6,
              height: 28,
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {Math.round(zoom * 100)}%
          </span>
        </div>

        <div style={{ display: "flex", gap: 6, pointerEvents: "all" }}>
          {processedUrl && (
            <a
              href={resolveUrl(processedUrl)}
              download="imagemaster_output"
              className="btn btn-primary btn-sm"
              style={{ textDecoration: "none" }}
            >
              <Download size={13} />
              Download
            </a>
          )}
          <button className="btn btn-secondary btn-sm" onClick={clearImage}>
            <X size={13} />
            Clear
          </button>
        </div>
      </div>

      {/* Image area */}
      <div
        style={{
          flex: 1,
          width: "100%",
          overflow: "auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "56px 24px 24px",
        }}
      >
        {processedUrl ? (
          <div style={{ transform: `scale(${zoom})`, transformOrigin: "center center", transition: "transform var(--t-base)" }}>
            <BeforeAfterSlider before={originalUrl} after={processedUrl} />
          </div>
        ) : (
          <div style={{ textAlign: "center", transform: `scale(${zoom})`, transformOrigin: "center center", transition: "transform var(--t-base)" }}>
            <img
              src={originalUrl}
              alt="Original"
              style={{
                maxWidth: "100%",
                maxHeight: "65vh",
                borderRadius: 8,
                border: "1px solid var(--border)",
                objectFit: "contain",
                boxShadow: "var(--shadow-md)",
              }}
            />
            <p style={{ marginTop: 10, color: "var(--text-muted)", fontSize: 12 }}>
              {originalImage?.name}
              {originalImage && (
                <span style={{ marginLeft: 8, color: "var(--text-light)" }}>
                  {Math.round(originalImage.size / 1024)} KB
                </span>
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
