import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentProps } from "react";
import { Callout } from "@/components/mdx/callout";
import { FlowDiagram } from "@/components/mdx/flow-diagram";
import { KeyDecision } from "@/components/mdx/key-decision";
import { Confirm, Draft, Pending } from "@/components/review/markers";
import { isPreview } from "@/lib/preview";
import { textContent } from "@/lib/react-text";
import { slugify } from "@/lib/slugify";

function Heading2({ children }: ComponentProps<"h2">) {
  const id = slugify(textContent(children));
  return (
    <h2 id={id} className="group mt-14 text-2xl font-semibold tracking-tight text-balance text-fg first:mt-0">
      {children}
      <a
        href={`#${id}`}
        aria-hidden="true"
        tabIndex={-1}
        className="ml-2 text-subtle no-underline opacity-0 transition-opacity group-hover:opacity-100"
      >
        #
      </a>
    </h2>
  );
}

function Anchor({ href = "", children, ...props }: ComponentProps<"a">) {
  const className =
    "text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent";
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={className} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

const components: MDXComponents = {
  h2: Heading2,
  h3: (props) => <h3 className="mt-10 text-lg font-semibold text-fg" {...props} />,
  p: (props) => <p className="mt-5 text-[1.0625rem] leading-[1.75] text-pretty text-body" {...props} />,
  ul: (props) => <ul className="mt-5 space-y-2.5" {...props} />,
  ol: (props) => <ol className="mt-5 list-decimal space-y-2.5 pl-5 marker:text-subtle" {...props} />,
  li: (props) => (
    <li
      className="relative pl-5 text-[1.0625rem] leading-[1.7] text-body before:absolute before:top-[0.8em] before:left-0 before:h-px before:w-2.5 before:bg-accent/70 [ol>&]:pl-1 [ol>&]:before:hidden"
      {...props}
    />
  ),
  strong: (props) => <strong className="font-semibold text-fg" {...props} />,
  a: Anchor,
  code: (props) => (
    <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.88em] text-fg" {...props} />
  ),
  blockquote: (props) => (
    <blockquote className="mt-6 border-l-2 border-accent/60 pl-5 text-lg text-fg italic" {...props} />
  ),
  hr: () => <hr className="my-12 border-line" />,

  // Authoring components
  Callout,
  KeyDecision,
  FlowDiagram: (props: ComponentProps<typeof FlowDiagram>) => (
    <FlowDiagram showPending={isPreview()} {...props} />
  ),
  Pending,
  Confirm,
  Draft,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
