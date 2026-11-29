import type { ReactNode } from "react";
import { isPreview } from "@/lib/preview";

/**
 * Review markers. Amber is reserved for these — anything amber on the page
 * still needs the author's confirmation. In production builds they either
 * disappear (Pending, Draft) or fall back to plain text (Confirm).
 */

/** An open question for the author, rendered as a block. */
export function Pending({ children }: { children: ReactNode }) {
  if (!isPreview()) return null;
  return (
    <aside
      aria-label="Open question"
      className="my-6 rounded-lg border border-dashed border-pending-line bg-pending-bg px-4 py-3"
    >
      <p className="eyebrow text-pending">To confirm</p>
      <div className="mt-1.5 text-sm leading-relaxed text-[#f4dcab]">{children}</div>
    </aside>
  );
}

/** An inline fact that is drafted but not yet approved for publication. */
export function Confirm({ children, note }: { children: ReactNode; note?: string }) {
  if (!isPreview()) return <>{children}</>;
  const label = note ? `To confirm: ${note}` : "To confirm";
  return (
    <span
      title={label}
      className="underline decoration-pending decoration-dashed decoration-1 underline-offset-[5px]"
    >
      {children}
      <span className="sr-only"> ({label})</span>
      <sup aria-hidden="true" className="ml-0.5 font-mono text-[0.6rem] text-pending">
        TBC
      </sup>
    </span>
  );
}

/** A block of drafted wording that must be reviewed before it can be published. */
export function Draft({ children }: { children: ReactNode }) {
  if (!isPreview()) return null;
  return (
    <section
      aria-label="Draft wording"
      className="relative my-10 rounded-xl border border-dashed border-pending-line px-5 pt-6 pb-2 sm:px-6"
    >
      <p className="absolute -top-2.5 left-4 bg-bg px-2 eyebrow text-pending">
        Draft wording · review before publishing
      </p>
      {children}
    </section>
  );
}

/** Small badge for unverified site details (links, email, location…). */
export function PendingBadge({ label = "To confirm" }: { label?: string }) {
  return (
    <span className="ml-2 inline-flex items-center rounded border border-pending-line bg-pending-bg px-1.5 py-px align-middle font-mono text-[0.6rem] tracking-wider text-pending uppercase">
      {label}
    </span>
  );
}
