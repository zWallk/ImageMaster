import * as React from "react";

interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  showValue?: boolean;
  valueFormatter?: (v: number) => string;
}

export const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  ({ label, showValue = true, valueFormatter, className = "", value, ...props }, ref) => {
    const display = valueFormatter
      ? valueFormatter(Number(value))
      : String(value);

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {(label || showValue) && (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            {label && <span className="input-label" style={{ margin: 0 }}>{label}</span>}
            {showValue && value !== undefined && (
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: "var(--accent)",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {display}
              </span>
            )}
          </div>
        )}
        <input
          ref={ref}
          type="range"
          className={`slider ${className}`}
          value={value}
          {...props}
        />
      </div>
    );
  }
);
Slider.displayName = "Slider";
