import { test, expect } from '../../src/fixtures/base.fixture';

test.describe('Cart', { tag: ['@ui', '@regression'] }, () => {
  test('adds a product to the cart', async ({ homePage, productPage, productName }) => {
    await homePage.goto();
    await homePage.openProduct(productName);
    await expect(productPage.productName).toHaveText(productName);
    await productPage.addToCart();
    await productPage.expectCartQuantity(1);
  });

  test('cart shows the added product', async ({ cartPage, productInCart }) => {
    await cartPage.expectProductInCart(productInCart);
    await cartPage.expectQuantity(1);
    await expect(cartPage.cartTotal).toContainText('$');
  });
});
