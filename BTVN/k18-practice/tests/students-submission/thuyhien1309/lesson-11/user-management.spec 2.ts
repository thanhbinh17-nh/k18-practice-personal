import { expect, test } from '@playwright/test';
let accessToken: string;
test.describe('Login success', () => {
    test('Login with user admin', async ({ request }) => {
        const response = await request.post('https://material.playwrightvn.com/api/user-management/v1/login.php', {
            data: {
                "email": "admin@example.com",
                "password": "password"
            }
        });
        const responseInfoAdmin = await response.json();
        console.log(responseInfoAdmin);
        expect(response.status()).toBe(200);

    })
    test('Login with user account', async ({ request }) => {
        const response = await request.post('https://material.playwrightvn.com/api/user-management/v1/login.php', {
            data: {
                "email": "john@example.com",
                "password": "password"
            }
        });
        const responseInfoUser = await response.json();
        console.log(responseInfoUser);
        expect(response.status()).toBe(200);

    })
});
test.describe('Create user success', () => {
    test.beforeEach(async ({ request }) => {
        const response = await request.post('https://material.playwrightvn.com/api/user-management/v1/login.php', {
            data: {
                "email": "admin@example.com",
                "password": "password"
            }

        });
        const responseBody = await response.json();
        console.log(responseBody);
        accessToken = responseBody.data.token;

        console.log('Access token:', accessToken);

    });
    test('Create new user', async ({ request }) => {
        const response = await request.post('https://material.playwrightvn.com/api/user-management/v1/users.php', {
            headers: {
                "Authorization": `Bearer ${accessToken}`
            },

            data: {
                "name": "Hien Le6",
                "email": "hienle6@example.com",
                "password": "password",
                "facebook": "https://facebook.com/newuser",
                "avatar": "https://i.pravatar.cc/150?img=20",
                "hobbies": "Reading, Coding",
                "role": "user"
            }
        });
        expect(response.status()).toBe(201);
        const responseJson = await response.json();
        console.log(responseJson);

    });
    test('Get users list', async ({ request }) => {
        const response = await request.get('https://material.playwrightvn.com/api/user-management/v1/users.php', {
            headers: {
                "Authorization": `Bearer ${accessToken}`
            },
        });
        expect(response.status()).toBe(200);
        const responseJson = await response.json();
        console.log(responseJson);

    });
    test('Delete user', async ({ request }) => {
        const response = await request.delete('https://material.playwrightvn.com/api/user-management/v1/users.php', {
            headers: {
                "Authorization": `Bearer ${accessToken}`
            },
            data: {

                "id": 235

            }
        });
        expect(response.status()).toBe(200);
        const responseJson = await response.json();
        console.log(responseJson);

    });
});