import { test, expect } from '@playwright/test';
import { UserManagementAPI } from './user-management.api';
import { CreateUserRequest, CreateUserResponse, DeleteUserResponse, LoginResponse, UserListResponse } from './user-management.types';

test.describe('Lesson 12 - User Management API POM', () => {
    let userManagementAPI: UserManagementAPI;

    test.beforeEach(({ request }) => {
        userManagementAPI = new UserManagementAPI(request);
    });

    test('Test 1: Login success', async () => {
        await test.step('Step 1: Login with admin account', async () => {
            const response = await userManagementAPI.login({
                email: 'admin@example.com',
                password: 'password'
            });

            expect(response.status()).toBe(200);
            expect(response.headers()['content-type']).toContain('application/json');

            const responseBody: LoginResponse = await response.json();

            expect(responseBody.success).toBe(true);
            expect(responseBody.data.token).toEqual(expect.any(String));
            expect(responseBody.data.token.length).toBeGreaterThan(0);

            expect(responseBody.data.user).toMatchObject({
                email: 'admin@example.com',
                role: 'admin'
            });

            expect(responseBody.data.user.id).toEqual(expect.any(Number));
            expect(responseBody.data.user.id).toBeGreaterThan(0);
            expect(responseBody.data.user.name).toEqual(expect.any(String));
            expect(responseBody.data.user.name.length).toBeGreaterThan(0);
            expect(responseBody.data.expires_in).toEqual(expect.any(Number));
            expect(responseBody.data.expires_in).toBeGreaterThan(0);
        });

        await test.step('Step 2: Login with user account', async () => {
            const response = await userManagementAPI.login({
                email: 'john@example.com',
                password: 'password'
            });

            expect(response.status()).toBe(200);
            expect(response.headers()['content-type']).toContain('application/json');

            const responseBody: LoginResponse = await response.json();

            expect(responseBody.success).toBe(true);
            expect(responseBody.data.token).toEqual(expect.any(String));
            expect(responseBody.data.token.length).toBeGreaterThan(0);

            expect(responseBody.data.user).toMatchObject({
                email: 'john@example.com',
                role: 'user'
            });

            expect(responseBody.data.user.id).toEqual(expect.any(Number));
            expect(responseBody.data.user.id).toBeGreaterThan(0);
            expect(responseBody.data.user.name).toEqual(expect.any(String));
            expect(responseBody.data.user.name.length).toBeGreaterThan(0);
            expect(responseBody.data.expires_in).toEqual(expect.any(Number));
            expect(responseBody.data.expires_in).toBeGreaterThan(0);
        });
    });

    test('Test 2: Create a new user', async () => {
        let adminToken = '';
        let createdUserId: number | undefined;

        const newUser: CreateUserRequest = {
            name: 'Automation User',
            email: `automation-${Date.now()}@example.com`,
            password: 'password',
            facebook: 'https://facebook.com/automationuser',
            avatar: 'https://example.com/avatar.png',
            hobbies: 'Reading, Traveling',
            role: 'user'
        };

        await test.step('Pre-condition: Login with admin account', async () => {
            const loginResponse = await userManagementAPI.login({
                email: 'admin@example.com',
                password: 'password'
            });

            expect(loginResponse.status()).toBe(200);
            expect(loginResponse.headers()['content-type']).toContain('application/json');

            const loginResponseBody: LoginResponse = await loginResponse.json();

            expect(loginResponseBody.success).toBe(true);
            expect(loginResponseBody.data.token).toEqual(expect.any(String));
            expect(loginResponseBody.data.token.length).toBeGreaterThan(0);

            expect(loginResponseBody.data.user).toMatchObject({
                email: 'admin@example.com',
                role: 'admin'
            });

            adminToken = loginResponseBody.data.token;
        });

        try {
            await test.step('Step 1: Create a new user', async () => {
                const createResponse = await userManagementAPI.createUser(adminToken, newUser);

                expect(createResponse.status()).toBe(201);
                expect(createResponse.headers()['content-type']).toContain('application/json');

                const createResponseBody: CreateUserResponse = await createResponse.json();

                expect(createResponseBody.success).toBe(true);
                expect(createResponseBody.user).toBeDefined();
                expect(createResponseBody.user.id).toEqual(expect.any(Number));
                expect(createResponseBody.user.id).toBeGreaterThan(0);

                expect(createResponseBody.user).toMatchObject({
                    name: newUser.name,
                    email: newUser.email,
                    facebook: newUser.facebook,
                    avatar: newUser.avatar,
                    hobbies: newUser.hobbies,
                    role: newUser.role,
                    is_active: 1
                });

                expect(createResponseBody.user).not.toHaveProperty('password');

                createdUserId = createResponseBody.user.id;
            });

            await test.step('Step 2: Verify user appears in user list', async () => {
                const listResponse = await userManagementAPI.getUsers(adminToken);

                expect(listResponse.status()).toBe(200);
                expect(listResponse.headers()['content-type']).toContain('application/json');

                const listResponseBody: UserListResponse = await listResponse.json();

                expect(listResponseBody.success).toBe(true);
                expect(Array.isArray(listResponseBody.users)).toBe(true);

                const createdUser = listResponseBody.users.find(user => user.id === createdUserId);

                expect(createdUser).toBeDefined();

                expect(createdUser).toMatchObject({
                    id: createdUserId,
                    name: newUser.name,
                    email: newUser.email,
                    facebook: newUser.facebook,
                    avatar: newUser.avatar,
                    hobbies: newUser.hobbies,
                    role: newUser.role,
                    is_active: 1
                });

                expect(createdUser).not.toHaveProperty('password');
            });
        } finally {
            await test.step('Post-condition: Delete the created user', async () => {
                if (createdUserId === undefined) {
                    return;
                }

                const deleteResponse = await userManagementAPI.deleteUser(adminToken, createdUserId);

                expect(deleteResponse.status()).toBe(200);
                expect(deleteResponse.headers()['content-type']).toContain('application/json');

                const deleteResponseBody: DeleteUserResponse = await deleteResponse.json();

                expect(deleteResponseBody.success).toBe(true);
                expect(deleteResponseBody.deleted.id).toEqual(expect.any(String));
                expect(Number(deleteResponseBody.deleted.id)).toBe(createdUserId);
                expect(deleteResponseBody.deleted.message).toEqual(expect.any(String));
                expect(deleteResponseBody.deleted.message.length).toBeGreaterThan(0);
            });
        }
    });
});