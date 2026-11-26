import { expect, test } from '@playwright/test';
import { AccountPage } from './pages/account.page';
import { HomePage } from './pages/home.page';

test('los módulos solicitados están publicados y enlazados desde la tienda', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();

  for (const [name, link] of home.moduleLinks) {
    await test.step(name, async () => {
      await expect(link, `Falta el enlace del módulo ${name}`).toBeVisible();
      await expect(link).toHaveAttribute('href', /.+/);
    });
  }

  // Account se verifica en la ruta Mi cuenta en el caso siguiente.
});

test('Account expone los formularios públicos de acceso y registro', async ({ page }) => {
  const account = new AccountPage(page);
  await account.open();
  await expect(page.getByRole('heading', { name: 'Ingresa a tu cuenta' })).toBeVisible();
  await account.openRegistration();
  await expect(page.getByRole('heading', { name: 'Crea tu cuenta' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Registrarme' })).toBeVisible();
});
