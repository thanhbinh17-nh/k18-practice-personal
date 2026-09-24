import { Page } from '@playwright/test';

export class WordPressPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async openLoginPage(): Promise<void> {
        await this.page.goto(
            'https://pw-practice-dev.playwrightvn.com/wp-admin'
        );
    }

    async login(
        username: string,
        password: string
    ): Promise<void> {
        await this.page.locator('#user_login').fill(username);
        await this.page.locator('#user_pass').fill(password);
        await this.page.locator('#wp-submit').click();
    }

    async goToTagsPage(): Promise<void> {
        await this.page.goto(
            'https://pw-practice-dev.playwrightvn.com/wp-admin/edit-tags.php?taxonomy=post_tag'
        );
    }
}