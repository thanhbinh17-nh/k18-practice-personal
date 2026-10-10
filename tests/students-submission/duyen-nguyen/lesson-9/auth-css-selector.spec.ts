import { test, expect } from '@playwright/test'

test.describe("AUTH-Authentication", async () => {
    test.beforeEach(async ({ page }) => {
        await test.step("Go to login page", async () => {
            await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin");
        });
    });

    test("@Authen_001 - Login fail", async ({ page }) => {
        await test.step("nhập vào thông tin username, password bị sai", async () => {
            await page.locator('#user_login').pressSequentially('duyen nguyen');
            await page.locator('#user_pass').fill('123456');
        });

        await test.step("Click button login", async () => {
            await page.locator('#wp-submit').click();
            await expect(page.locator('#login_error')).toHaveText("Error: The username duyen nguyen is not registered on this site. If you are unsure of your username, try your email address instead.");
        });
    });

    test("@Authen_002 - Login success", async ({ page }) => {
        await test.step("nhập vào thông tin username, password đúng", async () => {
            await page.locator('#user_login').pressSequentially('betterbytes.academy.admin');
            await page.locator('#user_pass').fill('StrongPass@BetterBytesAcademy');
        });

        await test.step("Click button login", async () => {
            await page.locator('#wp-submit').click();
            await expect(page).toHaveURL("https://pw-practice-dev.playwrightvn.com/wp-admin/", { timeout: 10_000 });

            // const heading = page.getByRole('heading', { name: 'Dashboard', level: 1 });
            const heading = page.locator("div.wrap>h1");
            await expect(heading).toBeVisible({ timeout: 10_000 });
        });
    });
});