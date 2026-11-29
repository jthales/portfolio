import { site } from "@/content/site";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = `${site.name} — ${site.role}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: site.role,
    title: "Frontend architecture & enterprise applications",
    subtitle: "Banking · Financial services · Mobility",
  });
}
