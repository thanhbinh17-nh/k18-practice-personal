import { test, expect } from '../lesson-13/fixtures';
import { RegisterPage } from './01-pom';

test.describe('Material Base Page Tests', () => {
    const username = 'Nguyen Thi Hai Yen';
    const email = 'yen.nguyen@example.com';

    test('Open and verify page', async ({ materialPage }) => {
        const page = materialPage.page;
        const registerPage = new RegisterPage(page);

        await test.step('Go to Register Page', async () => {
            await registerPage.gotoPage('register');
        });

        await test.step('Fill in the form', async () => {
            // Input Username
            await registerPage.fillUsername(username);

            // Input Email
            await registerPage.fillEmail(email);

            // Select Gender
            await registerPage.checkGender('female');

            // Select Hobbies
            await page.locator('//input[@id="reading"]').check();
            await page.locator('//input[@id="traveling"]').check();
            await page.locator('//input[@id="cooking"]').check();

            // Select Interests
            await page.locator('//select[@id="interests"]').selectOption({ value: 'music' });

            // Select Country
            await page.locator('//select[@id="country"]').selectOption({ value: 'uk' });

            // Input Date of Birth
            await page.locator('//input[@id="dob"]').fill('1994-04-12');

            // Input Profile Picture
            await page.locator('#profile').setInputFiles(
                'tests/students-submission/yen-nguyen/lesson-10/orange-png-png_75700.jpg'
            );

            // Input Biography
            await page.locator('#bio').fill(
                'I am a detail-oriented and quality-driven Software QA Engineer with experience working with technical documentation, system requirements, and complex test cases. I excel at analyzing system logic, handling large-scale test data, and collaborating effectively across teams to ensure software runs smoothly and accurately before launch.'
            );

            // Input Rate Us
            await page.locator('#rating').evaluate((el: HTMLInputElement) => {
                el.value = '8';
                el.dispatchEvent(new Event('input', { bubbles: true }));
            });

            // Input Favorite Color
            await page.locator('//*[@id="favcolor"]').evaluate((el: HTMLInputElement) => {
                el.value = '#00ffb3';
                el.dispatchEvent(new Event('input', { bubbles: true }));
            });

            // Select Newsletter
            await page.locator('//*[@id="newsletter"]').check();

            // Enable Feature
            await page.locator('#toggleOption').evaluate((el: HTMLInputElement) => {
                el.checked = true;
                el.dispatchEvent(new Event('input', { bubbles: true }));
                el.dispatchEvent(new Event('change', { bubbles: true }));
            });

            // Star Rating
            const rating = 4.5;
            const maxRating = 5;
            const box = await page.locator('#starRating').boundingBox();

            if (!box) {
                throw new Error('Không tìm thấy vùng Star Rating');
            }

            await page.mouse.click(
                box.x + box.width * (rating / maxRating),
                box.y + box.height / 2
            );

            // Input Custom Date
            await page.locator('//*[@id="customDate"]').evaluate(
                (el: HTMLInputElement) => {
                    el.value = '2026-07-22';
                    el.dispatchEvent(new Event('input', { bubbles: true }));
                }
            );
        });

        await test.step('Click button Register', async () => {
            await page.getByRole('button', { name: 'Register' }).click();
        });

        await test.step('Verify the success information', async () => {
            await expect(page.locator('table')).toContainText(username);
            await expect(page.locator('table')).toContainText(email);
        });
    });
});