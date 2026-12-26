import { expect, test, type Page } from "@playwright/test";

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
  "/fi/tietosuojaseloste/",
  "/en/privacy/",
];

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
  for (const path of ["/fi/", "/en/services/", "/en/contact/", "/en/faq/", "/en/privacy/"]) {
    await page.goto(path);
    const small = await page.evaluate(() =>
      [
        ...document.querySelectorAll<HTMLElement>(
          "a, button, summary, [role='tab'], label:has(input)",
        ),
      ]
        .filter((el) => el.offsetParent !== null && !el.closest(".sr-only"))
        // The links inside a closed menu aren't shown (Chrome may still report a layout box).
        .filter((el) => !el.closest("details:not([open]) > :not(summary)"))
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
  await expect(page).toHaveURL(/\/en\/\?.*#quote$/);
  // The form picks up the calculator's choices once the page has loaded.
  const quote = page.locator("#quote");
  await expect(quote.getByLabel("Message")).toHaveValue(/From the price calculator/);

  await quote.getByLabel("Name").focus();
  await page.keyboard.type("Testi Asiakas");
  await page.keyboard.press("Tab");
  await expect(quote.getByLabel("Phone")).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.type("testi@example.com");
  await page.keyboard.press("Tab");
  await expect(quote.getByLabel("Message")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(quote.getByRole("button", { name: "Send" })).toBeFocused();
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
  await expect(page.locator("footer a[href^='tel:']")).toBeVisible();
  await expect(page.locator("noscript").first()).toBeAttached();
  await page.goto("/fi/palvelut/");
  await expect(page.locator("#pricing tbody tr")).toHaveCount(3);
  await context.close();
});

test("both languages have the same sections, and every after-credit price has the €150 note", async ({
  page,
}) => {
  const pairs = [
    ["/fi/", "/en/"],
    ["/fi/palvelut/", "/en/services/"],
    ["/fi/hintalaskuri/", "/en/price-calculator/"],
    ["/fi/meista/", "/en/about/"],
    ["/fi/usein-kysyttya/", "/en/faq/"],
    ["/fi/yhteystiedot/", "/en/contact/"],
  ];
  for (const pair of pairs) {
    const sections: string[][] = [];
    for (const path of pair) {
      await page.goto(path);
      sections.push(
        await page.locator("main > section[id]").evaluateAll((els) => els.map((e) => e.id)),
      );
      const text = await page.locator("main").innerText();
      expect(text).not.toMatch(/kustannusarvio/i);
      // Pages that show an after-credit price also say the €150 own share applies.
      if (/(vähennyksen jälkeen|after the (household )?(tax )?credit)/i.test(text)) {
        expect(text, path).toMatch(/150/);
      }
    }
    expect(sections[0], pair.join(" vs ")).toEqual(sections[1]);
  }
});

test("the phone menu opens without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 800 },
  });
  const page = await context.newPage();
  await page.goto("/fi/");
  const menu = page.getByRole("navigation", { name: "Päävalikko" }).filter({ visible: true });
  await expect(menu).toHaveCount(0);
  await page.locator("summary", { hasText: "Valikko" }).click();
  await expect(menu.getByRole("link")).toHaveCount(6);
  await context.close();
});

test.describe("unconfirmed client details", () => {
  for (const path of PAGES) {
    test(`${path} shows no placeholders`, async ({ page }) => {
      await page.goto(path);
      // Missing details are left out, never shown as a lilac [placeholder].
      await expect(page.locator(".bg-placeholder")).toHaveCount(0);
      await expect(page.locator("body")).not.toContainText("0000000-0");
    });
  }

  test("the header and footer show the logo", async ({ page }) => {
    await page.goto("/en/");
    await expect(
      page.getByRole("banner").getByRole("img", { name: "Luna cleaning service" }),
    ).toBeVisible();
    await expect(
      page.getByRole("contentinfo").getByRole("img", { name: "Luna cleaning service" }),
    ).toBeVisible();
  });
});

test("on small phones the logo keeps its shape and the quick-contact bar fits", async ({
  browser,
}) => {
  for (const width of [320, 360, 390]) {
    const context = await browser.newContext({ viewport: { width, height: 700 }, isMobile: true });
    const page = await context.newPage();
    await page.goto("/fi/");
    const logo = await page.getByRole("banner").getByRole("img").boundingBox();
    // The logo file is 320 × 102: its shown width must follow its height.
    expect(logo!.width / logo!.height).toBeGreaterThan(3);
    const bar = page.getByRole("navigation", { name: "Pikayhteydet" });
    for (const link of await bar.getByRole("link").all()) {
      const box = (await link.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }
    await expect(bar.getByRole("link", { name: "Tarjouspyyntö" })).toBeVisible();
    await context.close();
  }
});

test("the header call button says 'call us now' and stays inside the menu bar", async ({
  browser,
}) => {
  for (const [path, label] of [
    ["/fi/", "Soita nyt"],
    ["/en/", "Call us now"],
  ]) {
    for (const width of [768, 1024, 1280, 1440]) {
      const context = await browser.newContext({ viewport: { width, height: 700 } });
      const page = await context.newPage();
      await page.goto(path);
      const button = page.getByRole("banner").getByRole("link", { name: new RegExp(label) });
      await expect(button).toHaveAttribute("href", /^tel:/);
      const pill = (await page.getByRole("banner").locator("div").first().boundingBox())!;
      const box = (await button.boundingBox())!;
      // Inside the bar's own 8 px right padding, with room for font differences.
      expect(box.x + box.width).toBeLessThanOrEqual(pill.x + pill.width - 6);
      expect(box.height).toBeLessThan(60); // one line
      await context.close();
    }
  }
});

test("the 'What's included' boxes share the same edges", async ({ page }) => {
  await page.goto("/en/services/");
  for (const id of ["regular", "moving", "windows"]) {
    const section = page.locator(`section#${id}`);
    const boxes = section.locator(".rounded-card.ring-1");
    const count = await boxes.count();
    expect(count).toBeGreaterThan(1);
    const first = (await boxes.first().boundingBox())!;
    for (let i = 1; i < count; i++) {
      const box = (await boxes.nth(i).boundingBox())!;
      expect(Math.abs(box.x - first.x)).toBeLessThan(1);
      expect(Math.abs(box.width - first.width)).toBeLessThan(1);
    }
  }
});

test("the price table keeps its words apart and fits a phone", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 800 } });
  const page = await context.newPage();
  await page.goto("/en/services/");
  const table = page.getByRole("table");
  await expect(table.getByRole("link", { name: "Move-in and move-out cleaning" })).toBeVisible();
  const scroller = table.locator("xpath=..");
  const fits = await scroller.evaluate((el) => el.scrollWidth <= el.clientWidth);
  expect(fits).toBe(true);
  await context.close();
});

test("the two buttons under each service are the same width when stacked", async ({ browser }) => {
  for (const [path, width] of [
    ["/en/services/", 1024],
    ["/en/services/", 390],
    ["/fi/palvelut/", 768],
  ] as const) {
    const context = await browser.newContext({ viewport: { width, height: 800 } });
    const page = await context.newPage();
    await page.goto(path);
    for (const id of ["regular", "moving", "windows"]) {
      const links = page.locator(`section#${id} h2 ~ div a`);
      const [a, b] = [(await links.nth(0).boundingBox())!, (await links.nth(1).boundingBox())!];
      if (Math.abs(a.y - b.y) > 1) expect(Math.abs(a.width - b.width)).toBeLessThan(1);
    }
    await context.close();
  }
});
