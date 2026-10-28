import { test, expect } from '@playwright/test';

test.describe('AUTH-Authentication', async () => {
    const adminUser = 'betterbytes.academy.admin';
    const adminPassword = 'StrongPass@BetterBytesAcademy';

    test.beforeEach(async ({ page }) => {
        await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin');

    });

    test('@AUTH_001: login fail', async ({ page }) => {

        await test.step('No provide info', async () => {
            await page.locator('//input[@id="user_login"]').fill('');
            await page.locator('//input[@id="user_pass"]').fill('');
            await page.locator('//input[@id="wp-submit"]').click();
            //Page login still exists
            await expect(page).toHaveURL(/wp-login.php/);
        });

        await test.step('Wrong user name', async () => {
            const usernameWrong = 'ABC';
            await page.locator('//input[@id="user_login"]').fill(usernameWrong);
            await page.locator('//input[@id="user_pass"]').fill(adminPassword);
            await page.locator('//input[@id="wp-submit"]').click();
            //Checking error when the user name is incorrect
            await expect(page.locator('//div[@id="login_error"]/child::p')).toContainText(`Error: The username ${usernameWrong} is not registered`);
            await page.waitForTimeout(2000);
        });

        await test.step('Wrong password', async () => {
            const passwordWrong = 'ABC';
            await page.locator('//input[@id="user_login"]').fill(adminUser);
            await page.locator('//input[@id="user_pass"]').fill(passwordWrong);
            await page.locator('//input[@id="wp-submit"]').click();
            //Checking error when the password is incorrect
            await expect(page.locator('//div[@id="login_error"]/child::p')).toContainText(`Error: The password you entered for the username ${adminUser} is incorrect`);
        });
    });

    test('@AUTH_002: login success', async ({ page }) => {

        await test.step('Input Username + Pasword', async () => {
            await page.locator('//input[@id="user_login"]').fill(adminUser);
            await page.locator('//input[@id="user_pass"]').fill(adminPassword);
            await page.locator('//input[@id="wp-submit"]').click();
            await page.waitForTimeout(2000);
        });

        await test.step('Checking after login', async () => {
            //Check URL
            await expect(page).toHaveURL(/wp-admin/);
            //Check h1 Heading
            await expect(page.locator('//div[@class="wrap"]/child::h1')).toContainText('Dashboard');
            await expect(page.locator('//div[@class="wrap"]/child::h1')).toBeVisible();
            //Check h2 Heading
            await expect(page.locator('//h2[@class="hndle ui-sortable-handle"]').nth(0)).toContainText('At a Glance');
            await expect(page.locator('//h2[@class="hndle ui-sortable-handle"]').nth(0)).toBeVisible();
            await expect(page.locator('//h2[@class="hndle ui-sortable-handle"]').nth(2)).toContainText('Activity');
            await expect(page.locator('//h2[@class="hndle ui-sortable-handle"]').nth(2)).toBeVisible();

        });

    });

});