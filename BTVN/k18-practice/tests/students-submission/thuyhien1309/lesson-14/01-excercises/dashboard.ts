import { Page, Locator } from '@playwright/test';
 
export class DashboardPage {
  readonly page: Page;
  readonly activityBlock: Locator;
  readonly atAGlanceBlock: Locator;
 
  constructor(page: Page) {
    this.page = page;
    this.activityBlock = page.locator('#dashboard_activity');
    this.atAGlanceBlock = page.locator('#dashboard_right_now');
  }
}
 