import { test } from '@playwright/test';
test('Basic actions', async ({ page }) => {
    await test.step("Step 1", async () => {
        await page.goto("https://material.playwrightvn.com/");
    });

    await test.step("Step 2", async () => {
        await page.locator("//a[text()='Bài học 1: Register Page (có đủ các element)']").click();
    });

    await test.step("Step 3", async () => {
        await page.locator("//input[@id='username']").fill
            ("Nhat Phong");
        await page.locator("//input[@id='email']").pressSequentially
            ("phong@gmail.com", { delay: 100 });
    });

    await test.step("Step 4", async () => {
        let isCheckedMale = await page.locator("//input[@id='male']").isChecked();
        console.log(isCheckedMale);
        await page.locator("//input[@id='male']").check();
        isCheckedMale = await page.locator("//input[@id='male']").isChecked();
        console.log(isCheckedMale);
    });

    await test.step("Step 5", async () => {
       await page.locator("//select[@id='country']").selectOption({value: "canada"});
    });
});