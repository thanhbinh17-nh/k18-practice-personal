import { test as base, expect } from '@playwright/test';
import { MaterialBasePage } from '../lesson-10/01-pom';

type MyFixtures = {
    materialPage: MaterialBasePage;
};

export const test = base.extend<MyFixtures>({
    materialPage: async ({ page }, use) => {
        const materialPage = new MaterialBasePage(page);

        // Setup
        await materialPage.openMaterialPage();

        await expect(
            page.getByRole('heading', {
                name: 'Tài liệu học automation test'
            })
        ).toBeVisible();

        // Cho test sử dụng fixture
        await use(materialPage);

        // Teardown
        console.log('End of test');
    },
});

export { expect };