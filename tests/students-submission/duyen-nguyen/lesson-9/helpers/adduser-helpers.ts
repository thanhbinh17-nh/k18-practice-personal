import { test, Page, expect } from '@playwright/test'

export async function addUser(page: Page, username: string, email: string, firstName: string, lastName: string, password: string, selectedRole: string) {
    await page.getByRole('link', { name: 'Add User', exact: true }).last().click();
    await page.waitForLoadState('networkidle'); //fix lỗi thêm user báo "Passwords do not match. Please enter the same password in both password fields."
    await page.getByRole('textbox', { name: 'Username (required)' }).fill(username);
    await page.getByRole('textbox', { name: 'Email (required)' }).fill(email);
    await page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
    await page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
    await page.getByRole('textbox', { name: 'Password' }).fill(password);
    await page.getByRole('combobox', { name: 'role' }).selectOption(selectedRole);
    await page.getByRole('button', { name: 'Add User' }).click();
    await expect(page.locator('body')).toContainText('New user created');
}