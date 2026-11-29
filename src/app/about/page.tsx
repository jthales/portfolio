import type { Metadata } from "next";
import { PendingBadge } from "@/components/review/markers";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import About from "@/content/about.mdx";
import { site } from "@/content/site";
import { isVisible } from "@/lib/preview";

export const metadata: Metadata = {
  title: "About",
  description:
    "Senior Software Engineer with about ten years of experience in frontend architecture and enterprise applications for banking, financial services and mobility.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const facts = [...site.glance, { label: "Based in", ...site.location }].filter(isVisible);

  return (
    <div className="container-page py-16 sm:py-20">
      <SectionHeading as="h1" eyebrow="About" title="Hi, I'm Thales." />

      <div className="mt-12 grid gap-14 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-20">
        <div className="max-w-(--container-prose) [&>p:first-child]:mt-0 [&>p:first-child]:text-xl [&>p:first-child]:text-fg">
          <About />
        </div>

        <aside aria-label="Profile summary" className="lg:pt-2">
          <div className="rounded-2xl border border-line bg-surface p-6 lg:sticky lg:top-24">
            <dl className="space-y-5">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="eyebrow text-[0.68rem] text-subtle">{fact.label}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-fg">
                    {fact.value}
                    {!fact.verified && <PendingBadge />}
                  </dd>
                </div>
              ))}
            </dl>
            <ButtonLink href="#contact" size="sm" className="mt-7 w-full">
              Get in touch
            </ButtonLink>
          </div>
        </aside>
      </div>
    </div>
  );
}
