import { test , expect} from "@playwright/test";


test.describe("Material site", async () => {

    test.beforeEach(async( {page}) => {
            await test.step("Go to material page", async() =>{
            await page.goto("https://material.playwrightvn.com/");
        });
    })

    test("User registration page", async ({ page }) => {
        //await test.step("Go to material page", async() =>{
       //     await page.goto("https://material.playwrightvn.com/");
        //});

        await test.step("Click to User registration page", async() =>{
            await page.locator("//a[@href='01-xpath-register-page.html']").click();
        }

        );
    });

    test("Product page", async ({ page }) => {
       // await test.step("Go to main screen", async() => {
          //  await page.goto("https://material.playwrightvn.com/");
        //});

        await test.step("Click on Production page", async() => {
            await page.locator("//a[@href='02-xpath-product-page.html']").click();
        });
    });

});