import { Page, expect } from "@playwright/test";
class PersonalNote {
    page: Page;
    xpathLinkPersonlNote: string = "//a[text() = 'Bài học 4: Personal notes']";
    xpathTitle: string = "//input[@id = 'note-title']";
    xpathContent: string = "//textarea[@id = 'note-content']";
    xpathButtonAddNotes: string = "//button[@id = 'add-note']";
    xpathSeachNotes: string = "//input[@id = 'search']";
    xpatchvisibleNotes: string = "//ul[@id='notes-list']/li[not(contains(@style, 'display: none'))]";

    constructor(page: Page) {
        this.page = page;
    }

    async gotoHomePage() {
        await this.page.goto("https://material.playwrightvn.com/");
    }
    async clickPersonalNote() {

        await this.page.locator(this.xpathLinkPersonlNote).click();
    }
    async addNotes() {
        for (let i = 1; i <= 100; i++) {
            await this.page.locator(this.xpathTitle).fill("ABC" + [i]);
            await this.page.locator(this.xpathContent).fill("https://vnexpress.net/khoahoc" + [i]);
            await this.page.locator(this.xpathButtonAddNotes).click();

        }
    }

    async searchNotes() {
        for (let i = 1; i <= 100; i++) {
            await this.page.locator(this.xpathSeachNotes).fill(`ABC1`);
            await this.page.locator(this.xpathSeachNotes).click();

        }
    }
    async checkSearch() {
        const searchKeyword = "ABC1";
        const visibleNotes = this.page.locator(this.xpatchvisibleNotes);
        const count = await visibleNotes.count();

        expect(count).toBeGreaterThan(0);

        for (let i = 0; i < count; i++) {
            const noteText = await visibleNotes.nth(i).textContent();
            
            expect(noteText?.toLowerCase()).toContain(searchKeyword.toLowerCase());
        }

    }

}
export default PersonalNote;