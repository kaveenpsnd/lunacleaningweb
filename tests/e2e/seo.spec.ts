import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const pages = [
  { path: "/fi/", lang: "fi", other: "/en/" },
  { path: "/en/", lang: "en", other: "/fi/" },
  { path: "/fi/palvelut/", lang: "fi", other: "/en/services/" },
  { path: "/en/services/", lang: "en", other: "/fi/palvelut/" },
  { path: "/fi/hintalaskuri/", lang: "fi", other: "/en/price-calculator/" },
  { path: "/en/price-calculator/", lang: "en", other: "/fi/hintalaskuri/" },
  { path: "/fi/meista/", lang: "fi", other: "/en/about/" },
  { path: "/en/about/", lang: "en", other: "/fi/meista/" },
  { path: "/fi/usein-kysyttya/", lang: "fi", other: "/en/faq/" },
  { path: "/en/faq/", lang: "en", other: "/fi/usein-kysyttya/" },
  { path: "/fi/yhteystiedot/", lang: "fi", other: "/en/contact/" },
  { path: "/en/contact/", lang: "en", other: "/fi/yhteystiedot/" },
  { path: "/fi/tietosuojaseloste/", lang: "fi", other: "/en/privacy/" },
  { path: "/en/privacy/", lang: "en", other: "/fi/tietosuojaseloste/" },
] as const;

for (const { path, lang, other } of pages) {
  test(`${path} has its own title, canonical and hreflang`, async ({ page }) => {
    // Every page has a title of its own.
    await page.goto(other);
    const otherTitle = await page.title();
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{40,}/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      new RegExp(`${path}$`),
    );
    await expect(page.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveAttribute(
      "href",
      new RegExp(`${path}$`),
    );
    await expect(
      page.locator(`link[rel="alternate"][hreflang="${lang === "fi" ? "en" : "fi"}"]`),
    ).toHaveAttribute("href", new RegExp(`${other}$`));
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
    expect(await page.title()).not.toBe(otherTitle);
  });
}

test("no two pages share a title", async ({ page }) => {
  const titles = new Set<string>();
  for (const { path } of pages) {
    await page.goto(path);
    titles.add(await page.title());
  }
  expect(titles.size).toBe(pages.length);
});

test("the home page has CleaningService data without placeholder details", async ({ page }) => {
  await page.goto("/fi/");
  const raw = await page.locator('script[type="application/ld+json"]').textContent();
  const data = JSON.parse(raw ?? "{}") as Record<string, unknown>;
  expect(data["@type"]).toBe("CleaningService");
  expect(data.priceRange).toBe("33.50–43.50 EUR/h");
  expect(JSON.stringify(data)).not.toMatch(/0000000|example\.fi|Kaupunki/);
  expect(data.telephone).toBe("+3584577354985");
  expect(data.email).toBe("infolunasiivous@gmail.com");
  expect(data.areaServed).toMatchObject({ name: "Pori" });
});

test("sitemap and robots are served", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of pages.map((p) => p.path)) expect(sitemap).toContain(path);
  expect(sitemap).toContain('hreflang="en"');
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/Sitemap: https?:\/\/.+\/sitemap\.xml/);
});

test.describe("privacy notice", () => {
  test("is linked from the footer and the form, in each language", async ({ page }) => {
    await page.goto("/en/");
    await page.locator("footer").getByRole("link", { name: "Privacy notice" }).click();
    await expect(page).toHaveURL(/\/en\/privacy\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Privacy notice");
    await page.goto("/fi/yhteystiedot/");
    // The form's link sits in step 2, which stays hidden until step 1 is done.
    await expect(page.locator('#quote a[href="/fi/tietosuojaseloste/"]')).toHaveCount(1);
  });

  test("covers the required topics", async ({ page }) => {
    await page.goto("/fi/tietosuojaseloste/");
    const text = await page.locator("main").innerText();
    for (const topic of [
      "Rekisterinpitäjä",
      "6.1 b",
      "Web3Forms",
      "tietosuojavaltuutetulle",
      "evästettä",
    ]) {
      expect(text).toContain(topic);
    }
  });

  test("the language switcher goes to the other privacy page", async ({ page }) => {
    await page.goto("/fi/tietosuojaseloste/");
    await page
      .getByRole("navigation", { name: "Kieli" })
      .getByRole("link", { name: /^en\b/i })
      .click();
    await expect(page).toHaveURL(/\/en\/privacy\/$/);
  });

  test("the mobile bar quote button leads back to the form", async ({ page, isMobile }) => {
    test.skip(!isMobile, "The bar only shows on phones");
    await page.goto("/en/privacy/");
    await expect(
      page.getByRole("navigation", { name: "Quick contact" }).getByRole("link").last(),
    ).toHaveAttribute("href", "/en/contact/#quote");
  });

  for (const path of ["/fi/tietosuojaseloste/", "/en/privacy/"]) {
    test(`has no accessibility violations (${path})`, async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(WCAG).analyze();
      expect(results.violations).toEqual([]);
    });
  }
});

test("the 404 page is not indexed", async ({ page }) => {
  const response = await page.goto("/fi/ei-ole/");
  expect(response?.status()).toBe(404);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
