import { test as base, expect } from '@playwright/test'
import { MaterialBasePage } from './01-pom'

const test = base.extend<{ materialBasePage: MaterialBasePage }>({
    materialBasePage: async ({ page }, use) => {
        const materialBasePage = new MaterialBasePage(page);
        await materialBasePage.openMaterialPage();
        await expect(materialBasePage.page.getByText('Tài liệu học automation test')).toBeVisible();

        await use(materialBasePage);

        console.log('End of test');
    }
});

export { test };

