"use client";
import { useCallback, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import { useStore } from "@/lib/store";
import { Upload, Clipboard } from "lucide-react";

const ACCEPTED = { "image/*": [".jpg", ".jpeg", ".png", ".webp", ".bmp", ".tiff", ".heic"] };

export default function ImageUploader() {
  const { setImage, addToast } = useStore();

  const onDrop = useCallback(
    (files: File[]) => {
      if (files[0]) {
        setImage(files[0]);
        addToast(`Loaded: ${files[0].name}`, "success");
      }
    },
    [setImage, addToast]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED,
    multiple: false,
  });

  useEffect(() => {
    const paste = (e: ClipboardEvent) => {
      const item = Array.from(e.clipboardData?.items || []).find((i) =>
        i.type.startsWith("image")
      );
      if (item) {
        const file = item.getAsFile();
        if (file) {
          setImage(file);
          addToast("Image pasted from clipboard", "success");
        }
      }
    };
    window.addEventListener("paste", paste);
    return () => window.removeEventListener("paste", paste);
  }, [setImage, addToast]);

  return (
    <div
      {...getRootProps()}
      style={{
        border: `2px dashed ${isDragActive ? "var(--accent)" : "var(--border-strong)"}`,
        borderRadius: 12,
        padding: "48px 40px",
        textAlign: "center",
        cursor: "pointer",
        background: isDragActive ? "var(--accent-light)" : "var(--white)",
        transition: "all var(--t-base)",
        width: "100%",
        boxShadow: isDragActive ? "0 0 0 4px var(--accent-muted)" : "var(--shadow-sm)",
      }}
    >
      <input {...getInputProps()} />
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 12,
          background: isDragActive ? "var(--accent)" : "var(--bg-alt)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 16px",
          transition: "background var(--t-base)",
        }}
      >
        <Upload size={24} color={isDragActive ? "#fff" : "var(--accent)"} strokeWidth={2} />
      </div>

      <p
        style={{
          fontSize: 16,
          fontWeight: 600,
          color: "var(--text)",
          marginBottom: 6,
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        {isDragActive ? "Drop to load image" : "Drop image here"}
      </p>
      <p style={{ color: "var(--text-muted)", fontSize: 13, marginBottom: 16 }}>
        or click to browse files
      </p>

      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          padding: "5px 10px",
          borderRadius: 6,
          background: "var(--bg-alt)",
          border: "1px solid var(--border)",
          color: "var(--text-muted)",
          fontSize: 12,
        }}
      >
        <Clipboard size={12} />
        <span>Ctrl+V to paste from clipboard</span>
      </div>

      <p style={{ color: "var(--text-light)", fontSize: 11, marginTop: 16 }}>
        JPG · PNG · WEBP · BMP · TIFF · HEIC
      </p>
    </div>
  );
}
