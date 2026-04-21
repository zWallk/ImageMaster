"use client";
import { useState } from "react";
import { useStore, Tool } from "@/lib/store";
import {
  Maximize2,
  Scissors,
  Wand2,
  Palette,
  Sliders,
  Paintbrush,
  SlidersHorizontal,
  Crop,
  ArrowLeftRight,
  Package,
  ChevronDown,
  ChevronRight,
  ImageIcon,
} from "lucide-react";

interface ToolDef {
  id: Tool;
  label: string;
  desc: string;
  Icon: React.ElementType;
}

const CATEGORIES: { label: string; tools: ToolDef[] }[] = [
  {
    label: "Enhance",
    tools: [
      { id: "upscale",   label: "AI Upscale",     desc: "2x / 4x / 8x",      Icon: Maximize2 },
      { id: "restore",   label: "Restore",         desc: "Face & detail fix",  Icon: Wand2 },
      { id: "denoise",   label: "Denoise",          desc: "Remove noise",       Icon: Sliders },
      { id: "colorize",  label: "Colorize",         desc: "B&W to color",       Icon: Palette },
    ],
  },
  {
    label: "Edit",
    tools: [
      { id: "adjust",    label: "Adjustments",     desc: "B/C/S & filters",    Icon: SlidersHorizontal },
      { id: "crop",      label: "Crop & Rotate",   desc: "Transform image",    Icon: Crop },
      { id: "inpaint",   label: "Remove Objects",  desc: "Paint to erase",     Icon: Paintbrush },
      { id: "remove-bg", label: "Remove BG",       desc: "Transparent bg",     Icon: Scissors },
    ],
  },
  {
    label: "Export",
    tools: [
      { id: "convert",  label: "Convert Format", desc: "JPG/PNG/WEBP",       Icon: ArrowLeftRight },
      { id: "compress", label: "Compress",        desc: "Reduce file size",   Icon: Package },
    ],
  },
];

export default function ToolPanel() {
  const { activeTool, setActiveTool, originalImage } = useStore();
  const [open, setOpen] = useState<Record<string, boolean>>({ Enhance: true, Edit: true, Export: true });

  const toggle = (label: string) => setOpen((s) => ({ ...s, [label]: !s[label] }));

  return (
    <aside
      style={{
        width: "var(--sidebar-w)",
        background: "var(--white)",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        overflowY: "auto",
      }}
    >
      {/* Logo area */}
      <div
        style={{
          height: "var(--header-h)",
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "0 16px",
          borderBottom: "1px solid var(--border)",
          flexShrink: 0,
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
            flexShrink: 0,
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
            letterSpacing: "-0.01em",
          }}
        >
          ImageMaster
        </span>
      </div>

      {/* Tools */}
      <nav style={{ flex: 1, padding: "12px 8px" }}>
        {!originalImage && (
          <p
            style={{
              fontSize: 11,
              color: "var(--text-muted)",
              padding: "8px 8px 16px",
              lineHeight: 1.5,
            }}
          >
            Load an image to enable tools
          </p>
        )}

        {CATEGORIES.map(({ label, tools }) => (
          <div key={label} style={{ marginBottom: 4 }}>
            <button
              onClick={() => toggle(label)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "6px 8px",
                background: "none",
                border: "none",
                cursor: "pointer",
                borderRadius: 6,
                color: "var(--text-muted)",
                fontSize: 11,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              <span>{label}</span>
              {open[label] ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
            </button>

            {open[label] && (
              <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {tools.map(({ id, label: tLabel, desc, Icon }) => {
                  const isActive = activeTool === id;
                  const disabled = !originalImage;
                  return (
                    <button
                      key={id}
                      onClick={() => !disabled && setActiveTool(id)}
                      disabled={disabled}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "8px 8px",
                        borderRadius: 6,
                        border: "none",
                        background: isActive ? "var(--accent-muted)" : "transparent",
                        cursor: disabled ? "not-allowed" : "pointer",
                        opacity: disabled ? 0.4 : 1,
                        transition: "background 0.15s",
                        textAlign: "left",
                        width: "100%",
                      }}
                    >
                      <div
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 6,
                          background: isActive ? "var(--accent)" : "var(--bg-alt)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          transition: "background 0.15s",
                        }}
                      >
                        <Icon
                          size={14}
                          color={isActive ? "#fff" : "var(--text-mid)"}
                          strokeWidth={2}
                        />
                      </div>
                      <div style={{ overflow: "hidden" }}>
                        <div
                          style={{
                            fontSize: 13,
                            fontWeight: isActive ? 600 : 500,
                            color: isActive ? "var(--accent)" : "var(--text)",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {tLabel}
                        </div>
                        <div
                          style={{
                            fontSize: 11,
                            color: "var(--text-muted)",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {desc}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}
