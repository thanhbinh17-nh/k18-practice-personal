import { test } from '@playwright/test';

test('Step 1', async ({ page }) => {
    await test.step("Step 1", async () => {
        await page.goto("https://material.playwrightvn.com/");

    });

    await test.step("Click Bai hoc 1", async () => {
        await page.locator("//a[text()='Bài học 1: Register Page (có đủ các element)']").click();

    });
    /**Nhập thông tin cho các field: Username, Email, Gender, Hobbies,
    Interests, Country, Date of Birth, Profile Picture, Biography**/
    await test.step("Input info", async () => {
        await page.locator("//input[@id='username']").fill("Ha");
    })
    await test.step("Input info", async () => {
        await page.locator("//input[@id='email']").fill("hahn@gmail.com");
    })
    await test.step("Checkbox", async () => {
        await page.locator("//input[@id='female']").check();
    })
    await test.step("Hobbies", async () => {
        await page.getByRole('checkbox', { name: 'Traveling' }).check();
        await page.getByRole('checkbox', { name: 'Cooking' }).check();

    })
    await test.step("Interest", async () => {
        await page.locator("//select[@id='interests']").selectOption({ label: "Sports" });

    })
    await test.step("Country", async () => {
        await page.locator("//select[@id='country']").selectOption({ label: "Canada" });

    })
    await test.step("DOB", async () => {
        await page.locator("//input[@id='dob']").click();
        await page.locator("//input[@id='dob']").fill("1998-10-05");

    })
    await test.step("Profile Picture", async () => {
        await page.locator("//input[@type='file']").setInputFiles("tests/lesson-05/image.jpg");

    })
    await test.step("Biography", async () => {
        await page.locator("//textarea[@id='bio']").fill("I am a QA Executive.");

    })
    //Click Register button
    await test.step("Click Register", async () => {
        await page.locator("//button[@type='submit']").click();
    });
});