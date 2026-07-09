import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';

test.describe('Traditional STLC - Cart & Inventory Suite', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('Add product to cart and verify badge counter increments', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.addItemToCartByName('Sauce Labs Bolt T-Shirt');
    await expect(inventoryPage.cartBadge).toHaveText('2');
  });

  test('Remove product from cart updates badge counter', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeItemFromCartByName('Sauce Labs Backpack');
    const badgeText = await inventoryPage.getCartBadgeCount();
    expect(badgeText).toBe('0');
  });
});
