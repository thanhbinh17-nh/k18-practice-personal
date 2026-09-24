import { Page } from '@playwright/test';

export class MaterialPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async open(): Promise<void> {
        await this.page.goto('https://material.playwrightvn.com/');
    }

    async goToPuzzlePage(): Promise<void> {
        await this.page
            .getByRole('link', {
                name: 'Bài học 5: Puzzle drag and drop game'
            })
            .click();
    }

    async dragPuzzlePieces(): Promise<void> {
        for (let i = 1; i <= 4; i++) {
            const piece = this.page.locator(`#piece-${i}`);
            const target = this.page.locator(
                `.dropzone[data-piece="${i}"]`
            );

            await piece.dragTo(target);
        }
    }
}