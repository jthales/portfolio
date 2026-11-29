import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectLinks, visibleProjectLinks } from "@/components/projects/project-links";
import { ProjectPagination } from "@/components/projects/project-pagination";
import { StatusBadge } from "@/components/projects/status-badge";
import { TableOfContents } from "@/components/projects/table-of-contents";
import { TagList } from "@/components/ui/tag-list";
import { projectCategories } from "@/content/types";
import { extractConfirmItems, extractHeadings, extractPendingQuestions } from "@/lib/mdx-source";
import { isPreview } from "@/lib/preview";
import { getAdjacentProjects, getProject, getProjects, readProjectSource } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { type: "article", title: project.title, description: project.summary },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { default: Body } = await import(`@/content/projects/${slug}.mdx`);
  const source = readProjectSource(slug);
  const toc = extractHeadings(source);
  const preview = isPreview();
  const openItems = preview ? extractPendingQuestions(source).length + extractConfirmItems(source).length : 0;
  const { previous, next } = getAdjacentProjects(slug);
  const liveLinks = visibleProjectLinks(project.links, preview);

  return (
    <article>
      <header className="border-b border-line">
        <div className="container-page pt-10 pb-12 sm:pt-14 sm:pb-16">
          <nav aria-label="Breadcrumb">
            <ol className="flex min-w-0 items-center gap-2 font-mono text-xs text-subtle">
              <li>
                <Link href="/work" className="transition-colors hover:text-fg">
                  Work
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="truncate text-muted">
                {project.title}
              </li>
            </ol>
          </nav>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <p className="eyebrow text-accent">
              {project.domain}
              {project.categories.map((category) => (
                <span key={category}>
                  <span aria-hidden="true"> · </span>
                  <span className="sr-only">, </span>
                  {projectCategories[category]}
                </span>
              ))}
            </p>
            {preview && <StatusBadge status={project.status} />}
          </div>

          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-[var(--tracking-display)] text-balance text-fg sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted sm:text-xl">
            {project.summary}
          </p>

          <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
            <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {project.client && (
                <div>
                  <dt className="eyebrow text-[0.68rem] text-subtle">Client</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-fg">{project.client}</dd>
                </div>
              )}
              <div>
                <dt className="eyebrow text-[0.68rem] text-subtle">Role</dt>
                <dd className="mt-2 text-sm leading-relaxed text-fg">{project.role}</dd>
              </div>
              {project.platforms && (
                <div>
                  <dt className="eyebrow text-[0.68rem] text-subtle">Channels</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-fg">{project.platforms.join(" · ")}</dd>
                </div>
              )}
              <div>
                <dt className="eyebrow text-[0.68rem] text-subtle">Stack</dt>
                <dd className="mt-2">
                  {project.stack.length > 0 ? (
                    <TagList ids={project.stack} label={`${project.title} stack`} />
                  ) : (
                    <span className="font-mono text-xs text-pending">To confirm</span>
                  )}
                </dd>
              </div>
              {liveLinks.length > 0 && (
                <div className="sm:col-span-2">
                  <dt className="eyebrow text-[0.68rem] text-subtle">Live product</dt>
                  <dd className="mt-2">
                    <ProjectLinks links={liveLinks} preview={preview} />
                  </dd>
                </div>
              )}
            </dl>

            {project.highlight && (
              <div className="rounded-xl border border-line bg-surface px-6 py-5 lg:max-w-xs">
                <p className="text-4xl font-semibold tracking-[var(--tracking-display)] text-accent">
                  {project.highlight.value}
                </p>
                <p className="mt-2 text-sm leading-snug text-body">{project.highlight.label}</p>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="container-page grid gap-10 py-14 lg:grid-cols-[12.5rem_minmax(0,1fr)] lg:gap-16 lg:py-20">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <TableOfContents items={toc} />
          </div>
        </aside>

        <div className="max-w-(--container-prose) min-w-0">
          {preview && openItems > 0 && (
            <p className="mb-10 rounded-lg border border-pending-line bg-pending-bg px-4 py-3 text-sm text-[#f4dcab]">
              <span className="font-semibold text-pending">Draft.</span> {openItems} item
              {openItems === 1 ? "" : "s"} still need your input — they are marked in amber below. This page
              is not included in production builds until its status is set to &ldquo;published&rdquo;.
            </p>
          )}

          {toc.length > 0 && (
            <details className="mb-10 rounded-xl border border-line bg-surface px-5 py-4 lg:hidden">
              <summary className="cursor-pointer font-mono text-xs tracking-wider text-muted uppercase">
                On this page
              </summary>
              <ul className="mt-3 space-y-1.5">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="text-sm text-muted hover:text-fg">
                      {item.text}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          )}

          <Body />
        </div>
      </div>

      <ProjectPagination previous={previous} next={next} />
    </article>
  );
}
