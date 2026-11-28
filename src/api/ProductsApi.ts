import { APIRequestContext, expect } from '@playwright/test';
import { API_URL } from '../config/env';
import { ProductsResponse } from './types';

export class ProductsApi {
  constructor(private request: APIRequestContext) {}

  async getProducts(): Promise<ProductsResponse> {
    const response = await this.request.get(`${API_URL}/products`);
    expect(response.status()).toBe(200);
    return (await response.json()) as ProductsResponse;
  }
}
