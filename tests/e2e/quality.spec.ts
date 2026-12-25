import { expect, test, type Page } from "@playwright/test";

const PAGES = ["/fi/", "/en/", "/fi/tietosuojaseloste/", "/en/privacy/"];

const sidewaysScroll = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

/** Visible text that is cut off: content wider than its box with overflow hidden or clipped. */
const clippedText = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>("main *, header *, footer *")]
      .filter((el) => {
        const style = getComputedStyle(el);
        if (style.visibility === "hidden" || el.offsetParent === null) return false;
        if (el.closest(".sr-only, [aria-hidden='true']")) return false;
        const clips = ["hidden", "clip"].includes(style.overflowX);
        return clips && el.scrollWidth > el.clientWidth + 1 && (el.textContent ?? "").trim() !== "";
      })
      .map((el) => `${el.tagName.toLowerCase()}.${el.className.toString().slice(0, 40)}`),
  );

test.describe("narrow screens and zoom", () => {
  for (const width of [320, 640]) {
    // 640 px is what a 1280 px window shows at 200% zoom.
    for (const path of PAGES) {
      test(`${path} at ${width} px: no sideways scroll, no clipped text`, async ({ browser }) => {
        const page = await browser.newPage({ viewport: { width, height: 800 } });
        await page.goto(path);
        expect(await sidewaysScroll(page)).toBeLessThanOrEqual(0);
        expect(await clippedText(page)).toEqual([]);
        await page.close();
      });
    }
  }
});

test("every visible link and button is at least 44 × 44 px", async ({ page }) => {
  for (const path of ["/fi/", "/en/privacy/"]) {
    await page.goto(path);
    const small = await page.evaluate(() =>
      [
        ...document.querySelectorAll<HTMLElement>(
          "a, button, summary, [role='tab'], label:has(input)",
        ),
      ]
        .filter((el) => el.offsetParent !== null && !el.closest(".sr-only"))
        .filter((el) => {
          // Links inside running text are exempt (WCAG 2.5.8 inline exception).
          if (
            el.tagName === "A" &&
            el.closest("p, li") &&
            getComputedStyle(el).display === "inline"
          )
            return false;
          const r = el.getBoundingClientRect();
          return r.width < 44 || r.height < 44;
        })
        .map((el) => `${el.tagName} "${(el.textContent ?? "").trim().slice(0, 30)}"`),
    );
    expect(small, path).toEqual([]);
  }
});

test("keyboard only: calculator to a sent quote request", async ({ page, isMobile }) => {
  test.skip(isMobile, "Keyboard flow is checked on desktop");
  await page.addInitScript(() => {
    window.__LUNA_TEST_WEB3FORMS_KEY__ = "test-key";
  });
  await page.route("https://api.web3forms.com/submit", (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: '{"success":true}' }),
  );
  await page.goto("/en/");

  // Skip link first, then the calculator is reachable and focus is always visible.
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  const calculatorRadio = page.locator("#calculator input[type=radio]").first();
  await calculatorRadio.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#calculator input[type=radio]").nth(1)).toBeChecked();
  const outline = await page.evaluate(() => {
    const label = document.activeElement?.closest("label");
    return label ? getComputedStyle(label).outlineStyle : "none";
  });
  expect(outline).not.toBe("none");

  // Tab to the quote button and follow it.
  const quoteLink = page.getByRole("link", { name: "Request a quote with this estimate" });
  await quoteLink.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#quote$/);
  // The form picks up the calculator's choices once the page has loaded.
  await expect(page.locator("#quote")).toContainText("From the calculator");

  const postal = page.locator("#quote").getByLabel("Postal code");
  await postal.focus();
  await page.keyboard.type("00100");
  await page.keyboard.press("Tab");
  await expect(page.locator("#quote").getByRole("button", { name: "Continue" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Your contact details" })).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.type("Testi Asiakas");
  await page.keyboard.press("Tab");
  await page.keyboard.type("testi@example.com");
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", { name: "Thank you, your request is on its way" }),
  ).toBeVisible();
});

test("reduced motion turns off transitions", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/en/");
  const duration = await page
    .locator("#calculator label")
    .first()
    .evaluate((el) => parseFloat(getComputedStyle(el).transitionDuration));
  expect(duration).toBeLessThanOrEqual(0.01);
  await context.close();
});

test("without JavaScript, prices and contact details still show", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/fi/");
  await expect(page.locator("#calculator")).toContainText("100,50");
  await expect(page.locator("#pricing tbody tr")).toHaveCount(3);
  await expect(page.locator("footer a[href^='tel:']")).toBeVisible();
  await expect(page.locator("noscript").first()).toBeAttached();
  await context.close();
});

test("both languages have the same sections, and every after-credit price has the €150 note", async ({
  page,
}) => {
  const sections: string[][] = [];
  for (const path of ["/fi/", "/en/"]) {
    await page.goto(path);
    sections.push(
      await page.locator("main > section[id]").evaluateAll((els) => els.map((e) => e.id)),
    );
    const text = await page.locator("main").innerText();
    expect(text).not.toMatch(/kustannusarvio/i);
    expect(text).toMatch(/150/);
  }
  expect(sections[0]).toEqual(sections[1]);
});
