import { test, expect } from '../../src/fixtures/base.fixture';
import loginCases from '../../src/data/loginCases.json';
import { LoginResponse } from '../../src/api/types';
import { randomUUID } from 'crypto';

test.describe('Login API', { tag: ['@api', '@regression'] }, () => {
  test('returns an access token for valid credentials', async ({ usersApi, registeredUser }) => {
    const res = await usersApi.login(registeredUser.email, registeredUser.password);
    expect(res.status()).toBe(200);

    const body = (await res.json()) as LoginResponse;
    expect(body.access_token).toEqual(expect.any(String));
  });

  for (const { name, email, password, status } of loginCases) {
    test(`login rejected: ${name}`, async ({ usersApi }) => {
      const uniqueEmail = email.replace('{id}', randomUUID());
      const response = await usersApi.login(uniqueEmail, password);
      expect(response.status()).toBe(status);
    });
  }

  test('rejects a wrong password for an existing user', async ({ usersApi, registeredUser }) => {
    const response = await usersApi.login(registeredUser.email, 'wrong_password');
    expect(response.status()).toBe(401);
  });
});
