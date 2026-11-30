import { test } from "@playwright/test";
import {
  expectDarkDocument,
  expectQuickshopsLogo,
  gotoWithTheme,
} from "./theme-helpers";

const pages = [
  { path: "/sdk/headless-quickstart", name: "headless-quickstart" },
  { path: "/sdk/installation", name: "installation" },
  { path: "/sdk/react", name: "react" },
  { path: "/sdk/static-hosting", name: "static-hosting" },
  { path: "/sdk/api-keys", name: "api-keys" },
];

for (const { path, name } of pages) {
  test(`screenshot ${name} desktop light`, async ({ page }) => {
    await gotoWithTheme(page, path, "light");
    await expectQuickshopsLogo(page);
    await page.screenshot({
      path: `/opt/cursor/artifacts/docs-${name}-desktop-light.png`,
      fullPage: true,
    });
  });

  test(`screenshot ${name} desktop dark`, async ({ page }) => {
    await gotoWithTheme(page, path, "dark");
    await expectQuickshopsLogo(page);
    await expectDarkDocument(page);
    await page.screenshot({
      path: `/opt/cursor/artifacts/docs-${name}-desktop-dark.png`,
      fullPage: true,
    });
  });

  test(`screenshot ${name} mobile light`, async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      colorScheme: "light",
    });
    const page = await context.newPage();
    await gotoWithTheme(page, path, "light");
    await expectQuickshopsLogo(page);
    await page.screenshot({
      path: `/opt/cursor/artifacts/docs-${name}-mobile-light.png`,
      fullPage: true,
    });
    await context.close();
  });

  test(`screenshot ${name} mobile dark`, async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      colorScheme: "dark",
    });
    const page = await context.newPage();
    await gotoWithTheme(page, path, "dark");
    await expectQuickshopsLogo(page);
    await expectDarkDocument(page);
    await page.screenshot({
      path: `/opt/cursor/artifacts/docs-${name}-mobile-dark.png`,
      fullPage: true,
    });
    await context.close();
  });
}