import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { ProductPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

test.describe('Traditional STLC - Full Regression Suite', () => {
  test('Complete End-to-End Regression flow across all SauceDemo pages', async ({ page }) => {
    const startTime = Date.now();

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // 1. Login
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    expect(await inventoryPage.getPageTitleText()).toContain('Products');

    // 2. Product Details
    await inventoryPage.openProductDetailsByName('Sauce Labs Fleece Jacket');
    expect(await productPage.getProductNameText()).toContain('Sauce Labs Fleece Jacket');
    await productPage.addToCart();
    await productPage.goBackToProducts();

    // 3. Inventory & Cart Management
    await inventoryPage.addItemToCartByName('Sauce Labs Onesie');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    // 4. Cart Page verification & Item Removal
    await inventoryPage.goToCart();
    expect(await cartPage.getCartItemCount()).toBe(2);
    await cartPage.removeItemByName('Sauce Labs Onesie');
    expect(await cartPage.getCartItemCount()).toBe(1);

    // 5. Checkout flow
    await cartPage.proceedToCheckout();
    await checkoutPage.fillInformation('Alice', 'Smith', '10001');
    await checkoutPage.continueToOverview();
    await checkoutPage.finishCheckout();

    // 6. Order Confirmation
    await expect(checkoutPage.orderConfirmationContainer).toBeVisible();
    expect(await checkoutPage.getConfirmationHeaderText()).toContain('Thank you for your order!');

    const duration = Date.now() - startTime;
    console.log(`[STLC Regression] Complete E2E run finished in ${duration}ms.`);
  });
});
