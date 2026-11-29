import type { Metadata } from "next";
import Link from "next/link";
import { ExpertiseOverview } from "@/components/expertise/expertise-overview";
import { Hero } from "@/components/home/hero";
import { WritingSection } from "@/components/home/writing-section";
import { ArrowRightIcon } from "@/components/icons";
import { FeaturedProject } from "@/components/projects/featured-project";
import { ProjectCard } from "@/components/projects/project-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { expertise } from "@/content/expertise";
import { site } from "@/content/site";
import { isPreview, isVisible } from "@/lib/preview";
import { getFeaturedProjects, getProjects } from "@/lib/projects";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    url: getSiteUrl().toString(),
    description: site.description,
    knowsAbout: expertise.map((area) => area.title),
    sameAs: site.links.filter((link) => link.href && isVisible(link)).map((link) => link.href),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function HomePage() {
  const preview = isPreview();
  const featured = getFeaturedProjects();
  const total = getProjects().length;
  const [lead, ...rest] = featured;

  return (
    <>
      <PersonJsonLd />
      <Hero />

      <section id="work" aria-labelledby="work-title" className="border-t border-line">
        <div className="container-page py-20 sm:py-24">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              id="work-title"
              eyebrow="Selected work"
              title="Problems I've helped solve"
              intro="Case studies from banking, financial services and mobility — the problem, my role, the decisions behind the solution and what changed."
            />
            {total > 0 && (
              <Link
                href="/work"
                className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent"
              >
                All case studies ({total})
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>

          {lead ? (
            <div className="mt-12 space-y-5">
              {lead.highlight ? (
                <FeaturedProject project={lead} preview={preview} />
              ) : (
                <ProjectCard project={lead} preview={preview} />
              )}
              {rest.length > 0 && (
                <ul className="grid gap-5 md:grid-cols-2">
                  {rest.map((project) => (
                    <li key={project.slug}>
                      <ProjectCard project={project} preview={preview} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <p className="mt-10 max-w-xl text-muted">
              Case studies are being written and will be published here soon.
            </p>
          )}
        </div>
      </section>

      <section aria-labelledby="expertise-title" className="border-t border-line">
        <div className="container-page py-20 sm:py-24">
          <SectionHeading
            id="expertise-title"
            eyebrow="Expertise"
            title="Where I can help"
            intro="The areas I work in, and where each one shows up in real projects."
          />
          <div className="mt-12">
            <ExpertiseOverview />
          </div>
        </div>
      </section>

      <section aria-labelledby="about-title" className="border-t border-line">
        <div className="container-page grid gap-10 py-20 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16">
          <SectionHeading
            id="about-title"
            eyebrow="About"
            title="Frontend at the core, comfortable across the stack"
          />
          <div className="space-y-5 text-lg leading-relaxed text-pretty text-body lg:pt-9">
            <p>
              Most of my work has been in Angular, React and TypeScript — rebuilding legacy journeys,
              splitting large frontends so small teams can build on their own, and taking one app to four
              countries.
            </p>
            <p>
              When the problem needs it, I work on the server too: .NET/C# services on AWS for banking
              platforms, Java and IBM Integration Bus integrations, and Node.js.
            </p>
            <Link
              href="/about"
              className="group inline-flex items-center gap-1.5 text-base font-medium text-accent"
            >
              More about me
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      <WritingSection />
    </>
  );
}
