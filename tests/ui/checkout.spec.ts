import { expect, test } from '../../src/fixtures/base.fixture';

test(
  'logged-in user completes checkout',
  { tag: ['@regression', '@ui'] },
  async ({ authenticatedPage, productInCart, cartPage, checkoutPage }) => {
    await cartPage.expectProductInCart(productInCart);
    await cartPage.proceedToCheckout();
    await checkoutPage.continueToBillingAddress();
    await checkoutPage.continueToPayment();
    await checkoutPage.selectPayment('Cash on Delivery');
    await checkoutPage.confirmOrder();
    await expect(authenticatedPage).toHaveURL(/checkout/);
    await expect(checkoutPage.successMessage).toContainText('Payment was successful');
  },
);
