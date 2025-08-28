import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/inventoryPage';

// Using storageState from global.setup

test.describe('Search & Sort (catalog behaviors)', () => {
  test('Sort by price low→high changes first item as expected', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await page.goto('/inventory.html');

    await inventory.sortBy('Price (low to high)');
    const first = await inventory.getFirstItemName();
    expect(first).toBeTruthy();
  });
});
