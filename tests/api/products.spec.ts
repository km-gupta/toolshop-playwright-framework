import { test, expect } from '../../src/fixtures/base.fixture';
import { ProductsApi } from '../../src/api/ProductsApi';

test.describe('product list', { tag: ['@api', '@smoke'] }, () => {
  test('GET /products returns a product list', async ({ request }) => {
    const productsApi = new ProductsApi(request);
    const { data } = await productsApi.getProducts();
    expect(data.length).toBeGreaterThan(0);

    expect(data[0]).toMatchObject({
      id: expect.any(String),
      name: expect.any(String),
      price: expect.any(Number),
    });
  });
});
