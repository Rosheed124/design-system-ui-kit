// Bring in React to build the reusable status Badge component.
import React from "react";
// Bring in our class name merger helper.
import { cn } from "@/lib/utils";

// List the five semantic badge colors available in PrismUI.
export type BadgeTone = "neutral" | "success" | "warning" | "danger" | "info";

// Describe the props accepted by Badge.
export interface BadgeProps {
  // Text or small icon displayed inside the badge pill.
  children: React.ReactNode;
  // Color tone conveying meaning ("neutral" by default).
  tone?: BadgeTone;
  // Show a small colored dot next to the text when true.
  dot?: boolean;
  // Optional extra CSS classes.
  className?: string;
}

// Map each tone to readable border, background, and text colors in both themes.
const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: "border-slate-300 bg-slate-100 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200",
  success: "border-emerald-500/30 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  warning: "border-amber-500/30 bg-amber-500/15 text-amber-800 dark:text-amber-300",
  danger: "border-rose-500/30 bg-rose-500/15 text-rose-700 dark:text-rose-300",
  info: "border-cyan-500/30 bg-cyan-500/15 text-cyan-800 dark:text-cyan-300",
};

// Render a compact status pill badge.
export function Badge({ children, tone = "neutral", dot = false, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        TONE_CLASSES[tone],
        className
      )}
    >
      {/* Optional status dot for quick visual scanning */}
      {dot && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
