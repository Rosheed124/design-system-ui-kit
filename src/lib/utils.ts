// Bring in clsx to join class names conditionally.
import { clsx, type ClassValue } from "clsx";
// Bring in tailwind-merge so conflicting Tailwind styles cleanly override earlier ones.
import { twMerge } from "tailwind-merge";

// Merge any number of Tailwind class strings cleanly without duplicate styles.
export function cn(...inputs: ClassValue[]): string {
  // First combine all inputs with clsx, then resolve Tailwind conflicts with twMerge.
  return twMerge(clsx(inputs));
}
