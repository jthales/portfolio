import { SocialLinks } from "@/components/contact/social-links";
import { ArrowRightIcon } from "@/components/icons";
import { PendingBadge } from "@/components/review/markers";
import { ButtonLink } from "@/components/ui/button-link";
import { site } from "@/content/site";
import { isVisible } from "@/lib/preview";

export function Hero() {
  const glance = site.glance.filter(isVisible);
  const showLocation = isVisible(site.location);

  return (
    <section aria-labelledby="hero-title" className="container-page pt-14 pb-20 sm:pt-24 lg:pb-28">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <div>
          <p className="eyebrow text-accent">{site.role}</p>
          <h1
            id="hero-title"
            className="mt-5 text-5xl font-semibold tracking-[var(--tracking-display)] text-fg sm:text-6xl lg:text-7xl"
          >
            {site.name}
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-snug text-balance text-fg sm:text-2xl">
            {site.hero.statement}
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-muted sm:text-lg">
            {site.hero.lede}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/work">
              Explore my work
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              Get in touch
            </ButtonLink>
          </div>

          <SocialLinks className="mt-8" />
        </div>

        <aside aria-label="At a glance" className="rounded-2xl border border-line bg-surface/70 p-6 sm:p-7">
          <p className="eyebrow text-subtle">At a glance</p>
          <dl className="mt-5 divide-y divide-line">
            {glance.map((item) => (
              <div
                key={item.label}
                className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 py-3 first:pt-0 last:pb-0"
              >
                <dt className="pt-0.5 font-mono text-xs text-subtle">{item.label}</dt>
                <dd className="text-sm leading-relaxed text-fg">
                  {item.value}
                  {!item.verified && <PendingBadge />}
                </dd>
              </div>
            ))}
            {showLocation && (
              <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 py-3 last:pb-0">
                <dt className="pt-0.5 font-mono text-xs text-subtle">Based in</dt>
                <dd className="text-sm leading-relaxed text-fg">
                  {site.location.value}
                  {!site.location.verified && <PendingBadge />}
                </dd>
              </div>
            )}
          </dl>
        </aside>
      </div>
    </section>
  );
}
