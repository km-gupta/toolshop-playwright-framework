import { Locator, Page } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly proceedToBillingAddress: Locator;
  readonly proceedToPayment: Locator;
  readonly paymentMethod: Locator;
  readonly confirmButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.proceedToBillingAddress = page.getByTestId('proceed-2');
    this.proceedToPayment = page.getByTestId('proceed-3');
    this.paymentMethod = page.getByTestId('payment-method');
    this.confirmButton = page.getByTestId('finish');
    this.successMessage = page.getByTestId('payment-success-message');
  }

  async continueToBillingAddress(): Promise<void> {
    await this.proceedToBillingAddress.click();
  }

  async continueToPayment(): Promise<void> {
    await this.proceedToPayment.click();
  }

  async selectPayment(method: string): Promise<void> {
    await this.paymentMethod.selectOption(method);
  }

  async confirmOrder(): Promise<void> {
    await this.confirmButton.click();
  }
}
