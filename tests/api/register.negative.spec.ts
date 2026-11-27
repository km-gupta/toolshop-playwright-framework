import { test, expect } from '../../src/fixtures/base.fixture';
import { createUser, NewUser } from '../../src/data/userFactory';
import { ValidationErrorResponse } from '../../src/api/types';

const REQUIRED_FIELDS: (keyof NewUser)[] = ['first_name', 'last_name', 'email', 'password'];

test.describe('Register API (negative)', { tag: ['@api', '@regression'] }, () => {
  for (const field of REQUIRED_FIELDS) {
    test(`rejects registration without ${field}`, async ({ usersApi }) => {
      const user: Partial<NewUser> = createUser();
      delete user[field];

      const response = await usersApi.registerRaw(user);
      await usersApi.deleteIfCreated(response);

      expect(response.status()).toBe(422);
      const body = (await response.json()) as ValidationErrorResponse;
      expect(body).toHaveProperty(field);
    });
  }
});
