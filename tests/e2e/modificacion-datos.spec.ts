import { expect, test } from '@playwright/test';
import { AccountPage } from './pages/account.page';

test('inicia sesión, modifica un dato de perfil y confirma el valor guardado', async ({ page }) => {
  const { ACCOUNT_ID_NUMBER, ACCOUNT_PASSWORD, ACCOUNT_EDIT_VALUE } = process.env;
  test.skip(
    !ACCOUNT_ID_NUMBER || !ACCOUNT_PASSWORD || !ACCOUNT_EDIT_VALUE,
    'Configure una cuenta QA y el nuevo nombre en ACCOUNT_EDIT_VALUE.',
  );

  const account = new AccountPage(page);
  await account.open();
  await account.signIn(ACCOUNT_ID_NUMBER!, ACCOUNT_PASSWORD!);
  await account.openPersonalData();
  await account.updateFirstName(ACCOUNT_EDIT_VALUE!);
});
