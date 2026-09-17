import { test, expect } from '@playwright/test';

const baseURL =
  'https://material.playwrightvn.com/api/user-management/v1';

type User = {
  id: number;
  name: string;
  email: string;
  facebook?: string | null;
  avatar?: string | null;
  hobbies?: string | null;
  role: 'admin' | 'user';
  is_active: number;
  created_at?: string;
  updated_at?: string;
};

type LoginResponse = {
  success: boolean;
  data: {
    token: string;
    user: User;
    expires_in: number;
  };
};

type CreateUserRequest = {
  name: string;
  email: string;
  password: string;
  facebook?: string;
  avatar?: string;
  hobbies?: string;
  role: 'admin' | 'user';
};

type CreateUserResponse = {
  success: boolean;
  user: User;
};

type UserListResponse = {
  success: boolean;
  users: User[];
};

type DeleteUserResponse = {
  success: boolean;
  deleted: {
    id: string;
    message: string;
  };
};

test.describe('Lesson 11 - User Management API', () => {
  test.beforeAll(async ({ request }) => {
    const resetResponse = await request.post(
      `${baseURL}/reset.php`
    );

    const resetResponseBody = await resetResponse.json();

    console.log('Reset status:', resetResponse.status());
    console.log('Reset response:', resetResponseBody);

    expect(resetResponse.status()).toBe(200);
    expect(resetResponseBody.success).toBe(true);
  });

  test('Test 1: Login success', async ({ request }) => {
    await test.step(
      'Step 1: Login with admin account',
      async () => {
        const response = await request.post(
          `${baseURL}/login.php`,
          {
            data: {
              email: 'admin@example.com',
              password: 'password'
            }
          }
        );

        const rawResponseBody = await response.json();

        console.log('Admin login status:', response.status());
        console.log('Admin login response:', rawResponseBody);

        expect(response.status()).toBe(200);

        expect(response.headers()['content-type']).toContain(
          'application/json'
        );

        const responseBody =
          rawResponseBody as LoginResponse;

        expect(responseBody.success).toBe(true);

        expect(responseBody.data.token).toEqual(
          expect.any(String)
        );

        expect(
          responseBody.data.token.length
        ).toBeGreaterThan(0);

        expect(responseBody.data.user).toMatchObject({
          email: 'admin@example.com',
          role: 'admin'
        });

        expect(responseBody.data.user.id).toEqual(
          expect.any(Number)
        );

        expect(
          responseBody.data.user.id
        ).toBeGreaterThan(0);

        expect(responseBody.data.user.name).toEqual(
          expect.any(String)
        );

        expect(
          responseBody.data.user.name.length
        ).toBeGreaterThan(0);

        expect(responseBody.data.expires_in).toEqual(
          expect.any(Number)
        );

        expect(
          responseBody.data.expires_in
        ).toBeGreaterThan(0);
      }
    );

    await test.step(
      'Step 2: Login with user account',
      async () => {
        const response = await request.post(
          `${baseURL}/login.php`,
          {
            data: {
              email: 'john@example.com',
              password: 'password'
            }
          }
        );

        const rawResponseBody = await response.json();

        console.log('User login status:', response.status());
        console.log('User login response:', rawResponseBody);

        expect(response.status()).toBe(200);

        expect(response.headers()['content-type']).toContain(
          'application/json'
        );

        const responseBody =
          rawResponseBody as LoginResponse;

        expect(responseBody.success).toBe(true);

        expect(responseBody.data.token).toEqual(
          expect.any(String)
        );

        expect(
          responseBody.data.token.length
        ).toBeGreaterThan(0);

        expect(responseBody.data.user).toMatchObject({
          email: 'john@example.com',
          role: 'user'
        });

        expect(responseBody.data.user.id).toEqual(
          expect.any(Number)
        );

        expect(
          responseBody.data.user.id
        ).toBeGreaterThan(0);

        expect(responseBody.data.user.name).toEqual(
          expect.any(String)
        );

        expect(
          responseBody.data.user.name.length
        ).toBeGreaterThan(0);

        expect(responseBody.data.expires_in).toEqual(
          expect.any(Number)
        );

        expect(
          responseBody.data.expires_in
        ).toBeGreaterThan(0);
      }
    );
  });

  test('Test 2: Create user success', async ({ request }) => {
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

    await test.step(
      'Pre-condition: Login with admin account',
      async () => {
        const loginResponse = await request.post(
          `${baseURL}/login.php`,
          {
            data: {
              email: 'admin@example.com',
              password: 'password'
            }
          }
        );

        const loginResponseBody: LoginResponse =
          await loginResponse.json();

        expect(loginResponse.status()).toBe(200);

        expect(
          loginResponse.headers()['content-type']
        ).toContain('application/json');

        expect(loginResponseBody.success).toBe(true);

        expect(loginResponseBody.data.token).toEqual(
          expect.any(String)
        );

        expect(
          loginResponseBody.data.token.length
        ).toBeGreaterThan(0);

        expect(loginResponseBody.data.user).toMatchObject({
          email: 'admin@example.com',
          role: 'admin'
        });

        expect(loginResponseBody.data.user.id).toEqual(
          expect.any(Number)
        );

        expect(
          loginResponseBody.data.user.id
        ).toBeGreaterThan(0);

        expect(loginResponseBody.data.user.name).toEqual(
          expect.any(String)
        );

        expect(
          loginResponseBody.data.user.name.length
        ).toBeGreaterThan(0);

        expect(loginResponseBody.data.expires_in).toEqual(
          expect.any(Number)
        );

        expect(
          loginResponseBody.data.expires_in
        ).toBeGreaterThan(0);

        adminToken = loginResponseBody.data.token;
      }
    );

    try {
      await test.step(
        'Step 1: Create a new user',
        async () => {
          const createResponse = await request.post(
            `${baseURL}/users.php`,
            {
              headers: {
                Authorization: `Bearer ${adminToken}`
              },
              data: newUser
            }
          );

          const createResponseBody: CreateUserResponse =
            await createResponse.json();

          expect(createResponse.status()).toBe(201);

          expect(
            createResponse.headers()['content-type']
          ).toContain('application/json');

          expect(createResponseBody.success).toBe(true);
          expect(createResponseBody.user).toBeDefined();

          expect(createResponseBody.user.id).toEqual(
            expect.any(Number)
          );

          expect(
            createResponseBody.user.id
          ).toBeGreaterThan(0);

          expect(createResponseBody.user).toMatchObject({
            name: newUser.name,
            email: newUser.email,
            facebook: newUser.facebook,
            avatar: newUser.avatar,
            hobbies: newUser.hobbies,
            role: newUser.role
          });

          expect(
            createResponseBody.user.is_active
          ).toBe(1);

          expect(
            createResponseBody.user
          ).not.toHaveProperty('password');

          createdUserId = createResponseBody.user.id;
        }
      );

      await test.step(
        'Step 2: Verify user appears in user list',
        async () => {
          const listResponse = await request.get(
            `${baseURL}/users.php`,
            {
              headers: {
                Authorization: `Bearer ${adminToken}`
              }
            }
          );

          const listResponseBody: UserListResponse =
            await listResponse.json();

          expect(listResponse.status()).toBe(200);

          expect(
            listResponse.headers()['content-type']
          ).toContain('application/json');

          expect(listResponseBody.success).toBe(true);

          expect(
            Array.isArray(listResponseBody.users)
          ).toBe(true);

          const createdUser = listResponseBody.users.find(
            user => user.id === createdUserId
          );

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

          expect(createdUser).not.toHaveProperty(
            'password'
          );
        }
      );
    } finally {
      await test.step(
        'Post-condition: Delete the created user',
        async () => {
          if (createdUserId === undefined) {
            return;
          }

          const deleteResponse = await request.delete(
            `${baseURL}/users.php`,
            {
              headers: {
                Authorization: `Bearer ${adminToken}`
              },
              data: {
                id: createdUserId
              }
            }
          );

          const deleteResponseBody: DeleteUserResponse =
            await deleteResponse.json();

          expect(deleteResponse.status()).toBe(200);

          expect(
            deleteResponse.headers()['content-type']
          ).toContain('application/json');

          expect(deleteResponseBody.success).toBe(true);

          expect(deleteResponseBody.deleted.id).toEqual(expect.any(String)
          );

          expect(
            Number(deleteResponseBody.deleted.id)
          ).toBe(createdUserId);

          expect(
            deleteResponseBody.deleted.message
          ).toEqual(expect.any(String));

          expect(
            deleteResponseBody.deleted.message.length
          ).toBeGreaterThan(0);
        }
      );
    }
  });
});