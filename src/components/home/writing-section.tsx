import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { Pending } from "@/components/review/markers";
import { SectionHeading } from "@/components/ui/section-heading";
import { articles, writingTopics } from "@/content/articles";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { isPreview, isVisible } from "@/lib/preview";

export function WritingSection() {
  const visible = articles.filter(isVisible);
  if (visible.length === 0 && !isPreview()) return null;

  const medium = site.links.find((link) => link.id === "medium" && link.href && isVisible(link));

  return (
    <section id="writing" aria-labelledby="writing-title" className="border-t border-line">
      <div className="container-page py-20 sm:py-24">
        <SectionHeading
          id="writing-title"
          eyebrow="Engineering insights"
          title="Writing"
          intro="Articles on Angular, micro-frontends and the practices behind maintainable applications — in English and Portuguese."
        />

        {visible.length > 0 ? (
          <>
            <ul
              className={cn(
                "mt-10 grid gap-5",
                visible.length % 3 === 0 ? "lg:grid-cols-3" : "md:grid-cols-2",
              )}
            >
              {visible.map((article) => (
                <li key={article.url}>
                  <a
                    href={article.url}
                    hrefLang={article.lang}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong hover:bg-surface-2"
                  >
                    <span className="flex items-start justify-between gap-4 text-lg font-semibold tracking-tight text-pretty text-fg">
                      <span lang={article.lang}>{article.title}</span>
                      <ArrowUpRightIcon className="mt-1 h-4 w-4 shrink-0 text-subtle transition-colors group-hover:text-accent" />
                    </span>
                    {article.summary && (
                      <span className="mt-2 text-sm leading-relaxed text-muted">{article.summary}</span>
                    )}
                    <span className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-5 font-mono text-xs text-subtle">
                      <span>{article.topics.join(" · ")}</span>
                      {article.lang === "pt-BR" && (
                        <span className="rounded border border-line px-1.5 py-0.5">In Portuguese</span>
                      )}
                    </span>{" "}
                    <span className="sr-only">(opens Medium in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
            {medium?.href && (
              <p className="mt-8">
                <a
                  href={medium.href}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="group inline-flex items-center gap-2 rounded-md text-sm font-medium text-accent hover:text-accent-strong"
                >
                  All articles on Medium
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />{" "}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </p>
            )}
          </>
        ) : (
          <div className="mt-8 max-w-2xl">
            <Pending>
              Share your Medium profile URL and the articles you want featured here. Topics you mentioned:{" "}
              {writingTopics.join(", ")}.
            </Pending>
          </div>
        )}
      </div>
    </section>
  );
}
