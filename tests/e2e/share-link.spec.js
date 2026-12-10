import { test, expect } from "@playwright/test";

test.describe("Share link functionality", () => {
  test("Copies the current page URL from the share modal", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);

    await page.goto("/");

    await page.locator("#name-input").fill("Korosh");
    await page.locator("#submit-button").click();

    await page.locator("#share-color").click();

    const copyLinkButton = page.locator("#modal-copy-link");

    await expect(copyLinkButton).toBeVisible();

    await copyLinkButton.click();

    await expect
      .poll(() => page.evaluate(() => navigator.clipboard.readText()))
      .toBe(page.url());
  });
});
