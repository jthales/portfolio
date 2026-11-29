import { ogContentType, ogSize, renderOgImage } from "@/lib/og";
import { getProject, getProjects } from "@/lib/projects";

export const alt = "Case study";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);

  return renderOgImage({
    eyebrow: project ? `${project.client ?? project.domain} · Case study` : "Case study",
    title: project?.title ?? "Case study",
    subtitle: project?.summary,
  });
}
