// Tell Next.js this component manages active tab state in the browser.
"use client";

// Bring in React state hook so Tabs can work standalone or controlled.
import React, { useState } from "react";
// Bring in our Tailwind class merger helper.
import { cn } from "@/lib/utils";

// Describe one tab panel entry passed into our Tabs component.
export interface TabItem {
  // Unique short key for this tab.
  id: string;
  // Text shown on the clickable tab button.
  label: string;
  // UI content shown when this tab is selected.
  content: React.ReactNode;
}

// Describe the options accepted by Tabs.
export interface TabsProps {
  // List of tabs to render.
  items: TabItem[];
  // Optional tab ID to select initially.
  defaultTabId?: string;
  // Optional extra classes for the outer container.
  className?: string;
}

// Render an accessible WAI-ARIA tablist and matching content panel.
export function Tabs({ items, defaultTabId, className }: TabsProps) {
  // Track which tab is currently open (defaulting to the first tab).
  const [activeId, setActiveId] = useState<string>(defaultTabId ?? items[0]?.id ?? "");

  // Find the active tab item to show its panel content.
  const activeTab = items.find((item) => item.id === activeId) ?? items[0];

  return (
    <div className={cn("w-full", className)}>
      {/* Accessible tablist row */}
      <div
        role="tablist"
        aria-label="Design System Sections"
        className="mb-4 flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800"
      >
        {items.map((tab) => {
          const isSelected = tab.id === activeTab?.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(tab.id)}
              className={cn(
                "rounded-lg px-3.5 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:text-sm",
                isSelected
                  ? "bg-cyan-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active tab content panel */}
      {activeTab && (
        <div role="tabpanel" aria-label={activeTab.label}>
          {activeTab.content}
        </div>
      )}
    </div>
  );
}
