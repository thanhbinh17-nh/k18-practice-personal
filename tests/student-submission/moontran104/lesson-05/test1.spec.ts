import { test } from '@playwright/test';

test('Test 1 on Bài học 1', async ({ page }) => {
    await test.step('Navigate to material website', async () => {
        await page.goto('https://material.playwrightvn.com/');
    })

    await test.step('Click Bài học 1: Register Page (có đủ các element)', async () => {
        await page.locator('//a[text()="Bài học 1: Register Page (có đủ các element)"]').click();
    })

    // Nhập thông tin cho các field: Username, Email, Gender, Hobbies, Interests, Country, Date of Birth, Profile Picture, Biography
    await test.step('Fill Information', async () => {
        // Username
        await page.locator("//input[@id='username']").fill("Nguyet Tran");
        // Email
        await page.locator("//input[@id='email']").fill("moontran104qn@gmail.com");
        // Gender
        await page.locator("//input[@id='female']").check();
        // Hobbies
        await page.locator("//input[@id='traveling']").check();
        // Interests
        await page.locator("//option[text()='Science']").click();
        //Country
        await page.locator("//select[@id='country']").selectOption("United Kingdom");
        // Date of Birth
        await page.locator("//input[@id='dob']").fill("1996-04-10");
        // Profile Picture
        await page.locator("//input[@id='profile']").setInputFiles("tests/data-test/Screenshot 2026-10-11 at 19.44.48.png");
        // Biography
        await page.locator("//textarea[@id='bio']").fill("This is a biography text for testing purposes.");
    })

    // Click button Register
    await test.step('Click button Register', async () => {
        await page.locator("//button[text()='Register']").click();
    })
});
