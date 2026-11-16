import { test } from '@playwright/test'

test('my fixture browser text', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://material.playwrightvn.com');

    const context2 = await browser.newContext();
    const page2 = await context2.newPage();
    await page2.goto('https://e-commerce-dev.betterbytesvn.com');
});