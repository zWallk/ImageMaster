"use client";
import Link from "next/link";
import { ArrowLeft, Server, HardDrive, Cpu, Trash2, ImageIcon, Info } from "lucide-react";

export default function SettingsPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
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

      {/* Content */}
      <main style={{ maxWidth: 720, margin: "0 auto", padding: "40px 24px" }}>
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
            Settings
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: 14 }}>
            Configure ImageMaster to your environment.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Backend */}
          <section className="card" style={{ padding: "20px 24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: "var(--info-bg)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Server size={16} color="var(--info)" />
              </div>
              <h2
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: 15,
                  fontWeight: 600,
                  color: "var(--text)",
                }}
              >
                Backend Connection
              </h2>
            </div>
            <div>
              <label className="input-label">API URL</label>
              <input
                className="input"
                defaultValue="http://localhost:8000"
                readOnly
                style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }}
              />
              <p style={{ marginTop: 8, fontSize: 12, color: "var(--text-muted)", lineHeight: 1.5 }}>
                The backend runs locally on port 8000. To change it, edit{" "}
                <code style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11 }}>
                  frontend/lib/api.ts
                </code>
                .
              </p>
            </div>
          </section>

          {/* GPU */}
          <section className="card" style={{ padding: "20px 24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: "var(--success-bg)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Cpu size={16} color="var(--success)" />
              </div>
              <h2
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: 15,
                  fontWeight: 600,
                  color: "var(--text)",
                }}
              >
                GPU & Processing
              </h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "GPU acceleration", desc: "Auto-detected at startup. Uses CUDA if available." },
                { label: "CPU fallback",      desc: "Enabled automatically when no GPU is found." },
                { label: "Tile size",         desc: "Set in backend .env as TILE_SIZE (default: 512)." },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 14px",
                    background: "var(--bg)",
                    borderRadius: 6,
                    border: "1px solid var(--border)",
                  }}
                >
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>{item.label}</p>
                    <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{item.desc}</p>
                  </div>
                  <span className="badge badge-neutral">Auto</span>
                </div>
              ))}
            </div>
          </section>

          {/* Storage */}
          <section className="card" style={{ padding: "20px 24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: "var(--warning-bg)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <HardDrive size={16} color="var(--warning)" />
              </div>
              <h2
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: 15,
                  fontWeight: 600,
                  color: "var(--text)",
                }}
              >
                Storage
              </h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { label: "Uploads",  path: "backend/storage/uploads/" },
                { label: "Outputs",  path: "backend/storage/outputs/" },
                { label: "Temp",     path: "backend/storage/temp/" },
              ].map((s) => (
                <div
                  key={s.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "8px 12px",
                    background: "var(--bg)",
                    borderRadius: 6,
                    border: "1px solid var(--border)",
                  }}
                >
                  <span style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>
                    {s.label}
                  </span>
                  <code
                    style={{
                      fontSize: 11,
                      color: "var(--text-muted)",
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    {s.path}
                  </code>
                </div>
              ))}
              <button
                className="btn btn-ghost"
                style={{ alignSelf: "flex-start", color: "var(--error)", marginTop: 4 }}
              >
                <Trash2 size={13} />
                Clear temp folder
              </button>
            </div>
          </section>

          {/* About */}
          <section className="card" style={{ padding: "20px 24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: "var(--accent-muted)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Info size={16} color="var(--accent)" />
              </div>
              <h2
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: 15,
                  fontWeight: 600,
                  color: "var(--text)",
                }}
              >
                About
              </h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { label: "Version",    value: "1.0.0" },
                { label: "Stack",      value: "Next.js 16 + FastAPI + PyTorch" },
                { label: "Privacy",    value: "100% local — no data leaves your machine" },
              ].map((row) => (
                <div
                  key={row.label}
                  style={{
                    display: "flex",
                    gap: 12,
                    padding: "6px 0",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <span style={{ fontSize: 12, color: "var(--text-muted)", width: 80, flexShrink: 0 }}>
                    {row.label}
                  </span>
                  <span style={{ fontSize: 12, color: "var(--text)" }}>{row.value}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
