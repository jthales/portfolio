import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="eyebrow text-accent">{eyebrow}</p>
      <Heading
        id={id}
        className={cn(
          "mt-3 font-semibold text-balance text-fg",
          Heading === "h1"
            ? "text-4xl tracking-[var(--tracking-display)] sm:text-5xl"
            : "text-3xl tracking-tight sm:text-4xl",
        )}
      >
        {title}
      </Heading>
      {intro && <p className="mt-4 text-lg leading-relaxed text-pretty text-muted">{intro}</p>}
    </div>
  );
}
