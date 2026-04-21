import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ImageMaster — Professional AI Image Enhancement",
  description: "Upscaling, restoration, background removal and more. 100% local, no API keys.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
