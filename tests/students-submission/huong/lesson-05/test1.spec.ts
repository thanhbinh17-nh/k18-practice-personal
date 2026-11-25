import { expect, test } from '@playwright/test';

test('Register', async ({ page }) => {
    await test.step('Nagivate to Register page', async () => {
        await page.goto('https://material.playwrightvn.com/');
        await page.locator("//a[text()='Bài học 1: Register Page (có đủ các element)']").click();
    });
    //     Nhập thông tin cho các field: Username, Email, Gender, Hobbies, Interests, Country, Date of Birth, Profile Picture, Biography
    await test.step('Input Register fields', async () => {
        await page.locator("#username").fill("Huong Nguyen");
        await page.locator("#email").fill("rose.nguyen@gmail.com")
        await page.locator("#female").check();

        await page.locator("#traveling").check();
        await page.locator("#cooking").check();

        await page.locator("#interests").selectOption(["Art", "Music"]);
        await page.locator("#country").selectOption("Canada");
        await page.locator("#dob").fill("2026-10-25");
        await page.locator("#profile").setInputFiles("tests/data/Screenshot 2026-07-19 at 23.30.42.png");
        await page.locator("#bio").fill("This is the message")

    // Click button Register
    await test.step('Click on Register btn', async () => {
        await page.locator("//button[text()='Register']").click()
        });

    });




});
