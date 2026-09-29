import { APIRequestContext, expect } from '@playwright/test';

export class LoginAPIPage {
    request: APIRequestContext;
    baseURL: string;

    constructor(request: APIRequestContext) {
        this.request = request;
        this.baseURL = 'https://material.playwrightvn.com/api/user-management/v1';

    }

    async login(email: string, password: string) {
        const responseLogin = await this.request.post(`${this.baseURL}/login.php`, {
            data: {
                email,
                password
            }
        });

        expect(responseLogin.status()).toBe(200);

        const responseLoginJSON = await responseLogin.json();

        return responseLoginJSON
    }
};
