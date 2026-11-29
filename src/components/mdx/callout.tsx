import type { ReactNode } from "react";
import { InfoIcon } from "@/components/icons";

interface CalloutProps {
  title: string;
  tone?: "info";
  children: ReactNode;
}

export function Callout({ title, children }: CalloutProps) {
  return (
    <aside className="my-8 rounded-xl border border-accent/25 bg-accent/[0.06] px-5 py-4">
      <p className="flex items-center gap-2 text-sm font-semibold text-accent">
        <InfoIcon className="h-4 w-4" />
        {title}
      </p>
      <div className="mt-1.5 text-[0.95rem] leading-relaxed text-body [&>p]:m-0">{children}</div>
    </aside>
  );
}
