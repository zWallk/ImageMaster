"use client";
import Link from "next/link";
import {
  ArrowRight,
  Maximize2,
  Scissors,
  Wand2,
  Palette,
  Sliders,
  Paintbrush,
  SlidersHorizontal,
  ArrowLeftRight,
  Package,
  Shield,
  Cpu,
  HardDrive,
  GitFork,
  ImageIcon,
} from "lucide-react";

const FEATURES = [
  {
    Icon: Maximize2,
    title: "AI Upscaling",
    desc: "Scale to 4K or 8K with Real-ESRGAN. Tile processing prevents GPU memory overflow.",
    badge: "Real-ESRGAN",
  },
  {
    Icon: Wand2,
    title: "Face Restoration",
    desc: "Restore blurry or damaged faces with GFPGAN and CodeFormer neural networks.",
    badge: "GFPGAN",
  },
  {
    Icon: Scissors,
    title: "Background Removal",
    desc: "Precise subject segmentation with U2Net. Transparent, white, black or custom background.",
    badge: "U2Net",
  },
  {
    Icon: Palette,
    title: "Colorization",
    desc: "Convert black & white photos to vivid color via CLAHE color enhancement.",
    badge: "DeOldify",
  },
  {
    Icon: Sliders,
    title: "Denoising",
    desc: "Remove grain and digital noise with OpenCV Non-Local Means denoising.",
    badge: "OpenCV",
  },
  {
    Icon: Paintbrush,
    title: "Object Removal",
    desc: "Paint a mask over any area and let LaMa inpainting fill it seamlessly.",
    badge: "LaMa",
  },
  {
    Icon: SlidersHorizontal,
    title: "Adjustments",
    desc: "Brightness, contrast, saturation, sharpness and 7 artistic filters.",
    badge: "Pillow",
  },
  {
    Icon: ArrowLeftRight,
    title: "Format Conversion",
    desc: "Convert between JPG, PNG, WEBP, AVIF, BMP and TIFF with quality control.",
    badge: "Pillow",
  },
  {
    Icon: Package,
    title: "Smart Compression",
    desc: "Reduce file size intelligently without sacrificing visible quality.",
    badge: "Pillow",
  },
];

const PILLARS = [
  {
    Icon: Shield,
    title: "100% Private",
    desc: "Images never leave your machine. No telemetry, no analytics, no external calls.",
  },
  {
    Icon: Cpu,
    title: "GPU Accelerated",
    desc: "Auto-detects CUDA. Falls back to CPU if no GPU is present — no setup required.",
  },
  {
    Icon: HardDrive,
    title: "Local Storage",
    desc: "All outputs saved to your disk in backend/storage/outputs/. History tracked in SQLite.",
  },
];

export default function LandingPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--white)",
        color: "var(--text)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* ── Header ────────────────────────────────────────────── */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          height: 64,
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          padding: "0 32px",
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
            marginRight: 10,
            flexShrink: 0,
          }}
        >
          <ImageIcon size={17} color="#fff" strokeWidth={2.5} />
        </div>
        <span
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 700,
            fontSize: 16,
            color: "var(--brand)",
          }}
        >
          ImageMaster
        </span>

        <nav
          style={{
            marginLeft: "auto",
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <a
            href="#features"
            style={{
              fontSize: 14,
              color: "var(--text-mid)",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            Features
          </a>
          <a
            href="#stack"
            style={{
              fontSize: 14,
              color: "var(--text-mid)",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            Stack
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            style={{ display: "flex", alignItems: "center" }}
          >
            <button className="btn btn-ghost btn-icon">
              <GitFork size={17} />
            </button>
          </a>
          <Link href="/editor" style={{ textDecoration: "none" }}>
            <button className="btn btn-primary">
              Open Editor
              <ArrowRight size={14} />
            </button>
          </Link>
        </nav>
      </header>

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section
        style={{
          maxWidth: 900,
          margin: "0 auto",
          padding: "96px 32px 80px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "5px 12px",
            borderRadius: 99,
            background: "var(--accent-muted)",
            border: "1px solid var(--accent-light)",
            marginBottom: 24,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "var(--accent)",
            }}
          />
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "var(--accent)",
              letterSpacing: "0.02em",
            }}
          >
            100% LOCAL · NO API KEYS · NO INTERNET
          </span>
        </div>

        <h1
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
            fontWeight: 700,
            color: "var(--brand)",
            lineHeight: 1.15,
            letterSpacing: "-0.03em",
            marginBottom: 20,
          }}
        >
          Professional AI Image
          <br />
          Enhancement. Offline.
        </h1>

        <p
          style={{
            fontSize: 18,
            color: "var(--text-muted)",
            lineHeight: 1.7,
            maxWidth: 560,
            margin: "0 auto 40px",
          }}
        >
          Upscaling, face restoration, background removal, colorization and more
          — all powered by local AI models running entirely on your machine.
        </p>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/editor" style={{ textDecoration: "none" }}>
            <button className="btn btn-primary btn-lg">
              Launch Editor
              <ArrowRight size={16} />
            </button>
          </Link>
          <Link href="/editor" style={{ textDecoration: "none" }}>
            <button className="btn btn-secondary btn-lg">View History</button>
          </Link>
        </div>
      </section>

      {/* ── Pillars ───────────────────────────────────────────── */}
      <section
        id="stack"
        style={{
          background: "var(--bg)",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
          padding: "48px 32px",
        }}
      >
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 24,
          }}
        >
          {PILLARS.map(({ Icon, title, desc }) => (
            <div
              key={title}
              style={{ display: "flex", alignItems: "flex-start", gap: 14 }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: "var(--accent-muted)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon size={18} color="var(--accent)" strokeWidth={2} />
              </div>
              <div>
                <p
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "var(--text)",
                    marginBottom: 4,
                  }}
                >
                  {title}
                </p>
                <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.5 }}>
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features grid ─────────────────────────────────────── */}
      <section
        id="features"
        style={{
          maxWidth: 1000,
          margin: "0 auto",
          padding: "80px 32px",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: "clamp(1.5rem, 3vw, 2rem)",
              fontWeight: 700,
              color: "var(--brand)",
              letterSpacing: "-0.02em",
              marginBottom: 12,
            }}
          >
            9 AI-Powered Tools
          </h2>
          <p style={{ fontSize: 15, color: "var(--text-muted)" }}>
            Each backed by a state-of-the-art open-source model.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 16,
          }}
        >
          {FEATURES.map(({ Icon, title, desc, badge }) => (
            <div
              key={title}
              className="card"
              style={{
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                gap: 10,
                transition: "box-shadow var(--t-base), border-color var(--t-base)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "var(--shadow-md)";
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border-strong)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "";
                (e.currentTarget as HTMLDivElement).style.borderColor = "";
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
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
                  <Icon size={16} color="var(--accent)" strokeWidth={2} />
                </div>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    padding: "3px 7px",
                    borderRadius: 4,
                    background: "var(--bg-alt)",
                    color: "var(--text-muted)",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  {badge}
                </span>
              </div>
              <div>
                <p
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "var(--text)",
                    marginBottom: 4,
                  }}
                >
                  {title}
                </p>
                <p style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.6 }}>
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section
        style={{
          background: "var(--brand)",
          padding: "72px 32px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: "clamp(1.5rem, 3vw, 2rem)",
            fontWeight: 700,
            color: "#fff",
            marginBottom: 12,
            letterSpacing: "-0.02em",
          }}
        >
          Ready to enhance your images?
        </h2>
        <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: 32, fontSize: 15 }}>
          No sign-up. No cloud. No cost. Just open the editor and start.
        </p>
        <Link href="/editor" style={{ textDecoration: "none" }}>
          <button
            className="btn btn-lg"
            style={{
              background: "#fff",
              color: "var(--brand)",
              border: "none",
              fontWeight: 600,
            }}
          >
            Open ImageMaster Editor
            <ArrowRight size={16} />
          </button>
        </Link>
      </section>

      {/* ── Footer ────────────────────────────────────────────── */}
      <footer
        style={{
          borderTop: "1px solid var(--border)",
          background: "var(--bg)",
          padding: "32px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            marginBottom: 12,
          }}
        >
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: 6,
              background: "var(--accent)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ImageIcon size={12} color="#fff" strokeWidth={2.5} />
          </div>
          <span
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              color: "var(--brand)",
            }}
          >
            ImageMaster
          </span>
        </div>
        <p style={{ fontSize: 12, color: "var(--text-muted)" }}>
          Open source · 100% local · No data leaves your machine
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 16,
            marginTop: 16,
          }}
        >
          {[
            { label: "Editor", href: "/editor" },
            { label: "History", href: "/history" },
            { label: "Settings", href: "/settings" },
          ].map((l) => (
            <Link
              key={l.label}
              href={l.href}
              style={{ fontSize: 12, color: "var(--text-muted)", textDecoration: "none" }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </footer>
    </div>
  );
}
