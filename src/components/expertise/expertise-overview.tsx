import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { TagList } from "@/components/ui/tag-list";
import { expertise } from "@/content/expertise";

/** Compact grid of expertise areas for the home page. */
export function ExpertiseOverview() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {expertise.map((area, index) => (
        <li
          key={area.id}
          className="group relative flex flex-col bg-bg p-6 transition-colors hover:bg-surface has-[a:focus-visible]:bg-surface sm:p-7"
        >
          <span aria-hidden="true" className="font-mono text-xs text-subtle">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-3 text-lg font-semibold tracking-tight text-fg">
            <Link
              href={`/expertise#${area.id}`}
              className="flex items-center justify-between gap-3 outline-none after:absolute after:inset-0 after:content-[''] focus-visible:text-accent"
            >
              {area.title}
              <ArrowRightIcon className="h-4 w-4 shrink-0 text-subtle transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-accent" />
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{area.summary}</p>
          {area.skills.length > 0 && (
            <TagList ids={area.skills} max={4} label={`${area.title} tools`} className="mt-auto pt-5" />
          )}
        </li>
      ))}
    </ul>
  );
}
