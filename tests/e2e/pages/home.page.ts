import { expect, type Locator, type Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly moduleLinks: Map<string, Locator>;

  constructor(page: Page) {
    this.page = page;
    this.moduleLinks = new Map(
      ['Zapatos', 'Bolsos', 'Cinturones', 'Accesorios', 'Outlet', 'PQRS', 'Mi cuenta', 'Bonos de regalo']
        .map((name) => [name, page.getByRole('link', { name, exact: true }).first()] as const),
    );
  }

  async open(): Promise<void> {
    await this.page.goto('/');
    await expect(this.page).toHaveTitle(/Bon-Bonite/i);
  }
}
