import { test } from '@playwright/test';

test('Test 3', async ({ page }) => {
    await test.step("Step 1", async () => {
        await page.goto('https://material.playwrightvn.com/');
    });
    await test.step("Click Bai hoc 3", async () => {
        await page.locator("//a[text()='Bài học 3: Todo page']").click();
    });
    //add 100 todos
    await test.step("Add 100 todos", async () => {
        for (let i = 1; i <= 100; i++) {
            await page.locator("//input[@type='text']").fill(`Todo ${i}`);

            await page.locator("//button[@id='add-task']").click({});

        }
    });

    //Delete todos that are odd numbers
    page.on('dialog', async dialog => {
        await dialog.accept();
    });
    await test.step("Delete odd todos", async () => {
        for (let i = 1; i <= 100; i++) {
            if (i % 2 !== 0) {

                await page.locator(`//button[@id='todo-${i}-delete']`).click();
            }
        }
    });
});

