import { expect } from '@playwright/test';
import { test } from './fixtures';
import { RegisterPage } from '../lesson-10/01-pom';

test('Bài 1 - Dùng context fixture tạo 2 tab', async ({ context }) => {
    console.log("\n🚀========== BÀI 1 - CONTEXT FIXTURE ==========🚀\n");

    const page1 = await context.newPage();
    const page2 = await context.newPage();

    await page1.goto('https://material.playwrightvn.com/');
    await page2.goto('https://e-commerce-dev.betterbytesvn.com/');

    await expect(page1).toHaveURL('https://material.playwrightvn.com/');
    await expect(page2).toHaveURL('https://e-commerce-dev.betterbytesvn.com/');
});


test('Bài 2 - Dùng browser fixture tạo 2 browser context', async ({ browser }) => {
    console.log("\n🚀========== BÀI 2 - BROWSER FIXTURE ==========🚀\n");

    const context1 = await browser.newContext();
    const context2 = await browser.newContext();

    const page1 = await context1.newPage();
    const page2 = await context2.newPage();

    await page1.goto('https://material.playwrightvn.com/');
    await page2.goto('https://e-commerce-dev.betterbytesvn.com/');

    await expect(page1).toHaveURL('https://material.playwrightvn.com/');
    await expect(page2).toHaveURL('https://e-commerce-dev.betterbytesvn.com/');

    await context1.close();
    await context2.close();
});


test('Bài 3 - materialPage fixture', async ({ materialPage }) => {
    await expect(materialPage.page).toHaveURL('https://material.playwrightvn.com/');

    // refactor test Lesson 10 ở đây
});
