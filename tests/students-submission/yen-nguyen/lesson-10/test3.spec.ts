import { test, expect } from '../lesson-13/fixtures';

test.describe('Material Base Page Tests', () => {
    test('Add 100 todo items, delete old items and verify result', async ({ materialPage }) => {
        const page = materialPage.page;
        await test.step('Đi đến trang Todo page', async () => {
            await materialPage.gotoPage('todo');
        });

        await test.step('Thêm todo items', async () => {
            const newTaskInput = page.locator('#new-task');
            const addTaskButton = page.locator('#add-task');
            const taskRows = page.locator('li');

            // Tạo 100 task
            for (let i = 1; i <= 100; i++) {
                await newTaskInput.fill(`Todo ${i}`);
                await addTaskButton.click();
            }

            await expect(taskRows).toHaveCount(100);
        });

        await test.step('Delete odd-numbered tasks', async () => {
            const taskRows = page.locator('li');
            // Xóa các task có số lẻ
            for (let i = 99; i >= 1; i -= 2) {
                const taskRow = page
                    .locator('li')
                    .filter({
                        has: page.getByText(`Todo ${i}`, {
                            exact: true,
                        }),
                    });
                page.once('dialog', async (dialog) => {
                    expect(dialog.message()).toBe('Are you sure you want to delete this task?');
                    await dialog.accept();
                });
                await taskRow
                    .getByRole('button', {
                        name: 'Delete',
                        exact: true,
                    })
                    .click();



            }
            // Kiểm tra chỉ còn 50 task số chẵn
            await expect(taskRows).toHaveCount(50);
        });


        await test.step('Verify Todo 90 is in viewport', async () => {
            const task90 = page.locator('li').filter({ hasText: 'Todo 90' });
            // Kiểm tra Todo 90 còn tồn tại trong DOM
            await expect(task90).toHaveCount(1);

            // Scroll xuống tới Todo 90
            await task90.scrollIntoViewIfNeeded();

            // Sau khi scroll rồi mới kiểm tra nó nằm trong viewport
            await expect(task90).toBeInViewport();
        });


        await test.step('Verify Todo 21 is not in viewport', async () => {
            const task21 = page.locator('li').filter({ hasText: 'Todo 21' });
            await expect(task21).toHaveCount(0);
        });

    });
});