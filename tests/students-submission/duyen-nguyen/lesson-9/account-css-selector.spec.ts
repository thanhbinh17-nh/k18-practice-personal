import { test, expect } from '@playwright/test'
test.describe('ACCOUNT-account', () => {
    test.beforeEach(async ({ page }) => {
        await test.step('go to login page', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin');
            await page.locator('#user_login').fill('betterbytes.academy.admin');
            await page.locator('#user_pass').fill('StrongPass@BetterBytesAcademy');
            await page.locator('#wp-submit').click();
        });
        await test.step('Đi tới màn quan lý user', async () => {
            await page.locator('#menu-users div.wp-menu-name').click();
            const heading = page.locator('h1.wp-heading-inline');
            await expect(heading).toBeVisible({ timeout: 10_000 });

            const addUserButton = page.locator('div.wrap>a');
            await expect(addUserButton).toBeEnabled({ timeout: 10_000 });
        });
    });

    test.afterEach(async ({ page }) => {
        await test.step('đăng nhập vào account admin và xóa account vừa tạo', async () => {
            //đăng xuất account hiện tại
            const profileName = page.locator('#wp-admin-bar-my-account');
            if (await profileName.count() > 0) {
                await profileName.hover();
                await page.locator('#wp-admin-bar-logout>a').click();
            }
            //await profileName.waitFor({ state: 'visible', timeout: 12000 });// chờ cho đoạn profileName xuất hiện trước khi thực hiện hover lên

            //đăng nhập lại với admin, sau khi đăng xuất account hiện tại
            await page.locator('#user_login').fill('betterbytes.academy.admin');
            await page.locator('#user_pass').fill('StrongPass@BetterBytesAcademy');
            await page.locator('#wp-submit').click();
        });
        await test.step('Đi tới màn quan lý user', async () => {
            await page.locator('#menu-users div.wp-menu-name').click();

            const heading = page.locator('h1.wp-heading-inline');
            await expect(heading).toBeVisible({ timeout: 10_000 });
            const addUserButton = page.locator('div.wrap>a');
            await expect(addUserButton).toBeEnabled({ timeout: 10_000 });

            await page.locator('#user-search-input').fill('videok18_duyen');
            await page.locator('#search-submit').click();

            //thực hiện delete user
            const userFilter = page.locator('#the-list tr:has(a[href="mailto:ntcduyen@gmail.com"])');
            await userFilter.waitFor({ state: "visible", timeout: 10_000 });
            await userFilter.hover();
            await userFilter.locator('span.delete > a').click();
            const radioOption = page.locator('#delete_option0');
            if (await radioOption.count() > 0) await radioOption.check();
            await page.locator('#submit').click();

            //Check account không còn trong danh sách tài khoản
            await page.locator('#user-search-input').fill('videok18_duyen');
            await page.locator('#search-submit').click();
            await expect(userFilter).toBeHidden();
        });
    });

    test('@ACC_001-create account with test editor permission', async ({ page }) => {
        test.setTimeout(60000); //cho time chạy test kéo dài tối đa 60s
        await test.step('thêm mới user editor permission', async () => {
            await page.locator('a[href="user-new.php"]').click();
            await page.waitForLoadState('networkidle'); //fix lỗi thêm user báo "Passwords do not match. Please enter the same password in both password fields."
            await page.locator('#user_login').fill(`videok18_duyen`);
            await page.locator('#email').fill(`ntcduyen@gmail.com`);
            await page.locator('#first_name').fill('videok18');
            await page.locator('#last_name').fill('duyen');
            // await expect (page.locator('//input[@id="pass1"]')).toBeEditable();
            await page.locator('#pass1').fill('NguyenThiCamDuyen@123');
            await page.locator('#role').selectOption('Editor');
            await page.locator('#createusersub').click();
            await expect(page.locator('body')).toContainText('New user created');
        });

        await test.step('đăng xuất & đăng nhập lại với username vừa tạo', async () => {
            const profileName = page.locator('#wp-admin-bar-my-account');
            await profileName.waitFor({ state: 'visible', timeout: 12000 });// chờ cho đoạn profileName xuất hiện trước khi thực hiện hover lên
            await profileName.hover();
            await page.locator('#wp-admin-bar-logout').click();

            //đăng nhập lại với user vừa tạo, sau khi đăng xuất account admin
            await page.locator('#user_login').pressSequentially('videok18_duyen');
            await page.locator('#user_pass').fill('NguyenThiCamDuyen@123');
            await page.locator('#wp-submit').click();

            //Check user được add đúng quyền, chỉ nhìn thấy 1 số menu
            const menuListEditor = ['index.php', 'edit.php', 'upload.php', 'edit.php', 'edit-comments.php', 'profile.php', 'tools.php'];
            for (const menuName of menuListEditor) {
                const menu = page.locator(`#adminmenu>li>a[href="${menuName}"]`);
                await expect(menu).toBeVisible({ timeout: 10_000 });
            };
            const menuListEditortHidden = ['themes.php', 'Users.php', 'Plugins.php'];
            for (const menuNameHidden of menuListEditortHidden) {
                const menuHidden = page.locator(`#adminmenu>li>a[href="${menuNameHidden}"]`);
                await expect(menuHidden).toBeHidden({ timeout: 10_000 });
            };
        });
    });

    test('@ACC_002-Create acccount with subscriber permission', async ({ page }) => {
        test.setTimeout(60000);
        await test.step('Thêm mới user subscribe permission', async () => {
            await page.locator('a[href="user-new.php"]').click();
            await page.waitForLoadState('networkidle'); //fix lỗi thêm user báo "Passwords do not match. Please enter the same password in both password fields."
            await page.locator('#user_login').fill(`videok18_duyen`);
            await page.locator('#email').fill(`ntcduyen@gmail.com`);
            await page.locator('#first_name').fill('videok18');
            await page.locator('#last_name').fill('duyen');
            await page.locator('#pass1').fill('NguyenThiCamDuyen@123');
            await page.locator('#role').selectOption('Subscriber');
            await page.locator('#createusersub').click();
            await expect(page.locator('body')).toContainText('New user created');
        });

        await test.step('Đăng xuát và đăng nhập lại với user name vừa tạo', async () => {
            const profileName2 = page.locator('#wp-admin-bar-my-account');
            await profileName2.waitFor({ state: 'visible', timeout: 12000 });// chờ cho đoạn profileName xuất hiện trước khi thực hiện hover lên
            await profileName2.hover();
            await page.locator('//a[text()="Log Out"]').click();

            //đăng nhập lại với user vừa tạo, sau khi đăng xuất account admin
            await page.locator('#user_login').fill('videok18_duyen');
            await page.locator('#user_pass').fill('NguyenThiCamDuyen@123');
            await page.locator('#wp-submit').click();

            //Check user được add đúng quyền, chỉ nhìn thấy 1 số menu
            const menuListSubscriber = ['index.php', 'profile.php'];
            for (const menuName of menuListSubscriber) {
                const menu = page.locator(`#adminmenu>li>a[href="${menuName}"]`);
                await expect(menu).toBeVisible({ timeout: 10_000 });
            };
            const menuLisSubscribertHidden = ['themes.php', 'Users.php', 'Plugins.php', 'edit.php', 'upload.php', 'edit.php?post_type=page', 'edit-comments.php', 'tools.php'];
            for (const menuNameHidden of menuLisSubscribertHidden) {
                const menuHidden = page.locator(`#adminmenu>li>a[href="${menuNameHidden}"]`)
                await expect(menuHidden).toBeHidden({ timeout: 10_000 });
            };
        });
    });
});