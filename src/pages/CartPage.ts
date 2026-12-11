import { Locator, Page, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly productTitles: Locator;
  readonly quantityInputs: Locator;
  readonly cartTotal: Locator;
  readonly proceedButton: Locator;
  readonly removeButtons: Locator;
  readonly lineTotals: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productTitles = page.getByTestId('product-title');
    this.quantityInputs = page.getByTestId('product-quantity');
    this.cartTotal = page.getByTestId('cart-total');
    this.proceedButton = page.getByTestId('proceed-1');
    this.removeButtons = page.locator('a.btn.btn-danger').first();
    this.lineTotals = page.getByTestId('cart-total');
    // No data-test exists on this element, so we match its text inside the cart component.
    this.emptyCartMessage = page
      .locator('app-cart')
      .getByText('The cart is empty', { exact: false });
  }

  async expectProductInCart(name: string): Promise<void> {
    await expect(this.productTitles.getByText(name, { exact: true })).toBeVisible();
  }

  async expectQuantity(quantity: number): Promise<void> {
    await expect(this.quantityInputs).toHaveValue(String(quantity));
  }

  async proceedToCheckout(): Promise<void> {
    await this.proceedButton.click();
  }

  async setQuantity(quantity: number): Promise<void> {
    await this.quantityInputs.first().fill(String(quantity));
    await this.quantityInputs.first().press('Enter');
  }

  async removeFirstItem(): Promise<void> {
    await this.removeButtons.first().click();
  }
}
