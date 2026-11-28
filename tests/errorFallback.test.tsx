// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import ErrorFallback from "@/common/ErrorFallback";

describe("error fallback", () => {
  vi.spyOn(console, "error").mockImplementation(() => {});

  it("retries when asked", () => {
    const retry = vi.fn();
    render(<ErrorFallback error={new Error("boom")} retry={retry} />);
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(retry).toHaveBeenCalledOnce();
  });

  it("shows the digest but never the raw message", () => {
    const err = Object.assign(new Error("db password is hunter2"), { digest: "abc123" });
    render(<ErrorFallback error={err} retry={() => {}} />);
    expect(screen.getByText("Reference: abc123")).toBeInTheDocument();
    expect(document.body.textContent).not.toContain("hunter2");
  });

  it("copes with non-Error throws", () => {
    render(<ErrorFallback error="just a string" retry={() => {}} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Something went wrong");
    expect(screen.queryByText(/Reference:/)).toBeNull();
  });
});
