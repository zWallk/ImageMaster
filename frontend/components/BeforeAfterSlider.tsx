"use client";
import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";
import { resolveUrl } from "@/lib/api";

interface Props {
  before: string;
  after: string;
}

export default function BeforeAfterSlider({ before, after }: Props) {
  return (
    <div
      style={{
        borderRadius: 8,
        overflow: "hidden",
        width: "100%",
        maxHeight: "65vh",
        border: "1px solid var(--border)",
        boxShadow: "var(--shadow-md)",
        position: "relative",
      }}
    >
      <ReactCompareSlider
        itemOne={
          <ReactCompareSliderImage
            src={before}
            alt="Original"
            style={{ objectFit: "contain", maxHeight: "65vh" }}
          />
        }
        itemTwo={
          <ReactCompareSliderImage
            src={resolveUrl(after)}
            alt="Processed"
            style={{ objectFit: "contain", maxHeight: "65vh" }}
          />
        }
        style={{ width: "100%" }}
      />
      <div
        style={{
          position: "absolute",
          top: 10,
          left: 10,
          background: "rgba(0,0,0,0.55)",
          color: "#fff",
          fontSize: 11,
          fontWeight: 600,
          padding: "3px 8px",
          borderRadius: 4,
          pointerEvents: "none",
          backdropFilter: "blur(4px)",
        }}
      >
        Original
      </div>
      <div
        style={{
          position: "absolute",
          top: 10,
          right: 10,
          background: "rgba(14,165,233,0.85)",
          color: "#fff",
          fontSize: 11,
          fontWeight: 600,
          padding: "3px 8px",
          borderRadius: 4,
          pointerEvents: "none",
          backdropFilter: "blur(4px)",
        }}
      >
        Processed
      </div>
    </div>
  );
}
