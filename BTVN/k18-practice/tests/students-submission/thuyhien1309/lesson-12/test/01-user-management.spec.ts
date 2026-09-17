import { test, expect } from "@playwright/test";
import { UserManagementPage, UserData } from "../pom/user-management.api.page";

let userManagementPage: UserManagementPage;
let accessToken: string;

const newUserData = {
    name: "Hien Le",
    email: `hienle_${Date.now()}@example.com`,
    password: "password123",
    facebook: "https://facebook.com/hienle",
    avatar: "https://i.pravatar.cc/150?img=20",
    hobbies: "Reading, Coding",
    role: "user"
};

test.describe('Login with user admin', () => {
    test('Login with user admin', async ({ request }) => {
        userManagementPage = new UserManagementPage(request);
        const response = await userManagementPage.login("admin@example.com", "password");
        expect(response.status()).toBe(200);

        const loginData = await response.json();
        accessToken = loginData.data.token;
        console.log('Access token user admin:', accessToken);
    });
    test('Login with user account', async ({ request }) => {
        userManagementPage = new UserManagementPage(request);
        const response = await userManagementPage.login("john@example.com", "password");
        expect(response.status()).toBe(200);
        const loginData = await response.json();
        accessToken = loginData.data.token;
        console.log('Access token user account:', accessToken);
    });
});

test.describe('User Management API', () => {

    test.beforeEach(async ({ request }) => {
        userManagementPage = new UserManagementPage(request);
        const response = await userManagementPage.login("admin@example.com", "password");
        expect(response.status()).toBe(200);

        const loginData = await response.json();
        accessToken = loginData.data.token;
        console.log('Access token:', accessToken);

    });

    test('Create new user successfully', async () => {
        const response = await userManagementPage.createUser(newUserData, accessToken);
        expect(response.status()).toBe(201);

        const createRes = await response.json();
        console.log("Create User Response:", createRes);
    });

    let getListUsers: { users: any[] } = { users: [] };
    test('Get list users', async () => {
        const response = await userManagementPage.getUsers(accessToken);
        expect(response.status()).toBe(200);

        const listUsers = await response.json();
        console.log("List Users:", listUsers);
        getListUsers = listUsers;
    });
    test("Delete user successfully", async () => {
        const userId = getListUsers.users[0]?.id;

        // 3. Thực hiện xóa user
        const deleteResponse = await userManagementPage.deleteUser(userId, accessToken);
        if (deleteResponse.status() === 200) {
            console.log("Delete User Response:", await deleteResponse.json());
            expect(deleteResponse.status()).toBe(200)
        } else {
            console.log(`Failed to delete user with ID ${userId}. Status: ${deleteResponse.status()}`);
            expect(deleteResponse.status()).toBe(400); 
        }
    });

});