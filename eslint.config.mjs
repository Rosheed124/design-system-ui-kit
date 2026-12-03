// Bring in Node's path tool to find the project folder.
import { dirname } from "path";
// Bring in URL tool to turn module URLs into normal file paths.
import { fileURLToPath } from "url";
// Bring in FlatCompat so Next.js ESLint presets work cleanly with ESLint 9.
import { FlatCompat } from "@eslint/eslintrc";

// Find the exact file path of this settings file.
const __filename = fileURLToPath(import.meta.url);
// Find the directory holding this settings file.
const __dirname = dirname(__filename);

// Build the compatibility bridge for Next.js rules.
const compat = new FlatCompat({
  // Point the bridge at the project root folder.
  baseDirectory: __dirname,
});

// Load Next.js Core Web Vitals and TypeScript lint rules.
const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
];

// Export the lint rules.
export default eslintConfig;
