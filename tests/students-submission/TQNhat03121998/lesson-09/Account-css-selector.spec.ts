import { test, expect, Page } from '@playwright/test'

test.describe('ACCOUNT-Account', async () => {
    const adminUser = 'betterbytes.academy.admin';
    const adminPassword = 'StrongPass@BetterBytesAcademy';
    const personalUser = 'K18-NhatTQ';
    const personalPassword = 'Nhat03121998@';
    let testRole = '';

    //Function login
    async function login(page: Page, username: string, password: string) {
        await page.locator('[id="user_login"]').fill(username);
        await page.locator('[id="user_pass"]').fill(password);
        await page.locator('[id="wp-submit"]').click();
    };

    //Function logout
    async function logout(page: Page) {
        await page.locator('[id="wp-admin-bar-my-account"]').hover();
        await page.waitForTimeout(1000);
        await page.locator('[class="ab-item"]').filter({ hasText: 'Log Out' }).click();
        await page.waitForTimeout(1000);

    };

    //Function to add user
    async function addUser(page: Page, username: string, password: string) {
        await page.locator('[class="page-title-action"]').filter({ hasText: 'Add User' }).click();
        await page.waitForTimeout(1000);
        await page.locator('[id="user_login"]').fill(username);
        await page.locator('[id="email"]').fill('NhatTQ@gmail.com');
        await page.locator('[id="first_name"]').fill('K18');
        await page.locator('[id="last_name"]').fill('NhatTQ');
        await page.locator('[id="pass1"]').clear();
        await page.waitForTimeout(1000);
        await page.locator('[id="pass1"]').fill(password);
        await page.locator('[id="send_user_notification"]').uncheck();
    };

    //Function to delete user
    async function deleteUser(page: Page, role: string) {
        await page.locator('[data-colname="Role"]').hover();
        await page.locator('[class="submitdelete"]').filter({ hasText: 'Delete' }).click();

        if (role === 'editor') {
            await page.locator('[id="delete_option0"]').click();
        };
        await page.locator('[id="submit"]').click();
        await expect(page.locator('#message > p')).toContainText('User deleted.');
    }

    test.beforeEach(async ({ page }) => {
        await page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php');
        await page.waitForTimeout(2000);

        //Login to the admin account
        await login(page, adminUser, adminPassword);

        //Checking if the URL is correct
        await expect(page).toHaveURL(/wp-admin/);
        await expect(page.locator('.wrap > h1')).toContainText('Dashboard');
        await expect(page.locator('.wrap > h1')).toBeVisible();

        await test.step('Accessing the user management screen', async () => {
            await page.locator('[class="wp-menu-name"]').filter({ hasText: 'Users' }).click();
            //Checking if the Heading User is visible
            await expect(page.locator('[class="wp-heading-inline"]').filter({ hasText: 'Users' })).toBeVisible();
            //Checking if the button Add User is enabled
            await expect(page.locator('[class="page-title-action"]').filter({ hasText: 'Add User' })).toBeEnabled();
        });
    });

    test('@ACC_001: Create account with editor permission', async ({ page }) => {
        testRole = 'editor';
        await test.step('Adding new user information', async () => {
            await addUser(page, personalUser, personalPassword);
        });

        await test.step('Selecting the editor role', async () => {
            await page.locator('[id="role"]').click();
            await page.locator('[id="role"]').selectOption('editor');
            await page.locator('[id="createusersub"]').click();
            //Checking the notification after create
            await expect(page.locator('#message > p')).toContainText('New user created.');
        });

        await test.step('Log out and log in again with the created user', async () => {
            //Log out the admin account
            await logout(page);

            //Log in with the created account
            await login(page, personalUser, personalPassword);

            //Checking the appearance of the menu tab
            const menuShow1 = ['Dashboard', 'Posts', 'Media', 'Pages', 'Comments', 'Profile', 'Tools'];
            const menuHide1 = ['Appearance', 'Users', 'Plugins'];

            for (let i = 0; i < menuShow1.length; i++) {
                await expect(page.locator('[class="wp-menu-name"]').filter({ hasText: `${menuShow1[i]}` })).toBeVisible();
            };
            for (let j = 0; j < menuHide1.length; j++) {
                await expect(page.locator('[class="wp-menu-name"]').filter({ hasText: `${menuHide1[j]}` })).toBeHidden();
            };
        });
    });

    test('@ACC_002: Create account with subscriber permission', async ({ page }) => {
        testRole = 'subscriber';
        await test.step('Adding new user information', async () => {
            await addUser(page, personalUser, personalPassword);
        });

        await test.step('Selecting the subscriber role', async () => {
            await page.locator('[id="role"]').click();
            await page.locator('[id="role"]').selectOption('subscriber');
            await page.locator('[id="createusersub"]').click();

            //Checking the notification after create
            await expect(page.locator('#message > p')).toContainText('New user created.');
        });

        await test.step('Log out and log in again with the created user', async () => {
            //Log out the admin account
            await logout(page);

            //Log in with the created account
            await login(page, personalUser, personalPassword);

            //Checking the appearance of the menu tab
            const menuShow1 = ['Dashboard', 'Profile'];
            const menuHide1 = ['Appearance', 'Users', 'Plugins', 'Posts', 'Media', 'Pages', 'Comments', 'Tools'];

            for (let i = 0; i < menuShow1.length; i++) {
                await expect(page.locator('[class="wp-menu-name"]').filter({ hasText: `${menuShow1[i]}` })).toBeVisible();
            };
            for (let j = 0; j < menuHide1.length; j++) {
                await expect(page.locator('[class="wp-menu-name"]').filter({ hasText: `${menuHide1[j]}` })).toBeHidden();
            };
        });
    });

    test.afterEach(async ({ page }) => {
        //Log out the created account
        await logout(page);

        //Log in with the admin account
        await login(page, adminUser, adminPassword);

        //Finding the newly created account to delete
        await page.locator('[class="wp-menu-name"]').filter({ hasText: 'Users' }).click();
        await page.locator('[id="user-search-input"]').fill(personalUser);
        await page.locator('[id="search-submit"]').click();
        await page.waitForTimeout(3000);

        //Delete the created account
        if (await page.locator('[data-colname="Username"]').filter({hasText: `${personalUser}`}).nth(0).isVisible()) {
        await deleteUser(page, testRole);
        }
    });
});