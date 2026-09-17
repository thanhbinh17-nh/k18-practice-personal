import { APIRequestContext } from "@playwright/test";

export interface UserData {
    name: string;
    email: string;
    password: string;
    facebook: string;
    avatar: string;
    hobbies: string;
    role: string;
}

export class UserManagementPage {
    request: APIRequestContext;
    baseUrl: string;

    constructor(request: APIRequestContext) {
        this.request = request;
        this.baseUrl = 'https://material.playwrightvn.com/api/user-management/v1';
    }

    async login(email: string, password: string) {
        return await this.request.post(`${this.baseUrl}/login.php`, {
            data: { email, password }
        });
    }

    async createUser(userData: UserData, accessToken: string) {
        return await this.request.post(`${this.baseUrl}/users.php`, {
            headers: {
                "Authorization": `Bearer ${accessToken}`,
                "Content-Type": "application/json"
            },
            data: userData
        });
    }

    async getUsers(accessToken: string) {
        return await this.request.get(`${this.baseUrl}/users.php`, {
            headers: {
                "Authorization": `Bearer ${accessToken}`
            }
        });
    }

    async deleteUser(userId: number | string, accessToken: string) {
        return await this.request.delete(`${this.baseUrl}/users.php`, {
            headers: {
                "Authorization": `Bearer ${accessToken}`
            },
            data: { id: userId }
        });
    }
}