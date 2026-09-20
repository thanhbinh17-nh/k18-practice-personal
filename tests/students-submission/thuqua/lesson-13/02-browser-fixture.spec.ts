import { test } from "@playwright/test";

test("Open 2 tab by browser fixture", async ({ browser }) => {
  const context1 = await browser.newContext();
  const page = await context1.newPage();
  await page.goto("https://material.playwrightvn.com/");

  const context2 = await browser.newContext();
  const page2 = await context2.newPage();
  await page2.goto("https://e-commerce-dev.betterbytesvn.com/");
});
