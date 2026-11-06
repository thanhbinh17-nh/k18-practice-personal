import { expect, request, test } from '@playwright/test'

test('User management', async ({ request }) => {
    const baseURL = 'https://material.playwrightvn.com/api/user-management/v1';
    const newUserdata = {
        "name": "User Duyen",
        "email": `duyen_${Date.now()}@example.com`, //email khác mỗi lần chạy
        "facebook": "https://facebook.com/newuser",
        "avatar": "https://i.pravatar.cc/150?img=20",
        "hobbies": "Reading, Coding",
        "role": "user"
    }
    let token: string;
    let createUserID: number;

    //login admin user >> get token
    await test.step('Login admin user', async () => {
        const loginResponse = await request.post(`${baseURL}/login.php`, {
            data: {
                "email": "admin@example.com",
                "password": "password"
            }
        });

        const loginResponseJson = await loginResponse.json();
        token = loginResponseJson.data.token;
    });

    // Create User
    await test.step('Create User', async () => {

        const createUserResponse = await request.post(`${baseURL}/users.php`, {
            headers: {
                'Authorization': `Bearer ${token}`
            },
            data: {
                ...newUserdata,
                "password": "password"
            }
        });
        const createUserResponseJson = await createUserResponse.json();
        console.log(createUserResponseJson);

        //Check reponse có object user, user có id
        expect(createUserResponse.status()).toBe(201);
        expect(createUserResponseJson.user).toBeDefined();
        expect(createUserResponseJson.user.id).toBeTruthy();

        //check User tạo ra đúng như đầu vào & password không lộ
        expect(createUserResponseJson.user).toMatchObject(newUserdata);
        expect(createUserResponseJson.user).not.toHaveProperty('password');

        //lấy ra id của user vừa tạo
        createUserID = createUserResponseJson.user.id;
    });

    //lấy danh sách user
    await test.step('Get user list', async () => {
        const getUserResponse = await request.get(`${baseURL}/users.php`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        const getUserResponseJson = await getUserResponse.json();
        console.log(getUserResponseJson);

        //kiểm tra user đã tạo có nắm trong danh sách
        expect(getUserResponse.status()).toBe(200);

        const userList = getUserResponseJson.users;
        const foundUser = userList.find((user: any) => {
            return user.id === createUserID;
        });
        expect(foundUser).toBeDefined();
        expect(foundUser).toMatchObject(newUserdata);
    });

    //xóa user đã tạo
    await test.step('Xóa user đã tạo', async () => {
        const deleteUserResponse = await request.delete(`${baseURL}/users.php`, {
            headers: {
                "Authorization": `Bearer ${token}`
            },
            data: {
                "id": createUserID
            }
        });

        expect(deleteUserResponse.status()).toBe(200);
    });
});

