import { APIRequestContext, APIResponse } from "@playwright/test";
import { LoginRequest, CreateUserRequest, UpdateUserRequest } from "./user-management.types";

export class UserManagementAPI {
    private request: APIRequestContext;
    private baseUrl: string;

    constructor(
        request: APIRequestContext,
        baseUrl = 'https://material.playwrightvn.com/api/user-management/v1'
    ) {
        this.request = request;
        this.baseUrl = baseUrl;
    }

    async login(
        loginData: LoginRequest
    ): Promise<APIResponse> {
        return this.request.post(`${this.baseUrl}/login.php`, {
            data: loginData
        });
    }

    // Create a new user
    async createUser(
        token: string,
        userData: CreateUserRequest
    ): Promise<APIResponse> {
        return this.request.post(`${this.baseUrl}/users.php`, {
            data: userData,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
    }

    // Get a list of users
    async getUsers(
        token: string
    ): Promise<APIResponse> {
        return this.request.get(`${this.baseUrl}/users.php`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
    }

    // Update a user
    async updateUser(
        token: string,
        userData: UpdateUserRequest
    ): Promise<APIResponse> {
        return this.request.put(`${this.baseUrl}/users.php`, {
            data: userData,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
    }

    // Delete a user
    async deleteUser(
        token: string,
        userId: number
    ): Promise<APIResponse> {
        return this.request.delete(`${this.baseUrl}/users.php`, {
            data: { id: userId },
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
    }
}
