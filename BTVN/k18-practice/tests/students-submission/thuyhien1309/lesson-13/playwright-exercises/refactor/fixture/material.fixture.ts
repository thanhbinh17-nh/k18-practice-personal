import { test as base, expect, Page } from '@playwright/test';
import RegisterPage from '../pom/01-register';
import ProductPage from '../pom/02-product';
import TodoPage from '../pom/03-todo-page';
import PersonalNote from '../pom/04.personal-note';

type MyFixtures = {
    materialPage: RegisterPage;
    productPage: ProductPage;
    todoPage: TodoPage;
    personalNote: PersonalNote;
};

// Phần chung: đi đến trang material + assert heading
async function openMaterialPage(page: Page) {
    await page.goto('https://material.playwrightvn.com/');
    await expect(
        page.getByRole('heading', { name: 'Tài liệu học automation test' })
    ).toBeVisible();
}

export const test = base.extend<MyFixtures>({
    materialPage: async ({ page }, use) => {
        await openMaterialPage(page);
        await use(new RegisterPage(page));
        console.log('End of test');
    },

    productPage: async ({ page }, use) => {
        await openMaterialPage(page);
        await use(new ProductPage(page));
        console.log('End of test');
    },
    todoPage: async ({ page }, use) => {
        await openMaterialPage(page);
        await use(new TodoPage(page));
        console.log('End of test');
    },
    personalNote: async ({ page }, use) => {
        await openMaterialPage(page);
        await use(new PersonalNote(page));
        console.log('End of test');
    }
});

export { expect };
