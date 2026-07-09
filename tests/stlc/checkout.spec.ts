import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

test.describe('Traditional STLC - Checkout & Order Confirmation Suite', () => {
  test('Complete end-to-end checkout and verify order confirmation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await inventoryPage.goToCart();

    await cartPage.proceedToCheckout();
    await checkoutPage.fillInformation('John', 'Doe', '90210');
    await checkoutPage.continueToOverview();

    await checkoutPage.finishCheckout();

    await expect(checkoutPage.orderConfirmationContainer).toBeVisible();
    const headerText = await checkoutPage.getConfirmationHeaderText();
    expect(headerText).toContain('Thank you for your order!');
  });
});
