import { Page, Locator, test } from '@playwright/test';
export const userAdmin = {
  username: 'betterbytes.academy.admin',
  password: 'StrongPass@BetterBytesAcademy',
};
export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator("//input[@id='user_login']");
    this.passwordInput = page.locator("//input[@id='user_pass']");
    this.loginButton = page.locator("//input[@id='wp-submit']");
  }

  async goto() {
    await this.page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin');
  }

  async inputUsername(username: string) {
    await test.step('Input username', async () => {
      await this.usernameInput.fill(username);
    });
  }

  async inputPassword(password: string) {
    await test.step('Input password', async () => {
      await this.passwordInput.fill(password);
    });
  }

  async clickLogin() {
    await test.step('Click to login button', async () => {
      await this.loginButton.click();
    });
  }

  async login(username: string, password: string) {
    await this.inputUsername(username);
    await this.inputPassword(password);
    await this.clickLogin();
  }
}