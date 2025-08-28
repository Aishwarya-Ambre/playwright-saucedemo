import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly sortSelect: Locator;
  readonly cartLink: Locator;

  constructor(private page: Page) {
    this.sortSelect = page.locator('[data-test="product-sort-container"]');
    this.cartLink = page.locator('#shopping_cart_container');
  }

  async addToCartByName(name: string) {
    const item = this.page.locator('.inventory_item').filter({ hasText: name });
    await item.locator('button:has-text("Add to cart")').click();
  }

  async removeFromCartByName(name: string) {
    const item = this.page.locator('.inventory_item').filter({ hasText: name });
    await item.locator('button:has-text("Remove")').click();
  }

  async openCart() {
    await this.cartLink.click();
  }


async sortBy(option: 'Name (A to Z)' | 'Name (Z to A)' | 'Price (low to high)' | 'Price (high to low)') {
  await this.sortSelect.selectOption({ label: option });
}


  async getFirstItemName() {
    return this.page.locator('.inventory_item_name').first().innerText();
  }

  async getItemPrice(name: string) {
    const item = this.page.locator('.inventory_item').filter({ hasText: name });
    const priceText = await item.locator('.inventory_item_price').innerText();
    return Number(priceText.replace('$', ''));
  }
}
