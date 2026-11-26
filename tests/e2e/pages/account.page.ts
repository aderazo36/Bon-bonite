import { expect, type Page } from '@playwright/test';

export class AccountPage {
  constructor(readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/mi-cuenta/');
    await expect(this.page.getByRole('heading', { name: 'Ingresa a tu cuenta' })).toBeVisible();
  }

  async openRegistration(): Promise<void> {
    await this.page.getByText('Regístrate', { exact: false }).first().click();
    await expect(this.page.getByRole('heading', { name: 'Crea tu cuenta' })).toBeVisible();
  }

  async register(data: { id: string; firstName: string; lastName: string; email: string; password: string }): Promise<void> {
    await this.page.getByLabel('Número de cédula').last().fill(data.id);
    
    const firstName = this.page.locator('#first_name');
    const lastName = this.page.locator('#last_name');

    await firstName.fill(data.firstName);
    await expect(firstName).toHaveValue(data.firstName);
    await lastName.fill(data.lastName)  ;
    await expect(lastName).toHaveValue(data.lastName);
    //await this.page.getByLabel('Nombres').fill(data.firstName);
    //await this.page.getByLabel('Apellidos').fill(data.lastName);
    await this.page.getByLabel('Dirección de correo electrónico').fill(data.email);
   
    const passwordFields = this.page.locator('input[type="password"]:visible');
    const passwordFieldCount = await passwordFields.count();

    if (passwordFieldCount < 2) {
    throw new Error(`Se esperaban dos campos de contraseña visibles en el registro; se encontraron ${passwordFieldCount}.`);
    }

    await passwordFields.nth(passwordFieldCount - 2).fill(data.password);
    await passwordFields.nth(passwordFieldCount - 1).fill(data.password);
   // await this.page.getByLabel('Contraseña', { exact: true }).last().fill(data.password);
   // await this.page.getByLabel('Confirmar contraseña').fill(data.password);
   
    await this.page.getByLabel('Autorizo el tratamiento de mis datos personales').check();
    await this.page.getByRole('button', { name: 'Registrarme' }).click();
  }

  async signIn(id: string, password: string): Promise<void> {
    await this.page.getByPlaceholder('Cédula').fill(id);
    await this.page.getByLabel('Contraseña').first().fill(password);
    await this.page.getByRole('button', { name: 'Iniciar Sesión' }).click();
  }

  async openPersonalData(): Promise<void> {
    const personalData = this.page.getByText('Datos Personales', { exact: true });
    if (!(await personalData.isVisible())) {
      await this.page.getByRole('navigation', { name: 'Páginas de cuenta' }).getByRole('link', { name: 'Datos', exact: true }).click();
    }
    await expect(personalData).toBeVisible();
  }

  async updateFirstName(value: string): Promise<void> {
    await this.page.getByRole('navigation', { name: 'Páginas de cuenta' }).getByRole('link', { name: 'Datos', exact: true }).click();
    await this.page.getByRole('button', { name: 'Actualizar Información', exact: true }).click();
    const firstName = this.page.locator('input[name="first_name"]');
    await expect(firstName).toBeVisible();
    await firstName.fill(value);
    await expect(firstName).toHaveValue(value);
    await this.page.getByRole('button', { name: 'Guardar', exact: true }).click();
    await expect(this.page.getByText('Datos personales actualizados correctamente', { exact: true }),).toBeVisible();
   
  }
}

