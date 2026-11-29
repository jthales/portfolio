import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { MobileNav } from "@/components/layout/mobile-nav";

vi.mock("next/navigation", () => ({ usePathname: () => "/work/some-project" }));

const items = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
];

describe("MobileNav", () => {
  it("opens and closes the menu with the toggle button", async () => {
    const user = userEvent.setup();
    render(<MobileNav items={items} />);

    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("navigation", { name: "Mobile" })).not.toBeInTheDocument();

    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("navigation", { name: "Mobile" })).toBeVisible();

    await user.click(screen.getByRole("button", { name: "Close menu" }));
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("marks the current section and closes on Escape, returning focus", async () => {
    const user = userEvent.setup();
    render(<MobileNav items={items} />);
    const toggle = screen.getByRole("button", { name: "Open menu" });

    await user.click(toggle);
    expect(screen.getByRole("link", { name: "Work" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "About" })).not.toHaveAttribute("aria-current");

    await user.keyboard("{Escape}");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();
  });
});
