import { Page, Locator } from '@playwright/test';

export class TagPage {
  readonly page: Page;
  readonly tagList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.tagList = page.locator('#the-list'); 
  }

  async goto() {
    await this.page.goto('/wp-admin/edit-tags.php?taxonomy=post_tag');
    
  }
}