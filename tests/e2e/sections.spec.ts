import { expect, test } from "@playwright/test";

test.describe("home page sections", () => {
  test("shows every section in the planned order", async ({ page }) => {
    await page.goto("/en/");
    const ids = await page
      .locator("main > section[id]")
      .evaluateAll((els) => els.map((el) => el.id));
    expect(ids).toEqual([
      "calculator",
      "trust",
      "services",
      "included",
      "pricing",
      "how",
      "tax-credit",
      "about",
      "promise",
      "quote",
      "faq",
    ]);
  });

  test("what's included tabs work with a mouse and the keyboard", async ({ page }) => {
    await page.goto("/en/");
    const tabs = page.getByRole("tablist").getByRole("tab");
    await expect(tabs).toHaveCount(3);
    await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#included-regular")).toBeVisible();

    await tabs.nth(1).click();
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#included-moving")).toBeVisible();
    await expect(page.locator("#included-regular")).toBeHidden();

    await page.keyboard.press("ArrowRight");
    await expect(tabs.nth(2)).toBeFocused();
    await expect(tabs.nth(2)).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowRight");
    await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("End");
    await expect(tabs.nth(2)).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Home");
    await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "true");
  });

  test("a link to a service opens its tab", async ({ page }) => {
    await page.goto("/en/#included-windows");
    await expect(page.getByRole("tab", { selected: true })).toHaveAttribute(
      "aria-controls",
      "included-windows",
    );
    await expect(page.locator("#included-windows")).toBeVisible();
  });

  test("room accordions open and close, first one open", async ({ page }) => {
    await page.goto("/fi/");
    const rooms = page.locator("#included-regular details");
    await expect(rooms.first()).toHaveAttribute("open", "");
    const second = rooms.nth(1);
    await expect(second).not.toHaveAttribute("open", "");
    await second.locator("summary").click();
    await expect(second).toHaveAttribute("open", "");
  });

  test("the pricing table lists all three services", async ({ page }) => {
    await page.goto("/fi/");
    const rows = page.locator("#pricing tbody tr");
    await expect(rows).toHaveCount(3);
    await expect(rows.first()).toContainText("33,50");
  });

  test("image slots say which photo they need", async ({ page }) => {
    await page.goto("/en/");
    const slots = page.locator('[role="img"][aria-label^="Photo"]');
    expect(await slots.count()).toBeGreaterThanOrEqual(4);
  });

  test("FAQ answers open", async ({ page }) => {
    await page.goto("/en/");
    const first = page.locator("#faq details").first();
    await first.locator("summary").click();
    await expect(first.locator("p")).toBeVisible();
  });

  test("never says kustannusarvio", async ({ page }) => {
    await page.goto("/fi/");
    await expect(page.locator("body")).not.toContainText(/kustannusarvio/i);
  });
});
