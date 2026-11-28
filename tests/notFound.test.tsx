// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import NotFound from "@/app/not-found";
import { projects } from "@/lib/content/projects";

describe("404 page", () => {
  it("says what happened and links home", () => {
    render(<NotFound />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Page not found");
    expect(screen.getByRole("link", { name: /← home/i })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "All projects" })).toHaveAttribute("href", "/projects");
  });

  it("suggests every case study", () => {
    render(<NotFound />);
    for (const p of projects) {
      expect(screen.getByRole("link", { name: p.title })).toHaveAttribute(
        "href",
        `/projects/${p.slug}`
      );
    }
  });
});
