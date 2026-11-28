import { test } from 'playwright/test';

test('demo playwright selector', async ({page}) => {
    await page.goto('https://material.playwrightvn.com/01-xpath-register-page.html');
    const title = await page.locator('//h1[@id="self"]').textContent();
    const title2 = await page.getByRole("heading", { name: "User Registration" }).textContent();  

    console.log(title);
    console.log(title2);
})