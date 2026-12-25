import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const form = (page: Page) => page.locator("#quote form");

async function fillStep1(page: Page, postal = "00100") {
  await form(page).getByLabel("Postal code").fill(postal);
  await form(page).getByRole("button", { name: "Continue" }).click();
  await expect(form(page).getByRole("heading", { name: "Your contact details" })).toBeFocused();
}

async function fillStep2(page: Page) {
  await form(page).getByLabel("Name").fill("Testi Asiakas");
  await form(page).getByLabel("Email").fill("testi@example.com");
  await form(page).getByLabel("Phone (optional)").fill("040 123 4567");
}

/** Gives the page a key and a fake Web3Forms, so nothing is really sent. */
async function mockWeb3Forms(page: Page, status: number, body: unknown) {
  const sent: Record<string, string>[] = [];
  await page.addInitScript(() => {
    window.__LUNA_TEST_WEB3FORMS_KEY__ = "test-key";
  });
  await page.route("https://api.web3forms.com/submit", async (route) => {
    sent.push(route.request().postDataJSON() as Record<string, string>);
    await route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body) });
  });
  return sent;
}

test.describe("quote form", () => {
  test("is prefilled from the calculator, without personal data in the address", async ({
    page,
  }) => {
    await page.goto("/en/");
    await page
      .locator("#calculator")
      .getByText("Move-in and move-out cleaning", { exact: true })
      .click();
    await page
      .locator("#calculator")
      .getByRole("link", { name: "Request a quote with this estimate" })
      .click();
    await expect(page).toHaveURL(/\/en\/contact\/\?service=moving&size=60&freq=oneoff#quote$/);
    await expect(form(page).getByLabel("Move-in and move-out cleaning")).toBeChecked();
    await expect(form(page).getByLabel("Size of the home (m²)")).toHaveValue("60");
    await expect(form(page)).toContainText("From the calculator: €261.00");

    const sent = await mockWeb3Forms(page, 200, { success: true });
    await page.reload();
    await fillStep1(page);
    await fillStep2(page);
    await form(page).getByRole("button", { name: "Send quote request" }).click();
    await expect(
      page.getByRole("heading", { name: "Thank you, your request is on its way" }),
    ).toBeVisible();
    await expect(page.locator("#quote")).toContainText(
      "Move-in and move-out cleaning, 60 m², 00100",
    );
    expect(page.url()).not.toMatch(/example\.com|Testi|040/);
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({
      access_key: "test-key",
      name: "Testi Asiakas",
      email: "testi@example.com",
      Postinumero: "00100",
      Kieli: "englanti",
    });
    expect(sent[0]["Arvio (laskuri)"]).toContain("261,00");
  });

  test("regular cleaning asks for the type of home, and each service keeps its own size", async ({
    page,
  }) => {
    await page.goto("/en/contact/");
    const homeType = form(page).getByLabel("Type of home");
    await expect(homeType).toHaveValue("2");
    await homeType.selectOption({ label: "Three-room apartment" });
    await form(page).getByText("Window cleaning", { exact: true }).click();
    await expect(form(page).getByLabel("Number of windows")).toHaveValue("10");
    await form(page).getByText("Regular home cleaning", { exact: true }).click();
    await expect(form(page).getByLabel("Type of home")).toHaveValue("2");
    await fillStep1(page);
    await expect(form(page)).toContainText("Regular home cleaning, Two-room apartment, 00100");
  });

  test("step 1 errors are listed in a focused summary and next to the fields", async ({ page }) => {
    await page.goto("/en/contact/");
    await form(page).getByText("Move-in and move-out cleaning", { exact: true }).click();
    await form(page).getByLabel("Size of the home (m²)").fill("5");
    await form(page).getByLabel("Postal code").fill("123");
    await form(page).getByRole("button", { name: "Continue" }).click();
    const summary = form(page).getByRole("alert");
    await expect(summary).toBeFocused();
    await expect(summary).toContainText("Enter a whole number from 15 to 200.");
    await expect(summary).toContainText("Enter a five-digit postal code.");
    await expect(form(page).getByLabel("Postal code")).toHaveAttribute("aria-invalid", "true");
  });

  test("step 2 checks the contact details and Back keeps the answers", async ({ page }) => {
    await page.goto("/en/contact/");
    await fillStep1(page);
    await form(page).getByLabel("Email").fill("nope");
    await form(page).getByRole("button", { name: "Send quote request" }).click();
    await expect(form(page).getByRole("alert")).toContainText("Enter your name.");
    await expect(form(page).getByRole("alert")).toContainText("Enter a valid email address");
    await form(page).getByRole("button", { name: "Back" }).click();
    await expect(form(page).getByLabel("Postal code")).toHaveValue("00100");
  });

  test("without a Web3Forms key it points to phone and email", async ({ page }) => {
    await page.goto("/en/contact/");
    await fillStep1(page);
    await fillStep2(page);
    await form(page).getByRole("button", { name: "Send quote request" }).click();
    await expect(form(page).getByRole("alert")).toContainText("aren't switched on yet");
    await expect(form(page).getByRole("alert").getByRole("link")).toHaveCount(2);
  });

  test("a failed send keeps the details and offers a retry", async ({ page }) => {
    await mockWeb3Forms(page, 400, { success: false });
    await page.goto("/fi/yhteystiedot/");
    await form(page).getByLabel("Postinumero").fill("00100");
    await form(page).getByRole("button", { name: "Jatka" }).click();
    await form(page).getByLabel("Nimi").fill("Testi Asiakas");
    await form(page).getByLabel("Sähköposti").fill("testi@example.com");
    await form(page).getByRole("button", { name: "Lähetä tarjouspyyntö" }).click();
    await expect(form(page).getByRole("alert")).toContainText("Lähetys epäonnistui");
    await expect(form(page).getByLabel("Nimi")).toHaveValue("Testi Asiakas");
    await expect(form(page).getByRole("button", { name: "Yritä uudelleen" })).toBeVisible();
  });

  test("the hidden spam trap sends nothing", async ({ page }) => {
    const sent = await mockWeb3Forms(page, 200, { success: true });
    await page.goto("/en/contact/");
    await fillStep1(page);
    await fillStep2(page);
    await page
      .locator('#quote input[autocomplete="off"]')
      .fill("http://spam.example", { force: true });
    await form(page).getByRole("button", { name: "Send quote request" }).click();
    await expect(
      page.getByRole("heading", { name: "Thank you, your request is on its way" }),
    ).toBeVisible();
    expect(sent).toHaveLength(0);
  });

  for (const path of ["/fi/yhteystiedot/", "/en/contact/"]) {
    test(`has no accessibility violations on step 2 with errors (${path})`, async ({ page }) => {
      await page.goto(path);
      await form(page).locator('input[autocomplete="postal-code"]').fill("00100");
      await form(page)
        .getByRole("button", { name: /^(Continue|Jatka)$/ })
        .click();
      await form(page).locator('button[type="submit"]').click();
      await expect(form(page).getByRole("alert")).toBeVisible();
      const results = await new AxeBuilder({ page }).include("#quote").withTags(WCAG).analyze();
      expect(results.violations).toEqual([]);
    });
  }

  test("a Services page button preselects its service without a calculator estimate", async ({
    page,
  }) => {
    await page.goto("/en/services/");
    await page.locator("#windows").getByRole("link", { name: "Request a quote" }).click();
    await expect(page).toHaveURL(/\/en\/contact\/\?service=windows#quote$/);
    await expect(form(page).getByLabel("Window cleaning")).toBeChecked();
    await expect(form(page)).not.toContainText("From the calculator");
  });
});
