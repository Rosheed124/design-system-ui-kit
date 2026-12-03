// Bring in React and useId to link labels and dropdowns cleanly.
import React, { useId } from "react";
// Bring in a down-arrow icon so users spot the dropdown immediately.
import { ChevronDown } from "lucide-react";
// Bring in our class name merger helper.
import { cn } from "@/lib/utils";

// Describe a single option inside the Select dropdown.
export interface SelectOption {
  // Machine value returned when picked.
  value: string;
  // Readable text displayed to the user.
  label: string;
}

// Describe all options accepted by our accessible Select component.
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  // Visible label text placed above the dropdown.
  label: string;
  // List of choices users can pick from.
  options: SelectOption[];
  // Optional validation error message.
  error?: string;
}

// Render an accessible dropdown selector with consistent styling in light and dark mode.
export function Select({
  label,
  options,
  error,
  className,
  id,
  ...rest
}: SelectProps) {
  // Create a unique ID to pair <label> and <select>.
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={selectId}
        className="text-xs font-semibold text-slate-700 dark:text-slate-200"
      >
        {label}
      </label>

      <div className="relative">
        <select
          id={selectId}
          aria-invalid={Boolean(error)}
          className={cn(
            "w-full appearance-none rounded-lg border bg-white px-3.5 py-2 pr-9 text-sm text-slate-900 transition focus:outline-none focus:ring-2 dark:bg-slate-950 dark:text-slate-100",
            error
              ? "border-rose-500 focus:ring-rose-400"
              : "border-slate-300 focus:border-cyan-500 focus:ring-cyan-400 dark:border-slate-700",
            className
          )}
          {...rest}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {/* Decorative dropdown arrow positioned cleanly on the right */}
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
        />
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-rose-500">
          {error}
        </p>
      )}
    </div>
  );
}
