import { expect, test } from '@playwright/test';

test('Basic action', async ({ page }) => {
    await test.step('Navigate to the website', async () => {
        await page.goto('https://material.playwrightvn.com/');
    });


    await test.step('Click on Register Page link', async () => {
        await page.locator('//a[text()="Bài học 1: Register Page (có đủ các element)"]').click();
    });


    await test.step('Điền username', async () => {
        await page.locator('[id="username"]').fill('User Name test');
        await page.locator('[id = "email"]').pressSequentially('T E S T', { delay: 1_000 });
    });

    await test.step('Radio Button/Checkbox', async () => {
        let isCheck = await page.locator('[id="male"]').isChecked();
        console.log('isCheck: ', isCheck);
        await page.locator('[id="male"]').check();
        isCheck = await page.locator('[id="male"]').isChecked();
        console.log('isCheck: ', isCheck);
    });

    await test.step('Select dropdownlist', async () => {
        let selectedContry = await page.locator("#country").selectOption({ label: 'Canada' });
        console.log('Selected Country: ', selectedContry);
    });

    await test.step('upload file', async () => {
        await page.locator('#profile').setInputFiles('/Volumes/Learning/PW_L_Code/pw-course/tests/data-test.txt');
    });

});

test('Basic action - navigate', async ({ page }) => {
    await test.step('Navigate with -refer', async () => {
        await page.goto("https://tailieu.hoctest.com/"), {
            refer: "https://playwrightvn.com/"
        }
    });

    await test.step('Navigate with -timeout', async () => {
        await page.goto("https://tailieu.hoctest.com/"), {
            timeout: 1_000
        }
    });



});

test('Click Area', async ({ page }) => {
    await test.step('Click', async () => {
        await page.goto("https://material.playwrightvn.com/018-mouse.html");
        const clickArea = await page.locator("//div[@id='clickArea']");
        await clickArea.click();
        await clickArea.click({ button: "right" });
        await clickArea.click({ button: "middle" });
        await clickArea.click({ clickCount: 100 });
        await clickArea.click({ force: true }); // KHÔNG NÊN DÙNG - nên auto-waiting
        await clickArea.click({ modifiers: ['Alt'] });
        await clickArea.click({ position: { x: 100, y: 50 } });
        await clickArea.click({ trial: true });
    })
});

test.describe('Input tests', () => {
    test('Input Text', async ({ page }) => {
        await test.step('Test-based ', async () => {
            await page.goto("https://material.playwrightvn.com/03-input-practice.html");
            const input = page.locator("//input[@id='username']");

            //normal fill (like paste)
            await input.fill("Huong-Nqm");

            // with Option
            await input.fill("Huong-Nqm", {
                //force: true, // không nên dùng
                timeout: 1_0000,
            });
            await input.press("A", { // press để nhán 1 phím
                delay: 3_000,
                timeout: 10_000
            });
            await input.press("A", { // press để nhán 1 phím
                delay: 3_000,
                timeout: 10_000
            });
            await input.pressSequentially("A", { // gõ từng chữ 1
                delay: 3_000, // 
                timeout: 10_000
            });

        })
    });

    test('Input Date', async ({ page }) => {
        await test.step('Input birthday ', async () => {
            await page.goto("https://material.playwrightvn.com/03-input-practice.html");
            const birthdayInput = page.locator("//input[@id='birthday']");
            await birthdayInput.fill("2026-10-25");  //YYYY-MM-DD
        })
    });

    test('Input DateTime-local', async ({ page }) => {
        await test.step('Input dateTimeLocal', async () => {
            await page.goto("https://material.playwrightvn.com/03-input-practice.html");
            const meetingInput = page.locator("//input[@id='meeting']");
            await meetingInput.fill("2026-10-25T15:23"); //format: YYYY-MM-DDTHH:mm
        })
    });

    test('Input Time', async ({ page }) => {
        await test.step('Input Alarm', async () => {
            await page.goto("https://material.playwrightvn.com/03-input-practice.html");
            const timeInput = page.locator("#alarm");
            await timeInput.fill("15:23"); //format: HH:mm
        })
    });

    test('Input Moth', async ({ page }) => {
        await test.step('Input start Month', async () => {
            await page.goto("https://material.playwrightvn.com/03-input-practice.html");
            const timeInput = page.locator("#start-month");
            await timeInput.fill("2026-10"); //format: YYYY:MM
        })
    });

    test('Input Week', async ({ page }) => {
        await test.step('Input week', async () => {
            await page.goto("https://material.playwrightvn.com/03-input-practice.html");
            const timeInput = page.locator("#work-week");
            await timeInput.fill("2026-W13"); //format: YYYY:Www , ví dụ 2025W12
        })
    });

});

test.describe('Selection Input', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("https://material.playwrightvn.com/03-input-practice.html");
    });
    // ======= CHECKBOX ======
    test("Checkbox - check and uncheck single", async ({ page }) => {
        const agreeTerm = page.locator("#agree-terms");
        const subcrible = page.locator("#subscribe");

        //check checkBox
        await agreeTerm.check()
        let isChecked = await agreeTerm.isChecked();
        console.log(isChecked);

        // Uncheck checkbox (the checkbox is checked by default)
        isChecked = await subcrible.isChecked();
        console.log(isChecked);
        await subcrible.uncheck();
        isChecked = await subcrible.isChecked();
        console.log(isChecked);
    });

    // ======= Radio button ===========
    test("Checkbox - Radio Button", async ({ page }) => {
        const maleRadioBtn = page.locator("input[name='gender'][value='male']");
        const femaleRadioBtn = page.locator("input[name='gender'][value='female']");

        // Select male
        await maleRadioBtn.check();
        await expect(maleRadioBtn).toBeChecked();

        // Select female -> uncheck male
        await femaleRadioBtn.check();
        await expect(femaleRadioBtn).toBeChecked();
        await expect(maleRadioBtn).not.toBeChecked();

    });

    // ======= Select dropdownlist ===========//
    test("Select - single dropdownlist by value", async ({ page }) => {
        const countrySelect = page.locator("#country");
        await countrySelect.selectOption("us");
        await expect(countrySelect).toHaveValue("us");
    });

    test("Select - single dropdownlist by label", async ({ page }) => {
        const countrySelect = page.locator("#country");
        await countrySelect.selectOption({ label: "Japan" });
        await expect(countrySelect).toHaveValue("jp");
    });

    test("Select - multi select", async ({ page }) => {
        const languageSelect = page.locator("#languages");
        await languageSelect.selectOption(["vi", "cn"]);

    });

    test("Select - with opt Group", async ({ page }) => {
        const citySelect = page.locator("#city");

        // Select from VietName group
        await citySelect.selectOption("hcm");
        await expect(citySelect).toHaveValue("hcm");

        //Select from USA group
        await citySelect.selectOption("la");
        await expect(citySelect).toHaveValue("la");
    });

    // ======= DATALIST ===========    
    test("Datalist - Fill with suggestion", async ({ page }) => {
        const frameworkInput = page.locator("#framework");
        // Fill directly (datalist provides autocomplete suggestions)
        await frameworkInput.fill("Selenium");
        await expect(frameworkInput).toHaveValue("Selenium");
    });

    test("Datalist - Fill with custom value", async ({ page }) => {
        const frameworkInput = page.locator("#framework");
        // Fill a value not in datalist 
        await frameworkInput.fill("Robot Framework");
        await expect(frameworkInput).toHaveValue("Robot Framework");
    });

});

test.describe('Upload tests', () => {
    test("Single file upload - using setInputFiles", async ({ page }) => {
        await page.goto("https://material.playwrightvn.com/030-upload.html"); 
        
        await page.locator("#singleFile").setInputFiles("tests/data-test.txt");
        await page.locator("#uploadSingle").click();
    });
});

test.describe('Hover', () => {
    test('Hover tests', async ({ page }) => {
        await page.goto("https://material.playwrightvn.com/pages/003-hover.html");
        await page.locator("#tooltip-top").hover();
    });
});

