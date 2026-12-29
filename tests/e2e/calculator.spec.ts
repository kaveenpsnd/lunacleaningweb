import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const calc = (page: Page) => page.locator("#calculator");
const result = (page: Page) => calc(page).getByRole("region", { name: /estimate|hinta-arvio/i });

test.describe("price calculator", () => {
  test("shows a default estimate labelled as preliminary", async ({ page }) => {
    await page.goto("/fi/");
    await expect(result(page)).toContainText("100,50"); // kaksio: 3 h × 33,50 €
    await expect(result(page)).toContainText("Arvio – vahvistamme lopullisen hinnan");
    await expect(result(page)).not.toContainText(/kustannusarvio/i);
    await expect(result(page)).toContainText("voivat muuttua kodin likaisuuden mukaan");
  });

  test("updates with home type, hours and add-ons", async ({ page }) => {
    await page.goto("/en/");
    await calc(page).getByText("Three-room apartment", { exact: true }).click();
    await expect(calc(page)).toContainText("Usually 3–5 h");
    await expect(result(page)).toContainText("€134.00"); // 4 h × €33.50
    await calc(page).getByRole("button", { name: "More: Hours of cleaning" }).click();
    await expect(calc(page).locator("output")).toHaveText("4.5 h");
    await expect(result(page)).toContainText("€150.75");
    await calc(page).getByRole("button", { name: "Use the suggestion" }).click();
    await calc(page).getByLabel("Oven").check();
    await expect(result(page)).toContainText("€167.50");
  });

  test("a studio starts at the 2 hour minimum", async ({ page }) => {
    await page.goto("/en/");
    await calc(page).getByText("Studio", { exact: true }).click();
    await expect(calc(page)).toContainText("Usually 1–3 h");
    await expect(calc(page).locator("output")).toHaveText("2 h");
    await expect(
      calc(page).getByRole("button", { name: "Less: Hours of cleaning" }),
    ).toBeDisabled();
  });

  test("keeps the size and hours within limits", async ({ page }) => {
    await page.goto("/en/");
    await calc(page).getByText("Move-in and move-out cleaning", { exact: true }).click();
    const size = calc(page).getByRole("spinbutton", { name: "Size of the home" });
    await size.fill("5");
    await expect(calc(page)).toContainText("Enter a whole number from 15 to 200.");
    await expect(size).toHaveAttribute("aria-invalid", "true");
    await size.blur();
    await expect(size).toHaveValue("15");
    await expect(calc(page).locator("output")).toHaveText("2 h"); // the smallest moving band
  });

  test("one-off small jobs say they may give no tax credit", async ({ page }) => {
    await page.goto("/en/");
    await calc(page).getByText("One-off", { exact: true }).click();
    await expect(result(page)).toContainText("under the €150 yearly own share");
    await calc(page).getByText("Every 2 weeks", { exact: true }).click();
    await expect(result(page)).toContainText("per visit after the household tax credit");
  });

  test("moving cleaning has no frequency and counts windows", async ({ page }) => {
    await page.goto("/en/");
    await calc(page).getByText("Move-in and move-out cleaning", { exact: true }).click();
    await expect(calc(page).getByText("How often?")).toHaveCount(0);
    await expect(calc(page).getByLabel("Fridge")).toHaveCount(0);
    await calc(page).getByRole("button", { name: "More: Number of windows to clean" }).click();
    await calc(page).getByRole("button", { name: "More: Number of windows to clean" }).click();
    await expect(result(page)).toContainText("Window cleaning");
    await expect(result(page)).toContainText("€239.25"); // (5 h + 30 min) × €43.50
    await expect(result(page)).toContainText("may change depending on how dirty the home is");
  });

  test("a Services page button opens the calculator page with that service", async ({ page }) => {
    await page.goto("/en/services/");
    await page
      .locator("#windows")
      .getByRole("link", { name: "Calculate the price for this service" })
      .click();
    await expect(page).toHaveURL(/\/en\/price-calculator\/\?service=windows#calculator$/);
    await expect(calc(page).getByLabel("Window cleaning", { exact: true })).toBeChecked();
    await expect(
      calc(page).getByRole("spinbutton", { name: "Number of windows", exact: true }),
    ).toHaveValue("10");
  });

  test("the quote button opens the Contact page and carries only IDs and numbers", async ({
    page,
  }) => {
    await page.goto("/en/price-calculator/");
    await calc(page).getByLabel("Sauna").check();
    await calc(page).getByRole("link", { name: "Request a quote with this estimate" }).click();
    await expect(page).toHaveURL(
      /\/en\/contact\/\?service=regular&size=2&freq=biweekly&addons=sauna#quote$/,
    );
    await expect(page.locator("#quote form").getByLabel("Message")).toHaveValue(
      /^From the price calculator: Regular home cleaning, two-room apartment/,
    );
  });

  test("has no accessibility violations with options open", async ({ page }) => {
    await page.goto("/en/price-calculator/?service=moving&size=45&addons=oven,windows:3");
    const results = await new AxeBuilder({ page })
      .include("#calculator")
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
});
