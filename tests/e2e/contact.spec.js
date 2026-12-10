import { test, expect } from "@playwright/test";

test.describe("Contact page", () => {
  test("Displays the contact page correctly", async ({ page }) => {
    await page.goto("/pages/contact.html");

    await expect(page).toHaveTitle(/Contact NameColor/);
    await expect(
      page.getByRole("heading", { name: "Let's talk." }),
    ).toBeVisible();

    await expect(
      page.getByRole("heading", {
        name: "We'd love to hear from you.",
      }),
    ).toBeVisible();
  });

  test("Contains the correct email link", async ({ page }) => {
    await page.goto("/pages/contact.html");

    const emailLink = page.getByRole("link", {
      name: "Email NameColor",
    });

    await expect(emailLink).toHaveAttribute(
      "href",
      "mailto:koroshpirfalak1386@gmail.com",
    );
  });

  test("Contains the correct GitHub links", async ({ page }) => {
    await page.goto("/pages/contact.html");

    await expect(
      page.getByRole("link", { name: "View repository" }),
    ).toHaveAttribute(
      "href",
      "https://github.com/Korosh-Pirfalak/getnamecolor",
    );

    await expect(
      page.getByRole("link", { name: "Open an issue" }),
    ).toHaveAttribute(
      "href",
      "https://github.com/Korosh-Pirfalak/getnamecolor/issues",
    );
  });
});
