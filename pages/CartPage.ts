import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"], #checkout');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"], #continue-shopping');
  }

  async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  async removeItemByName(productName: string): Promise<void> {
    const item = this.cartItems.filter({ hasText: productName }).first();
    const removeButton = item.locator('button:has-text("Remove")');
    await removeButton.click();
  }

  async removeItemByIndex(index: number = 0): Promise<void> {
    const item = this.cartItems.nth(index);
    const removeButton = item.locator('button:has-text("Remove")');
    await removeButton.click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }
}
