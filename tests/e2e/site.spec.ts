import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  "/",
  "/work",
  "/work/banking-modernization",
  "/work/latam-microcredit-platform",
  "/work/ai-vehicle-quotation-poc",
  "/expertise",
  "/about",
];

test.describe("accessibility", () => {
  for (const path of pages) {
    test(`${path} has no detectable WCAG A/AA violations`, async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.length} node(s)`)).toEqual([]);
    });
  }
});

test("home leads to a case study", async ({ page, isMobile }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Thales Silva" })).toBeVisible();

  await page.getByRole("link", { name: "Explore my work" }).click();
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.getByRole("heading", { level: 1, name: "Case studies" })).toBeVisible();

  await page.getByRole("link", { name: "Microcredit Platform for Latin America" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Microcredit Platform for Latin America" }),
  ).toBeVisible();
  await expect(page.getByRole("figure", { name: "Micro-frontends in a single-spa shell" })).toBeVisible();

  if (!isMobile) {
    const toc = page.getByRole("navigation", { name: "On this page" });
    await toc.getByRole("link", { name: "Micro-frontends for team autonomy" }).click();
    await expect(page).toHaveURL(/#micro-frontends-for-team-autonomy$/);
  }
});

test("case studies can be filtered by category", async ({ page }) => {
  await page.goto("/work");
  const status = page.getByRole("status").filter({ hasText: "case studies" });
  await expect(status).toHaveText(/^7 of 7/);

  await page.getByRole("button", { name: "AI integration" }).click();
  await expect(status).toHaveText(/^1 of 7/);
  await expect(page.getByRole("link", { name: "AI-Powered Vehicle Quotation POC" })).toBeVisible();
});

test("unknown case studies return 404", async ({ page }) => {
  const response = await page.goto("/work/does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

test("security headers are set", async ({ request }) => {
  const response = await request.get("/");
  const headers = response.headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("mobile menu opens, navigates and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Mobile only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("navigation", { name: "Mobile" });
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Expertise" }).click();
  await expect(page).toHaveURL(/\/expertise$/);
  await expect(menu).toBeHidden();
});

test("the page never scrolls horizontally", async ({ page }) => {
  for (const path of pages) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});
