# PrismUI — Production Design System & UI Kit (`design-system-ui-kit`)

A modern, accessible **React + Tailwind CSS Design System** built with **Next.js 15**, **TypeScript**, and **8 core UI primitives**, complete with an interactive live playground, typed design tokens, light/dark theme switching, and dual PDF/Markdown specification exports.

## 8 Core Components (`src/components/`)

- **`Button`**: 5 variants (`primary`, `secondary`, `outline`, `ghost`, `danger`), 3 sizes (`sm`, `md`, `lg`), loading spinner state, minimum 32px–44px touch targets.
- **`Badge`**: Semantic pills (`neutral`, `info`, `success`, `warning`, `danger`) with optional status dots.
- **`Card`**: Composable `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.
- **`Input`**: Automatic `useId()` `<label htmlFor>` wiring, `aria-invalid`, `aria-describedby`, validation alerts, and clear button.
- **`Select`**: Accessible labeled dropdown with error validation state.
- **`Modal`**: `role="dialog"`, `aria-modal="true"`, Escape-key dismissal, and backdrop closing.
- **`Tabs`**: WAI-ARIA `tablist`, `tab`, `aria-selected`, and `tabpanel` keyboard-ready navigation.
- **`Toast`**: Dismissible `role="status"` / `role="alert"` banners (`success`, `info`, `warning`, `error`).
- **`ThemeProvider`**: SSR-safe React context for toggling Dark and Light mode seamlessly.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Quality Checks

```bash
npm test      # Vitest component & accessibility tests
npm run lint  # ESLint + Next.js Core Web Vitals
npm run build # Production Next.js build
```
