import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { CopyEmailButton } from "@/components/contact/copy-email-button";

describe("CopyEmailButton", () => {
  it("copies the address and confirms it to sighted and screen reader users", async () => {
    const user = userEvent.setup();
    render(<CopyEmailButton email="hello@example.com" />);

    await user.click(screen.getByRole("button", { name: /copy email address/i }));

    await expect(navigator.clipboard.readText()).resolves.toBe("hello@example.com");
    expect(screen.getByRole("button")).toHaveTextContent("Copied");
    expect(screen.getByRole("status")).toHaveTextContent("Email address copied to clipboard");
  });
});
