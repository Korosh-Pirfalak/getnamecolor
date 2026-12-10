import { test, expect } from "@playwright/test";

test.describe("NameColor functionality", () => {
  test("Generates a valid color for a valid name", async ({ page }) => {
    await page.goto("/");

    await page.locator("#name-input").fill("Korosh");
    await page.locator("#submit-button").click();

    const result = page.locator("#result-container");

    await expect(result).toBeVisible();
    await expect(page.locator("#result-name")).toHaveText("korosh");

    const hex = await result.getAttribute("data-share-color");

    expect(hex).toMatch(/^#[0-9a-fA-F]{6}$/);
    await expect(page.locator("#result-hex")).toHaveText(hex.toUpperCase());
    await expect(page.locator("#name-input")).toHaveValue("");

    await expect(page).toHaveURL(/name=korosh/);
  });

  test("Generates the same color for the same name", async ({ page }) => {
    await page.goto("/");

    const input = page.locator("#name-input");
    const submit = page.locator("#submit-button");
    const result = page.locator("#result-container");

    await input.fill("Korosh");
    await submit.click();

    const firstColor = await result.getAttribute("data-share-color");

    await input.fill("Korosh");
    await submit.click();

    const secondColor = await result.getAttribute("data-share-color");

    expect(secondColor).toBe(firstColor);
  });

  test("Normalizes uppercase letters and extra spaces", async ({ page }) => {
    await page.goto("/");

    await page.locator("#name-input").fill("  KOROSH   PIRFALAK  ");
    await page.locator("#submit-button").click();

    await expect(page.locator("#result-name")).toHaveText("korosh pirfalak");
  });

  test("Rejects an empty name", async ({ page }) => {
    await page.goto("/");

    await page.locator("#submit-button").click();

    await expect(page.locator("#error-container")).toContainText(
      "Name is required",
    );
  });

  test("Rejects a name shorter than 3 characters", async ({ page }) => {
    await page.goto("/");

    await page.locator("#name-input").fill("Ko");
    await page.locator("#submit-button").click();

    await expect(page.locator("#error-container")).toContainText(
      "Name is too short",
    );
  });

  test("Rejects invalid characters", async ({ page }) => {
    await page.goto("/");

    await page.locator("#name-input").fill("Korosh123");
    await page.locator("#submit-button").click();

    await expect(page.locator("#error-container")).toContainText(
      "Invalid characters",
    );
  });

  test("Loads a valid name from URL", async ({ page }) => {
    await page.goto("/?name=Korosh");

    await expect(page.locator("#result-container")).toBeVisible();
    await expect(page.locator("#result-name")).toHaveText("korosh");

    const hex = await page
      .locator("#result-container")
      .getAttribute("data-share-color");

    expect(hex).toMatch(/^#[0-9a-fA-F]{6}$/);
  });

  test("Rejects an invalid name from URL", async ({ page }) => {
    await page.goto("/?name=Korosh123");

    await expect(page.locator("#error-container")).toContainText(
      "Invalid name in link",
    );

    await expect(page.locator("#result-container")).toBeHidden();
  });
});
