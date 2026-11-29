import type { ContentStatus } from "@/content/types";

const labels: Record<ContentStatus, string> = {
  draft: "Draft",
  review: "Ready for review",
  published: "Published",
};

export function StatusBadge({ status }: { status: ContentStatus }) {
  if (status === "published") return null;
  return (
    <span className="relative z-10 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-pending-line bg-pending-bg px-2 py-0.5 font-mono text-[0.65rem] tracking-wider text-pending uppercase">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-pending" />
      {labels[status]}
    </span>
  );
}
