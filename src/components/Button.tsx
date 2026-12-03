// Bring in React so we can define a clean accessible Button component.
import React from "react";
// Bring in our Tailwind class merger helper.
import { cn } from "@/lib/utils";

// List all visual styles our Button supports.
export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
// List all three button sizes.
export type ButtonSize = "sm" | "md" | "lg";

// Describe every option accepted by our Button component.
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  // Pick which visual look to apply ("primary" by default).
  variant?: ButtonVariant;
  // Pick the padding and text size ("md" by default).
  size?: ButtonSize;
  // Show a loading label and disable clicks while an action is running.
  loading?: boolean;
}

// Map each button variant to accessible high-contrast Tailwind colors.
const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-cyan-600 text-white hover:bg-cyan-500 shadow-sm",
  secondary: "bg-slate-800 text-slate-100 hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-100",
  outline: "border border-slate-300 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800",
  ghost: "bg-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800",
  danger: "bg-rose-600 text-white hover:bg-rose-500 shadow-sm",
};

// Map each button size to consistent padding and minimum 32px+ touch targets.
const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs min-h-[32px]",
  md: "px-4 py-2 text-sm min-h-[38px]",
  lg: "px-5 py-2.5 text-base min-h-[44px]",
};

// Render an accessible, keyboard-friendly button with variant and loading support.
export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className,
  ...rest
}) => {
  // Disable interaction whenever either disabled or loading is true.
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...rest}
    >
      {/* Show a spinning indicator next to the label while loading */}
      {loading && (
        <span
          aria-hidden="true"
          className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  );
};

// Export default as well so both named and default imports work seamlessly.
export default Button;
