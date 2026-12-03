// Tell Next.js this theme switcher runs in the browser where document exists.
"use client";

// Bring in React context and state hooks to share light/dark theme everywhere.
import React, { createContext, useContext, useEffect, useState } from "react";

// Describe the two visual modes supported by our design system.
export type ThemeMode = "dark" | "light";

// Describe what any child component receives when asking for the current theme.
interface ThemeContextValue {
  // Either "dark" or "light".
  theme: ThemeMode;
  // Flip smoothly between dark and light mode.
  toggleTheme: () => void;
}

// Create the shared theme context with safe defaults so SSR never crashes.
const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
});

// Wrap the whole app so every component can read or toggle dark/light mode.
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Start in crisp dark mode by default.
  const [theme, setTheme] = useState<ThemeMode>("dark");

  // Keep the HTML root "dark" class synced whenever theme changes.
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  // Switch between dark and light mode when the user clicks the toggle button.
  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Unconditionally render the Provider wrapper around children so context always exists.
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Friendly hook so any component can grab { theme, toggleTheme } in one line.
export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
