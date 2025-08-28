import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';


test.describe('Authentication', () => {
  test.use({ storageState: undefined });

  test('User can login successfully', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user', 'secret_sauce');
    await login.assertOnInventory();
  });

  test('Shows error for invalid credentials', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('wrong_user', 'wrong_pass');
    await expect(login.error).toBeVisible();
  });
});
