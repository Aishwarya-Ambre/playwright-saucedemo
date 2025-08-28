import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  constructor(public page: Page) {}

  async assertLoggedIn() {
    await expect(this.page.locator('#shopping_cart_container')).toBeVisible();
  }

  cartBadge(): Locator {
    return this.page.locator('.shopping_cart_badge');
  }
}
