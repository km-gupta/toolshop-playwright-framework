import { test, expect } from '../../src/fixtures/base.fixture';

test.describe('invalid credentials', { tag: ['@ui', '@regression'] }, () => {
  test('shows an error for invalid credentials', async ({ loginPage, registeredUser }) => {
    await loginPage.goto();
    await loginPage.login(registeredUser.email, 'wrong_password');

    await expect(loginPage.errorMessage).toBeVisible();
  });
});
