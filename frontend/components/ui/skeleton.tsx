import * as React from "react";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: number | string;
  height?: number | string;
  rounded?: boolean;
}

export function Skeleton({ width, height, rounded = false, style, className = "", ...props }: SkeletonProps) {
  return (
    <div
      className={className}
      style={{
        width,
        height,
        borderRadius: rounded ? 99 : 6,
        background: "var(--bg-alt)",
        backgroundImage: "linear-gradient(90deg, var(--bg-alt) 25%, var(--border) 50%, var(--bg-alt) 75%)",
        backgroundSize: "200% 100%",
        animation: "shimmer 1.4s ease-in-out infinite",
        ...style,
      }}
      {...props}
    />
  );
}

export function ImageSkeleton() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        width: "100%",
        maxWidth: 600,
      }}
    >
      <Skeleton width="100%" height={400} style={{ borderRadius: 8 }} />
      <div style={{ display: "flex", gap: 8, width: "100%", justifyContent: "center" }}>
        <Skeleton width={80} height={14} rounded />
        <Skeleton width={60} height={14} rounded />
      </div>
    </div>
  );
}
