import { Page, expect } from "@playwright/test";

class TodoPage {
    page: Page;
    xpathLinkToPage: string = "//a[text() = 'Bài học 3: Todo page']";
    xpathNewTask: string = "//input[@id='new-task']";
    xpathAddTask: string = "//button[@id='add-task']";
    xpathRow: string = "//ul[@id='task-list']/li";
    constructor(page: Page) {
        this.page = page;
    }

    async gotoHomePage() {
        await this.page.goto("https://material.playwrightvn.com/");
    }
    async clickTodoPage() {
        await this.page.locator(this.xpathLinkToPage).click();
    }
    async addRows() {
        for (let i = 1; i <= 100; i++) {
            await this.page.locator(this.xpathNewTask).fill(`Todo ${i}`);
            await this.page.locator(this.xpathAddTask).click();

        }
    }
    async deleteRows() {
        this.page.on('dialog', async dialog => {
            await dialog.accept();
        });
        const rows = await this.page.locator(this.xpathRow);
        const count = await rows.count();
        for (let i = count; i >= 1; i--) {
            if (i % 2 !== 0) {
                await this.page.locator("//button[text()='Delete']").nth(i - 1).click(); console.log(`Deleted row: ${i}`);
            }
        }
    }
    // c. Kiểm tra todo có số thứ tự 90 nằm trong viewport
    async verifyTodoInViewport(todoNumber: number) {
        const todoItem = this.page.locator(`//li[contains(., 'Todo ${todoNumber}')]`);

        await todoItem.scrollIntoViewIfNeeded();
        await expect(todoItem).toBeInViewport();
    }

    // d. Kiểm tra todo có số thứ tự 21 bị ẩn (không nằm trong DOM)
    async verifyTodoDetached(todoNumber: number) {
        const todoItem = this.page.locator(`//li[contains(., 'Todo ${todoNumber}')]`);

        // Assertion kiểm tra phần tử hoàn toàn không tồn tại trong DOM
        await expect(todoItem).toHaveCount(0);
    }
}

export default TodoPage;