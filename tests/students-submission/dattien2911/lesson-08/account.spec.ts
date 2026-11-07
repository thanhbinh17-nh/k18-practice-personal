import { test, expect, Page } from '@playwright/test'

test.describe("ACCOUNT - Account", () => {
    async function loginAdmin(page: Page) {
        await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin');
        if (page.url().includes('wp-login.php')) {
            await page.fill('#user_login', 'betterbytes.academy.admin');
            await page.fill('#user_pass', 'StrongPass@BetterBytesAcademy');
            await page.click('#wp-submit');
        }
        await expect(page).toHaveURL(/wp-admin/);
        await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
    }
    async function logout(page: Page) {
        const logoutUrl = await page.locator("//li[@id='wp-admin-bar-logout']//a").getAttribute('href');
        if (logoutUrl) {
            await page.goto(logoutUrl);
        }
    }

    async function deleteUser(page: Page, username: string) {
        const userMenu = page.getByRole("link", { name: "Users", exact: true })
        const searchInput = page.locator("#user-search-input")
        const searchUserButton = page.locator("#search-submit")
        const deleteUserButton = page.locator("//span[@class ='delete']")
        const deleteAllOption = page.locator("#delete_option0")
        const confirmButton = page.locator("#submit")
        const noResultMessage = page.locator("//tr[@class = 'no-items']/td")
        const dataCell = page.locator("//td[@data-colname='Username']");

        await loginAdmin(page)

        await userMenu.click()
        await searchInput.fill(username)
        await searchUserButton.click()
        await dataCell.hover();
        await deleteUserButton.click()
        if (await deleteAllOption.isVisible()) {
            await deleteAllOption.check()
        }

        await confirmButton.click()
        await searchInput.fill(username)
        await searchUserButton.click()
        await expect(noResultMessage).toHaveText("No users found.")
    }
    test.beforeEach(async ({ page }) => {
        await loginAdmin(page)
    })
    test("@ACC_001: Create account with editor permission", async ({ page }) => {
        //data
        const NEW_USER_EDITOR = {
            newUsername: "k18-dat-editor",
            newEmail: "k18-dat-editor@gmail.com",
            newFirstname: "k18-editor",
            newLastname: "Dat"
        }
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
        let newPassword: string;

        //go to user
        await test.step('Đi tới màn quản lý user và kiểm tra màn hình hiển thị', async () => {
            await userMenu.click();
            await expect(headingUsers).toBeVisible();
            await expect(addUserButton).toBeEnabled();
        });

        //create new user
        await test.step('Điền thông tin và tạo user mới với role Editor', async () => {
            await addUserButton.click();
            await usernameInput.fill(NEW_USER_EDITOR.newUsername);
            await emailInput.fill(NEW_USER_EDITOR.newEmail);
            await firstnameInput.fill(NEW_USER_EDITOR.newFirstname)
            await lastnameInput.fill(NEW_USER_EDITOR.newLastname)
            await generatePasswordButton.click()
            newPassword = await generatedPassword.inputValue();

            await page.locator("#role").selectOption("editor");
            await createUserButton.click()
            await expect(createSuccessMessage).toHaveText("New user created. Edit user")
        });

        //logout and login new user account
        await test.step('Đăng xuất tài khoản admin và đăng nhập tài khoản vừa tạo', async () => {
            await accountBar.hover()
            await logoutButton.click()
            await usernameInput.fill(NEW_USER_EDITOR.newUsername)
            await passwordInput.fill(newPassword)
            await loginButton.click()
        });
        await test.step('Kiểm tra thanh Menu của role Editor', async () => {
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
        });
        await test.step("Teardown", async () => {
            await logout(page)
            await loginAdmin(page)
            await deleteUser(page, NEW_USER_EDITOR.newUsername)
        });
    })

    test("@ACC_002: Create account with subscriber permission", async ({ page }) => {
        //data
        const NEW_USER_SUB = {
            newUsername: "k18-dat-sub",
            newEmail: "k18-dat-sub@gmail.com",
            newFirstname: "k18-sub",
            newLastname: "Dat"
        }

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
        let newPassword: string

        //go to user
        await test.step("Đi tới màn quản lý user và kiểm tra màn hình hiển thị", async () => {
            await userMenu.click();
            await expect(headingUsers).toBeVisible();
            await expect(addUserButton).toBeEnabled();
        });

        //create new user
        await test.step("Điền thông tin và tạo user mới với role Subscriber", async () => {
            await addUserButton.click();
            await usernameInput.fill(NEW_USER_SUB.newUsername);
            await emailInput.fill(NEW_USER_SUB.newEmail);
            await firstnameInput.fill(NEW_USER_SUB.newFirstname)
            await lastnameInput.fill(NEW_USER_SUB.newLastname)
            await generatePasswordButton.click()
            newPassword = await generatedPassword.inputValue();
            await page.locator("#role").selectOption("subscriber");
            await createUserButton.click()
            await expect(createSuccessMessage).toHaveText("New user created. Edit user")
        });

        //logout and login new user account
        await test.step("Đăng xuất tài khoản admin và đăng nhập tài khoản vừa tạo", async () => {
            await accountBar.hover()
            await logoutButton.click()
            await usernameInput.fill(NEW_USER_SUB.newUsername)
            await passwordInput.fill(newPassword)
            await loginButton.click()
        });
        await test.step("Kiểm tra thanh Menu của role Subscriber", async () => {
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
        });
        await test.step("Teardown", async () => {
            await logout(page)
            await loginAdmin(page)
            await deleteUser(page, NEW_USER_SUB.newUsername)
        });
    })
})