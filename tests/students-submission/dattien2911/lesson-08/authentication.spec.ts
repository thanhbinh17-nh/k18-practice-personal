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
test.describe("ACCOUNT - Account", () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin")
        const username = "betterbytes.academy.admin"
        const password = "StrongPass@BetterBytesAcademy"
        const usernameInput = page.locator("#user_login")
        const passwordInput = page.locator("#user_pass")
        const loginButton = page.locator("#wp-submit")
        const headingDashboard = page.locator("//h1[text() ='Dashboard']")

        await usernameInput.fill(username);
        await passwordInput.fill(password)
        await loginButton.click()
        await expect(page).toHaveURL(/wp-admin/)
        await expect(headingDashboard).toBeVisible({ timeout: 10000 })
    })
    test("@ACC_001: Create account with editor permission", async ({ page }) => {
        //data
        const newUsername = "k18-dat"
        const newEmail = "dattien2911@gmail.com"
        const newFirstname = "k-18"
        const newLastname = "Dat"

        //locator
        const passwordInput = page.locator("#user_pass")
        const loginButton = page.locator("#wp-submit")
        const userMenu = page.getByRole("link", { name: "Users", exact: true })
        const headingUsers = page.locator("//h1[normalize-space() = 'Users']")
        const addUserButton = page.locator("//a[@class = 'page-title-action']")
        const usernameInput = page.locator("#user_login")
        const emailInput = page.locator("#email")
        const firstnameInput = page.locator("#first_name")
        const lastnameInput = page.locator("#last_name")
        const generatePasswordButton = page.getByRole("button", { name: "Generate password" })
        const generatedPassword = page.locator("#pass1")
        const createUserButton = page.locator("#createusersub")
        const createSuccessMessage = page.locator("//div[@id = 'message']/p")
        const accountBar = page.locator("#wp-admin-bar-my-account")
        const logoutButton = page.getByRole("menuitem", { name: "Log Out" })
        const dashboardMenu = page.locator("#menu-dashboard")
        const postsMenu = page.locator("#menu-posts")
        const mediaMenu = page.locator("#menu-media")
        const pagesMenu = page.locator("#menu-pages")
        const commentsMenu = page.locator("#menu-comments")
        const profileMenu = page.locator("#menu-users")
        const toolsMenu = page.locator("#menu-tools")
        const appearanceMenu = page.locator("#menu-appearance")
        const pluginsMenu = page.locator("#menu-plugins")

        //go to user
        await userMenu.click()
        await expect(headingUsers).toBeVisible();
        await expect(addUserButton).toBeEnabled();

        //create new user
        await addUserButton.click();
        await usernameInput.fill(newUsername);
        await emailInput.fill(newEmail);
        await firstnameInput.fill(newFirstname)
        await lastnameInput.fill(newLastname)
        await generatePasswordButton.click()
        const newPassword = await generatedPassword.inputValue()
        await page.locator("#role").selectOption("editor");
        await createUserButton.click()
        await expect(createSuccessMessage).toHaveText("New user created. Edit user")

        //logout and login new user account
        await accountBar.hover()
        await logoutButton.click()
        await usernameInput.fill(newUsername)
        await passwordInput.fill(newPassword)
        await loginButton.click()
        await expect(dashboardMenu).toBeVisible()
        await expect(postsMenu).toBeVisible()
        await expect(mediaMenu).toBeVisible()
        await expect(pagesMenu).toBeVisible()
        await expect(commentsMenu).toBeVisible()
        await expect(profileMenu).toBeVisible()
        await expect(toolsMenu).toBeVisible()
        await expect(appearanceMenu).not.toBeVisible()
        await expect(userMenu).not.toBeVisible()
        await expect(pluginsMenu).not.toBeVisible()

        await accountBar.hover()
        await logoutButton.click()
    })

    test("@ACC_002: Create account with subscriber permission", async ({ page }) => {
        //data
        const newUsername = "k18-dat"
        const newEmail = "dattien2911@gmail.com"
        const newFirstname = "k-18"
        const newLastname = "Dat"

        //locator
        const passwordInput = page.locator("#user_pass")
        const loginButton = page.locator("#wp-submit")
        const userMenu = page.getByRole("link", { name: "Users", exact: true })
        const headingUsers = page.locator("//h1[normalize-space() = 'Users']")
        const addUserButton = page.locator("//a[@class = 'page-title-action']")
        const usernameInput = page.locator("#user_login")
        const emailInput = page.locator("#email")
        const firstnameInput = page.locator("#first_name")
        const lastnameInput = page.locator("#last_name")
        const generatePasswordButton = page.getByRole("button", { name: "Generate password" })
        const generatedPassword = page.locator("#pass1")
        const createUserButton = page.locator("#createusersub")
        const createSuccessMessage = page.locator("//div[@id = 'message']/p")
        const accountBar = page.locator("#wp-admin-bar-my-account")
        const logoutButton = page.getByRole("menuitem", { name: "Log Out" })
        const dashboardMenu = page.locator("#menu-dashboard")
        const postsMenu = page.locator("#menu-posts")
        const mediaMenu = page.locator("#menu-media")
        const pagesMenu = page.locator("#menu-pages")
        const commentsMenu = page.locator("#menu-comments")
        const profileMenu = page.locator("#menu-users")
        const toolsMenu = page.locator("#menu-tools")
        const appearanceMenu = page.locator("#menu-appearance")
        const pluginsMenu = page.locator("#menu-plugins")

        //go to user
        await userMenu.click()
        await expect(headingUsers).toBeVisible();
        await expect(addUserButton).toBeEnabled();

        //create new user
        await addUserButton.click();
        await usernameInput.fill(newUsername);
        await emailInput.fill(newEmail);
        await firstnameInput.fill(newFirstname)
        await lastnameInput.fill(newLastname)
        await generatePasswordButton.click()
        const newPassword = await generatedPassword.inputValue()
        await page.locator("#role").selectOption("subscriber");
        await createUserButton.click()
        await expect(createSuccessMessage).toHaveText("New user created. Edit user")

        //logout and login new user account
        await accountBar.hover()
        await logoutButton.click()
        await usernameInput.fill(newUsername)
        await passwordInput.fill(newPassword)
        await loginButton.click()
        await expect(dashboardMenu).toBeVisible();
        await expect(profileMenu).toBeVisible();
        await expect(postsMenu).not.toBeVisible();
        await expect(mediaMenu).not.toBeVisible();
        await expect(pagesMenu).not.toBeVisible();
        await expect(commentsMenu).not.toBeVisible();
        await expect(toolsMenu).not.toBeVisible();
        await expect(appearanceMenu).not.toBeVisible();
        await expect(userMenu).not.toBeVisible();
        await expect(pluginsMenu).not.toBeVisible();

        await accountBar.hover()
        await logoutButton.click()
    })
    test.afterEach(async ({ page }) => {
        await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin")
        const username = "betterbytes.academy.admin"
        const password = "StrongPass@BetterBytesAcademy"
        const usernameInput = page.locator("#user_login")
        const passwordInput = page.locator("#user_pass")
        const loginButton = page.locator("#wp-submit")
        const headingDashboard = page.locator("//h1[text() ='Dashboard']")
        const userMenu = page.getByRole("link", { name: "Users", exact: true })
        const searchInput = page.locator("#user-search-input")
        const searchUserButton = page.locator("#search-submit")
        const deleteUserButton = page.locator("//span[@class ='delete']")
        const deleteAllOption = page.locator("#delete_option0")
        const confirmButton = page.locator("#submit")
        const noResultMessage = page.locator("//tr[@class = 'no-items']/td")
        const dataCell = page.locator("//td[@data-colname='Username']");

        await usernameInput.fill(username);
        await passwordInput.fill(password)
        await loginButton.click()
        await expect(page).toHaveURL(/wp-admin/)
        await expect(headingDashboard).toBeVisible({ timeout: 10000 })
        await userMenu.click()
        await searchInput.fill("k18-dat")
        await searchUserButton.click()
        await dataCell.hover();
        await deleteUserButton.click()
        if (await deleteAllOption.isVisible()) {
            await deleteAllOption.check()
        }

        await confirmButton.click()
        await searchInput.fill("k18-dat")
        await searchUserButton.click()
        await expect(noResultMessage).toHaveText("No users found.")
    })
})