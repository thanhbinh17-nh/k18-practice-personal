import { test, expect } from '@playwright/test'

test.describe("AUTH - Authentication", () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin")
    })
    test("@AUTH_001: Login fail", async ({ page }) => {
        const username = "dattien2911"
        const password = "123456"

        const usernameInput = page.locator("#user_login")
        const passwordInput = page.locator("#user_pass")
        const loginButton = page.locator("#wp-submit")
        const loginErrorMessage = page.locator("#login_error")

        await usernameInput.fill(username);
        await expect(usernameInput).toHaveValue(username)

        await passwordInput.fill(password)
        await expect(passwordInput).toHaveValue(password)

        await loginButton.click()
        await expect(loginErrorMessage).toBeVisible({ timeout: 10000 })
        await expect(loginErrorMessage).toHaveText(`Error: The username ${username} is not registered on this site. If you are unsure of your username, try your email address instead.`)
    })
    test("@AUTH_002: Login success", async ({ page }) => {
        const username = "betterbytes.academy.admin"
        const password = "StrongPass@BetterBytesAcademy"

        const usernameInput = page.locator("#user_login")
        const passwordInput = page.locator("#user_pass")
        const loginButton = page.locator("#wp-submit")
        const headingDashboard = page.locator("//h1[text() ='Dashboard']")

        await usernameInput.fill(username);
        await expect(usernameInput).toHaveValue(username)

        await passwordInput.fill(password)
        await expect(passwordInput).toHaveValue(password)

        await loginButton.click()
        await expect(page).toHaveURL(/wp-admin/)
        await expect(headingDashboard).toBeVisible({ timeout: 10000 })
    })
})
