import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { expertise } from "@/content/expertise";
import { projects } from "@/content/projects";
import { extractHeadings, hasReviewMarkers } from "@/lib/mdx-source";

const projectsDir = path.join(process.cwd(), "src", "content", "projects");
const mdxFiles = fs.readdirSync(projectsDir).filter((file) => file.endsWith(".mdx"));
const read = (slug: string) => fs.readFileSync(path.join(projectsDir, `${slug}.mdx`), "utf8");

describe("project registry", () => {
  it("has unique slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("has an MDX case study for every project, and a project for every MDX file", () => {
    const slugs = projects.map((p) => p.slug).sort();
    const files = mdxFiles.map((file) => file.replace(/\.mdx$/, "")).sort();
    expect(files).toEqual(slugs);
  });

  it("uses unique featured positions", () => {
    const positions = projects.flatMap((p) => (p.featured === undefined ? [] : [p.featured]));
    expect(new Set(positions).size).toBe(positions.length);
  });

  it("features exactly three published case studies — one lead and a pair, with no orphan card", () => {
    const featured = projects.filter((p) => p.featured !== undefined);
    expect(featured.map((p) => p.featured).sort()).toEqual([1, 2, 3]);
    expect(featured.every((p) => p.status === "published")).toBe(true);
  });

  it.each(projects.map((p) => [p.slug, p] as const))("%s has unique section headings", (slug) => {
    const ids = extractHeadings(read(slug)).map((h) => h.id);
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("never publishes a case study that still has open questions or unconfirmed facts", () => {
    const blocked = projects
      .filter((p) => p.status === "published")
      .filter((p) => hasReviewMarkers(read(p.slug)))
      .map((p) => p.slug);
    expect(blocked).toEqual([]);
  });
});

describe("expertise", () => {
  it("only links to projects that exist", () => {
    const slugs = new Set(projects.map((p) => p.slug));
    const missing = expertise.flatMap((area) => area.projects.filter((slug) => !slugs.has(slug)));
    expect(missing).toEqual([]);
  });

  it("has unique ids", () => {
    const ids = expertise.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
