import * as React from "react";

type BadgeVariant = "accent" | "success" | "error" | "warning" | "neutral";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export const Badge = ({ variant = "neutral", className = "", children, ...props }: BadgeProps) => (
  <span className={`badge badge-${variant} ${className}`} {...props}>
    {children}
  </span>
);
