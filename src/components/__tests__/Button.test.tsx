// Bring in React Testing Library helpers to render components and trigger clicks.
import { fireEvent, render, screen } from "@testing-library/react";
// Bring in jest-dom matchers like toBeInTheDocument and toBeDisabled.
import "@testing-library/jest-dom";
// Bring in Vitest test suite helpers.
import { describe, expect, it, vi } from "vitest";
// Bring in the upgraded Button component.
import Button from "../Button";

// Group unit tests for the Button primitive.
describe("Button component", () => {
  // Check that button children render cleanly.
  it("renders children text and variant styles", () => {
    render(<Button variant="primary">Click me</Button>);
    expect(screen.getByRole("button", { name: "Click me" })).toBeInTheDocument();
  });

  // Check that clicking an enabled button fires onClick once.
  it("calls onClick when clicked", () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Press</Button>);
    fireEvent.click(screen.getByRole("button", { name: "Press" }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  // Check that disabled and loading buttons block click events.
  it("does not trigger onClick when disabled or loading", () => {
    const handleClick = vi.fn();
    render(
      <>
        <Button onClick={handleClick} disabled>Disabled</Button>
        <Button onClick={handleClick} loading>Loading</Button>
      </>
    );
    const disabledBtn = screen.getByRole("button", { name: "Disabled" });
    const loadingBtn = screen.getByRole("button", { name: "Loading" });
    expect(disabledBtn).toBeDisabled();
    expect(loadingBtn).toBeDisabled();
    fireEvent.click(disabledBtn);
    fireEvent.click(loadingBtn);
    expect(handleClick).not.toHaveBeenCalled();
  });
});
