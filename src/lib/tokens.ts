// Define a strongly typed set of design tokens shared across every component in PrismUI.
export const DESIGN_TOKENS = {
  // Color palette choices for brand actions and clear status feedback.
  colors: [
    { name: "Primary Cyan", token: "--color-primary", hex: "#0891b2", usage: "Primary CTAs, active tabs, and focus highlights" },
    { name: "Slate Surface", token: "--color-surface", hex: "#0f172a", usage: "Dark cards, modals, and elevated containers" },
    { name: "Emerald Success", token: "--color-success", hex: "#10b981", usage: "Passing tests, confirmations, and healthy badges" },
    { name: "Amber Warning", token: "--color-warning", hex: "#f59e0b", usage: "Caution notices and pending verification states" },
    { name: "Rose Danger", token: "--color-danger", hex: "#e11d48", usage: "Destructive actions and form validation errors" },
  ],
  // Consistent spacing scale so layouts line up cleanly on an 8px grid.
  spacing: [
    { token: "space-1", value: "4px", tailwind: "p-1" },
    { token: "space-2", value: "8px", tailwind: "p-2" },
    { token: "space-4", value: "16px", tailwind: "p-4" },
    { token: "space-6", value: "24px", tailwind: "p-6" },
    { token: "space-8", value: "32px", tailwind: "p-8" },
  ],
  // Rounded corner tokens so cards, buttons, and inputs share a unified silhouette.
  radii: [
    { token: "radius-sm", value: "6px", tailwind: "rounded-md" },
    { token: "radius-md", value: "8px", tailwind: "rounded-lg" },
    { token: "radius-lg", value: "12px", tailwind: "rounded-xl" },
    { token: "radius-xl", value: "16px", tailwind: "rounded-2xl" },
  ],
} as const;
