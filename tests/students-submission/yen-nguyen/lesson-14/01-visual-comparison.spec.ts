import { test, expect } from './fixtures';

test.use({
    video: 'on'
});

const username = 'betterbytes.academy.admin';
const password = 'StrongPass@BetterBytesAcademy';

test.describe('Lesson 14 - Visual Comparison', () => {
    test('WordPress visual comparison', async ({ wordpressPage }) => {
        const page = wordpressPage.page;

        await test.step('Login WordPress', async () => {
            await wordpressPage.openLoginPage();

            await wordpressPage.login(
                username,
                password
            );

            await expect(page).toHaveURL(/wp-admin/);
        });

        await test.step('Visual compare Dashboard', async () => {
            const activity = page.locator('#dashboard_activity');
            const atAGlance = page.locator('#dashboard_right_now');

            await expect(activity).toBeVisible();
            await expect(atAGlance).toBeVisible();

            await expect(page).toHaveScreenshot(
                'dashboard.png',
                {
                    mask: [
                        activity,
                        atAGlance
                    ],

                    maskColor: '#7134eb'
                }
            );
        });

        await test.step('Go to Tags page', async () => {
            await wordpressPage.goToTagsPage();
        });

        await test.step('Visual compare Tags page', async () => {
            const tagList = page.locator('#the-list');

            await expect(page).toHaveScreenshot(
                'tags-page.png',
                {
                    fullPage: true,

                    mask: [
                        tagList
                    ],

                    maskColor: '#7134eb'
                }
            );
        });
    });
});