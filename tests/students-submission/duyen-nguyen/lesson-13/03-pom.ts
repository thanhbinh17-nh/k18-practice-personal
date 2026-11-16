import { expect, Page } from '@playwright/test'

export class AddTodo {
    page: Page;
    xpathNewTaskField = '//input[@id="new-task"]';
    xpathAddTaskBtn = '//button[@id="add-task"]';

    constructor(page: Page) {
        this.page = page;
    }

    async add100Todo() {
        for (let i = 1; i <= 100; i++) {
            await this.page.locator(this.xpathNewTaskField).fill('Todo' + `${i}`);
            await this.page.locator(this.xpathAddTaskBtn).click();
        }
    }

    async deleteOddTask() {
        this.page.on('dialog', async dialog => dialog.accept());
        for (let y = 1; y <= 100; y++) {
            if (y % 2 !== 0) {
                const xpath = `//button[@id='todo${y}-delete']`;
                await this.page.locator(`${xpath}`).click();
            }
        }
    }

    getTodoRow(todoName: string) {
        return this.page.locator(`//ul[@id="task-list"]//span[text()="${todoName}"]`)
    }

    async checktodoVisible(todoName: string, isVisible: boolean = true) {
        const rowTodo = this.getTodoRow(todoName);
        if (isVisible) {
            await expect(rowTodo).toHaveCount(1);
            await expect(rowTodo).toHaveText(todoName);
        }
        else {
            await expect(rowTodo).toHaveCount(0);
        }
    }
}