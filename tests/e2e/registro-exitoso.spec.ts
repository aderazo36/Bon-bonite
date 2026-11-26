import { expect, test } from '@playwright/test';
import { AccountPage } from './pages/account.page';

test('registra una cuenta con datos sintéticos y muestra acceso a la cuenta', async ({ page }) => {
  const { TEST_ID_NUMBER, TEST_FIRST_NAME, TEST_LAST_NAME, TEST_EMAIL, TEST_PASSWORD, REGISTRATION_SUCCESS_TEXT } = process.env;
  test.skip(
    !TEST_ID_NUMBER || !TEST_FIRST_NAME || !TEST_LAST_NAME || !TEST_EMAIL || !TEST_PASSWORD || !REGISTRATION_SUCCESS_TEXT,
    'Configure datos sintéticos y el texto de éxito previamente confirmado en .env.',
  );

  const account = new AccountPage(page);
  await account.open();
  await account.openRegistration();
  await account.register({
    id: TEST_ID_NUMBER!,
    firstName: TEST_FIRST_NAME!,
    lastName: TEST_LAST_NAME!,
    email: TEST_EMAIL!,
    password: TEST_PASSWORD!,
  });

  await expect(page.getByText(REGISTRATION_SUCCESS_TEXT!, { exact: true })).toBeVisible();
});
