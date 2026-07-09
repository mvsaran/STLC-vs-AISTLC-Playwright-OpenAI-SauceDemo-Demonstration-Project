import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly inventoryItems: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly burgerMenuButton: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.inventoryItems = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.burgerMenuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  async getPageTitleText(): Promise<string> {
    return (await this.pageTitle.textContent()) || '';
  }

  async getInventoryItemCount(): Promise<number> {
    return await this.inventoryItems.count();
  }

  async addItemToCartByIndex(index: number = 0): Promise<void> {
    const item = this.inventoryItems.nth(index);
    const addButton = item.locator('button:has-text("Add to cart")');
    await addButton.click();
  }

  async addItemToCartByName(productName: string): Promise<void> {
    const item = this.inventoryItems.filter({ hasText: productName }).first();
    const addButton = item.locator('button:has-text("Add to cart")');
    await addButton.click();
  }

  async removeItemFromCartByIndex(index: number = 0): Promise<void> {
    const item = this.inventoryItems.nth(index);
    const removeButton = item.locator('button:has-text("Remove")');
    await removeButton.click();
  }

  async removeItemFromCartByName(productName: string): Promise<void> {
    const item = this.inventoryItems.filter({ hasText: productName }).first();
    const removeButton = item.locator('button:has-text("Remove")');
    await removeButton.click();
  }

  async getCartBadgeCount(): Promise<string> {
    if ((await this.cartBadge.count()) === 0) {
      return '0';
    }
    return (await this.cartBadge.textContent()) || '0';
  }

  async openProductDetailsByName(productName: string): Promise<void> {
    await this.page.click(`.inventory_item_name:has-text("${productName}")`);
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  async logout(): Promise<void> {
    await this.burgerMenuButton.click();
    await this.logoutLink.click();
  }
}
