import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { TagList } from "@/components/ui/tag-list";
import { projectCategories, type Project } from "@/content/types";
import { projectHref } from "./project-card";
import { StatusBadge } from "./status-badge";

/** Large card for the lead case study, with its headline result. */
export function FeaturedProject({ project, preview = false }: { project: Project; preview?: boolean }) {
  return (
    <article className="group relative grid overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-200 hover:border-line-strong has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-accent lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
      <div className="flex flex-col p-6 sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <p className="eyebrow text-subtle">
            {project.client ?? project.domain}
            <span aria-hidden="true"> · </span>
            <span className="sr-only">, </span>
            {projectCategories[project.categories[0]]}
          </p>
          {preview && <StatusBadge status={project.status} />}
        </div>

        <h3 className="mt-4 text-2xl font-semibold tracking-tight text-balance text-fg sm:text-3xl">
          <Link
            href={projectHref(project.slug)}
            className="outline-none after:absolute after:inset-0 after:rounded-2xl after:content-['']"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-pretty text-muted sm:text-lg">
          {project.challenge}
        </p>

        <dl className="mt-6 max-w-xl text-sm leading-relaxed">
          <dt className="eyebrow text-[0.68rem] text-subtle">My contribution</dt>
          <dd className="mt-1 text-body">{project.contribution}</dd>
        </dl>

        <div className="mt-auto pt-8">
          <TagList ids={project.stack} max={7} />
          <p
            aria-hidden="true"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
          >
            Read case study
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </p>
        </div>
      </div>

      {project.highlight && (
        <div className="flex flex-col justify-between gap-10 border-t border-line bg-surface-2/60 p-6 sm:p-9 lg:border-t-0 lg:border-l">
          <div>
            <p className="eyebrow text-subtle">Result</p>
            <p className="mt-4 text-6xl font-semibold tracking-[var(--tracking-display)] text-accent sm:text-7xl">
              {project.highlight.value}
            </p>
            <p className="mt-3 max-w-xs text-base leading-snug text-body">{project.highlight.label}</p>
          </div>
          {project.platforms && (
            <div>
              <p className="eyebrow text-[0.68rem] text-subtle">Channels</p>
              <ul className="mt-2 space-y-1 text-sm text-muted">
                {project.platforms.map((platform) => (
                  <li key={platform}>{platform}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
