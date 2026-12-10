import { test, expect } from "@playwright/test";

const pages = [
  "/",
  "/pages/about.html",
  "/pages/how-it-works.html",
  "/pages/privacy-policy.html",
  "/pages/contact.html",
];

for (const path of pages) {
  test(`Page loads cleanly: ${path}`, async ({ page }) => {
    const errors = [];
    const failedRequests = [];

    page.on("pageerror", (error) => {
      errors.push(`JavaScript: ${error.message}`);
    });

    page.on("console", (message) => {
      if (message.type() === "error") {
        errors.push(`Console: ${message.text()}`);
      }
    });

    page.on("requestfailed", (request) => {
      failedRequests.push(
        `${request.method()} ${request.url()} - ${request.failure()?.errorText}`,
      );
    });

    const response = await page.goto(path);

    expect(response).not.toBeNull();
    expect(response.status()).toBe(200);

    await expect(page).toHaveTitle(/\S+/);

    expect(errors).toEqual([]);
    expect(failedRequests).toEqual([]);
  });
}
