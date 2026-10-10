import { test, expect } from '@playwright/test'

test.describe("AUTH-Authentication", async () => {
    test.beforeEach(async ({ page }) => {
        await test.step("Go to login page", async () => {
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin");
        });
    });

    test("@Authen_001 - Login fail", async ({ page }) => {
        await test.step("nhập vào thông tin username, password bị sai", async () => {
            await page.getByRole('textbox', { name: 'Username or Email Address' }).pressSequentially('duyen nguyen');
            await page.getByRole('textbox', { name: 'Password' }).fill('123456');
        });

        await test.step("Click button login", async () => {
            await page.getByRole('button', { name: 'Log In' }).click();
            await expect(page.getByText('Error: The username duyen nguyen is not registered on this site. If you are unsure of your username, try your email address instead.')).toBeVisible();
        });
    });

    test("@Authen_002 - Login success", async ({ page }) => {
        await test.step("nhập vào thông tin username, password đúng", async () => {
            await page.getByRole('textbox', { name: 'Username or Email Address' }).pressSequentially('betterbytes.academy.admin');
            await page.getByRole('textbox', { name: 'Password' }).fill('StrongPass@BetterBytesAcademy');
        });

        await test.step("Click button login", async () => {
            await page.getByRole('button', { name: 'Log In' }).click();
            await expect(page).toHaveURL("https://pw-practice-dev.playwrightvn.com/wp-admin/", { timeout: 10_000 });

            const heading = page.getByRole('heading', { name: 'Dashboard', level: 1 });
            await expect(heading).toBeVisible({ timeout: 10_000 });
        });
    });
});