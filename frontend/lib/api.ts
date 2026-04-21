const BASE = "http://localhost:8000";

async function postForm(path: string, form: FormData): Promise<{ url: string; [k: string]: unknown }> {
  const res = await fetch(`${BASE}${path}`, { method: "POST", body: form });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || `HTTP ${res.status}`);
  }
  return res.json();
}

export const api = {
  health: () => fetch(`${BASE}/health`).then((r) => r.json()),

  upscale: (file: File, scale: number, useAi = true) => {
    const f = new FormData();
    f.append("file", file);
    f.append("scale", String(scale));
    f.append("use_ai", String(useAi));
    return postForm("/api/upscale/", f);
  },

  removeBg: (file: File, model = "u2net", bgColor = "transparent") => {
    const f = new FormData();
    f.append("file", file);
    f.append("model", model);
    f.append("bg_color", bgColor);
    return postForm("/api/remove-bg/", f);
  },

  restore: (file: File, strength: number) => {
    const f = new FormData();
    f.append("file", file);
    f.append("strength", String(strength));
    return postForm("/api/restore/", f);
  },

  colorize: (file: File, saturation: number) => {
    const f = new FormData();
    f.append("file", file);
    f.append("saturation", String(saturation));
    return postForm("/api/colorize/", f);
  },

  denoise: (file: File, strength: number) => {
    const f = new FormData();
    f.append("file", file);
    f.append("strength", String(strength));
    return postForm("/api/denoise/", f);
  },

  inpaint: (imageB64: string, maskB64: string) =>
    fetch(`${BASE}/api/inpaint/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image_b64: imageB64, mask_b64: maskB64 }),
    }).then((r) => r.json()),

  adjust: (file: File, params: Record<string, number | string>) => {
    const f = new FormData();
    f.append("file", file);
    for (const [k, v] of Object.entries(params)) f.append(k, String(v));
    return postForm("/api/edit/adjust", f);
  },

  crop: (file: File, x: number, y: number, width: number, height: number) => {
    const f = new FormData();
    f.append("file", file);
    f.append("x", String(x));
    f.append("y", String(y));
    f.append("width", String(width));
    f.append("height", String(height));
    return postForm("/api/edit/crop", f);
  },

  rotate: (file: File, angle: number, flipH = false, flipV = false) => {
    const f = new FormData();
    f.append("file", file);
    f.append("angle", String(angle));
    f.append("flip_h", String(flipH));
    f.append("flip_v", String(flipV));
    return postForm("/api/edit/rotate", f);
  },

  convert: (file: File, targetFormat: string, quality: number) => {
    const f = new FormData();
    f.append("file", file);
    f.append("target_format", targetFormat);
    f.append("quality", String(quality));
    return postForm("/api/convert/", f);
  },

  compress: (file: File, quality: number) => {
    const f = new FormData();
    f.append("file", file);
    f.append("quality", String(quality));
    return postForm("/api/edit/compress", f);
  },
};

export function resolveUrl(url: string) {
  if (url.startsWith("http")) return url;
  return `http://localhost:8000${url}`;
}
