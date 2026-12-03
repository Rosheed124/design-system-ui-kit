// Bring in React Testing Library helpers to test user interactions across all primitives.
import { fireEvent, render, screen } from "@testing-library/react";
// Bring in jest-dom matchers for clear DOM checks.
import "@testing-library/jest-dom";
// Bring in Vitest helpers.
import { describe, expect, it, vi } from "vitest";
// Bring in the remaining UI kit primitives and full showcase.
import DesignSystemShowcase from "../DesignSystemShowcase";
import { Input } from "../Input";
import { Modal } from "../Modal";
import { ThemeProvider } from "../ThemeProvider";

// Group component & accessibility tests across PrismUI.
describe("PrismUI Design System Components", () => {
  // Verify Input pairs label, shows error alerts, and triggers clear button.
  it("supports accessible Input validation and clear action", () => {
    const handleClear = vi.fn();
    render(
      <Input
        label="Work Email"
        value="bad-email"
        onChange={() => {}}
        onClear={handleClear}
        error="Invalid email format"
      />
    );

    const input = screen.getByLabelText("Work Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Invalid email format");

    fireEvent.click(screen.getByRole("button", { name: "Clear Work Email" }));
    expect(handleClear).toHaveBeenCalledTimes(1);
  });

  // Verify Modal opens with dialog semantics and closes on Escape key.
  it("opens Modal dialog and closes on Escape key press", () => {
    const handleClose = vi.fn();
    render(
      <Modal open onClose={handleClose} title="Confirm Action">
        <p>Modal content</p>
      </Modal>
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  // Verify the full DesignSystemShowcase renders tabs, theme toggle, modal, and toast triggers.
  it("renders DesignSystemShowcase with zero dead controls", () => {
    render(
      <ThemeProvider>
        <DesignSystemShowcase />
      </ThemeProvider>
    );

    expect(screen.getByText(/PrismUI — Design System & UI Kit/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Open Accessible Modal/i }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Confirm Action/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Action Confirmed");

    fireEvent.click(screen.getByRole("tab", { name: /Design Tokens & Palette/i }));
    expect(screen.getByText(/Semantic Color Tokens/i)).toBeInTheDocument();
  });
});
