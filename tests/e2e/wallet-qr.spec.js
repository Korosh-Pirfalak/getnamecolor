import { test, expect } from "@playwright/test";

test("generates QR codes for all wallet addresses", async ({ page }) => {
  await page.goto("/pages/contact.html");

  const walletCards = page.locator("[data-wallet-card]");

  await expect(walletCards).toHaveCount(4);

  for (const card of await walletCards.all()) {
    const address = card.locator("[data-wallet-address]");
    const canvas = card.locator("[data-qr-code]");

    await expect(address).not.toBeEmpty();
    await expect(canvas).toBeVisible();

    const dimensions = await canvas.evaluate((element) => ({
      width: element.width,
      height: element.height,
    }));

    expect(dimensions).toEqual({
      width: 192,
      height: 192,
    });

    const hasDrawing = await canvas.evaluate((element) => {
      const context = element.getContext("2d");
      const pixels = context.getImageData(
        0,
        0,
        element.width,
        element.height,
      ).data;

      return pixels.some((value) => value !== 0);
    });

    expect(hasDrawing).toBe(true);
  }
});
