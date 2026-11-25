import { expect, test } from '@playwright/test'


test('Add product', async ({ page }) => {
    await test.step('Navigate to Add Product page', async () => {
        await page.goto('https://material.playwrightvn.com/');
        await page.locator("//a[contains(text(), 'Product page')]").click();
    });


    await test.step('Add product', async () => {
        //Sản phẩm 1: 2 sản phẩm
        await page.locator("//div[text()='Product 1']/following-sibling::button").dblclick(); //Add Product1: 2
        // verify
        await expect(page.locator("//td[text()='Product 1']/following-sibling::td[2]")).toHaveText('2');


        //Sản phẩm 2: 3 sản phẩm
        await page.locator("//div[text()='Product 2']/following-sibling::button").click({ clickCount: 3 });
        // verify
        await expect(page.locator("//td[text()='Product 2']/following-sibling::td[2]")).toHaveText('3');

        //sản phẩm 3: 1 sản phẩm
        await page.locator("//div[text()='Product 3']/following-sibling::button").click();
        await expect(page.locator("//td[text()='Product 3']/following-sibling::td[2]")).toHaveText('1');


    });
});
