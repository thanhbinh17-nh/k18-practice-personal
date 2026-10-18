import { test } from '@playwright/test';

test('Test 3 on Bài học 3', async ({ page }) => {
    await test.step('Navigate to material website', async () => {
        await page.goto('https://material.playwrightvn.com/');
    })

    await test.step('Click Bài học 3: Todo page', async () => {
        await page.locator('//a[text()="Bài học 3: Todo page"]').click();
    })

    // Thêm mới 100 todo item có nội dung “Todo <i>”
    await test.step('Add to Cart for each product', async () => {
        for (let i = 1; i < 101; i++) {
            await page.locator("//input[@id='new-task']").fill(`Todo ${i}`);
            await page.locator("//button[text()='Add Task']").click();
        }
    })

    // Xoá các todo có số lẻ
    await test.step('Delete odd-numbered todos', async () => {
        page.on('dialog', async dialog => dialog.accept());
        for (let i = 1; i < 101; i++) {
            if (i % 2 !== 0) {
                await page.click(`//span[text()='Todo ${i}']/following-sibling::div/button[text()='Delete']`);
            }
        }
    })
});
