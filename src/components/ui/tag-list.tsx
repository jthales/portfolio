import { techLabel, type TechId } from "@/content/technologies";
import { cn } from "@/lib/cn";

interface TagListProps {
  ids: readonly TechId[];
  /** Show at most this many tags, followed by a "+N" counter. */
  max?: number;
  label?: string;
  className?: string;
}

export function TagList({ ids, max, label = "Technologies", className }: TagListProps) {
  const shown = max ? ids.slice(0, max) : ids;
  const hidden = ids.length - shown.length;

  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-1.5", className)}>
      {shown.map((id) => (
        <li key={id} className="tag">
          {techLabel(id)}
        </li>
      ))}
      {hidden > 0 && (
        <li className="tag text-subtle">
          <span aria-hidden="true">+{hidden}</span>
          <span className="sr-only">and {hidden} more</span>
        </li>
      )}
    </ul>
  );
}
