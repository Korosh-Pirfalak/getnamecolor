import { test, expect } from "@playwright/test";

test("copies the correct address for each wallet", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);

  await page.goto("/pages/contact.html");

  const walletCards = page.locator("[data-wallet-card]");

  await expect(walletCards).toHaveCount(4);

  for (let i = 0; i < (await walletCards.count()); i++) {
    const card = walletCards.nth(i);

    const address = (
      await card.locator("[data-wallet-address]").innerText()
    ).trim();

    await card.locator("[data-copy-button]").click();

    await expect(card.locator("[data-copy-label]")).toHaveText("Copied!");

    await expect(card.locator("[data-copy-status]")).toHaveText(
      "Wallet address copied to clipboard.",
    );

    await expect
      .poll(() => page.evaluate(() => navigator.clipboard.readText()))
      .toBe(address);
  }
});

test("shows an error when wallet address copying fails", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);

  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async () => {
          throw new Error("Clipboard unavailable");
        },
      },
    });

    document.execCommand = () => false;
  });

  await page.goto("/pages/contact.html");

  const card = page.locator("[data-wallet-card]").first();

  await card.locator("[data-copy-button]").click();

  await expect(card.locator("[data-copy-label]")).toHaveText("Copy failed");

  await expect(card.locator("[data-copy-status]")).toHaveText(
    "Unable to copy the address. Please select and copy it manually.",
  );
});
