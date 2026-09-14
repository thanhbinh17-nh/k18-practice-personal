import { test, chromium } from "@playwright/test";

test ("2 browsers", async ({ browser }) => {
    // Browser 1
    const context1 = await browser.newContext();
    const page1 = await context1.newPage();
    await page1.goto("https://material.playwrightvn.com/");

    // Browser 2
    const browser2 = await chromium.launch();
    const context2 = await browser2.newContext();
    const page2 = await context2.newPage();
    await page2.goto("https://e-commerce-dev.betterbytesvn.com/");

    await browser2.close();

});