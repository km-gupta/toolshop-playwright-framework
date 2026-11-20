import { PRODUCT_NAME } from '../../src/config/constants';
import { test, expect } from '../../src/fixtures/base.fixture';

test.describe('Cart', { tag: ['@ui', '@regression'] }, () => {
  test('adds a product to the cart', async ({ homePage, productPage }) => {
    await homePage.goto();
    await homePage.openProduct(PRODUCT_NAME);
    await expect(productPage.productName).toHaveText(PRODUCT_NAME);
    await productPage.addToCart();
    await productPage.expectCartQuantity(1);
  });

  test('cart shows the added product', async ({ cartPage, productInCart }) => {
    await cartPage.expectProductInCart(productInCart);
    await cartPage.expectQuantity(1);
    await expect(cartPage.cartTotal).toContainText('$');
  });
});
