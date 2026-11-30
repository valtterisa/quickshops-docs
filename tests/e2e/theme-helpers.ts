import { expect, type Page } from "@playwright/test";

export async function expectQuickshopsLogo(page: Page): Promise<void> {
  await expect(page.getByText(/mintlify product guide/i)).toHaveCount(0);
  const logo = page.locator('img[src*="/logo/"]:visible').first();
  await expect(logo).toBeVisible({ timeout: 10_000 });
  const src = (await logo.getAttribute("src")) ?? "";
  expect(src.toLowerCase()).toMatch(/\/logo\/(light|dark)\.svg/);
  expect(src.toLowerCase()).not.toContain("mintlify");
  const alt = ((await logo.getAttribute("alt")) ?? "").toLowerCase();
  expect(alt).not.toContain("mintlify");
}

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