import {test} from '@playwright/test';

test("My simple UI test", async ({ context, page }) => {
    const page1 = await context.newPage();
    await page1.goto("https://material.playwrightvn.com/");

    const page2 = await context.newPage();
    await page2.goto("https://google.com/");

});

test("My simple API test", async ({ page }) => {

});

test("My simple UI test - page only", async ({ page }) => {
    await page.goto("https://material.playwrightvn.com/");
});

test("My simple test with browser", async ({ browser }) => {
    const context1 = await browser.newContext();
    const page1 = await context1.newPage();
    await page1.goto("https://material.playwrightvn.com/");

    const context2 = await browser.newContext();
    const page2 = await context2.newPage();
    await page2.goto("https://google.com/");

});

test("My simple test with browserName", async ({ browser }) => {
    test.skip(browserName === "webkit", "Skip test on WebKit");
});