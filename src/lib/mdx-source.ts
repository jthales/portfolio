import { slugify } from "./slugify";

export interface TocItem {
  id: string;
  text: string;
}

export interface ConfirmItem {
  text: string;
  note?: string;
}

/** Removes fenced code blocks so their contents are not parsed as markup. */
function stripCodeFences(source: string): string {
  return source.replace(/```[\s\S]*?```/g, "");
}

function collapse(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

/** Level-2 headings of an MDX document, used for the table of contents. */
export function extractHeadings(source: string): TocItem[] {
  const headings: TocItem[] = [];
  for (const match of stripCodeFences(source).matchAll(/^##\s+(.+?)\s*#*\s*$/gm)) {
    const text = collapse(match[1] ?? "");
    if (text) headings.push({ id: slugify(text), text });
  }
  return headings;
}

/** Open questions written as <Pending>…</Pending> in an MDX document. */
export function extractPendingQuestions(source: string): string[] {
  return [...stripCodeFences(source).matchAll(/<Pending(?:\s[^>]*)?>([\s\S]*?)<\/Pending>/g)]
    .map((m) => collapse(m[1] ?? ""))
    .filter(Boolean);
}

/** Facts written as <Confirm>…</Confirm> that still need the author's approval. */
export function extractConfirmItems(source: string): ConfirmItem[] {
  return [
    ...stripCodeFences(source).matchAll(/<Confirm(?:\s+note="([^"]*)")?\s*>([\s\S]*?)<\/Confirm>/g),
  ].map((m) => ({
    text: collapse(m[2] ?? ""),
    ...(m[1] ? { note: collapse(m[1]) } : {}),
  }));
}

/** True when the document still contains any unresolved review markers. */
export function hasReviewMarkers(source: string): boolean {
  return /<(Pending|Confirm)[\s>]/.test(stripCodeFences(source));
}
