import { test, expect } from '@playwright/test';

test.describe('AUTH-Authentication', async () => {
    const adminUser = 'betterbytes.academy.admin';
    const adminPassword = 'StrongPass@BetterBytesAcademy';

    test.beforeEach(async ({ page }) => {
        await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin');

    });

    test('@AUTH_001: login fail', async ({ page }) => {

        await test.step('No provide info', async () => {
            await page.getByRole('textbox', { name: 'Username or Email Address' }).fill('');
            await page.getByRole('textbox', { name: 'Password' }).fill('');
            await page.getByRole('button', { name: 'Log In' }).click();
            //Page login still exists
            await expect(page).toHaveURL(/wp-login.php/);
        });

        await test.step('Wrong user name', async () => {
            const usernameWrong = 'ABC';
            await page.getByRole('textbox', { name: 'Username or Email Address' }).fill(usernameWrong);
            await page.getByRole('textbox', { name: 'Password' }).fill(adminPassword);
            await page.getByRole('button', { name: 'Log In' }).click();
            //Checking error when the user name is incorrect
            await expect(page.getByText(`Error: The username ${usernameWrong} is not registered`)).toBeVisible();
            await page.waitForTimeout(2000);
        });

        await test.step('Wrong password', async () => {
            const passwordWrong = 'ABC';
            await page.getByRole('textbox', { name: 'Username or Email Address' }).fill(adminUser);
            await page.getByRole('textbox', { name: 'Password' }).fill(passwordWrong);
            await page.getByRole('button', { name: 'Log In' }).click();
            //Checking error when the password is incorrect
            await expect(page.getByText(`Error: The password you entered for the username ${adminUser} is incorrect`)).toBeVisible();
        });
    });

    test('@AUTH_002: login success', async ({ page }) => {

        await test.step('Input Username + Pasword', async () => {
            await page.getByRole('textbox', { name: 'Username or Email Address' }).fill(adminUser);
            await page.getByRole('textbox', { name: 'Password' }).fill(adminPassword);
            await page.getByRole('button', { name: 'Log In' }).click();
            await page.waitForTimeout(2000);
        });

        await test.step('Checking after login', async () => {
            //Check URL
            await expect(page).toHaveURL(/wp-admin/);
            //Check h1 Heading
            await expect(page.getByRole('heading', { level: 1 })).toContainText('Dashboard');
            await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
            //Check h2 Heading
            await expect(page.getByRole('heading', { level: 2 }).nth(0)).toContainText('At a Glance');
            await expect(page.getByRole('heading', { level: 2 }).nth(0)).toBeVisible();
            await expect(page.getByRole('heading', { level: 2 }).nth(2)).toContainText('Activity');
            await expect(page.getByRole('heading', { level: 2 }).nth(2)).toBeVisible();

        });

    });

});