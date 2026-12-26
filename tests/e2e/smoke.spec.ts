import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const PAGES = [
  "/fi/",
  "/en/",
  "/fi/palvelut/",
  "/en/services/",
  "/fi/hintalaskuri/",
  "/en/price-calculator/",
  "/fi/meista/",
  "/en/about/",
  "/fi/usein-kysyttya/",
  "/en/faq/",
  "/fi/yhteystiedot/",
  "/en/contact/",
] as const;

for (const path of PAGES) {
  const lang = path.slice(1, 3);
  test.describe(`page ${path}`, () => {
    test("loads with a heading and the right language tag", async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(/Luna/);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    });

    test("has no detectable WCAG 2.2 AA accessibility violations", async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
      expect(results.violations).toEqual([]);
    });

    test("does not scroll sideways", async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  });
}

test.describe("language", () => {
  test("the bare domain offers both languages", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(page.locator('a[href="/fi/"]')).toBeVisible();
    await expect(page.locator('a[href="/en/"]')).toBeVisible();
  });

  test("the switcher changes language, keeps the section and saves the choice", async ({
    page,
    context,
  }) => {
    await page.goto("/fi/yhteystiedot/#quote");
    await page.getByRole("link", { name: /^en\b/i }).click();
    await expect(page).toHaveURL(/\/en\/contact\/#quote$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    const cookies = await context.cookies();
    expect(cookies.find((c) => c.name === "lang")?.value).toBe("en");
  });

  test("the current language is marked", async ({ page }) => {
    await page.goto("/en/");
    await expect(page.getByRole("link", { name: /^en\b/i })).toHaveAttribute(
      "aria-current",
      "true",
    );
    await expect(page.getByRole("link", { name: /^fi\b/i })).not.toHaveAttribute("aria-current");
  });
});

test.describe("contact paths", () => {
  test("a phone link is always in view: header on larger screens, bar on phones", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/fi/");
    const where = isMobile ? 'nav[aria-label="Pikayhteydet"]' : "header";
    await expect(page.locator(`${where} a[href^="tel:"]`)).toBeVisible();
  });

  test("the menu marks the current page and reaches every page", async ({ page, isMobile }) => {
    await page.goto("/en/services/");
    if (isMobile) await page.locator("summary", { hasText: "Menu" }).click();
    const menu = page.getByRole("navigation", { name: "Main menu" }).filter({ visible: true });
    await expect(menu.getByRole("link", { name: "Services" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    // Home is the first link on every screen size (Chamika, 2026-12-26).
    await expect(menu.getByRole("link").first()).toHaveAttribute("href", "/en/");
    await menu
      .getByRole("link", { name: /^(FAQ|Contact)$/ })
      .last()
      .click();
    await expect(page).toHaveURL(/\/en\/contact\/$/);
    await expect(page.locator("h1")).toHaveText("Contact and quote request");
  });

  test("sticky bar shows on phones only, with 3 actions", async ({ page, isMobile }) => {
    await page.goto("/fi/");
    const bar = page.getByRole("navigation", { name: "Pikayhteydet" });
    if (isMobile) {
      await expect(bar).toBeVisible();
      await expect(bar.getByRole("link")).toHaveCount(3);
    } else {
      await expect(bar).toBeHidden();
    }
  });

  test("every visible link in the header and bar is at least 44 × 44 px", async ({ page }) => {
    await page.goto("/fi/");
    const links = page.locator('header a, header summary, nav[aria-label="Pikayhteydet"] a');
    for (const link of await links.all()) {
      if (!(await link.isVisible())) continue;
      const box = await link.boundingBox();
      expect(box?.width, await link.innerText()).toBeGreaterThanOrEqual(44);
      expect(box?.height, await link.innerText()).toBeGreaterThanOrEqual(44);
    }
  });
});

test("serves a 404 page for unknown routes", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Sivua ei löytynyt");
});
