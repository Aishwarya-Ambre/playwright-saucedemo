import { test } from '@playwright/test';

// A tiny fast suite you can run in CI for quick signal

test('Smoke: inventory loads for logged-in user', async ({ page }) => {
  await page.goto('/inventory.html');
});
