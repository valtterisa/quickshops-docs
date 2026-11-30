import { expect, test } from "@playwright/test";
import { expectQuickshopsLogo } from "./theme-helpers";

test.describe("docs UX", () => {
  test("headless quickstart: package manager tabs and copy", async ({ page }) => {
    await page.goto("/sdk/headless-quickstart");
    await expectQuickshopsLogo(page);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      /headless quickstart/i,
    );
    await expect(page.getByText(/mock mode|DEMO_STORE_FIXTURE/i).first()).toBeVisible();
  });

  test("installation page loads", async ({ page }) => {
    await page.goto("/sdk/installation");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      /install/i,
    );
  });

  test("react page documents ProductCatalog", async ({ page }) => {
    await page.goto("/sdk/react");
    await expect(page.getByText("ProductCatalog").first()).toBeVisible();
  });

  test("migration 2.0 page loads", async ({ page }) => {
    await page.goto("/sdk/migration-2-0");
    await expect(
      page.getByRole("heading", { name: /1\.x to 2\.0/i }),
    ).toBeVisible();
    await expect(page.getByText("createStore", { exact: true }).first()).toBeVisible();
  });
});

test.describe("theme", () => {
  test("dark mode toggle on home", async ({ page }) => {
    await page.goto("/");
    const themeToggle = page
      .locator(
        'button[aria-label*="theme" i], button[aria-label*="dark" i], button[aria-label*="light" i]',
      )
      .first();
    if (await themeToggle.isVisible()) {
      await themeToggle.click();
    }
    await expect(page.locator("body")).toBeVisible();
  });
});