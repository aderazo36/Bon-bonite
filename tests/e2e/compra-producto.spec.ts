import { expect, test } from '@playwright/test';
import { ProductPage } from './pages/product.page';

test('selecciona un producto y lo añade al carrito sin iniciar un pago', async ({ page }) => {
  const productUrl = process.env.PRODUCT_URL;
  test.skip(!productUrl, 'Configure PRODUCT_URL con un producto disponible.');

  await page.goto(productUrl!);
  const soldOutNotice = page.getByText('Este producto no está en stock actualmente', { exact: false }).first();
  if (await soldOutNotice.isVisible()) {
    test.skip(true, 'El producto configurado aparece agotado en el sitio.');
  }
  const product = new ProductPage(page);
  await product.addSizeToCart('36');

  // El contador del carrito es visible en la tienda; no se envía una orden ni se abre la pasarela.
  await expect(page.getByRole('link', { name: '1', exact: true })).toBeVisible();
});
