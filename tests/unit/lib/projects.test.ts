import { afterEach, describe, expect, it, vi } from "vitest";
import { projects } from "@/content/projects";
import { getAdjacentProjects, getFeaturedProjects, getProjects } from "@/lib/projects";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("project visibility", () => {
  it("shows every project in preview mode", () => {
    expect(getProjects()).toHaveLength(projects.length);
  });

  it("shows only published projects in a production build", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("CONTENT_PREVIEW", "");
    expect(getProjects().every((p) => p.status === "published")).toBe(true);
  });

  it("includes drafts in a production build with CONTENT_PREVIEW=true", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("CONTENT_PREVIEW", "true");
    expect(getProjects()).toHaveLength(projects.length);
  });
});

describe("ordering", () => {
  it("sorts featured projects by position", () => {
    const positions = getFeaturedProjects().map((p) => p.featured);
    expect(positions).toEqual([...positions].sort((a, b) => (a ?? 0) - (b ?? 0)));
  });

  it("links each case study to its neighbours", () => {
    const [first, second] = getProjects();
    expect(getAdjacentProjects(first!.slug)).toEqual({ previous: undefined, next: second });
    expect(getAdjacentProjects("does-not-exist")).toEqual({});
  });
});
