import { expect } from '@playwright/test';
import { test } from './00-fixture';

test('Kiểm tra trang material và heading', async ({ materialPage }) => {
    // a. Go to material page
    await materialPage.page.goto('https://material.playwrightvn.com/');

    // b. Assert heading "Tài liệu học automation test" visible
    await expect(
        materialPage.page.getByRole('heading', { name: 'Tài liệu học automation test' })
    ).toBeVisible();

    // c. Code của test — đã nằm ở bước 1, 2 bên trên

    // d. Log ra console dòng text "End of test"
    console.log('End of test');
});