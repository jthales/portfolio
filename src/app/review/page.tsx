import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projectHref } from "@/components/projects/project-card";
import { StatusBadge } from "@/components/projects/status-badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { articles } from "@/content/articles";
import { expertise } from "@/content/expertise";
import { projects } from "@/content/projects";
import { globalQuestions } from "@/content/review";
import { site } from "@/content/site";
import { extractConfirmItems, extractPendingQuestions } from "@/lib/mdx-source";
import { isPreview } from "@/lib/preview";
import { readProjectSource } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Content review",
  robots: { index: false, follow: false },
};

function unverifiedSiteDetails(): string[] {
  const items: string[] = [];
  if (!site.email.verified) items.push(`Email: ${site.email.value}`);
  if (!site.location.verified) items.push(`Location: ${site.location.value}`);
  if (!site.availability.verified) items.push(`Availability: ${site.availability.value}`);
  for (const link of site.links) {
    if (!link.verified) items.push(`${link.label}: ${link.href ?? "URL needed"}`);
  }
  for (const fact of site.glance) {
    if (!fact.verified) items.push(`${fact.label}: ${fact.value}`);
  }
  for (const area of expertise) {
    for (const item of area.practice) {
      if (typeof item !== "string" && !item.verified) items.push(`${area.title}: ${item.text}`);
    }
  }
  if (articles.length === 0) items.push("Medium articles: none added yet");
  return items;
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-body">
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pending" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Preview-only checklist of everything that still needs the author's input. */
export default function ReviewPage() {
  if (!isPreview()) notFound();

  const aboutSource = fs.readFileSync(path.join(process.cwd(), "src", "content", "about.mdx"), "utf8");
  const rows = projects.map((project) => {
    const source = readProjectSource(project.slug);
    return {
      project,
      questions: extractPendingQuestions(source),
      confirm: extractConfirmItems(source),
    };
  });
  const expertiseQuestions = expertise.filter((a) => a.needsInput).map((a) => `${a.title}: ${a.needsInput}`);

  return (
    <div className="container-page py-16 sm:py-20">
      <SectionHeading
        as="h1"
        eyebrow="Preview only"
        title="Content review"
        intro="Everything that still needs your input before publishing. This page does not exist in production builds."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="text-lg font-semibold">Site-wide questions</h2>
          <List items={globalQuestions} />
        </section>
        <section className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="text-lg font-semibold">Details awaiting confirmation</h2>
          <List items={unverifiedSiteDetails()} />
        </section>
      </div>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold tracking-tight">Case studies</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="bg-surface font-mono text-xs tracking-wider text-subtle uppercase">
              <tr>
                <th scope="col" className="px-5 py-3 font-normal">
                  Case study
                </th>
                <th scope="col" className="px-5 py-3 font-normal">
                  Status
                </th>
                <th scope="col" className="px-5 py-3 text-right font-normal">
                  Questions
                </th>
                <th scope="col" className="px-5 py-3 text-right font-normal">
                  Facts to confirm
                </th>
                <th scope="col" className="px-5 py-3 text-right font-normal">
                  Featured
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map(({ project, questions, confirm }) => (
                <tr key={project.slug}>
                  <th scope="row" className="px-5 py-3 font-medium">
                    <Link href={projectHref(project.slug)} className="text-fg hover:text-accent">
                      {project.title}
                    </Link>
                  </th>
                  <td className="px-5 py-3">
                    {project.status === "published" ? (
                      <span className="text-accent">Published</span>
                    ) : (
                      <StatusBadge status={project.status} />
                    )}
                  </td>
                  <td className="px-5 py-3 text-right font-mono">{questions.length}</td>
                  <td className="px-5 py-3 text-right font-mono">{confirm.length}</td>
                  <td className="px-5 py-3 text-right font-mono text-muted">{project.featured ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 space-y-3">
          {rows.map(({ project, questions, confirm }) => (
            <details key={project.slug} className="rounded-xl border border-line bg-surface px-5 py-4">
              <summary className="cursor-pointer font-medium">
                {project.title}
                <span className="ml-2 font-mono text-xs text-subtle">
                  {questions.length + confirm.length} open
                </span>
              </summary>
              {confirm.length > 0 && (
                <List items={confirm.map((c) => `Confirm “${c.text}”${c.note ? ` — ${c.note}` : ""}`)} />
              )}
              {questions.length > 0 && <List items={questions} />}
            </details>
          ))}
        </div>
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="text-lg font-semibold">Expertise</h2>
          <List items={expertiseQuestions} />
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="text-lg font-semibold">About page</h2>
          <List items={extractPendingQuestions(aboutSource)} />
        </div>
      </section>
    </div>
  );
}
