import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import type { Project } from "@/content/types";
import { projectHref } from "./project-card";

export function ProjectPagination({ previous, next }: { previous?: Project; next?: Project }) {
  if (!previous && !next) return null;

  return (
    <nav aria-label="More case studies" className="container-page border-t border-line py-12">
      <ul className="grid gap-4 sm:grid-cols-2">
        <li>
          {previous && (
            <Link
              href={projectHref(previous.slug)}
              className="group flex h-full flex-col rounded-xl border border-line p-5 transition-colors hover:border-line-strong hover:bg-surface"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-subtle">
                <ArrowLeftIcon className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                Previous
              </span>
              <span className="mt-2 font-medium text-fg">{previous.title}</span>
            </Link>
          )}
        </li>
        <li>
          {next && (
            <Link
              href={projectHref(next.slug)}
              className="group flex h-full flex-col items-end rounded-xl border border-line p-5 text-right transition-colors hover:border-line-strong hover:bg-surface"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-subtle">
                Next
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="mt-2 font-medium text-fg">{next.title}</span>
            </Link>
          )}
        </li>
      </ul>
    </nav>
  );
}
