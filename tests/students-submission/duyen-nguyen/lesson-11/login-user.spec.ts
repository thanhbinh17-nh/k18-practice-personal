import { expect, test } from '@playwright/test'

const URL = 'https://material.playwrightvn.com/api/user-management/v1';

const accounts = [
    { name: "Admin login", email: "admin@example.com", password: "password" },
    { name: "User login", email: "john@example.com", password: "password" }
]
test.describe('Login', () => {
    for (const acc of accounts) {
        test(acc.name, async ({ request }) => {

            const response = await request.post(`${URL}/login.php`, {
                data: {
                    "email": acc.email,
                    "password": acc.password
                }
            });
            const responseJson = await response.json();
            console.log(responseJson);

            expect(response.status()).toBe(200);
            expect(responseJson).toHaveProperty('data.token');
            expect(responseJson.data.token).toBeTruthy();
            expect(typeof responseJson.data.token).toBe('string');
        });
    }
});