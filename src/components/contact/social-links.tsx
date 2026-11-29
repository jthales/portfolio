import type { ComponentType, SVGProps } from "react";
import { GitHubIcon, LinkedInIcon, MediumIcon } from "@/components/icons";
import { PendingBadge } from "@/components/review/markers";
import { site } from "@/content/site";
import type { SocialLink } from "@/content/types";
import { isPreview } from "@/lib/preview";
import { cn } from "@/lib/cn";

const icons: Record<SocialLink["id"], ComponentType<SVGProps<SVGSVGElement>>> = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  medium: MediumIcon,
};

/** Links that may be rendered in the current mode. */
export function getVisibleLinks(preview = isPreview()): SocialLink[] {
  return site.links.filter((link) => preview || (link.verified && link.href));
}

export function SocialLinks({
  variant = "inline",
  className,
}: {
  variant?: "inline" | "list";
  className?: string;
}) {
  const links = getVisibleLinks();
  if (links.length === 0) return null;

  return (
    <ul
      aria-label="Profiles"
      className={cn(
        variant === "inline" ? "flex flex-wrap items-center gap-x-5 gap-y-2" : "space-y-2",
        className,
      )}
    >
      {links.map((link) => {
        const Icon = icons[link.id];
        const content = (
          <>
            <Icon className="h-4 w-4" />
            <span>{link.label}</span>
          </>
        );
        return (
          <li key={link.id} className="flex items-center">
            {link.href ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer me"
                className="inline-flex items-center gap-2 rounded-md text-sm text-muted transition-colors hover:text-fg"
              >
                {content} <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 text-sm text-subtle">{content}</span>
            )}
            {!link.verified && <PendingBadge label={link.href ? "To confirm" : "URL needed"} />}
          </li>
        );
      })}
    </ul>
  );
}
