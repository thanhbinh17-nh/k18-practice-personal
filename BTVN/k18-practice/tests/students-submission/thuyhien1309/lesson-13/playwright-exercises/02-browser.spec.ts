import { test, expect } from '@playwright/test';

test('Open 2 browsers', async ({ browser }) => {
  // Browser 1
  const context1 = await browser.newContext();
  const page1 = await context1.newPage();

  await page1.goto('https://material.playwrightvn.com/');
  await expect(page1).toHaveTitle(/Playwright/i);

  // Browser 2
  const context2 = await browser.newContext();
  const page2 = await context2.newPage();

  await page2.goto('https://e-commerce-dev.betterbytesvn.com/');
  await expect(page2).toHaveTitle(/E-commerce/i);

  await context1.close();
  await context2.close();
});