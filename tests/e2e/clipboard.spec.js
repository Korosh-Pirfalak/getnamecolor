import { test, expect } from "@playwright/test";

test.describe("Clipboard functionality", () => {
  test("Copies HEX, RGB and HSL color values correctly", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);

    await page.goto("/");

    await page.locator("#name-input").fill("Korosh");
    await page.locator("#submit-button").click();

    const result = page.locator("#result-container");

    await expect(result).toBeVisible();

    const copyTargets = [
      "#copy-color",
      '[data-copy-format="hex"]',
      '[data-copy-format="rgb"]',
      '[data-copy-format="hsl"]',
    ];

    for (const selector of copyTargets) {
      const target = page.locator(selector);
      const expectedValue = await target.getAttribute("data-copy-value");

      expect(expectedValue).toBeTruthy();

      await target.click();

      await expect
        .poll(() => page.evaluate(() => navigator.clipboard.readText()))
        .toBe(expectedValue);
    }
  });
});
