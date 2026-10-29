import { test } from '@playwright/test';

test('Test 2', async ({ page }) => {
    await test.step("Step 1", async () => {
        await page.goto('https://material.playwrightvn.com/');

    });
    await test.step("Click Bai hoc 2", async () => {
        await page.locator("//a[text()='Bài học 2: Product page']").click();
    });
    //Add to cart 2 products 1
    await test.step("Click Add to Cart", async () => {
        for (let i = 0; i < 2; i++) {
            await page.locator("//button[@data-product-id='1']").click();
        }
    });
    //Add to cart 3 products 2
    await test.step("Click Add to Cart", async () => {
        for (let i = 0; i < 3; i++) {
            await page.locator("//button[@data-product-id='2']").click();
        }
    });
    //Add to cart 1 products 3
    await test.step("Click Add to Cart", async () => {
        await page.locator("//button[@data-product-id='3']").click();
    });
});