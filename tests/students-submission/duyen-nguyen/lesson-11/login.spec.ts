import { expect, test } from '@playwright/test'

test.describe('Login', () => {
    test('Admin login', async ({ request }) => {
        const URL = 'https://material.playwrightvn.com/api/user-management/v1';
        const response = await request.post(`${URL}/login.php`, {
            data: {
                "email": "admin@example.com",
                "password": "password"
            }
        });
        const responseJson = await response.json();
        console.log(responseJson);

        expect(response.status()).toBe(200);

        expect(responseJson).toHaveProperty('data.token');
        expect(responseJson.data.token).toBeTruthy();
        expect(typeof responseJson.data.token).toBe('string');
    });

     test('User login', async ({ request }) => {
        const URL = 'https://material.playwrightvn.com/api/user-management/v1';
        const response = await request.post(`${URL}/login.php`, {
            data: {
                "email": "john@example.com",
                "password": "password"
            }
        });
        const responseJson2 = await response.json();
        console.log(responseJson2);

        expect(response.status()).toBe(200);

        expect(responseJson2).toHaveProperty('data.token');
        expect(responseJson2.data.token).toBeTruthy();
        expect(typeof responseJson2.data.token).toBe('string');
    });
});