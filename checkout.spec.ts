import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/inventoryPage';
import { CheckoutPage } from '../pages/checkoutPage';
import data from './test-data.json' assert { type: 'json' };

const [A, B] = data.items;

test.describe('Checkout flow', () => {
  test('End-to-end checkout validates totals and completes order', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const checkout = new CheckoutPage(page);

    await page.goto('/inventory.html');

    // Add two items and capture their prices for assertion
    await inventory.addToCartByName(A);
    await inventory.addToCartByName(B);
    const priceA = await inventory.getItemPrice(A);
    const priceB = await inventory.getItemPrice(B);

    // Open cart -> checkout
    await inventory.openCart();
    await page.click('[data-test="checkout"]');

    // Step one: information
    await checkout.fillInformation(data.checkout.first, data.checkout.last, data.checkout.zip);

    // Step two: overview – assert totals
    const itemTotal = await checkout.getItemTotal();
    expect(itemTotal).toBeCloseTo(priceA + priceB, 2);

    const grandTotal = await checkout.getGrandTotal();
    expect(grandTotal).toBeGreaterThan(itemTotal); // includes tax

    // Finish
    await checkout.finish();
    await checkout.assertComplete();
  });
});
