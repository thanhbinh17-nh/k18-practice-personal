import { expect, Locator, Page } from "@playwright/test";
import data from './note-data.json'

export class AddPersonalNote {
    page: Page;
    xpathTitleNote: string = '//input[@id="note-title"]';
    xpathContentNote: string = '//textarea[@id="note-content"]';
    xpathAddNoteBtn: string = '//button[@id="add-note"]';
    xpathSearchField: string = '//input[@id="search"]';

    constructor(page: Page) {
        this.page = page;
    }

    async addNote() {
        for (let i = 0; i < data.length; i++) {
            const item = data[i];
            await this.page.locator(this.xpathTitleNote).fill(item.title);
            await this.page.locator(this.xpathContentNote).fill(item.content);
            await this.page.locator(this.xpathAddNoteBtn).click();
        }
    }

    async searchNote(text: string) {
        await this.page.locator(this.xpathSearchField).fill(text);
    }

    getNoteItem(): Locator {
        return this.page.locator('//ul[@id="notes-list"]/li');
    }

    async verifySearchText(keyword: string, noteCount: number) {
        const items = this.getNoteItem();
        await expect(items).toHaveCount(noteCount);
        for (const item of await items.all()) {
            await expect(item).toContainText(keyword, { ignoreCase: true });
        }
    }
}