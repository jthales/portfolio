import fs from "node:fs";
import path from "node:path";
import { projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { isPreview } from "./preview";

export const PROJECTS_DIR = path.join(process.cwd(), "src", "content", "projects");

/** Projects visible in the current mode, in display order. */
export function getProjects(): Project[] {
  const preview = isPreview();
  return projects.filter((p) => preview || p.status === "published");
}

export function getFeaturedProjects(): Project[] {
  return getProjects()
    .filter((p): p is Project & { featured: number } => p.featured !== undefined)
    .sort((a, b) => a.featured - b.featured);
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

export function getProjectsBySlugs(slugs: string[]): Project[] {
  const visible = getProjects();
  return slugs
    .map((slug) => visible.find((p) => p.slug === slug))
    .filter((p): p is Project => p !== undefined);
}

export function getAdjacentProjects(slug: string): {
  previous?: Project;
  next?: Project;
} {
  const list = getProjects();
  const index = list.findIndex((p) => p.slug === slug);
  if (index === -1) return {};
  return { previous: list[index - 1], next: list[index + 1] };
}

/** Raw MDX source of a case study (read at build time). */
export function readProjectSource(slug: string): string {
  return fs.readFileSync(path.join(PROJECTS_DIR, `${slug}.mdx`), "utf8");
}
