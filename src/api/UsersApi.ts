import { APIRequestContext, APIResponse, expect } from '@playwright/test';
import { ADMIN_USER, API_URL } from '../config/env';
import { createUser, NewUser, RegisteredUser } from '../data/userFactory';
import { LoginResponse, RegisterResponse } from './types';

export class UsersApi {
  constructor(private request: APIRequestContext) {}

  async login(email: string, password: string) {
    return this.request.post(`${API_URL}/users/login`, { data: { email, password } });
  }

  async loginAndGetToken(email: string, password: string): Promise<string> {
    const response = await this.login(email, password);
    expect(response.status(), 'Login failed').toBe(200);
    const body = (await response.json()) as LoginResponse;
    return body.access_token;
  }

  async register(user: NewUser) {
    return this.request.post(`${API_URL}/users/register`, { data: user });
  }

  async registerRaw(payload: Record<string, unknown>) {
    return this.request.post(`${API_URL}/users/register`, { data: payload });
  }

  async createRegisteredUser(): Promise<RegisteredUser> {
    const user = createUser();
    const response = await this.register(user);
    expect(response.status(), `Register failed: ${await response.text()}`).toBe(201);
    const { id } = (await response.json()) as RegisterResponse;
    return { ...user, id };
  }

  async deleteUserRaw(id: string, token?: string): Promise<APIResponse> {
    return await this.request.delete(`${API_URL}/users/${id}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
  }

  async deleteUser(id: string, adminToken: string): Promise<void> {
    const response = await this.deleteUserRaw(id, adminToken);
    expect(response.status(), `Delete user failed: ${await response.text()}`).toBe(204);
  }

  async deleteUserAsAdmin(id: string): Promise<void> {
    const adminToken = await this.loginAndGetToken(ADMIN_USER.email, ADMIN_USER.password);
    await this.deleteUser(id, adminToken);
  }

  async deleteIfCreated(response: APIResponse): Promise<void> {
    if (response.status() !== 201) {
      return;
    }
    const { id } = (await response.json()) as RegisterResponse;
    await this.deleteUserAsAdmin(id);
  }
}
