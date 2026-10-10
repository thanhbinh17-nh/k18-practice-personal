import { test, Page } from '@playwright/test'

export async function logout(page: Page) {
    const profileName2 = page.getByText('Howdy');
    await profileName2.waitFor({ state: 'visible', timeout: 12000 });// chờ cho đoạn profileName xuất hiện trước khi thực hiện hover lên
    await profileName2.hover();
    await page.getByRole('menuitem', { name: 'Log Out' }).click();
}
