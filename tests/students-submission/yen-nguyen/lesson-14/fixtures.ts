import { test as base, expect } from '@playwright/test';
import { WordPressPage } from './wordpress-page';
import { MaterialPage } from './material-page';

type MyFixtures = {
    wordpressPage: WordPressPage;
    materialPage: MaterialPage;
};

export const test = base.extend<MyFixtures>({
    wordpressPage: async ({ page }, use) => {
        const wordpressPage = new WordPressPage(page);

        await use(wordpressPage);
    },
    materialPage: async ({ page }, use) => {
        const materialPage = new MaterialPage(page);

        await use(materialPage);
        },
});

export { expect };