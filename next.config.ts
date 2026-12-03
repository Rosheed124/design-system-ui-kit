// Bring in Next.js config type so TypeScript validates our settings.
import type { NextConfig } from "next";

// Create the main configuration object for the design system showcase app.
const nextConfig: NextConfig = {
  // Enable strict React checks during development to catch subtle UI issues.
  reactStrictMode: true,
};

// Share these Next.js settings.
export default nextConfig;
