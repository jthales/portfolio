import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { TagList } from "@/components/ui/tag-list";
import { projectCategories, type Project } from "@/content/types";
import { cn } from "@/lib/cn";
import { StatusBadge } from "./status-badge";

interface ProjectCardProps {
  project: Project;
  /** Show draft status and missing-information hints. */
  preview?: boolean;
  headingLevel?: "h2" | "h3";
  className?: string;
}

export function projectHref(slug: string) {
  return `/work/${slug}`;
}

/**
 * Whole-card link pattern: the title link stretches over the card with a
 * pseudo-element, so there is a single focusable element per card.
 */
export function ProjectCard({ project, preview = false, headingLevel = "h3", className }: ProjectCardProps) {
  const Heading = headingLevel;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors duration-200 hover:border-line-strong hover:bg-surface-2 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-accent sm:p-7",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <p className="eyebrow text-subtle">
          {project.client ?? project.domain}
          <span aria-hidden="true"> · </span>
          <span className="sr-only">, </span>
          {projectCategories[project.categories[0]]}
        </p>
        {preview && <StatusBadge status={project.status} />}
      </div>

      <Heading className="mt-4 text-xl font-semibold tracking-tight text-balance text-fg">
        <Link
          href={projectHref(project.slug)}
          className="outline-none after:absolute after:inset-0 after:rounded-2xl after:content-['']"
        >
          {project.title}
        </Link>
      </Heading>

      <p className="mt-3 text-[0.95rem] leading-relaxed text-pretty text-muted">{project.challenge}</p>

      <dl className="mt-5 space-y-4 text-sm leading-relaxed">
        <div>
          <dt className="eyebrow text-[0.68rem] text-subtle">My contribution</dt>
          <dd className="mt-1 text-body">{project.contribution}</dd>
        </div>
        {project.impact && (
          <div>
            <dt className="eyebrow text-[0.68rem] text-subtle">Impact</dt>
            <dd className="mt-1 text-body">{project.impact}</dd>
          </div>
        )}
      </dl>

      <div className="mt-auto pt-6">
        {project.stack.length > 0 ? (
          <TagList ids={project.stack} max={5} />
        ) : (
          preview && <p className="font-mono text-xs text-pending">Stack to confirm</p>
        )}
        <p
          aria-hidden="true"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
        >
          Read case study
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </p>
      </div>
    </article>
  );
}
