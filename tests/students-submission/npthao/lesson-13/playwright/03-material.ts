import { expect } from '@playwright/test';
import { test } from './00-fixture';

test('Kiểm tra trang material và heading', async ({ materialPage }) => {
    // a. Go to material page
    //await materialPage.page.goto('https://material.playwrightvn.com/');

    // b. Assert heading "Tài liệu học automation test" visible
    await expect(
        materialPage.page.getByRole('heading', { name: 'Tài liệu học automation test' })
    ).toBeVisible();

    // c. Code của test 
        await test.step("Step 2: Click Register Page", async () => {
        await materialPage.registerLink.click();
    });
 
    await test.step("Step 3: Fill Username/Email", async () => {
        await materialPage.usernameInput.fill("Thanh");
        await materialPage.emailInput.fill("thao@email.com");
    });
 
    await test.step("Step 4: Check Gender Radio", async () => {
        expect(await materialPage.isFemaleChecked()).toBeFalsy();
        await materialPage.checkGenderFemale();
        await materialPage.verifyFemaleChecked();
    });
 
    await test.step("Step 5: Select Hobbies Checkbox", async () => {
        expect(await materialPage.isTravelingChecked()).toBeFalsy();
        await materialPage.selectHobbyTraveling();
        await materialPage.verifyTravelingChecked();
    });
 
    await test.step("Step 6: Select Interests Option", async () => {
        await materialPage.selectInterests(['Technology']);
        await materialPage.verifyInterestsSelected(['Technology']);
    });
 
    await test.step("Step 7: Select Country", async () => {
        await materialPage.selectCountry("Australia");
        await materialPage.verifyCountrySelected("Australia");
    });
 
    await test.step("Step 8: Select DOB", async () => {
        await materialPage.fillDob("2001-09-15");
        await materialPage.verifyDob("2001-09-15");
    });
 
    await test.step("Step 9: Upload Profile pic", async () => {
        await materialPage.fileInput.setInputFiles("tests/students-submission/npthao/lesson-10/data-test/data-test.txt");
        await materialPage.verifyFileUploaded("data-test.txt");
    });
 
    await test.step("Step 10: Input Biography", async () => {
        await materialPage.bioTextarea.fill("abcd");
        await materialPage.verifyBio("abcd");
    });
 
    await test.step("Step 11: Click Register", async () => {
        await materialPage.submitButton.click();
    });

    // d. Log ra console dòng text "End of test"
    console.log('End of test');
});