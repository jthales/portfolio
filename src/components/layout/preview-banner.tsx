import Link from "next/link";

export function PreviewBanner() {
  return (
    <div className="border-b border-pending-line bg-pending-bg">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 text-xs text-[#f4dcab]">
        <p>
          <span className="font-mono font-semibold tracking-wider text-pending uppercase">Preview</span>
          <span className="mx-2 text-pending-line" aria-hidden="true">
            |
          </span>
          Drafts and unconfirmed details are visible and marked in amber. Production builds leave them out.
        </p>
        <Link href="/review" className="font-medium text-pending underline-offset-4 hover:underline">
          Open review checklist →
        </Link>
      </div>
    </div>
  );
}
