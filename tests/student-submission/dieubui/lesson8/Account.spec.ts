import {test, expect, Locator} from "@playwright/test";
const newUser = 'E010_DIEU';
const newPass = 'Dieu@12345678998';
//const newUser2 = 'E010_DIEU';

test.describe("ACCOUNT-Account", async() => {
    test.beforeEach(async({page}) =>{
        await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin");
        //input login credential
        const admin = 'betterbytes.academy.admin';
        const admin_pass = 'StrongPass@BetterBytesAcademy';
        await page.locator("//input[@id='user_login']").fill(admin);
        await page.locator("//input[@id='user_pass']").fill(admin_pass);
        await page.locator("//input[@id='wp-submit']").click();
        //verify homescreen
        const homescreen = await page.locator("//div[@class='wrap']/child::h1")
        await expect(homescreen).toContainText('Dashboard');
    });

    test.afterEach(async({page}) =>{
        await page.locator("//li[@id='wp-admin-bar-my-account']").hover();
        page.on('dialog', async dialog => {
            await dialog.accept();
        });
        await page.locator("//li[@id='wp-admin-bar-logout']/a").click();
        
        await page.goto("https://pw-practice-dev.playwrightvn.com/wp-admin");
        //login with admin user
        const admin = 'betterbytes.academy.admin';
        const admin_pass = 'StrongPass@BetterBytesAcademy';
        await page.locator("//input[@id='user_login']").fill(admin);
        await page.locator("//input[@id='user_pass']").fill(admin_pass);
        await page.locator("//input[@id='wp-submit']").click();

        //go to user page
        await page.locator("//li[@id='menu-users']/child::a").click();

        //select user
        await page.locator(`//a[text()="${newUser}"]`).hover();
        const deletebutton = await page.locator(`//tr[.//strong/a[text()='${newUser}']]//a[@class='submitdelete']`);
        await deletebutton.click();
        const deletconfirm = await page.locator("//div[@class='wrap']/h1");
        await expect(deletconfirm).toContainText('Delete Users');
        const radioBtn = await page.locator("//input[@id='delete_option0']");
            if (await radioBtn.isVisible()) {
                await radioBtn.click();
            }
        await page.locator("//input[@id='submit']").click();
        const deletedmessage = await page.locator("//div[@id='message']").textContent();
        expect(deletedmessage).toContain("User deleted.");

        //search user
        //await page.locator("//input[@id='user-search-input']").fill(newuser);
        //await page.locator("//input[@id='search-submit']").click();
        //await page.locator("//a[text()='${newuser}']").hover();
        //await page.locator("//tr[.//strong/a[text()='${newuser}']]//a[@class='submitdelete']").click();
        //await page.locator("//input[@id='submit']").click();
        //verify deleted message
    });

    test("Create account with editor permission", async({page}) => {
        //click on User navigation bar
        await test.step("Go to user managerment", async()=>{
            await page.locator("//div[text()='Users']").click();
            const userpage = await page.locator("//div[@class='wrap']/h1");
            await expect(userpage).toContainText('User');
        });

        //click vao add user button
        await test.step("Click on Add User button", async()=>{
            await page.locator("//a[@class='page-title-action']").click();
        });
        //fill out information
        await test.step("Fill out user information", async()=>{
            await page.locator("//input[@id='user_login']").fill(newUser);
            await page.locator("//input[@id='email']").fill('dieuhanu@gmail.com');
            await page.locator("//input[@id='first_name']").fill('Bui');
            await page.locator("//input[@id='last_name']").fill('Dieu');
        //await page.locator("//button[@class='button wp-generate-pw hide-if-no-js']").click();
        //await page.locator("//select[@id='role']").click();
        //remove the default pass
            await page.locator("//input[@id='pass1']").fill('');
            await page.locator("//input[@id='pass1']").fill(newPass);
            await page.locator("//select[@id='role']").selectOption('editor');
            await page.locator("//input[@id='createusersub']").click();
        });
        //verify user created successfully
        await test.step("Verify user created successfully", async()=>{
            const message = await page.locator("//div[@id='message']").textContent();
            await expect(message).toContain("New user created.");
        });
    
        await test.step("Login with new user above", async() => {
             //logout with admin user
            await page.locator("//li[@id='wp-admin-bar-my-account']").hover();
            page.on('dialog', async dialog => {
            await dialog.accept();
            });
            await page.locator("//li[@id='wp-admin-bar-logout']/a").click();

            const logoutsuccess = await page.locator("//div[@id='login-message']").textContent();
            expect(logoutsuccess).toContain("You are now logged out.");

            //enter new user and pass
            await page.locator("//input[@id='user_login']").fill(newUser);
            await page.locator("//input[@id='user_pass']").fill(newPass);
            await page.locator("//input[@id='wp-submit']").click();
            //verify login success
            await expect(page.locator("//div[@class='wrap']/child::h1")).toHaveText('Dashboard');
            await expect(page.locator("//li[@id='menu-dashboard']")).toBeVisible();
            await expect(page.locator("//li[@id='menu-posts']")).toBeVisible();
            await expect(page.locator("//li[@id='menu-media']")).toBeVisible();
            await expect(page.locator("//li[@id='menu-pages']")).toBeVisible();
            await expect(page.locator("//li[@id='menu-comments']")).toBeVisible();
            await expect(page.locator("//li[@id='menu-users']/a[@href='profile.php']")).toBeVisible();
            await expect(page.locator("//li[@id='menu-tools']")).toBeVisible();
            await expect(page.locator("//li[@id='menu-appearance']")).toBeHidden();
            await expect(page.locator("//li[@id='menu-users']/a[@href='users.php']")).toBeHidden();
            await expect(page.locator("//li[@id='menu-plugins']")).toBeHidden();
        });
    
    });
    
    test("Create account with subscriber permission", async({page}) => {
        //click on User navigation bar
        await test.step("Go to user managerment", async()=>{
            await page.locator("//div[text()='Users']").click();
            const userpage = await page.locator("//div[@class='wrap']/h1");
            await expect(userpage).toContainText('User');
        });

            //click vao add user button
        await test.step("Create user", async()=>{
            await page.locator("//div[@class='wrap']/child::a").click();
            await expect(page.locator("//div[@class='wrap']/child::h1")).toHaveText('Add User');
        });
        await test.step("Fill out user information", async()=>{
            await page.locator("//input[@id='user_login']").fill(newUser);
            await page.locator("//input[@id='email']").fill('dieuhanu@gmail.com');
            await page.locator("//input[@id='first_name']").fill('Bui');
            await page.locator("//input[@id='last_name']").fill('Dieu');
            await page.locator("//input[@id='pass1']").fill('');
            await page.locator("//input[@id='pass1']").fill(newPass);
            await page.locator("//select[@id='role']").selectOption('subscriber');
            await page.locator("//input[@id='createusersub']").click();
        });
        await test.step("Verify user created successfully", async()=>{
            await expect(page.locator("//div[@id='message']")).toContainText("New user created.");
        });
        await test.step("Login with new user above", async() => {
                //logout with admin user
            await page.locator("//li[@id='wp-admin-bar-my-account']").hover();
            page.on('dialog', async dialog => {
            await dialog.accept();
            });
            await page.locator("//li[@id='wp-admin-bar-logout']/a").click();

            const logoutsuccess = await page.locator("//div[@id='login-message']").textContent();
            expect(logoutsuccess).toContain("You are now logged out.");

            //enter new user and pass
            await page.locator("//input[@id='user_login']").fill(newUser);
            await page.locator("//input[@id='user_pass']").fill(newPass);
            await page.locator("//input[@id='wp-submit']").click();

           //verify login success
           await expect(page.locator("//li[@id='menu-dashboard']")).toBeVisible();
           await expect(page.locator("//li[@id='menu-users']/a[@href='profile.php']")).toBeVisible();    
        
            await expect(page.locator("//li[@id='menu-appearance']")).toBeHidden();
            await expect(page.locator("//li[@id='menu-users']/a[@href='users.php']")).toBeHidden();
            await expect(page.locator("//li[@id='menu-plugins']")).toBeHidden();
            await expect(page.locator("//li[@id='menu-posts']")).toBeHidden();
            await expect(page.locator("//li[@id='menu-media']")).toBeHidden();
            await expect(page.locator("//li[@id='menu-pages']")).toBeHidden();
            await expect(page.locator("//li[@id='menu-comments']")).toBeHidden();
            await expect(page.locator("//li[@id='menu-tools']")).toBeHidden();
           
        });

    });

        

   

    


});