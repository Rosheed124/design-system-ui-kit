// Bring in React to display accessible toast notifications.
import React from "react";
// Bring in clear status icons and a close icon.
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";
// Bring in our class merger helper.
import { cn } from "@/lib/utils";

// List the four notification types supported by Toast.
export type ToastVariant = "success" | "info" | "warning" | "error";

// Describe all props accepted by Toast.
export interface ToastProps {
  // Headline inside the notification banner.
  title: string;
  // Optional extra sentence explaining what happened.
  description?: string;
  // Color and icon style ("info" by default).
  variant?: ToastVariant;
  // Optional function called when the user clicks Dismiss.
  onDismiss?: () => void;
}

// Match each toast type to clear styling and an icon.
const TOAST_CONFIG: Record<ToastVariant, { classes: string; Icon: React.ComponentType<{ className?: string }> }> = {
  success: {
    classes: "border-emerald-500/40 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100",
    Icon: CheckCircle2,
  },
  info: {
    classes: "border-cyan-500/40 bg-cyan-50 text-cyan-950 dark:bg-cyan-950/60 dark:text-cyan-100",
    Icon: Info,
  },
  warning: {
    classes: "border-amber-500/40 bg-amber-50 text-amber-950 dark:bg-amber-950/60 dark:text-amber-100",
    Icon: AlertTriangle,
  },
  error: {
    classes: "border-rose-500/40 bg-rose-50 text-rose-950 dark:bg-rose-950/60 dark:text-rose-100",
    Icon: XCircle,
  },
};

// Render an accessible alert/status notification toast.
export function Toast({ title, description, variant = "info", onDismiss }: ToastProps) {
  const { classes, Icon } = TOAST_CONFIG[variant];

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={cn(
        "flex items-start justify-between gap-3 rounded-xl border p-4 shadow-md",
        classes
      )}
    >
      <div className="flex items-start gap-2.5">
        <Icon className="mt-0.5 h-4 w-4 shrink-0" />
        <div>
          <p className="text-sm font-semibold">{title}</p>
          {description && <p className="mt-0.5 text-xs opacity-90">{description}</p>}
        </div>
      </div>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="rounded p-1 opacity-75 transition hover:opacity-100"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
