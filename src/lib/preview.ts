/**
 * Content preview mode.
 *
 * Draft case studies and unverified details (links, email, location…) are
 * visible in development and in builds made with CONTENT_PREVIEW=true
 * (e.g. Vercel preview deployments). A plain production build only renders
 * content whose status is "published" or which is marked `verified: true`.
 *
 * Server-only by convention: CONTENT_PREVIEW is not exposed to the browser,
 * so pass the result down as a prop to client components.
 */
export function isPreview(): boolean {
  return process.env.CONTENT_PREVIEW === "true" || process.env.NODE_ENV !== "production";
}

/** A production build that includes drafts. Such builds must not be indexed. */
export function isPreviewBuild(): boolean {
  return process.env.NODE_ENV === "production" && process.env.CONTENT_PREVIEW === "true";
}

export interface Verifiable {
  verified: boolean;
}

/** Whether an unverified detail may be rendered in the current mode. */
export function isVisible(item: Verifiable): boolean {
  return item.verified || isPreview();
}
