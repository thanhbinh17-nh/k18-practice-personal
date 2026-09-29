import { test, expect } from '@playwright/test';
import { LoginAPIPage } from './login.api.page';

test.describe('Login success', () => {

    const accounts = {

        admin: {
            email: "admin@example.com",
            password: "password"
        },

        user: {
            email: "duongthuynguyen00@gmail.com",
            password: "password"
        }
    };

    let loginAPIPage: LoginAPIPage;

    test.beforeEach(async ({ request }) => {
        loginAPIPage = new LoginAPIPage(request);
    });

    test('Step 1: Đăng nhập vào tài khoản Admin', async () => {

        const adminLogin = await loginAPIPage.login(
            accounts.admin.email,
            accounts.admin.password
        );

        expect(adminLogin.data.token).toBeDefined();

        console.log(adminLogin)
    });

    test('Step 2: Đăng nhập vào tài khoản User', async () => {

        const userLogin = await loginAPIPage.login(
            accounts.user.email,
            accounts.user.password
        );

        expect(userLogin.data.token).toBeDefined();

        console.log(userLogin)
    });
});