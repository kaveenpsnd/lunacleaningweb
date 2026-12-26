import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// These tests run with motion on, as most visitors see the site.
test.use({ contextOptions: { reducedMotion: "no-preference" } });

const FIRST = "More time for you. Leave the cleaning to us.";

test.describe("Home headline", () => {
  test("is one fixed line under a short service line", async ({ page }) => {
    await page.goto("/en/");
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toHaveText(`Cleaning service in Pori${FIRST}`);
    await page.waitForTimeout(2500);
    await expect(h1).toHaveText(`Cleaning service in Pori${FIRST}`);
    // A minimal hero: the price carries a * that points to the VAT note, and no list of points.
    const hero = page.locator("section[aria-labelledby=hero-title]");
    await expect(hero).toContainText("from €33.50/h*");
    await expect(hero).not.toContainText("VAT");
    await expect(page.locator("footer")).toContainText("* All prices include 25.5% VAT.");
    await expect(hero.locator("ul")).toHaveCount(0);
  });
});

test.describe("hero photos", () => {
  test("change by themselves, with no controls, and hold while pointed at", async ({
    page,
    isMobile,
  }) => {
    await page.clock.install();
    await page.goto("/en/");
    const hero = page.locator("section[aria-labelledby=hero-title]");
    const photos = hero.locator("picture img");
    await expect(photos).toHaveCount(4);
    // No dots or pause button (Chamika, 2026-12-26).
    await expect(hero.getByRole("button")).toHaveCount(0);
    await expect(photos.nth(0)).toHaveClass(/opacity-100/);
    await page.clock.runFor(6500);
    await expect(photos.nth(1)).toHaveClass(/opacity-100/);
    if (isMobile) return;
    await hero.getByRole("heading", { level: 1 }).hover();
    await page.clock.runFor(13000);
    await expect(photos.nth(1)).toHaveClass(/opacity-100/);
  });
});

test.describe("menu bar", () => {
  test("hides while scrolling down and comes back when scrolling up", async ({ page }) => {
    await page.goto("/en/");
    const header = page.locator("body > header");
    await expect(header).toHaveAttribute("data-hidden", "false");
    await page.mouse.wheel(0, 1200);
    await expect(header).toHaveAttribute("data-hidden", "true");
    await expect.poll(async () => (await header.boundingBox())!.y).toBeLessThan(-40);
    await page.mouse.wheel(0, -300);
    await expect(header).toHaveAttribute("data-hidden", "false");
    await expect.poll(async () => (await header.boundingBox())!.y).toBe(0);
  });
});

test.describe("scroll fade-ins", () => {
  test("content below the fold fades in when reached, and the first screen never waits", async ({
    page,
  }) => {
    await page.goto("/en/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("section:first-child .reveal")).toHaveCount(0);
    const card = page.locator("#services [data-stagger] > li").first();
    await expect(card).toHaveClass(/reveal/);
    await card.scrollIntoViewIfNeeded();
    await expect(card).toHaveClass(/revealed/);
    await expect(card).toHaveCSS("opacity", "1");
  });

  test("the step bubbles start empty and fill in turn when reached", async ({ page }) => {
    await page.goto("/en/");
    const steps = page.locator("#how .step");
    await expect(steps).toHaveCount(4);
    const fillScale = (i: number) =>
      steps
        .nth(i)
        .locator(".step-bubble")
        .evaluate((el) => getComputedStyle(el, "::before").scale);
    await expect(steps.first()).toHaveClass(/reveal/);
    expect(await fillScale(0)).toBe("0");
    for (const i of [0, 1, 2, 3]) {
      // On phones the steps stack, so each one is reached on its own.
      await steps.nth(i).scrollIntoViewIfNeeded();
      await expect(steps.nth(i)).toHaveClass(/revealed/);
      await expect.poll(() => fillScale(i), { timeout: 4000 }).toBe("none");
    }
  });

  test("the page passes axe once everything has faded in", async ({ page }) => {
    await page.goto("/en/");
    for (let y = 0; y < 12; y++) {
      await page.mouse.wheel(0, 900);
      await page.waitForTimeout(120);
    }
    await page.waitForTimeout(800);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
});

test.describe("form helpers", () => {
  test("a check mark appears after leaving a correct field, and the contact hint thanks you", async ({
    page,
  }) => {
    await page.goto("/en/contact/");
    const name = page.getByLabel("Name");
    await name.fill("Aino");
    await expect(page.getByText("One of these is enough.")).toBeVisible();
    await page.getByLabel("Phone").fill("040 123 4567");
    await expect(page.getByText("Thanks, we can reach you.")).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(page.locator('[data-testid="field-ok"][data-show="true"]')).toHaveCount(2);
  });

  test("the message counts down near its limit", async ({ page }) => {
    await page.goto("/en/contact/");
    await page.getByRole("textbox", { name: "Message" }).fill("x".repeat(1300));
    await expect(page.getByText("200 characters left")).toBeVisible();
  });
});

test("the calculator total eases to its new value", async ({ page }) => {
  await page.goto("/en/price-calculator/");
  const result = page.locator("#calculator").getByRole("region", { name: /estimate/i });
  await expect(result).toContainText("€100.50");
  await page
    .locator("#calculator")
    .getByRole("button", { name: "More: Hours of cleaning" })
    .click();
  await expect(result).toContainText("€117.25"); // 3.5 h × €33.50, once the count settles
});
