import { test, expect } from "@playwright/test";

test.describe("Share image download", () => {
  test("Downloads the generated share image with the correct filename", async ({
    page,
  }) => {
    await page.goto("/");

    await page.locator("#name-input").fill("Korosh");
    await page.locator("#submit-button").click();

    await page.locator("#share-color").click();

    const downloadButton = page.locator("#modal-download-image");

    await expect(downloadButton).toBeEnabled();

    const downloadPromise = page.waitForEvent("download");

    await downloadButton.click();

    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBe("namecolor-korosh.png");
    expect(await download.failure()).toBeNull();
  });
});
