import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { projectHref } from "@/components/projects/project-card";
import { Pending, PendingBadge } from "@/components/review/markers";
import { SectionHeading } from "@/components/ui/section-heading";
import { TagList } from "@/components/ui/tag-list";
import { expertise } from "@/content/expertise";
import type { PracticeItem } from "@/content/types";
import { isPreview } from "@/lib/preview";
import { getProjectsBySlugs } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Expertise",
  description:
    "Frontend engineering, frontend architecture, backend and APIs, cloud and DevOps, testing and AI integration — and the projects where each one was applied.",
  alternates: { canonical: "/expertise" },
};

function visiblePractice(items: PracticeItem[], preview: boolean) {
  return items
    .map((item) => (typeof item === "string" ? { text: item, verified: true } : item))
    .filter((item) => preview || item.verified);
}

export default function ExpertisePage() {
  const preview = isPreview();

  return (
    <div className="container-page py-16 sm:py-20">
      <SectionHeading
        as="h1"
        eyebrow="Expertise"
        title="What I work on, and where it shows up"
        intro="Each area lists concrete examples from real projects, with links to the case studies behind them."
      />

      <div className="mt-14">
        {expertise.map((area, index) => {
          const practice = visiblePractice(area.practice, preview);
          const related = getProjectsBySlugs(area.projects);
          return (
            <section
              key={area.id}
              id={area.id}
              aria-labelledby={`${area.id}-title`}
              className="grid gap-8 border-t border-line py-12 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16"
            >
              <div>
                <p aria-hidden="true" className="font-mono text-xs text-subtle">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 id={`${area.id}-title`} className="mt-2 text-2xl font-semibold tracking-tight text-fg">
                  {area.title}
                </h2>
                <p className="mt-3 leading-relaxed text-pretty text-muted">{area.summary}</p>
              </div>

              <div className="min-w-0">
                <h3 className="eyebrow text-subtle">How I&apos;ve applied it</h3>
                <ul className="mt-4 space-y-3">
                  {practice.map((item) => (
                    <li
                      key={item.text}
                      className="relative pl-5 leading-relaxed text-body before:absolute before:top-[0.8em] before:left-0 before:h-px before:w-2.5 before:bg-accent/70"
                    >
                      {item.text}
                      {!item.verified && <PendingBadge />}
                    </li>
                  ))}
                </ul>

                {area.needsInput && <Pending>{area.needsInput}</Pending>}

                {area.skills.length > 0 && (
                  <>
                    <h3 className="mt-8 eyebrow text-subtle">Tools</h3>
                    <TagList ids={area.skills} label={`${area.title} tools`} className="mt-3" />
                  </>
                )}

                {area.credentials && area.credentials.length > 0 && (
                  <>
                    <h3 className="mt-8 eyebrow text-subtle">Certifications &amp; courses</h3>
                    <ul className="mt-3 space-y-2">
                      {area.credentials.map((credential) => (
                        <li key={credential.name} className="text-sm leading-relaxed text-body">
                          {credential.name}
                          <span className="text-subtle"> · {credential.issuer}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {related.length > 0 && (
                  <>
                    <h3 className="mt-8 eyebrow text-subtle">See it in</h3>
                    <ul className="mt-3 flex flex-col gap-2">
                      {related.map((project) => (
                        <li key={project.slug}>
                          <Link
                            href={projectHref(project.slug)}
                            className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent"
                          >
                            {project.title}
                            <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
