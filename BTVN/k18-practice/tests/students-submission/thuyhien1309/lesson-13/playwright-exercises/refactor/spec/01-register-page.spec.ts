import { test } from '../fixture/material.fixture';

test('Register Page', async ({ materialPage }) => {
    await test.step('Click Bài học 1', async () => {
        await materialPage.click();
    });

    await test.step('Fill username and email', async () => {
        await materialPage.fillUsername('Hien Le');
        await materialPage.fillEmail('lethuyhien1309@gmail.com');
    });

    await test.step('Select gender', async () => {
        await materialPage.fillRadioMale();
    });

    await test.step('Fill checkbox', async () => {
        await materialPage.fillCheckbox('Cooking');
    });

    await test.step('Fill SelectorInterests', async () => {
        await materialPage.fillSelectorInterests('technology');
    });

    await test.step('Fill SelectorCountry', async () => {
        await materialPage.fillSelectorCountry('canada');
    });

    await test.step('Fill InputDate', async () => {
        await materialPage.fillInputDate('1997-09-13');
    });


    await test.step('Fill InputBiography', async () => {
        await materialPage.fillInputBiography('Automation testing với Playwright');
    });

    await test.step('Fill InputRate', async () => {
        await materialPage.fillInputRate('5');
    });

    await test.step('Fill InputColor', async () => {
        await materialPage.fillInputColor('#ff0000');
    });

    await test.step('Fill CheckboxSubscribe', async () => {
        await materialPage.fillCheckboxSubscribe();
    });

    await test.step('Fill Toggle', async () => {
        await materialPage.fillToggle();
    });

    await test.step('Fill Rate', async () => {
        await materialPage.fillRate();
    });

    await test.step('Submit Form', async () => {
        await materialPage.fillSubmitButton();
    });
});