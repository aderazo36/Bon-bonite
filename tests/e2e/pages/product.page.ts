import { expect, type Page } from '@playwright/test';

export class ProductPage {
  constructor(readonly page: Page) {}

  async addSizeToCart(size: string): Promise<void> {
    await expect(this.page.getByRole('heading', { name:/Zapato en gamuza tabaco/i })).toBeVisible();
    await this.page.getByRole('button', { name: size, exact: true }).click();
    await this.page.getByRole('button', { name: 'Añadir al carrito' }).click();
  }
}
