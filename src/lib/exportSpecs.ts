// Bring in our shared design tokens so exported specs match the live code.
import { DESIGN_TOKENS } from "./tokens";

// Build a complete Markdown documentation snapshot of the PrismUI design system.
export function buildDesignSystemMarkdown(themeMode: string): string {
  return [
    "# PrismUI — Design System Component & Token Specification",
    "",
    `- **Generated At:** ${new Date().toISOString()}`,
    `- **Active Theme Preview:** ${themeMode}`,
    "- **Core Primitives (8):** Button, Badge, Card, Input, Select, Modal, Tabs, Toast",
    "",
    "## Design Tokens — Color Palette",
    ...DESIGN_TOKENS.colors.map((c) => `- **${c.name}** (\`${c.token}\`): \`${c.hex}\` — ${c.usage}`),
    "",
    "## Design Tokens — Spacing & Radii",
    ...DESIGN_TOKENS.spacing.map((s) => `- **${s.token}**: ${s.value} (\`${s.tailwind}\`)`),
    ...DESIGN_TOKENS.radii.map((r) => `- **${r.token}**: ${r.value} (\`${r.tailwind}\`)`),
    "",
    "## Accessibility Guarantees",
    "- Minimum 32px–44px interactive touch targets (`Button`).",
    "- Explicit `<label htmlFor>` pairing, `aria-invalid`, and `role=\"alert\"` (`Input`, `Select`).",
    "- Escape-key and backdrop dismissal with `role=\"dialog\"` + `aria-modal=\"true\"` (`Modal`).",
    "- WAI-ARIA `tablist`, `tab`, `aria-selected`, and `tabpanel` semantics (`Tabs`).",
  ].join("\n");
}

// Download the design system spec as a Markdown file in the browser.
export function downloadDesignSystemMarkdown(themeMode: string): void {
  const md = buildDesignSystemMarkdown(themeMode);
  const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "prismui-design-system-spec.md";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// Generate and download a clean vector PDF specification via dynamic jsPDF import.
export async function downloadDesignSystemPdf(themeMode: string): Promise<void> {
  // Load jsPDF dynamically in the browser so server rendering never touches PDF canvas APIs.
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();

  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, 210, 32, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(17);
  doc.text("PrismUI - Design System & Component Specification", 14, 16);
  doc.setFontSize(10);
  doc.text(`Theme: ${themeMode} | Generated: ${new Date().toLocaleString()}`, 14, 24);

  doc.setTextColor(30, 41, 59);
  doc.setFontSize(13);
  doc.text("Core Accessible Component Library (8 Primitives)", 14, 46);
  doc.setFontSize(10);
  doc.text("Button | Badge | Card | Input | Select | Modal | Tabs | Toast", 14, 54);

  doc.setFontSize(13);
  doc.text("Color & Spacing Tokens", 14, 70);
  doc.setFontSize(10);
  let y = 78;
  DESIGN_TOKENS.colors.forEach((c) => {
    doc.text(`- ${c.name} (${c.hex}): ${c.usage}`, 14, y);
    y += 7;
  });

  doc.save("prismui-design-system-spec.pdf");
}
