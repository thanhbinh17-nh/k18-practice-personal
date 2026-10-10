import { Page, test } from '@playwright/test'

export async function loginUser(page: Page, username: string, password: string) {
    await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin');
    await page.getByRole('textbox', { name: 'Username or Email Address' }).fill(username);
    await page.getByRole('textbox', { name: 'Password' }).fill(password);
    await page.getByRole('button', { name: 'Log In' }).click();
}