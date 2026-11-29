"use client";

import { useState } from "react";
import { projectCategories, type Project, type ProjectCategory } from "@/content/types";
import { cn } from "@/lib/cn";
import { ProjectCard } from "./project-card";

type Filter = ProjectCategory | "all";

export function ProjectFilter({ projects, preview = false }: { projects: Project[]; preview?: boolean }) {
  const [filter, setFilter] = useState<Filter>("all");

  const available = (Object.keys(projectCategories) as ProjectCategory[]).filter((category) =>
    projects.some((p) => p.categories.includes(category)),
  );
  const visible = filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter));

  const options: { value: Filter; label: string }[] = [
    { value: "all", label: "All" },
    ...available.map((value) => ({ value, label: projectCategories[value] })),
  ];

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter case studies" className="flex flex-wrap gap-2">
          {options.map((option) => {
            const active = filter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(option.value)}
                className={cn(
                  "h-9 rounded-full border px-4 text-sm transition-colors",
                  active
                    ? "border-accent/60 bg-accent/10 text-fg"
                    : "border-line text-muted hover:border-line-strong hover:text-fg",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <p role="status" aria-live="polite" className="font-mono text-xs text-subtle">
          {visible.length} of {projects.length} case studies
        </p>
      </div>

      <ul className="mt-8 grid gap-5 md:grid-cols-2">
        {visible.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} preview={preview} headingLevel="h2" />
          </li>
        ))}
      </ul>
    </div>
  );
}
