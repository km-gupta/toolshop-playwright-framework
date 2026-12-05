import { test as base, Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { UsersApi } from '../api/UsersApi';
import { RegisteredUser } from '../data/userFactory';
import { AccountPage } from '../pages/AccountPage';
import { AUTH_TOKEN_KEY } from '../config/constants';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { ProductsApi } from '../api/ProductsApi';

type Fixtures = {
  authenticatedPage: Page;
  loginPage: LoginPage;
  homePage: HomePage;
  accountPage: AccountPage;
  productPage: ProductPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  productInCart: string;
  usersApi: UsersApi;
  productsApi: ProductsApi;
  productName: string;
  registeredUser: RegisteredUser;
};

export const test = base.extend<Fixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  accountPage: async ({ page }, use) => {
    await use(new AccountPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  usersApi: async ({ request }, use) => {
    await use(new UsersApi(request));
  },
  productsApi: async ({ request }, use) => {
    await use(new ProductsApi(request));
  },
  productName: async ({ productsApi }, use) => {
    const { data } = await productsApi.getProducts();
    const product = data.find((p) => p.in_stock);
    if (!product) {
      throw new Error('No in-stock product found in the first page of /products');
    }
    await use(product.name);
  },
  productInCart: async ({ homePage, productPage, productName }, use) => {
    await homePage.goto();
    await homePage.openProduct(productName);
    await productPage.addToCart();
    await productPage.openCart();

    await use(productName);
  },
  authenticatedPage: async ({ page, usersApi, registeredUser }, use) => {
    const access_token = await usersApi.loginAndGetToken(
      registeredUser.email,
      registeredUser.password,
    );

    await page.addInitScript(
      ([key, value]) => localStorage.setItem(key, value),
      [AUTH_TOKEN_KEY, access_token],
    );
    await use(page);
  },
  registeredUser: async ({ usersApi }, use) => {
    const user = await usersApi.createRegisteredUser();
    await use(user);

    // teardown: admin deletes the user
    await usersApi.deleteUserAsAdmin(user.id);
  },
});

export { expect } from '@playwright/test';
