import * as React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, className = "", id, ...props }, ref) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && (
        <label htmlFor={id} className="input-label">
          {label}
        </label>
      )}
      <input ref={ref} id={id} className={`input ${className}`} {...props} />
    </div>
  )
);
Input.displayName = "Input";
