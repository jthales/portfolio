import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ProjectFilter } from "@/components/projects/project-filter";
import type { Project } from "@/content/types";

function makeProject(slug: string, categories: Project["categories"]): Project {
  return {
    slug,
    title: slug,
    summary: "",
    challenge: "",
    contribution: "",
    domain: "Banking",
    categories,
    role: "",
    stack: [],
    status: "published",
  };
}

const projects = [
  makeProject("mfe", ["architecture"]),
  makeProject("poc", ["ai", "full-stack"]),
  makeProject("qr", ["full-stack"]),
];

describe("ProjectFilter", () => {
  it("offers only the categories that have projects", () => {
    render(<ProjectFilter projects={projects} />);
    const group = screen.getByRole("group", { name: "Filter case studies" });
    expect(group).toHaveTextContent("All");
    expect(group).toHaveTextContent("Architecture");
    expect(group).toHaveTextContent("Full-stack");
    expect(group).not.toHaveTextContent("Product & UX");
  });

  it("filters the list and announces the count", async () => {
    const user = userEvent.setup();
    render(<ProjectFilter projects={projects} />);
    expect(screen.getByRole("status")).toHaveTextContent("3 of 3 case studies");

    const fullStack = screen.getByRole("button", { name: "Full-stack" });
    await user.click(fullStack);

    expect(fullStack).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("status")).toHaveTextContent("2 of 3 case studies");
    expect(screen.queryByRole("link", { name: "mfe" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "qr" })).toBeInTheDocument();
  });
});
