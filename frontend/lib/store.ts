"use client";
import { create } from "zustand";

export type Tool =
  | "upscale" | "remove-bg" | "restore" | "colorize"
  | "denoise" | "inpaint" | "crop" | "adjust" | "convert" | "compress";

export interface QueueItem {
  id: string;
  tool: Tool;
  label?: string;
  filename?: string;
  status: "pending" | "processing" | "done" | "error";
  progress: number;
  resultUrl?: string;
  error?: string;
  startedAt?: number;
}

export interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "warning" | "info";
}

interface Store {
  originalImage: File | null;
  originalUrl: string | null;
  processedUrl: string | null;
  activeTool: Tool;
  sidebarCollapsed: boolean;
  theme: "light" | "dark";
  queue: QueueItem[];
  toasts: Toast[];

  setImage: (file: File) => void;
  clearImage: () => void;
  setProcessedUrl: (url: string) => void;
  setActiveTool: (tool: Tool) => void;
  toggleSidebar: () => void;
  toggleTheme: () => void;
  addToQueue: (item: QueueItem) => void;
  updateQueue: (id: string, patch: Partial<QueueItem>) => void;
  clearDoneQueue: () => void;
  addToast: (message: string, type?: Toast["type"]) => void;
  removeToast: (id: string) => void;
}

export const useStore = create<Store>((set) => ({
  originalImage: null,
  originalUrl: null,
  processedUrl: null,
  activeTool: "upscale",
  sidebarCollapsed: false,
  theme: "light",
  queue: [],
  toasts: [],

  setImage: (file) => {
    const url = URL.createObjectURL(file);
    set({ originalImage: file, originalUrl: url, processedUrl: null });
  },
  clearImage: () => set({ originalImage: null, originalUrl: null, processedUrl: null }),
  setProcessedUrl: (url) => set({ processedUrl: url }),
  setActiveTool: (tool) => set({ activeTool: tool }),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  toggleTheme: () => set((s) => {
    const next = s.theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    return { theme: next };
  }),

  addToQueue: (item) => set((s) => ({ queue: [item, ...s.queue] })),
  updateQueue: (id, patch) =>
    set((s) => ({ queue: s.queue.map((q) => q.id === id ? { ...q, ...patch } : q) })),
  clearDoneQueue: () =>
    set((s) => ({ queue: s.queue.filter((q) => q.status === "processing" || q.status === "pending") })),

  addToast: (message, type = "info") => {
    const id = Math.random().toString(36).slice(2);
    set((s) => ({ toasts: [...s.toasts, { id, message, type }] }));
    setTimeout(() => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })), 4000);
  },
  removeToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));
