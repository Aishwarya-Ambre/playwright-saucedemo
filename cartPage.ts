import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly checkoutBtn: Locator;

  constructor(private page: Page) {
    this.checkoutBtn = page.locator('[data-test="checkout"]');
  }

  async assertItemInCart(name: string) {
    await expect(this.page.locator('.cart_item').filter({ hasText: name })).toBeVisible();
  }

  async goToCheckout() {
    await this.checkoutBtn.click();
  }
}
