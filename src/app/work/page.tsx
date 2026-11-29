import type { Metadata } from "next";
import { ProjectFilter } from "@/components/projects/project-filter";
import { SectionHeading } from "@/components/ui/section-heading";
import { isPreview } from "@/lib/preview";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies in frontend architecture, application modernization and enterprise products for banking, financial services and mobility.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const projects = getProjects();

  return (
    <div className="container-page py-16 sm:py-20">
      <SectionHeading
        as="h1"
        eyebrow="Work"
        title="Case studies"
        intro="Projects from banking, financial services and mobility, told through the problem, my role, the decisions and the outcome. Only public information is shared — confidential details are left out."
      />
      <div className="mt-12">
        {projects.length > 0 ? (
          <ProjectFilter projects={projects} preview={isPreview()} />
        ) : (
          <p className="max-w-xl text-muted">
            Case studies are being written and will be published here soon.
          </p>
        )}
      </div>
    </div>
  );
}
