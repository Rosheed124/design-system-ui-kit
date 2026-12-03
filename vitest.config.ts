// Bring in Vitest config helper.
import { defineConfig } from "vitest/config";
// Bring in React plugin so Vitest handles TSX components cleanly.
import react from "@vitejs/plugin-react";
// Bring in Node's path helper for alias resolution.
import path from "path";

// Export our Vitest configuration.
export default defineConfig({
  // Enable React JSX transformation in tests.
  plugins: [react()],
  // Configure test runner behavior.
  test: {
    // Use jsdom to mimic a real browser DOM in unit tests.
    environment: "jsdom",
    // Make test globals like describe, it, and expect available everywhere.
    globals: true,
  },
  // Set up import folder shortcuts.
  resolve: {
    // Map "@" to "./src" just like tsconfig.json.
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
