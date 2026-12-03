// Bring in React to compose structured Card layout pieces.
import React from "react";
// Bring in our class merger helper.
import { cn } from "@/lib/utils";

// Render the outer Card container supporting responsive styling and clean borders.
export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900",
        className
      )}
    >
      {children}
    </div>
  );
}

// Render the top section of a Card where the title and action live.
export function CardHeader({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("mb-3 flex flex-col gap-1", className)}>{children}</div>;
}

// Render a bold, readable Card heading.
export function CardTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h3 className={cn("text-base font-bold text-slate-900 dark:text-white", className)}>
      {children}
    </h3>
  );
}

// Render muted helper text beneath the Card title.
export function CardDescription({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("text-xs text-slate-600 dark:text-slate-400", className)}>
      {children}
    </p>
  );
}

// Render the main body region of a Card.
export function CardContent({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("text-sm text-slate-700 dark:text-slate-200", className)}>{children}</div>;
}

// Render a bottom footer bar inside a Card for buttons or summaries.
export function CardFooter({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3 dark:border-slate-800", className)}>
      {children}
    </div>
  );
}
