import { Page, test, expect } from '@playwright/test'

export async function enterUserPage(page: Page) {
    await page.getByRole('link', { name: 'Users', exact: true }).click();
    const heading = page.getByRole('heading', { name: 'Users', level: 1 });
    await expect(heading).toBeVisible({ timeout: 10_000 });
    await expect(page.getByRole('link', { name: 'Add User', exact: true }).last()).toBeEnabled();
}
