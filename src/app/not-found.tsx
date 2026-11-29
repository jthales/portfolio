import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <div className="container-page py-28 sm:py-36">
      <p className="eyebrow text-accent">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[var(--tracking-display)] sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-lg text-muted">
        This page doesn&apos;t exist, or the case study isn&apos;t published yet.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <ButtonLink href="/work">See case studies</ButtonLink>
        <ButtonLink href="/" variant="secondary">
          Back to home
        </ButtonLink>
      </div>
    </div>
  );
}
