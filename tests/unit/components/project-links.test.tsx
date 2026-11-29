import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { groupByProduct, ProjectLinks, visibleProjectLinks } from "@/components/projects/project-links";
import type { ProjectLink } from "@/content/types";

const links: ProjectLink[] = [
  { product: "Example app", label: "Google Play", href: "https://play.example.com/app", verified: true },
  { product: "Example app", label: "App Store", href: "https://apps.example.com/app", verified: true },
  { product: "Example web", label: "example.com", href: "https://www.example.com", verified: false },
];

describe("ProjectLinks", () => {
  it("groups links by product in order of appearance", () => {
    expect(groupByProduct(links).map(([product, items]) => [product, items.length])).toEqual([
      ["Example app", 2],
      ["Example web", 1],
    ]);
  });

  it("renders only verified links outside preview", () => {
    expect(visibleProjectLinks(links)).toHaveLength(2);
    render(<ProjectLinks links={links} />);
    expect(screen.getAllByRole("link")).toHaveLength(2);
    expect(screen.queryByText("Example web")).not.toBeInTheDocument();
  });

  it("renders unverified links with a marker in preview", () => {
    render(<ProjectLinks links={links} preview />);
    expect(screen.getAllByRole("link")).toHaveLength(3);
    expect(screen.getByText("To confirm")).toBeInTheDocument();
  });

  it("names each link with its product, keeping the visible label in the name", () => {
    render(<ProjectLinks links={links} />);
    const group = screen.getAllByRole("listitem")[0]!;
    const link = within(group).getByRole("link", { name: "Example app on Google Play (opens in a new tab)" });
    expect(link).toHaveTextContent("Google Play");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });

  it("renders nothing without links", () => {
    const { container } = render(<ProjectLinks links={[]} preview />);
    expect(container).toBeEmptyDOMElement();
  });
});
