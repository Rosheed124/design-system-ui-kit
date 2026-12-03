// Bring in the Tailwind CSS configuration type.
import type { Config } from "tailwindcss";

// Set up Tailwind CSS for the PrismUI design system kit.
const config: Config = {
  // Scan all pages and reusable UI components for utility class names.
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // Toggle dark mode whenever the page root has the "dark" class.
  darkMode: "class",
  // Extend default Tailwind design tokens if needed later.
  theme: {
    extend: {},
  },
  // No custom plugins needed yet.
  plugins: [],
};

// Export this Tailwind config so the CSS compiler can read it.
export default config;
