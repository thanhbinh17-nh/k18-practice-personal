import { test, expect } from '@playwright/test';

test.describe('Login success', async () => {

    const baseURL = 'https://material.playwrightvn.com/api/user-management/v1';

    const accounts = {

        admin: {
            email: "admin@example.com",
            password: "password"

        },
        user: {
            email: "duongthuynguyen00@gmail.com",
            password: "password"

        },
    };

    test('Step 1: Đăng nhập vào tài khoản Admin', async ({ request }) => {

        const adminLogin = await request.post(`${baseURL}/login.php`, {
            data: accounts.admin
        });

        const adminLoginResponse = await adminLogin.json();
        console.log(adminLoginResponse);

        expect(adminLogin.status()).toBe(200);
        expect(adminLoginResponse.data.token).toBeDefined();
    });

    test('Step 2: Đăng nhập vào tài khoản User', async ({ request }) => {

        const userLogin = await request.post(`${baseURL}/login.php`, {
            data: accounts.user
        });

        const userLoginResponse = await userLogin.json();
        console.log(userLoginResponse);

        expect(userLogin.status()).toBe(200);
        expect(userLoginResponse.data.token).toBeDefined();

    });
});


test.describe('Create user success', async () => {

    interface User {
        id: number;
        name: string;
        email: string;
        password: string;
        facebook: string;
        avatar: string;
        hobbies: string;
        role: string;
    }

    const baseURL = 'https://material.playwrightvn.com/api/user-management/v1';

    const date = Date.now();

    const accountUser = {
        name: "Duong test",
        email: `ngthuyduongg${date}@gmail.com`,
        password: "password",
        facebook: "https://facebook.com/newuser",
        avatar: "https://i.pravatar.cc/150?img=20",
        hobbies: "Reading, Coding",
        role: "user"
    };

    const accountAdmin = {
        email: "admin@example.com",
        password: "password"
    };

    let id: number;
    let token: string;

    // Pre-condition: Login admin lấy token

    test.beforeAll(async ({ request }) => {

        const adminLogin = await request.post(`${baseURL}/login.php`, {
            data: accountAdmin

        })

        const loginResponJSON = await adminLogin.json();

        expect(adminLogin.status()).toBe(200);
        expect(loginResponJSON.data.token).toBeDefined();

        token = loginResponJSON.data.token

    });

    // Post-condition: Luôn dọn dẹp user dù test step pass hay fail

    test.afterAll(async ({ request }) => {

        if (id) {
            const deleteUser = await request.delete(`${baseURL}/users.php`, {
                headers: { Authorization: `Bearer ${token}` },
                data: { id: id },
            });

            const deleteResponJson = await deleteUser.json();
            console.log(deleteResponJson);

            expect(deleteUser.status()).toBe(200);
        }
    });

    test('Step 1: Tạo user', async ({ request }) => {

        const createUser = await request.post(`${baseURL}/users.php`, {
            headers: {
                'Authorization': `Bearer ${token}`
            },
            data: accountUser
        });

        const createResponJson = await createUser.json();
        console.log(createResponJson);

        expect(createUser.status()).toBe(201);
        expect(createResponJson.user).toBeTruthy();

        id = createResponJson.user.id;
    });

    test('Step 2: Lấy danh sách user và kiểm tra user vừa tạo', async ({ request }) => {

        const getUser = await request.get(`${baseURL}/users.php`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const getResponJson = await getUser.json();
        console.log(getResponJson);

        expect(getUser.status()).toBe(200);

        const newUser = getResponJson.users.find(
            (user:User) => user.id === id
        );
        console.log(newUser);

        expect(newUser).toBeDefined();
    });

});