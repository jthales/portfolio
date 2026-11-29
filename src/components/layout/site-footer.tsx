import { CopyEmailButton } from "@/components/contact/copy-email-button";
import { SocialLinks } from "@/components/contact/social-links";
import { MailIcon } from "@/components/icons";
import { PendingBadge } from "@/components/review/markers";
import { site } from "@/content/site";
import { isVisible } from "@/lib/preview";

export function SiteFooter() {
  const showEmail = isVisible(site.email);
  const showAvailability = isVisible(site.availability);

  return (
    <footer id="contact" aria-labelledby="contact-title" className="border-t border-line bg-surface/40">
      <div className="container-page py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <p className="eyebrow text-accent">Contact</p>
            <h2
              id="contact-title"
              className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              Get in touch
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-pretty text-muted">
              {showAvailability ? site.availability.value : "Reach me through any of the channels below."}
              {showAvailability && !site.availability.verified && <PendingBadge />}
            </p>
          </div>

          <div className="space-y-6 lg:pt-9">
            {showEmail && (
              <div className="rounded-xl border border-line bg-surface p-4 sm:p-5">
                <p className="eyebrow text-subtle">
                  Email
                  {!site.email.verified && <PendingBadge />}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${site.email.value}`}
                    className="inline-flex min-w-0 items-center gap-2 rounded-md text-base font-medium break-all text-fg hover:text-accent sm:text-lg"
                  >
                    <MailIcon className="h-4 w-4 shrink-0 text-accent" />
                    {site.email.value}
                  </a>
                  <CopyEmailButton email={site.email.value} />
                </div>
              </div>
            )}
            <SocialLinks />
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-2 border-t border-line pt-8 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>Built with Next.js, TypeScript and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
