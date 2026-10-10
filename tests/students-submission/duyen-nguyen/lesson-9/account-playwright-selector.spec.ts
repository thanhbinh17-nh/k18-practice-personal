import { test, expect } from '@playwright/test'
import { loginUser } from './helpers/authen-helpers';
import { enterUserPage } from './helpers/enter-userpage-helper';
import { logout } from './helpers/logout-helpers';
import { addUser } from './helpers/adduser-helpers';

test.describe('ACCOUNT-account', () => {
    test.beforeEach(async ({ page }) => {
        await test.step('go to login page & Login', async () => {
            //gọi authen-helper để login admin user
            await loginUser(page, 'betterbytes.academy.admin', 'StrongPass@BetterBytesAcademy');
        });
        await test.step('Đi tới màn quan lý user', async () => {
            //gọi enter-userpage-helper để đi đến page Users
            await enterUserPage(page);
        });
    });

    test.afterEach(async ({ page }) => {
        await test.step('đăng nhập vào account admin và xóa account vừa tạo', async () => {
            await logout(page);
            //đăng nhập lại với admin, sau khi đăng xuất account hiện tại
            await loginUser(page, 'betterbytes.academy.admin', 'StrongPass@BetterBytesAcademy');
        });
        await test.step('Đi tới màn quan lý user', async () => {
            await enterUserPage(page);
            await page.getByRole('searchbox', { name: "Search Users" }).fill('videok18_duyen');
            await page.getByRole('button', { name: 'Search Users' }).click();

            //thực hiện delete user
            const selectRow = page.getByRole('row').filter({ hasText: 'videok18_duyen' });
            await selectRow.hover();
            await selectRow.getByRole('link', { name: 'Delete' }).click();
            const radioOption = page.getByRole('radio', { name: 'Delete all content.' });
            await expect(page.getByRole('button', { name: 'Confirm Deletion' })).toBeVisible();
            if (await radioOption.count() > 0) await radioOption.check();
            await page.getByRole('button', { name: 'Confirm Deletion' }).click();

            //Check user đã được delete thành công
            const userDeleted = page.getByText('videok18_duyen', { exact: true })
            await expect(userDeleted).toBeHidden();
        });
    });

    test('@ACC_001-create account with test editor permission', async ({ page }) => {
        test.setTimeout(60000); //cho time chạy test kéo dài tối đa 60s
        await test.step('thêm mới user editor permission', async () => {
            await addUser(page, 'videok18_duyen', 'ntcduyen@gmail.com', 'videok18', 'duyen', 'NguyenThiCamDuyen@123', 'Editor');
        });

        await test.step('đăng xuất & đăng nhập lại với username vừa tạo', async () => {
            await logout(page);
            //đăng nhập lại với user vừa tạo, sau khi đăng xuất account admin
            await loginUser(page, 'videok18_duyen', 'NguyenThiCamDuyen@123');

            //Check user được add đúng quyền, chỉ nhìn thấy 1 số menu
            //dùng regex để sửa lỗi khi có tồn tại comment chờ duyệt, so sánh text Comments bị fail
            const menuListEditor = [/^Dashboard\b/, /^Posts\b/, /^Media\b/, /^Pages\b/, /^Comments\b/, /^Profile\b/, /^Tools\b/];
            for (const menuName of menuListEditor) {
                const menu = page.getByRole('link', { name: menuName });
                await expect(menu).toBeVisible({ timeout: 10_000 });
            };
            const menuListEditortHidden = ['Appearance', 'Users', /^Plugins\b/];
            for (const menuNameHidden of menuListEditortHidden) {
                const menuHidden = page.getByRole('link', { name: menuNameHidden, exact: true });
                await expect(menuHidden).toBeHidden({ timeout: 10_000 });
            };
        });
    });

    test('@ACC_002-Create acccount with subscriber permission', async ({ page }) => {
        test.setTimeout(60000);
        await test.step('Thêm mới user subscribe permission', async () => {
            await addUser(page, 'videok18_duyen', 'ntcduyen@gmail.com', 'videok18', 'duyen', 'NguyenThiCamDuyen@123', 'Subscriber');
        });

        await test.step('Đăng xuât và đăng nhập lại với user name vừa tạo', async () => {
            await logout(page);
            //đăng nhập lại với user vừa tạo, sau khi đăng xuất account admin
            await loginUser(page, 'videok18_duyen', 'NguyenThiCamDuyen@123');
            //Check user được add đúng quyền, chỉ nhìn thấy 1 số menu
            const menuListSubscriber = ['Dashboard', 'Profile'];
            for (const menuName of menuListSubscriber) {
                const menu = page.getByRole('link', { name: menuName, exact: true });
                await expect(menu).toBeVisible({ timeout: 10_000 });
            };
            const menuLisSubscribertHidden = ['Appearance', 'Users', 'Plugins', 'Posts', 'Media', 'Pages', /^Comments\b/, 'Tools'];
            for (const menuNameHidden of menuLisSubscribertHidden) {
                const menuHidden = page.getByRole('link', { name: menuNameHidden, exact: true });
                await expect(menuHidden).toBeHidden({ timeout: 10_000 });
            };
        });
    });
});