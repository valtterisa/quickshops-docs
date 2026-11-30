import { expect, type Page } from "@playwright/test";

export async function setColorScheme(
  page: Page,
  scheme: "light" | "dark",
): Promise<void> {
  await page.emulateMedia({ colorScheme: scheme });
  await page.addInitScript((mode) => {
    localStorage.setItem("isDarkMode", mode === "dark" ? "true" : "false");
  }, scheme);
}

export async function gotoWithTheme(
  page: Page,
  path: string,
  scheme: "light" | "dark",
): Promise<void> {
  await setColorScheme(page, scheme);
  await page.goto(path);
  await page.reload();
  await expect(page.locator("h1").first()).toBeVisible();
}

/** Fails the test if the main content area looks like light theme. */
export async function expectDarkDocument(page: Page): Promise<void> {
  const bg = await page.evaluate(() => {
    const el =
      document.querySelector("main") ??
      document.querySelector("[data-mint-main]") ??
      document.body;
    return getComputedStyle(el!).backgroundColor;
  });
  const m = bg.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
  if (!m) return;
  const [, r, g, b] = m.map(Number);
  expect(r + g + b, `expected dark background, got ${bg}`).toBeLessThan(280);
}