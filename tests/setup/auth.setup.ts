import { AUTH_TOKEN_KEY } from '../../src/config/constants';
import { createUser } from '../../src/data/userFactory';
import { test as setup } from '../../src/fixtures/base.fixture';
import path from 'path';
import fs from 'fs/promises';
import { RegisterResponse } from '../../src/api/types';

const AUTH_FILE = path.join(__dirname, '../../playwright/.auth/user.json');
const META_FILE = path.join(__dirname, '../../playwright/.auth/meta.json');

setup('authenticate and save session', async ({ page, usersApi }) => {
  await fs.mkdir(path.dirname(META_FILE), { recursive: true });
  const user = createUser();
  const registerResponse = await usersApi.register(user);
  const { id } = (await registerResponse.json()) as RegisterResponse;
  await fs.writeFile(META_FILE, JSON.stringify({ id }));

  const access_token = await usersApi.loginAndGetToken(user.email, user.password);

  await page.goto('/');
  await page.evaluate(
    ([key, value]) => localStorage.setItem(key, value),
    [AUTH_TOKEN_KEY, access_token],
  );

  await page.context().storageState({ path: AUTH_FILE });
});
