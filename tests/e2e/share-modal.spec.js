import { test, expect } from "@playwright/test";

test.describe("Share modal functionality", () => {
  test("Opens the share modal and generates image preview", async ({
    page,
  }) => {
    await page.goto("/");

    await page.locator("#name-input").fill("Korosh");
    await page.locator("#submit-button").click();

    await expect(page.locator("#result-container")).toBeVisible();

    await page.locator("#share-color").click();

    const modal = page.locator("#share-modal");
    const preview = page.locator("#share-image-preview");
    const downloadButton = page.locator("#modal-download-image");

    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute("open", "");

    await expect(preview).toBeVisible();
    await expect(preview).toHaveJSProperty("complete", true);

    await expect
      .poll(() => preview.evaluate((image) => image.naturalWidth))
      .toBeGreaterThan(0);

    await expect(downloadButton).toBeEnabled();
  });

  test("Closes the modal and clears image preview", async ({ page }) => {
    await page.goto("/");

    await page.locator("#name-input").fill("Korosh");
    await page.locator("#submit-button").click();

    await page.locator("#share-color").click();

    const modal = page.locator("#share-modal");
    const preview = page.locator("#share-image-preview");
    const downloadButton = page.locator("#modal-download-image");

    await expect(preview).toBeVisible();
    await expect(downloadButton).toBeEnabled();

    await page.locator("#close-share-modal").click();

    await expect(modal).not.toBeVisible();
    await expect(preview).toBeHidden();
    await expect(preview).not.toHaveAttribute("src", /.+/);
    await expect(downloadButton).toBeDisabled();
  });
});
