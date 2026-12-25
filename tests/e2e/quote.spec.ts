import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const form = (page: Page) => page.locator("#quote form");

async function fillContact(page: Page) {
  await form(page).getByLabel("Name").fill("Testi Asiakas");
  await form(page).getByLabel("Phone").fill("040 123 4567");
  await form(page).getByLabel("Email").fill("testi@example.com");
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
  test("is at the end of Home and at the top of Contact", async ({ page }) => {
    await page.goto("/en/");
    const ids = await page.locator("main > section[id]").evaluateAll((els) => els.map((e) => e.id));
    expect(ids.at(-1)).toBe("quote");
    await page.goto("/en/contact/");
    await expect(page.locator("main > section[id]").first()).toHaveAttribute("id", "quote");
    await expect(form(page).locator("input:not([tabindex='-1']), textarea")).toHaveCount(4);
  });

  test("the calculator fills in the message, without personal data in the address", async ({
    page,
  }) => {
    const sent = await mockWeb3Forms(page, 200, { success: true });
    await page.goto("/en/");
    await page
      .locator("#calculator")
      .getByText("Move-in and move-out cleaning", { exact: true })
      .click();
    await page
      .locator("#calculator")
      .getByRole("link", { name: "Request a quote with this estimate" })
      .click();
    // On Home the form is further down the same page.
    await expect(page).toHaveURL(/\/en\/\?service=moving&size=60&freq=oneoff#quote$/);
    await expect(form(page).getByLabel("Message")).toHaveValue(
      /^From the price calculator: Move-in and move-out cleaning, 60 m², 6 h\. Estimate €261\.00 per visit/,
    );

    await fillContact(page);
    await form(page).getByRole("button", { name: "Send" }).click();
    await expect(
      page.getByRole("heading", { name: "Thank you, your request is on its way" }),
    ).toBeVisible();
    expect(page.url()).not.toMatch(/example\.com|Testi|040/);
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({
      access_key: "test-key",
      name: "Testi Asiakas",
      email: "testi@example.com",
      Puhelin: "040 123 4567",
      Palvelu: "Muuttosiivous",
      Koko: "60 m²",
      Kieli: "englanti",
    });
    expect(sent[0]["Arvio (laskuri)"]).toContain("261,00");
    expect(sent[0].Viesti).toContain("From the price calculator");
  });

  test("a Services page button names the service in the message", async ({ page }) => {
    await page.goto("/en/services/");
    await page.locator("#windows").getByRole("link", { name: "Request a quote" }).click();
    await expect(page).toHaveURL(/\/en\/contact\/\?service=windows#quote$/);
    await expect(form(page).getByLabel("Message")).toHaveValue(
      "I'm interested in: window cleaning",
    );
  });

  test("errors are listed in a focused summary and next to the fields", async ({ page }) => {
    await page.goto("/en/contact/");
    await form(page).getByRole("button", { name: "Send" }).click();
    const summary = form(page).getByRole("alert");
    await expect(summary).toBeFocused();
    await expect(summary).toContainText("Enter your name.");
    await expect(summary).toContainText("Give a phone number or an email so we can reply.");
    await expect(form(page).getByLabel("Phone")).toHaveAttribute("aria-invalid", "true");

    // Either way of replying is enough.
    await form(page).getByLabel("Name").fill("Testi Asiakas");
    await form(page).getByLabel("Email").fill("nope");
    await form(page).getByRole("button", { name: "Send" }).click();
    await expect(form(page).getByRole("alert")).toContainText("Check the email address");
    await form(page).getByLabel("Email").fill("testi@example.com");
    await expect(form(page).getByLabel("Phone")).toHaveAttribute("aria-invalid", "false");
  });

  test("without a Web3Forms key it points to phone and email", async ({ page }) => {
    await page.goto("/en/contact/");
    await fillContact(page);
    await form(page).getByRole("button", { name: "Send" }).click();
    await expect(form(page).getByRole("alert")).toContainText("aren't switched on yet");
    await expect(form(page).getByRole("alert").getByRole("link")).toHaveCount(2);
  });

  test("a failed send keeps the details and offers a retry", async ({ page }) => {
    await mockWeb3Forms(page, 400, { success: false });
    await page.goto("/fi/yhteystiedot/");
    await form(page).getByLabel("Nimi").fill("Testi Asiakas");
    await form(page).getByLabel("Sähköposti").fill("testi@example.com");
    await form(page).getByRole("button", { name: "Lähetä" }).click();
    await expect(form(page).getByRole("alert")).toContainText("Lähetys epäonnistui");
    await expect(form(page).getByLabel("Nimi")).toHaveValue("Testi Asiakas");
    await expect(form(page).getByRole("button", { name: "Yritä uudelleen" })).toBeVisible();
  });

  test("the hidden spam trap sends nothing", async ({ page }) => {
    const sent = await mockWeb3Forms(page, 200, { success: true });
    await page.goto("/en/contact/");
    await fillContact(page);
    await page
      .locator('#quote input[autocomplete="off"]')
      .fill("http://spam.example", { force: true });
    await form(page).getByRole("button", { name: "Send" }).click();
    await expect(
      page.getByRole("heading", { name: "Thank you, your request is on its way" }),
    ).toBeVisible();
    expect(sent).toHaveLength(0);
  });

  for (const path of ["/fi/yhteystiedot/", "/en/contact/", "/en/"]) {
    test(`has no accessibility violations with errors showing (${path})`, async ({ page }) => {
      await page.goto(path);
      await form(page).locator('button[type="submit"]').click();
      await expect(form(page).getByRole("alert")).toBeVisible();
      const results = await new AxeBuilder({ page }).include("#quote").withTags(WCAG).analyze();
      expect(results.violations).toEqual([]);
    });
  }
});
