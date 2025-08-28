import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';

const ITEM = 'Sauce Labs Backpack';

test.describe('Cart', () => {
  test('Add & remove items updates cart badge', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await page.goto('/inventory.html');

    await inventory.addToCartByName(ITEM);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    await inventory.removeFromCartByName(ITEM);
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });

  test('Item appears in cart and proceeds to checkout', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);

    await page.goto('/inventory.html');
    await inventory.addToCartByName(ITEM);
    await inventory.openCart();
    await cart.assertItemInCart(ITEM);
    await cart.goToCheckout();
    await expect(page).toHaveURL(/checkout-step-one/);
  });
});
