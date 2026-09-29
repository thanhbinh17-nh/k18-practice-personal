import { APIRequestContext, expect } from '@playwright/test';

interface CreateUser {
    name: string;
    email: string;
    password: string;
    facebook: string;
    avatar: string;
    hobbies: string;
    role: string;
}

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

export class UserAPIPage {
    request: APIRequestContext;
    baseURL: string;
    token: string = '';
    id!: number;

    constructor(request: APIRequestContext) {
        this.request = request;
        this.baseURL = 'https://material.playwrightvn.com/api/user-management/v1';

    }

    // Login admin → lấy token để gọi các API cần authentication
    async login(email: string, password: string) {

        const responseLogin = await this.request.post(`${this.baseURL}/login.php`, {
            data: {
                email,
                password
            }
        });

        expect(responseLogin.status()).toBe(200);
        const loginJSON = await responseLogin.json();
        this.token = loginJSON.data.token

        return loginJSON;
    }

    // Tạo user mới → lưu id của user vừa tạo để dùng cho các bước sau
    async createUser(user: CreateUser) {

        const responseCreateUser = await this.request.post(`${this.baseURL}/users.php`, {
            headers: {
                'Authorization': `Bearer ${this.token}`
            },
            data: user
        });

        expect(responseCreateUser.status()).toBe(201);

        const createUserJSON = await responseCreateUser.json();

        this.id = createUserJSON.user.id;

        return createUserJSON;   
    }

    // Lấy danh sách user → tìm user vừa tạo bằng id
    async getUser() {

        const responGetUser = await this.request.get(`${this.baseURL}/users.php`, {
            headers: {
                'Authorization': `Bearer ${this.token}`
            }
        });

        expect(responGetUser.status()).toBe(200);

        const getUserJSON = await responGetUser.json();

        const newUser = getUserJSON.users.find(
            (user: User) => user.id === this.id
        );
        return newUser;
    }

    // Xóa user vừa tạo
    async deleteUser() {

        const responseCreateUser = await this.request.delete(`${this.baseURL}/users.php`, {
            headers: {
                'Authorization': `Bearer ${this.token}`
            },
            data: { id: this.id }
        });

        expect(responseCreateUser.status()).toBe(200);

        const deleteUserJSON = await responseCreateUser.json();

        return deleteUserJSON;
    }
}








