import { test, expect } from '@playwright/test';
import { LoginPage, userAdmin } from '../01-excercises/login';
import { DashboardPage } from '../01-excercises/dashboard';
import { TagPage } from '../01-excercises/tag-page';

test.use({
  baseURL: 'https://pw-practice-dev.playwrightvn.com',

});

test('So sánh screenshot Dashboard và trang Tag', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const tagPage = new TagPage(page);

  // b. Login
  await loginPage.goto();
  await loginPage.login(userAdmin.username, userAdmin.password);

  // c. Trang Dashboard
  const atAGlance = page.locator('#dashboard_right_now');
  const activity = page.locator('#dashboard_activity');

  await expect(atAGlance).toBeVisible();
  await expect(activity).toBeVisible();

  await expect(page).toHaveScreenshot('dashboard.png', {
    mask: [atAGlance, activity],
    maskColor: '#7134eb',
    animations: 'disabled',
  });
  console.log('Mask:', await atAGlance.count(), await activity.count());

  //d. Trang Tag

  await tagPage.goto();
  await expect(tagPage.tagList).toBeVisible();

  await expect(page).toHaveScreenshot('tag-page.png', {
    fullPage: true,
    mask: [
      tagPage.tagList,
    ],
    maskColor: '#7134eb',
    animations: 'disabled',

  });
});