import { Locator, Page } from '@playwright/test';

export class MaterialBasePage {
    page: Page;

    xpathRegisterPage: string = '//a[contains(text(), "Bài học 1: Register Page")]';
    xpathProductPage: string = '//a[contains(text(), "Bài học 2: Product page")]';
    cssTodoPage: string = 'a[href="03-xpath-todo-list.html"]';
    personalNote: Locator;

    constructor(page: Page) {
        this.page = page;
        this.personalNote = page.getByRole('link', { name: 'Bài học 4: Personal notes' });
    }

    async openMaterialPage(): Promise<void> {
        await this.page.goto('https://material.playwrightvn.com/');
    }

    async gotoPage(pageName: string): Promise<void> {
        if (pageName === 'register') {
            await this.page.locator(this.xpathRegisterPage).click();
        }

        if (pageName === 'product') {
            await this.page.locator(this.xpathProductPage).click();
        }

        if (pageName === 'todo') {
            await this.page.locator(this.cssTodoPage).click();
        }

        if (pageName === 'personal-note') {
            await this.personalNote.click();
        }
    }
}

 export class RegisterPage extends MaterialBasePage {
    xpathUsername: string = '//*[@id="username"]';
    xpathEmail: string = '//*[@id="email"]';
    xpathGenderMale: string = '//*[@id="male"]';
    xpathGenderFemale: string = '//*[@id="female"]';

    constructor(page: Page) {
        super(page);
    }

    async fillUsername(username: string): Promise<void> {
        await this.page.locator(this.xpathUsername).fill(username);
    }

    async fillEmail(email: string): Promise<void> {
        await this.page.locator(this.xpathEmail).fill(email);
    }

    async checkGender(gender: string): Promise<void> {
        if (gender === 'male') {
            await this.page.locator(this.xpathGenderMale).check();
        }

        if (gender === 'female') {
            await this.page.locator(this.xpathGenderFemale).check();
        }
    }
}