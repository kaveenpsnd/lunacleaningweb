import { expect, test } from "@playwright/test";

test.describe("page contents", () => {
  test("Home is a short tour in the planned order", async ({ page }) => {
    await page.goto("/en/");
    const ids = await page
      .locator("main > section[id]")
      .evaluateAll((els) => els.map((el) => el.id));
    expect(ids).toEqual(["calculator", "trust", "services", "how", "about", "quote"]);
  });

  const pages = [
    ["/en/services/", "Services and prices", ["regular", "moving", "windows", "pricing"]],
    ["/en/price-calculator/", "Price calculator", ["calculator", "tax-credit", "price-faq"]],
    ["/en/about/", "About us", ["team", "promise"]],
    ["/en/faq/", "Frequently asked questions", ["faq"]],
    ["/en/contact/", "Contact and quote request", ["quote", "contact"]],
  ] as const;

  for (const [path, title, ids] of pages) {
    test(`${path} has one h1 and its own sections`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toHaveText(title);
      const found = await page
        .locator("main > section[id]")
        .evaluateAll((els) => els.map((el) => el.id));
      expect(found).toEqual(ids);
    });
  }

  test("each service has its own checklist; the first room is open", async ({ page }) => {
    await page.goto("/fi/palvelut/");
    for (const service of ["regular", "moving", "windows"]) {
      await expect(page.locator(`#${service} details`).first()).toHaveAttribute("open", "");
    }
    const second = page.locator("#regular details").nth(1);
    await expect(second).not.toHaveAttribute("open", "");
    await second.locator("summary").click();
    await expect(second).toHaveAttribute("open", "");
  });

  test("Home service cards lead to their section on the Services page", async ({ page }) => {
    await page.goto("/en/");
    await page
      .locator("#services")
      .getByRole("link", { name: /Read more/ })
      .nth(1)
      .click();
    await expect(page).toHaveURL(/\/en\/services\/#moving$/);
  });

  test("the pricing table lists all three services", async ({ page }) => {
    await page.goto("/fi/palvelut/");
    const rows = page.locator("#pricing tbody tr");
    await expect(rows).toHaveCount(3);
    await expect(rows.first()).toContainText("33,50");
  });

  test("photos load with alt text; background photos are decorative", async ({ page }) => {
    for (const [path, selector, count] of [
      ["/en/", "#services img, #about img", 4],
      ["/en/services/", "main section img", 3],
      ["/en/about/", "#team img", 1],
    ] as const) {
      await page.goto(path);
      const photos = page.locator(selector);
      await expect(photos).toHaveCount(count);
      for (const img of await photos.all()) {
        await img.scrollIntoViewIfNeeded();
        await expect(img).toHaveAttribute("alt", /\w{4,}/);
        await expect
          .poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth))
          .toBeGreaterThan(1);
      }
    }
    // Chamika's choice (2026-12-26): no "illustrative" captions anywhere.
    await expect(page.locator("figcaption")).toHaveCount(0);
    await expect(page.locator("footer")).not.toContainText("illustrative");
    // The photos behind the hero and page headings carry no text of their own.
    for (const path of ["/en/", "/en/contact/"]) {
      await page.goto(path);
      await expect(page.locator("main img").first()).toHaveAttribute("alt", "");
    }
  });

  test("price questions live on the calculator page, practical ones on the FAQ page", async ({
    page,
  }) => {
    await page.goto("/en/faq/");
    const first = page.locator("#faq details").first();
    await first.locator("summary").click();
    await expect(first.locator("p")).toBeVisible();
    await expect(page.locator("#faq")).not.toContainText("tax credit for the cleaning");
    await page.locator("#faq").getByRole("link", { name: "price calculator page" }).click();
    await expect(page).toHaveURL(/\/en\/price-calculator\/#price-faq$/);
    await expect(page.locator("#price-faq")).toContainText(
      "Can I get the household tax credit for the cleaning?",
    );
  });

  test("never says kustannusarvio", async ({ page }) => {
    for (const path of ["/fi/", "/fi/palvelut/", "/fi/hintalaskuri/", "/fi/usein-kysyttya/"]) {
      await page.goto(path);
      await expect(page.locator("body")).not.toContainText(/kustannusarvio/i);
    }
  });
});

test("hero photos stay still for reduced motion, and the dots still switch them", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/en/");
  const photos = page.getByRole("group", { name: "Photos" });
  const dot = (n: number) => photos.getByRole("button", { name: `Photo ${n} of 4` });
  await expect(dot(1)).toHaveAttribute("aria-current", "true");
  await page.clock.runFor(13000);
  await expect(dot(1)).toHaveAttribute("aria-current", "true");
  await dot(3).click();
  await expect(dot(3)).toHaveAttribute("aria-current", "true");
  const img = page.locator("section[aria-labelledby=hero-title] picture img").nth(2);
  await expect(img).toHaveCSS("opacity", "1");
  await expect(img).toHaveAttribute("alt", "");
});

test("cards fill green on hover where the device can hover", async ({ page, isMobile }) => {
  test.skip(isMobile, "phones have no hover, so their cards stay plain");
  await page.goto("/en/");
  const card = page.locator("#trust li").first();
  await card.hover();
  await expect(card).toHaveCSS("background-color", "rgb(43, 99, 0)");
  await expect(card.locator("h3")).toHaveCSS("color", "rgb(255, 255, 255)");
});
