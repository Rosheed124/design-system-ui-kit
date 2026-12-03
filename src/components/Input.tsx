// Bring in React and useId so every text box gets a unique accessible label connection.
import React, { useId } from "react";
// Bring in a clean X icon for the optional clear-text button.
import { X } from "lucide-react";
// Bring in our Tailwind class merger helper.
import { cn } from "@/lib/utils";

// Describe all options accepted by our accessible Input component.
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  // Visible label text shown above the input field.
  label: string;
  // Friendly tip shown below the box when there is no error.
  helperText?: string;
  // Clear error message shown below the box when validation fails.
  error?: string;
  // Optional function triggered when the user clicks the clear (X) button.
  onClear?: () => void;
}

// Render an accessible labeled text field with validation and clear support.
export function Input({
  label,
  helperText,
  error,
  onClear,
  value,
  className,
  id,
  ...rest
}: InputProps) {
  // Generate a stable unique ID unless the parent passed one explicitly.
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-msg`;

  return (
    <div className="flex flex-col gap-1.5">
      {/* Always connect the label directly to the input via htmlFor */}
      <label
        htmlFor={inputId}
        className="text-xs font-semibold text-slate-700 dark:text-slate-200"
      >
        {label}
      </label>

      <div className="relative flex items-center">
        <input
          id={inputId}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error || helperText ? messageId : undefined}
          className={cn(
            "w-full rounded-lg border bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-2 dark:bg-slate-950 dark:text-slate-100",
            error
              ? "border-rose-500 focus:ring-rose-400"
              : "border-slate-300 focus:border-cyan-500 focus:ring-cyan-400 dark:border-slate-700",
            onClear && value ? "pr-9" : "",
            className
          )}
          {...rest}
        />

        {/* Show a clickable clear button whenever text exists and onClear is wired */}
        {onClear && Boolean(value) && (
          <button
            type="button"
            onClick={onClear}
            aria-label={`Clear ${label}`}
            className="absolute right-2 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Show either the error alert or the helpful hint text */}
      {error ? (
        <p id={messageId} role="alert" className="text-xs font-medium text-rose-500">
          {error}
        </p>
      ) : helperText ? (
        <p id={messageId} className="text-xs text-slate-500 dark:text-slate-400">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
