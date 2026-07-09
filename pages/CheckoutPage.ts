import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly finishButton: Locator;
  readonly orderConfirmationHeader: Locator;
  readonly orderConfirmationContainer: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="firstName"], #first-name');
    this.lastNameInput = page.locator('[data-test="lastName"], #last-name');
    this.postalCodeInput = page.locator('[data-test="postalCode"], #postal-code');
    this.continueButton = page.locator('[data-test="continue"], #continue');
    this.cancelButton = page.locator('[data-test="cancel"], #cancel');
    this.finishButton = page.locator('[data-test="finish"], #finish');
    this.orderConfirmationHeader = page.locator('.complete-header');
    this.orderConfirmationContainer = page.locator('#checkout_complete_container');
    this.backHomeButton = page.locator('[data-test="back-to-products"], #back-to-products');
  }

  async fillInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continueToOverview(): Promise<void> {
    await this.continueButton.click();
  }

  async finishCheckout(): Promise<void> {
    await this.finishButton.click();
  }

  async getConfirmationHeaderText(): Promise<string> {
    return (await this.orderConfirmationHeader.textContent()) || '';
  }

  async isOrderCompleteVisible(): Promise<boolean> {
    return await this.orderConfirmationContainer.isVisible();
  }
}
