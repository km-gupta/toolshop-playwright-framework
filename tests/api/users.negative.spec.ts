import { ErrorResponse } from '../../src/api/types';
import { test, expect } from '../../src/fixtures/base.fixture';

test.describe('Delete user API (negative)', { tag: ['@api', '@regression'] }, () => {
  test('normal user cannot delete a user', async ({ usersApi, registeredUser }) => {
    const userToken = await usersApi.loginAndGetToken(
      registeredUser.email,
      registeredUser.password,
    );

    const response = await usersApi.deleteUserRaw(registeredUser.id, userToken);

    expect(response.status()).toBe(403);
    const body = (await response.json()) as ErrorResponse;
    expect(body.message).toBe('Forbidden');
  });

  test('request without a token is rejected', async ({ usersApi, registeredUser }) => {
    const response = await usersApi.deleteUserRaw(registeredUser.id);

    expect(response.status()).toBe(401);
    const body = (await response.json()) as ErrorResponse;
    expect(body.message).toBe('Unauthorized');
  });
});
