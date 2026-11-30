import { expect, test, type Browser, type Page } from "@playwright/test";

const pages = [
  { path: "/sdk/headless-quickstart", name: "headless-quickstart" },
  { path: "/sdk/installation", name: "installation" },
  { path: "/sdk/react", name: "react" },
];

async function setDarkMode(page: Page) {
  const theme = page
    .locator(
      'button[aria-label*="theme" i], button[aria-label*="dark" i], button[aria-label*="light" i]',
    )
    .first();
  if (await theme.isVisible()) await theme.click();
}

for (const { path, name } of pages) {
  test(`screenshot ${name} desktop light`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("h1").first()).toBeVisible();
    await page.screenshot({
      path: `/opt/cursor/artifacts/docs-${name}-desktop-light.png`,
      fullPage: true,
    });
  });

  test(`screenshot ${name} desktop dark`, async ({ page }) => {
    await page.goto(path);
    await setDarkMode(page);
    await page.screenshot({
      path: `/opt/cursor/artifacts/docs-${name}-desktop-dark.png`,
      fullPage: true,
    });
  });

  test(`screenshot ${name} mobile light`, async ({ browser }: { browser: Browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      colorScheme: "light",
    });
    const page = await context.newPage();
    await page.goto(path);
    await page.screenshot({
      path: `/opt/cursor/artifacts/docs-${name}-mobile-light.png`,
      fullPage: true,
    });
    await context.close();
  });

  test(`screenshot ${name} mobile dark`, async ({ browser }: { browser: Browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      colorScheme: "dark",
    });
    const page = await context.newPage();
    await page.goto(path);
    await setDarkMode(page);
    await page.screenshot({
      path: `/opt/cursor/artifacts/docs-${name}-mobile-dark.png`,
      fullPage: true,
    });
    await context.close();
  });
}