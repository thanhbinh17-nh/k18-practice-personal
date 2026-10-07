import { test, expect } from '@playwright/test';

test('Open 2 tabs using context', async ({ context }) => {
  // Tab 1
  const tab1 = await context.newPage();
  await tab1.goto('https://material.playwrightvn.com/');
  await expect(tab1).toHaveTitle(/Playwright/i);

  // Tab 2
  const tab2 = await context.newPage();
  await tab2.goto('https://e-commerce-dev.betterbytesvn.com/');
  await expect(tab2).toHaveTitle(/E-commerce/i);
});