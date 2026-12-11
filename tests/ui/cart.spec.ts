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

  test('updates the total when the quantity changes', async ({ cartPage, productInCart }) => {
    await cartPage.expectProductInCart(productInCart);
    await expect(cartPage.cartTotal).toContainText('$');
    const totalBefore = await cartPage.cartTotal.innerText();
    await cartPage.setQuantity(2);

    await expect(cartPage.quantityInputs.first()).toHaveValue('2');
    await expect(cartPage.cartTotal).not.toHaveText(totalBefore);
  });

  test('removes a product from the cart', async ({ cartPage, productInCart }) => {
    await cartPage.expectProductInCart(productInCart);

    await cartPage.removeFirstItem();

    await expect(cartPage.productTitles).toHaveCount(0);
    await expect(cartPage.emptyCartMessage).toBeVisible();
  });
});
