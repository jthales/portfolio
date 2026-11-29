import { describe, expect, it } from "vitest";
import {
  extractConfirmItems,
  extractHeadings,
  extractPendingQuestions,
  hasReviewMarkers,
} from "@/lib/mdx-source";
import { slugify } from "@/lib/slugify";

describe("slugify", () => {
  it("creates stable, URL-safe ids", () => {
    expect(slugify("Results & Impact")).toBe("results-and-impact");
    expect(slugify("Challenges & trade-offs")).toBe("challenges-and-trade-offs");
    expect(slugify("  Évolution  rapide ")).toBe("evolution-rapide");
  });
});

describe("extractHeadings", () => {
  it("returns level-2 headings with ids, ignoring code fences and deeper levels", () => {
    const source = [
      "## Overview",
      "Text",
      "### Detail",
      "```md",
      "## Not a heading",
      "```",
      "## Results & impact",
    ].join("\n");

    expect(extractHeadings(source)).toEqual([
      { id: "overview", text: "Overview" },
      { id: "results-and-impact", text: "Results & impact" },
    ]);
  });
});

describe("review markers", () => {
  const source = `
Some text <Confirm note="Client name">a large bank</Confirm> here.

<Pending>What drove the
improvement?</Pending>

<Pending>Second question</Pending>
`;

  it("extracts open questions with whitespace collapsed", () => {
    expect(extractPendingQuestions(source)).toEqual(["What drove the improvement?", "Second question"]);
  });

  it("extracts facts awaiting confirmation with their notes", () => {
    expect(extractConfirmItems(source)).toEqual([{ text: "a large bank", note: "Client name" }]);
  });

  it("detects whether any markers remain", () => {
    expect(hasReviewMarkers(source)).toBe(true);
    expect(hasReviewMarkers("## Overview\n\nAll confirmed.")).toBe(false);
  });
});
