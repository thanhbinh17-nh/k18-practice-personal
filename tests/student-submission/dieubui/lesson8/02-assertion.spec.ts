import {test, expect} from "@playwright/test";

test("Demo", async() => {
    expect(1+2).toEqual(3);

    //expect array
    const arr = [1,2,3];
    expect(arr).toHaveLength(3);

    // expect string contains
    const str = "Hello VietNam";
    expect(str).toContain("VietNam");
});

test("Material - non web-first", async({page}) => {
    await test.step("Go to ", async() =>{
        //await page.goto("https://material.playwrightvn.com/");
        //const title = await page.title();
        //expect(title).toContain("Playwright");

        //await page.goto("https://material.playwrightvn.com/01-xpath-register-page.html");
        //const isVisible = await page.locator("//button[@type='submit']").isVisible();
        //expect(isVisible).toEqual(true);
  
        await page.goto("https://material.playwrightvn.com/019-enable-form.html");
        await page.waitForTimeout(10_000);

        const isEnabled = await page.locator("//button[@id='submitButton']").isEnabled();
        expect(isEnabled).toEqual(true);
    })
});

test("Material web-first", async({page}) => {
    await page.goto("https://material.playwrightvn.com/019-enable-form.html");
        const submitbutton = page.locator("//button[@id='submitButton']");
        await expect(submitbutton).toBeEnabled({timeout: 10_000});
});

test("Material page - demo", async({page}) => {
    await page.goto("https://material.playwrightvn.com/01-xpath-register-page.html");

    const containerLocator = page.locator("//div[@id='ancestor']");
    await expect(containerLocator).toHaveClass("container");
});