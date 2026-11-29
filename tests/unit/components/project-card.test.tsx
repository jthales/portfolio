import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectCard } from "@/components/projects/project-card";
import type { Project } from "@/content/types";

const project: Project = {
  slug: "example-project",
  title: "Example Project",
  summary: "Summary.",
  challenge: "The challenge to solve.",
  contribution: "What I did.",
  impact: "What changed.",
  domain: "Banking",
  categories: ["architecture"],
  role: "Frontend engineer",
  stack: ["angular", "react", "typescript", "nextjs", "dotnet", "csharp", "docker"],
  status: "draft",
};

describe("ProjectCard", () => {
  it("links the title to the case study and exposes a single link", () => {
    render(<ProjectCard project={project} />);
    const link = screen.getByRole("link", { name: "Example Project" });
    expect(link).toHaveAttribute("href", "/work/example-project");
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });

  it("shows the challenge, contribution and impact", () => {
    render(<ProjectCard project={project} />);
    expect(screen.getByText("The challenge to solve.")).toBeInTheDocument();
    expect(screen.getByText("What I did.")).toBeInTheDocument();
    expect(screen.getByText("What changed.")).toBeInTheDocument();
  });

  it("limits the stack to five tags and summarises the rest", () => {
    render(<ProjectCard project={project} />);
    const tags = within(screen.getByRole("list", { name: "Technologies" })).getAllByRole("listitem");
    expect(tags).toHaveLength(6);
    expect(tags[5]).toHaveTextContent("and 2 more");
  });

  it("leads with the client when there is one, otherwise the domain", () => {
    const { rerender } = render(<ProjectCard project={project} />);
    expect(screen.getByText(/^Banking/)).toBeInTheDocument();
    rerender(<ProjectCard project={{ ...project, client: "Example Bank" }} />);
    expect(screen.getByText(/^Example Bank/)).toBeInTheDocument();
    expect(screen.queryByText(/^Banking/)).not.toBeInTheDocument();
  });

  it("shows the draft status only in preview", () => {
    const { rerender } = render(<ProjectCard project={project} />);
    expect(screen.queryByText("Draft")).not.toBeInTheDocument();
    rerender(<ProjectCard project={project} preview />);
    expect(screen.getByText("Draft")).toBeInTheDocument();
  });
});
