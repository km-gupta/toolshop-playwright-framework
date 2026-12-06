import { MATCHING_TERM, UNKNOWN_TERM } from '../../src/config/constants';
import { test, expect } from '../../src/fixtures/base.fixture';

test.describe('Product search', { tag: ['@ui', '@regression'] }, () => {
  test('returns only matching products', async ({ homePage }) => {
    await homePage.goto();
    await homePage.searchFor(MATCHING_TERM);

    await expect(homePage.productNames.first()).toBeVisible();
    await expect(
      homePage.productNames.filter({ hasNotText: new RegExp(MATCHING_TERM, 'i') }),
    ).toHaveCount(0);
  });

  test('shows no results for an unknown term', async ({ homePage }) => {
    await homePage.goto();
    await homePage.searchFor(UNKNOWN_TERM);

    await expect(homePage.productNames).toHaveCount(0);
    await expect(homePage.noResultsMessage).toBeVisible();
  });
});
