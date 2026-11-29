import { Fragment, useId } from "react";
import { ArrowRightIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

export interface FlowNode {
  label: string;
  detail?: string;
  tone?: "default" | "accent" | "muted";
  /** Not yet confirmed by the author — shown in amber, preview only. */
  pending?: boolean;
}

export interface FlowLane {
  label: string;
  nodes: FlowNode[];
}

interface FlowDiagramProps {
  title: string;
  /** Plain-language description of the flow, read by screen readers and shown as the caption. */
  description: string;
  lanes: FlowLane[];
  /** Whether nodes marked `pending` are shown. Defaults to true; the MDX wrapper passes the preview flag. */
  showPending?: boolean;
}

const toneClass: Record<NonNullable<FlowNode["tone"]>, string> = {
  default: "border-line-strong bg-surface-2",
  accent: "border-accent/45 bg-accent/[0.07]",
  muted: "border-line bg-transparent",
};

/**
 * A responsive left-to-right flow (top-to-bottom on small screens), built
 * from real text so it stays accessible and searchable. Always labelled as an
 * illustration: it explains an idea and is not a production diagram.
 */
export function FlowDiagram({ title, description, lanes, showPending = true }: FlowDiagramProps) {
  const titleId = useId();

  return (
    <figure
      aria-labelledby={titleId}
      className="my-10 overflow-hidden rounded-2xl border border-line bg-surface"
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
        <p id={titleId} className="font-mono text-xs text-muted">
          {title}
        </p>
        <span className="shrink-0 eyebrow text-[0.65rem] text-subtle">Illustration</span>
      </div>

      <ol className="flex flex-col p-4 sm:p-5 md:flex-row md:items-stretch">
        {lanes.map((lane, index) => {
          const nodes = lane.nodes.filter((node) => showPending || !node.pending);
          return (
            <Fragment key={lane.label}>
              <li className="flex min-w-0 flex-1 flex-col rounded-xl border border-dashed border-line-strong/70 p-3">
                <p className="mb-3 eyebrow text-[0.65rem] text-subtle">{lane.label}</p>
                <ul className="flex flex-1 flex-col gap-2">
                  {nodes.map((node) => (
                    <li
                      key={node.label}
                      className={cn(
                        "rounded-lg border px-3 py-2.5",
                        node.pending
                          ? "border-dashed border-pending-line bg-pending-bg"
                          : toneClass[node.tone ?? "default"],
                      )}
                    >
                      <span className="block text-sm font-medium text-fg">{node.label}</span>
                      {node.detail && (
                        <span
                          className={cn(
                            "mt-0.5 block font-mono text-[0.7rem] leading-snug",
                            node.pending ? "text-pending" : "text-muted",
                          )}
                        >
                          {node.detail}
                        </span>
                      )}
                      {node.pending && <span className="sr-only"> (to confirm)</span>}
                    </li>
                  ))}
                </ul>
              </li>
              {index < lanes.length - 1 && (
                <li aria-hidden="true" className="flex items-center justify-center py-1.5 md:px-1.5 md:py-0">
                  <ArrowRightIcon className="h-5 w-5 rotate-90 text-accent/70 md:rotate-0" />
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>

      <figcaption className="border-t border-line px-5 py-3 text-xs leading-relaxed text-subtle">
        {description} Conceptual illustration, simplified for clarity — not a production diagram.
      </figcaption>
    </figure>
  );
}
