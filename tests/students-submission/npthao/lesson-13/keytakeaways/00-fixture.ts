import { test as base } from '@playwright/test';
import { MaterialPage } from './00-pom';

const test = base.extend<{ materialPage: MaterialPage } > ({ 
    materialPage: async ({ page }, use) => {
        const materialPage = new MaterialPage(page);
        await materialPage.go();
        await use(materialPage);
    }  
});

export { test }; 