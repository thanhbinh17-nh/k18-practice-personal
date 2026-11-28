import test, { expect } from "@playwright/test";

test.describe("dieu", async() => {
    test("login", async({page}) => {
        await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin");
        await page.locator("//input[@id='user_login']").fill("betterbytes.academy.admin");
        await page.locator("//input[@id='user_pass']").fill("StrongPass@BetterBytesAcademy");
        await page.locator("//input[@id='wp-submit']").click();

        const homescreen = await page.locator("//div[@class='wrap']/child::h1")
        await expect(homescreen).toContainText('Dashboard');
        await page.waitForTimeout(10_000);
        await page.locator("//div[text()='Users']").click();
        const userpage = await page.locator("//div[@class='wrap']/h1");
        await expect(userpage).toContainText('User');
    })

});