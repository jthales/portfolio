/**
 * Captures full-page screenshots of the main routes at desktop and mobile
 * widths, for visual review. Requires a running server.
 *
 *   npm run dev            # or: npm run build:preview && npm start
 *   node scripts/screenshots.mjs [baseUrl]
 *
 * Output: ./screenshots (git-ignored).
 */
import { mkdirSync } from "node:fs";
import { chromium, devices } from "@playwright/test";

const baseUrl = process.argv[2] ?? "http://localhost:3000";
const routes = (process.env.ROUTES ?? "/,/work,/work/banking-modernization,/expertise,/about,/review").split(
  ",",
);
const viewports = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  mobile: { ...devices["Pixel 7"] },
};

mkdirSync("screenshots", { recursive: true });
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? "chrome" });

for (const [name, options] of Object.entries(viewports)) {
  const context = await browser.newContext({ ...options, reducedMotion: "reduce" });
  const page = await context.newPage();
  for (const route of routes) {
    await page.goto(new URL(route, baseUrl).toString(), { waitUntil: "networkidle" });
    const file = `screenshots/${name}${route === "/" ? "-home" : route.replaceAll("/", "-")}.png`;
    await page.screenshot({ path: file, fullPage: true });
    console.log(file);
  }
  await context.close();
}

await browser.close();
