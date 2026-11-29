import type { ReactNode } from "react";

interface KeyDecisionProps {
  /** The decision, phrased as a statement: "Use single-spa over Module Federation". */
  title: string;
  /** Why it was made. */
  children: ReactNode;
  /** What it cost, or what was given up. */
  tradeoff?: string;
}

export function KeyDecision({ title, children, tradeoff }: KeyDecisionProps) {
  return (
    <div className="my-6 rounded-xl border border-line bg-surface p-5">
      <p className="eyebrow text-subtle">Decision</p>
      <p className="mt-1.5 font-semibold text-fg">{title}</p>
      <div className="mt-2 text-[0.95rem] leading-relaxed text-body [&>p]:m-0">{children}</div>
      {tradeoff && (
        <p className="mt-4 border-t border-line pt-3 text-sm text-muted">
          <span className="font-medium text-fg">Trade-off: </span>
          {tradeoff}
        </p>
      )}
    </div>
  );
}
