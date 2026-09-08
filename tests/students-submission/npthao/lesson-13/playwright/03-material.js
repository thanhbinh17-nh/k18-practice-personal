import { expect } from '@playwright/test';
import { test } from './00-fixture';

test('Kiểm tra trang material và heading', async ({ materialPage }) => {
    // 1. Go to material page
    await materialPage.page.goto('https://material.playwrightvn.com/');

    // 2. Assert heading "Tài liệu học automation test" visible
    await expect(
        materialPage.page.getByRole('heading', { name: 'Tài liệu học automation test' })
    ).toBeVisible();

    // 3. Code của test — đã nằm ở bước 1, 2 bên trên

    // 4. Log ra console dòng text "End of test"
    console.log('End of test');
});