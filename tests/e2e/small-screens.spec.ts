import { expect, test, type Page } from "@playwright/test";

// The phone and tablet layout (Chamika, 2026-12-26). Desktop is covered by the other specs.
const phone = { width: 390, height: 844 };
const tablet = { width: 820, height: 1180 };

const box = async (page: Page, selector: string) =>
  (await page.locator(selector).first().boundingBox())!;

for (const path of ["/fi/", "/en/"]) {
  test.describe(`${path} on a phone`, () => {
    test.use({ viewport: phone });

    test("the hero is centred, with equal buttons narrower than the screen", async ({ page }) => {
      await page.goto(path);
      const buttons = page.locator("section[aria-labelledby=hero-title] a");
      const a = (await buttons.nth(0).boundingBox())!;
      const b = (await buttons.nth(1).boundingBox())!;
      expect(Math.abs(a.width - b.width)).toBeLessThan(1);
      expect(a.width).toBeLessThan(phone.width * 0.75);
      expect(Math.abs(a.x + a.width / 2 - phone.width / 2)).toBeLessThan(2);
      // Both buttons show above the quick-contact bar without scrolling.
      const bar = (await page.locator("nav.contact-bar").boundingBox())!;
      expect(b.y + b.height).toBeLessThan(bar.y);
    });

    test("the four steps are centred", async ({ page }) => {
      await page.goto(path);
      for (const bubble of await page.locator("#how .step-bubble").all()) {
        const r = (await bubble.boundingBox())!;
        expect(Math.abs(r.x + r.width / 2 - phone.width / 2)).toBeLessThan(2);
      }
    });

    test("the quote form comes before the other ways to reach us", async ({ page }) => {
      await page.goto(path);
      const form = await box(page, "#quote form");
      const call = await box(page, "#quote a[href^='tel:']");
      expect(form.y).toBeLessThan(call.y);
    });
  });
}

for (const [name, viewport, bar] of [
  ["phone", phone, "nav.contact-bar"],
  ["tablet", tablet, "a.contact-bar"],
] as const) {
  test(`${name}: the contact bar steps aside for the calculator and the form`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ viewport, reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/en/");
    const contact = page.locator(bar);
    await expect(contact).toBeVisible();
    await page.locator("#calculator form").evaluate((el) => el.scrollIntoView());
    await expect(contact).toBeHidden();
    await expect(page.locator(".total-bar")).toBeInViewport();
    await page.locator("#how").evaluate((el) => el.scrollIntoView());
    await expect(contact).toBeVisible();
    await page.locator("#quote form").evaluate((el) => el.scrollIntoView({ block: "end" }));
    await expect(contact).toBeHidden();
    await context.close();
  });
}

test("the menu closes on a tap outside it and on Escape", async ({ browser }) => {
  const context = await browser.newContext({ viewport: phone, reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/en/");
  const button = page.locator("header summary");
  const links = page.locator("header details nav");
  await button.click();
  await expect(links).toBeVisible();
  await page.mouse.click(195, 700);
  await expect(links).toBeHidden();
  await button.click();
  await page.keyboard.press("Escape");
  await expect(links).toBeHidden();
  await expect(button).toBeFocused();
  await context.close();
});

test("the Services page has shortcuts to each service on small screens only", async ({
  browser,
}) => {
  for (const [width, shown] of [
    [390, true],
    [820, true],
    [1280, false],
  ] as const) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await context.newPage();
    await page.goto("/fi/palvelut/");
    const jump = page.locator("nav[aria-labelledby=jump-title]");
    await expect(jump).toBeVisible({ visible: shown });
    if (shown) {
      await expect(jump.getByRole("link")).toHaveCount(4);
      await jump.getByRole("link", { name: "Ikkunanpesu" }).click();
      await expect(page.locator("#windows h2")).toBeInViewport();
    }
    await context.close();
  }
});
