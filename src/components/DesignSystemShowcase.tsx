// Run this interactive playground in the browser so every control works live.
"use client";

// Bring in React state hooks to drive live demos, modals, toasts, and inputs.
import React, { useState } from "react";
// Bring in icons for theme toggle, downloads, modals, and code snippets.
import { Copy, Download, FileText, Layers, Moon, Palette, Sparkles, Sun } from "lucide-react";
// Bring in all 8 components from our PrismUI design system.
import { Badge } from "./Badge";
import { Button, type ButtonSize, type ButtonVariant } from "./Button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./Card";
import { Input } from "./Input";
import { Modal } from "./Modal";
import { Select } from "./Select";
import { Tabs } from "./Tabs";
import { useTheme } from "./ThemeProvider";
import { Toast, type ToastVariant } from "./Toast";
// Bring in our design tokens and dual PDF/Markdown exporters.
import { downloadDesignSystemMarkdown, downloadDesignSystemPdf } from "@/lib/exportSpecs";
import { DESIGN_TOKENS } from "@/lib/tokens";

// Build the main interactive Storybook-style Design System showcase.
export default function DesignSystemShowcase() {
  // Grab the active theme ("dark" or "light") and toggle function from ThemeProvider.
  const { theme, toggleTheme } = useTheme();

  // Interactive Button Playground controls.
  const [btnVariant, setBtnVariant] = useState<ButtonVariant>("primary");
  const [btnSize, setBtnSize] = useState<ButtonSize>("md");
  const [btnLoading, setBtnLoading] = useState<boolean>(false);
  const [clickCount, setClickCount] = useState<number>(0);

  // Interactive Form (Input + Select) state.
  const [emailValue, setEmailValue] = useState<string>("rosheed@prismui.dev");
  const [roleValue, setRoleValue] = useState<string>("designer");

  // Interactive Modal and Toast state.
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [toastState, setToastState] = useState<{
    visible: boolean;
    title: string;
    description: string;
    variant: ToastVariant;
  }>({
    visible: false,
    title: "",
    description: "",
    variant: "success",
  });

  // Helper to show a toast notification for any interactive action.
  const triggerToast = (title: string, description: string, variant: ToastVariant = "info") => {
    setToastState({ visible: true, title, description, variant });
  };

  // Validate the interactive email field cleanly.
  const emailError =
    emailValue.length > 0 && !emailValue.includes("@")
      ? "Please enter a valid email address containing @"
      : undefined;

  // Render the full PrismUI interactive showcase.
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Top Header with Theme Switcher and Dual Spec Exports */}
      <header className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
            <Layers className="h-6 w-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                PrismUI — Design System &amp; UI Kit
              </h1>
              <Badge tone="info" dot>
                v1.0 • 8 Primitives
              </Badge>
            </div>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">
              Accessible React + Tailwind Components • Typed Design Tokens • Dark/Light Theme • Dual Spec Export
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={toggleTheme}>
            {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              downloadDesignSystemMarkdown(theme);
              triggerToast("Markdown Exported", "Downloaded prismui-design-system-spec.md", "success");
            }}
          >
            <FileText className="h-3.5 w-3.5 text-emerald-500" />
            Export MD
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={async () => {
              await downloadDesignSystemPdf(theme);
              triggerToast("PDF Spec Generated", "Downloaded prismui-design-system-spec.pdf", "success");
            }}
          >
            <Download className="h-3.5 w-3.5" />
            Export PDF
          </Button>
        </div>
      </header>

      {/* Live Notification Toast Area */}
      {toastState.visible && (
        <div className="mb-6">
          <Toast
            title={toastState.title}
            description={toastState.description}
            variant={toastState.variant}
            onDismiss={() => setToastState((prev) => ({ ...prev, visible: false }))}
          />
        </div>
      )}

      {/* Main Accessible Tabs Showcase */}
      <Tabs
        defaultTabId="playground"
        items={[
          {
            id: "playground",
            label: "Interactive Component Playground",
            content: (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* 1. Button & Badge Live Configurator */}
                <Card>
                  <CardHeader>
                    <CardTitle>Button &amp; Badge Configurator</CardTitle>
                    <CardDescription>
                      Test all 5 variants, 3 sizes, loading state, and semantic status badges live.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                      <Button
                        variant={btnVariant}
                        size={btnSize}
                        loading={btnLoading}
                        onClick={() => setClickCount((c) => c + 1)}
                      >
                        {btnLoading ? "Saving..." : `Interactive ${btnVariant} Button`}
                      </Button>
                      <Badge tone="success" dot>
                        Clicks: {clickCount}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <Select
                        label="Button Variant"
                        value={btnVariant}
                        onChange={(e) => setBtnVariant(e.target.value as ButtonVariant)}
                        options={[
                          { value: "primary", label: "Primary" },
                          { value: "secondary", label: "Secondary" },
                          { value: "outline", label: "Outline" },
                          { value: "ghost", label: "Ghost" },
                          { value: "danger", label: "Danger" },
                        ]}
                      />
                      <Select
                        label="Button Size"
                        value={btnSize}
                        onChange={(e) => setBtnSize(e.target.value as ButtonSize)}
                        options={[
                          { value: "sm", label: "Small (32px)" },
                          { value: "md", label: "Medium (38px)" },
                          { value: "lg", label: "Large (44px)" },
                        ]}
                      />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Badge tone="neutral">Neutral</Badge>
                      <Badge tone="info" dot>Info</Badge>
                      <Badge tone="success" dot>Success</Badge>
                      <Badge tone="warning" dot>Warning</Badge>
                      <Badge tone="danger" dot>Danger</Badge>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setBtnLoading((prev) => !prev)}
                    >
                      {btnLoading ? "Stop Loading" : "Simulate Loading State"}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setClickCount(0)}
                    >
                      Reset Clicks
                    </Button>
                  </CardFooter>
                </Card>

                {/* 2. Form Primitives (Input & Select) */}
                <Card>
                  <CardHeader>
                    <CardTitle>Accessible Form Controls (Input &amp; Select)</CardTitle>
                    <CardDescription>
                      Automatic label pairing, live validation alerts, and quick clear action.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Input
                      label="Work Email Address"
                      value={emailValue}
                      onChange={(e) => setEmailValue(e.target.value)}
                      onClear={() => setEmailValue("")}
                      placeholder="name@company.com"
                      error={emailError}
                      helperText="Includes aria-invalid & aria-describedby wiring."
                    />

                    <Select
                      label="Component Consumer Role"
                      value={roleValue}
                      onChange={(e) => setRoleValue(e.target.value)}
                      options={[
                        { value: "designer", label: "Design Systems Engineer" },
                        { value: "frontend", label: "Frontend Software Engineer" },
                        { value: "a11y", label: "Accessibility Specialist" },
                      ]}
                    />
                  </CardContent>
                  <CardFooter>
                    <Button
                      variant="primary"
                      size="sm"
                      disabled={Boolean(emailError) || !emailValue}
                      onClick={() =>
                        triggerToast(
                          "Form Validated",
                          `Saved ${emailValue} as ${roleValue} preference.`,
                          "success"
                        )
                      }
                    >
                      Save Form Preview
                    </Button>
                  </CardFooter>
                </Card>

                {/* 3. Modal & Toast Triggers */}
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle>Overlays &amp; Live Feedback (Modal &amp; Toast)</CardTitle>
                    <CardDescription>
                      Test WAI-ARIA modal dialogs (Escape key + backdrop close) and semantic status toasts.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    <Button variant="primary" onClick={() => setModalOpen(true)}>
                      <Sparkles className="h-4 w-4" />
                      Open Accessible Modal
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() =>
                        triggerToast("Deployment Ready", "All 8 PrismUI components built cleanly.", "success")
                      }
                    >
                      Trigger Success Toast
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() =>
                        triggerToast("Token Warning", "Check contrast ratio before shipping custom hex values.", "warning")
                      }
                    >
                      Trigger Warning Toast
                    </Button>
                    <Button
                      variant="danger"
                      onClick={() =>
                        triggerToast("Validation Blocked", "Missing required aria-label on icon control.", "error")
                      }
                    >
                      Trigger Error Toast
                    </Button>
                  </CardContent>
                </Card>
              </div>
            ),
          },
          {
            id: "tokens",
            label: "Design Tokens & Palette",
            content: (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Palette className="h-4 w-4 text-cyan-500" />
                      <CardTitle>Semantic Color Tokens</CardTitle>
                    </div>
                    <CardDescription>Click Copy Hex on any token to grab its value.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {DESIGN_TOKENS.colors.map((color) => (
                      <div
                        key={color.token}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-800"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="h-8 w-8 rounded-lg border border-slate-300 dark:border-slate-700"
                            style={{ backgroundColor: color.hex }}
                          />
                          <div>
                            <p className="text-sm font-semibold">{color.name}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {color.token} • {color.usage}
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(color.hex);
                            } catch {
                              // Ignore clipboard errors in headless environments.
                            }
                            triggerToast("Token Copied", `Copied ${color.hex} (${color.token})`, "info");
                          }}
                        >
                          <Copy className="h-3.5 w-3.5" />
                          {color.hex}
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Spacing &amp; Border Radius Scale</CardTitle>
                    <CardDescription>Consistent 8px spacing rhythm and rounded corner hierarchy.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {DESIGN_TOKENS.spacing.map((item) => (
                      <div
                        key={item.token}
                        className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2 text-xs dark:border-slate-800"
                      >
                        <span className="font-mono font-semibold">{item.token}</span>
                        <span>{item.value}</span>
                        <Badge tone="neutral">{item.tailwind}</Badge>
                      </div>
                    ))}
                    {DESIGN_TOKENS.radii.map((rad) => (
                      <div
                        key={rad.token}
                        className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2 text-xs dark:border-slate-800"
                      >
                        <span className="font-mono font-semibold">{rad.token}</span>
                        <span>{rad.value}</span>
                        <Badge tone="info">{rad.tailwind}</Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            ),
          },
          {
            id: "usage",
            label: "Install & Component API",
            content: (
              <Card>
                <CardHeader>
                  <CardTitle>Quick Import &amp; Usage</CardTitle>
                  <CardDescription>
                    Every primitive is exported cleanly from src/index.ts with strict TypeScript props.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <pre className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs text-cyan-200 dark:border-slate-800">
{`import { Button, Card, Input, Select, Modal, Tabs, Toast, Badge } from "@/index";

export function Example() {
  return (
    <Card>
      <Badge tone="success" dot>WCAG AA Ready</Badge>
      <Input label="Project Name" placeholder="PrismUI" />
      <Button variant="primary" size="md">Ship Component</Button>
    </Card>
  );
}`}
                  </pre>
                </CardContent>
              </Card>
            ),
          },
        ]}
      />

      {/* Interactive Modal Demo Dialog */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="PrismUI Accessible Modal"
        description="Press the Escape key, click outside on the backdrop, or click Close below."
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setModalOpen(false);
                triggerToast("Action Confirmed", "Modal interaction completed cleanly.", "success");
              }}
            >
              Confirm Action
            </Button>
          </>
        }
      >
        <p>
          This dialog implements <code>role=&quot;dialog&quot;</code>, <code>aria-modal=&quot;true&quot;</code>,
          keyboard Escape closing, and accessible focus rings out of the box.
        </p>
      </Modal>
    </div>
  );
}
