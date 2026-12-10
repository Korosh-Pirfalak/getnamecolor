import { test, expect } from "@playwright/test";

test.describe("Share fallback functionality", () => {
  test("Downloads the image and copies the share message when Web Share API is unavailable", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);

    await page.addInitScript(() => {
      Object.defineProperty(navigator, "share", {
        configurable: true,
        value: undefined,
      });

      Object.defineProperty(navigator, "canShare", {
        configurable: true,
        value: undefined,
      });
    });

    await page.goto("/");

    await page.locator("#name-input").fill("Korosh");
    await page.locator("#submit-button").click();

    await page.locator("#share-color").click();

    await expect(page.locator("#modal-download-image")).toBeEnabled();

    const downloadPromise = page.waitForEvent("download");

    await page.locator("#share-more").click();

    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBe("namecolor-korosh.png");

    await expect
      .poll(() => page.evaluate(() => navigator.clipboard.readText()))
      .toContain("Your name has a color.");

    const copiedText = await page.evaluate(() =>
      navigator.clipboard.readText(),
    );

    expect(copiedText).toContain("I just discovered mine with NameColor!");
    expect(copiedText).toContain("Find yours");
    expect(copiedText).toContain(page.url());
  });
});
