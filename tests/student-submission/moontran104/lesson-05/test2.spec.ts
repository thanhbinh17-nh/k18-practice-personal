import { test } from '@playwright/test';

test('Test 2 on Bài học 2', async ({ page }) => {
    await test.step('Navigate to material website', async () => {
        await page.goto('https://material.playwrightvn.com/');
    })

    await test.step('Click Bài học 2: Product page', async () => {
        await page.locator('//a[text()="Bài học 2: Product page"]').click();
    })

    // Thêm sản phẩm để giỏ hàng có số lượng sản phẩm như sau
    await test.step('Add to Cart for each product', async () => {
        // Product 1: quantity = 2
        await page.locator("//div[text()='Product 1']/following-sibling::button").dblclick();

        // Product 2: quantity = 3
        await page.locator("//div[text()='Product 2']/following-sibling::button").click({ clickCount: 3 });

        // Product 3: quantity = 1
        await page.locator("//div[text()='Product 3']/following-sibling::button").click();
    })
});
