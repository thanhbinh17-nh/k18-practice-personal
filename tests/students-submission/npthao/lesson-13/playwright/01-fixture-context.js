import { test } from "@playwright/test";

test("2 tabs in 1 context", async ({ context }) => {
    // Tab 1
    const page1 = await context.newPage();
    await page1.goto("https://material.playwrightvn.com/");

    // Tab 2
    const page2 = await context.newPage();
    await page2.goto("https://e-commerce-dev.betterbytesvn.com/");
});