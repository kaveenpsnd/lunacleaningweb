// Screenshots each sample at desktop and mobile width (full page) using installed Chrome.
// Usage: node design-samples/shoot.mjs
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(join(here, "..", "package.json"));
const { chromium } = require("@playwright/test");

const browser = await chromium.launch({ channel: "chrome" });
for (const key of ["a", "b", "c"]) {
  const url = pathToFileURL(join(here, `${key}.html`)).href;
  for (const [label, viewport, scale] of [
    ["desktop", { width: 1440, height: 900 }, 1],
    ["mobile", { width: 390, height: 844 }, 2],
  ]) {
    const page = await browser.newPage({ viewport, deviceScaleFactor: scale });
    await page.goto(url, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const w = await page.evaluate(() => document.documentElement.scrollWidth);
    if (w > viewport.width) console.warn(`${key}-${label}: horizontal overflow ${w}px`);
    if (label === "mobile") {
      await page.screenshot({ path: join(here, "screenshots", `${key}-mobile-first-screen.png`) });
      await page.addStyleTag({ content: ".mobile-bar{display:none!important}" });
    }
    await page.screenshot({ path: join(here, "screenshots", `${key}-${label}.png`), fullPage: true });
    await page.close();
  }
}
await browser.close();
console.log("Screenshots written to design-samples/screenshots/");
