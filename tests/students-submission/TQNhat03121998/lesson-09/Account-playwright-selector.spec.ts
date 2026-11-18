import { test, expect, Page } from '@playwright/test'

test.describe('ACCOUNT-Account', async () => {
    const adminUser = 'betterbytes.academy.admin';
    const adminPassword = 'StrongPass@BetterBytesAcademy';
    const personalUser = 'K18-NhatTQ';
    const personalPassword = 'Nhat03121998@';
    let testRole = '';

    //Function login
    async function login(page: Page, username: string, password: string) {
        await page.getByRole('textbox', { name: 'Username or Email Address' }).fill(username);
        await page.getByRole('textbox', { name: 'Password' }).fill(password);
        await page.getByRole('button', { name: 'Log In' }).click();
    };

    //Function logout
    async function logout(page: Page) {
        await page.getByText('Howdy', { exact: false }).hover();
        await page.waitForTimeout(1000);
        await page.getByText('Log Out', { exact: true }).click();
        await page.waitForTimeout(1000);

    };

    //Function to add user
    async function addUser(page: Page, username: string, password: string) {
        await page.getByText('Add User', { exact: true }).nth(0).click();
        await page.waitForTimeout(1000);
        await page.getByRole('textbox', { name: 'Username (required)' }).fill(username);
        await page.getByRole('textbox', { name: 'Email (required)' }).fill('NhatTQ@gmail.com');
        await page.getByRole('textbox', { name: 'First Name' }).fill('K18');
        await page.getByRole('textbox', { name: 'Last Name' }).fill('NhatTQ');
        await page.getByRole('textbox', { name: 'Password' }).clear();
        await page.waitForTimeout(1000);
        await page.getByRole('textbox', { name: 'Password' }).fill(password);
        await page.getByText('Send the new user', { exact: false }).nth(1).click();
    };

    //Function to delete user
    async function deleteUser(page: Page, role: string) {
        await page.getByText(`${role}`, { exact: true }).nth(1).hover();
        await page.getByText('Delete', { exact: true }).nth(2).click();

        if (role === 'Editor') {
            await page.getByLabel('Delete all content').click();
        };

        await page.getByRole('button', { name: 'Confirm Deletion' }).click();
        await expect(page.getByText('User deleted', { exact: false })).toBeVisible();
    }

    test.beforeEach(async ({ page }) => {
        await page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php');
        await page.waitForTimeout(2000);

        //Login to the admin account
        await login(page, adminUser, adminPassword);

        //Checking if the URL is correct
        await expect(page).toHaveURL(/wp-admin/);
        await expect(page.getByRole('heading', { level: 1 })).toContainText('Dashboard');
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

        await test.step('Accessing the user management screen', async () => {
            await page.getByText('Users', { exact: true }).nth(0).click();
            //Checking if the Heading User is visible
            await expect(page.getByRole('heading', { level: 1 })).toContainText('Users');
            //Checking if the button Add User is enabled
            await expect(page.getByText('Add User', { exact: true }).nth(0)).toBeEnabled();
        });
    });

    test('@ACC_001: Create account with editor permission', async ({ page }) => {
        testRole = 'Editor';
        await test.step('Adding new user information', async () => {
            await addUser(page, personalUser, personalPassword);
        });

        await test.step('Selecting the editor role', async () => {
            await page.getByRole('combobox', { name: 'Role' }).click();
            await page.getByRole('combobox', { name: 'Role' }).selectOption('editor');
            await page.getByRole('button', { name: 'Add User' }).click();
            //Checking the notification after create
            await expect(page.getByText('New User created.', { exact: false })).toBeVisible();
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
                await expect(page.getByRole('link', { name: `${menuShow1[i]}`, exact: true })).toBeVisible();
            };
            for (let j = 0; j < menuHide1.length; j++) {
                await expect(page.getByRole('link', { name: `${menuHide1[j]}`, exact: true })).toBeHidden();
            };

        });
    });

    test('@ACC_002: Create account with subscriber permission', async ({ page }) => {
        testRole = 'Subscriber';
        await test.step('Adding new user information', async () => {
            await addUser(page, personalUser, personalPassword);
        });

        await test.step('Selecting the subscriber role', async () => {
            await page.getByRole('combobox', { name: 'Role' }).click();
            await page.getByRole('combobox', { name: 'Role' }).selectOption('subscriber');
            await page.getByRole('button', { name: 'Add User' }).click();

            //Checking the notification after create
            await expect(page.getByText('New User created.', { exact: false })).toBeVisible();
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
                await expect(page.getByRole('link', { name: `${menuShow1[i]}`, exact: true })).toBeVisible();
            };
            for (let j = 0; j < menuHide1.length; j++) {
                await expect(page.getByRole('link', { name: `${menuHide1[j]}`, exact: true })).toBeHidden();
            };
        });
    });

    test.afterEach(async ({ page }) => {
        //Log out the created account
        await logout(page);

        //Log in with the admin account
        await login(page, adminUser, adminPassword);

        //Finding the newly created account to delete
        await page.getByText('Users', { exact: true }).nth(0).click();
        await page.getByRole('searchbox', { name: 'Search Users' }).fill(personalUser);
        await page.getByRole('button', { name: 'Search Users' }).click();
        await page.waitForTimeout(3000);

        //Delete the created account
        await deleteUser(page, testRole);
    });
});

