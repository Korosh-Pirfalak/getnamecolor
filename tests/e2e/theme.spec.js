import { test, expect } from "@playwright/test";

test.describe("Theme functionality", () => {
  test("Switches from dark mode to light mode and persists after reload", async ({
    page,
  }) => {
    await page.goto("/");

    await page.evaluate(() => {
      localStorage.setItem("theme", "dark");
    });

    await page.reload();

    const toggle = page.locator("#theme-toggle");
    const root = page.locator("html");

    await expect(root).toHaveClass(/dark/);
    await expect(toggle).toHaveAttribute("aria-label", "Switch to light mode");

    await toggle.click();

    await expect(root).not.toHaveClass(/dark/);
    await expect(toggle).toHaveAttribute("aria-label", "Switch to dark mode");

    expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe(
      "light",
    );

    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
      "content",
      "#f8f9fc",
    );

    await page.reload();

    await expect(root).not.toHaveClass(/dark/);
  });

  test("Switches from light mode to dark mode and persists after reload", async ({
    page,
  }) => {
    await page.goto("/");

    await page.evaluate(() => {
      localStorage.setItem("theme", "light");
    });

    await page.reload();

    const toggle = page.locator("#theme-toggle");
    const root = page.locator("html");

    await expect(root).not.toHaveClass(/dark/);

    await toggle.click();

    await expect(root).toHaveClass(/dark/);
    await expect(toggle).toHaveAttribute("aria-label", "Switch to light mode");

    expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe(
      "dark",
    );

    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
      "content",
      "#09090b",
    );

    await page.reload();

    await expect(root).toHaveClass(/dark/);
  });
});
