// Bring in Next.js metadata type for the browser tab title and summary.
import type { Metadata } from "next";
// Bring in our global Tailwind stylesheet.
import "./globals.css";
// Bring in our unconditional ThemeProvider so light/dark switching always works.
import { ThemeProvider } from "@/components/ThemeProvider";

// Set page title and SEO summary.
export const metadata: Metadata = {
  title: "PrismUI | Production Design System & UI Kit",
  description:
    "Accessible, Tailwind-powered React component library featuring 8 core primitives, design tokens, interactive playground, and dual PDF/Markdown specifications.",
};

// Wrap every page cleanly with ThemeProvider and responsive theme background colors.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased transition-colors dark:bg-slate-950 dark:text-slate-100">
        {/* Always mount ThemeProvider unconditionally so SSR and client trees match */}
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
