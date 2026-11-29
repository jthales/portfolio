import { ArrowUpRightIcon } from "@/components/icons";
import { PendingBadge } from "@/components/review/markers";
import type { ProjectLink } from "@/content/types";

/** Links that may be rendered in the current mode. */
export function visibleProjectLinks(links: readonly ProjectLink[] = [], preview = false): ProjectLink[] {
  return links.filter((link) => preview || link.verified);
}

/** Groups links by product, keeping the order in which products first appear. */
export function groupByProduct(links: readonly ProjectLink[]): [string, ProjectLink[]][] {
  const groups = new Map<string, ProjectLink[]>();
  for (const link of links) groups.set(link.product, [...(groups.get(link.product) ?? []), link]);
  return [...groups];
}

/** Public links to the live product: store listings and websites, grouped by product. */
export function ProjectLinks({
  links,
  preview = false,
}: {
  links?: readonly ProjectLink[];
  preview?: boolean;
}) {
  const visible = visibleProjectLinks(links, preview);
  if (visible.length === 0) return null;

  return (
    <>
      <ul className="space-y-2">
        {groupByProduct(visible).map(([product, items]) => (
          <li key={product} className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <span className="w-20 shrink-0 text-muted">{product}</span>
            {items.map((link) => (
              <span key={link.href} className="inline-flex items-center">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${product} on ${link.label} (opens in a new tab)`}
                  className="group inline-flex items-center gap-1.5 text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {link.label}
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-subtle transition-colors group-hover:text-accent" />
                </a>
                {!link.verified && <PendingBadge />}
              </span>
            ))}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-subtle">
        Live products keep evolving — what you see today may differ from what I worked on.
      </p>
    </>
  );
}
