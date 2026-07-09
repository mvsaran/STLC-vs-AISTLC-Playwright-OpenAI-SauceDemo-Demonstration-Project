import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';

test.describe('Traditional STLC - Login Suite', () => {
  test('Successful login with valid standard_user credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    const title = await inventoryPage.getPageTitleText();
    expect(title).toContain('Products');
  });

  test('Failed login with locked_out_user credentials displays error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('locked_out_user', 'secret_sauce');

    const errorMessage = await loginPage.getErrorMessageText();
    expect(errorMessage).toContain('locked out');
  });

  test('Logout successfully from inventory page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.logout();
    await expect(loginPage.loginButton).toBeVisible();
  });
});
