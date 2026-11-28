import {test, expect} from "@playwright/test";

test.describe("AUTH - Authentication", async() => {
    test.beforeEach(async({page}) => {
        await test.step("Go to admin page", async()=>{
        await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin");
        });
    });
    test("AUTH_001-Login fail", async({page}) => {

        const loginfield = await page.locator("//input[@id='user_login']");
        await expect(loginfield).toBeEnabled();
        await page.locator("//input[@id='user_login']").fill("dieu");
        await page.locator("//input[@id='user_pass']").fill("pass");
        await page.locator("//input[@id='wp-submit']").click();
        
        const verifyError = await page.locator("//div[@id='login_error']");
        await expect(verifyError).toHaveClass('notice notice-error');
    });
    test("AUTH_002-Login success", async({page}) => {

        await page.locator("//input[@id='user_login']").fill("betterbytes.academy.admin");
        await page.locator("//input[@id='user_pass']").fill("StrongPass@BetterBytesAcademy");
        await page.locator("//input[@id='wp-submit']").click();

        const homescreen = await page.locator("//div[@class='wrap']/child::h1")
        await expect(homescreen).toContainText('Dashboard');
        await expect(page).toHaveURL("https://pw-practice-dev.playwrightvn.com/wp-admin/");
        
    });
});