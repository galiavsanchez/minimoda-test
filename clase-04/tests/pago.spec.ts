import { test, expect, type Page } from '@playwright/test';

// Casos: casos/pago.md · Demo: https://minimoda-navy.vercel.app/checkout
const DEMO = 'https://minimoda-navy.vercel.app';

// Datos sintéticos del caso (no son datos reales de pago).
const datos = {
  nombre: 'Usuario Prueba',
  direccion: 'Calle Falsa 123',
  email: 'usuario.qa@ejemplo.com',
  pais: 'Argentina',
  tarjeta: '4111111111111111',
  vencimiento: '12/30',
};

// Precondición: carrito con al menos un producto con stock.
// Flujo confirmado en clase 2: /producto/4 (variante única, sin selector de talle).
async function armarCarritoYIrAlCheckout(page: Page) {
  await page.goto(`${DEMO}/producto/4`);
  await expect(page.getByRole('heading', { level: 1, name: 'Remera Dino Aventurero' })).toBeVisible();
  await page.getByRole('button', { name: 'Agregar al carrito' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Listo, lo sumamos al carrito.' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Carrito, 1 producto' })).toBeVisible();

  // El carrito vive en memoria: un page.goto('/checkout') recarga y lo vacía
  // (observado en la demo). Se navega con el link del menú, sin recargar.
  await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Checkout' }).click();
  await expect(page).toHaveURL(/\/checkout$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Checkout' })).toBeVisible();

  const resumen = page.getByRole('complementary', { name: 'Resumen' });
  await expect(resumen.getByRole('listitem').filter({ hasText: 'Remera Dino Aventurero × 1' })).toBeVisible();
  await expect(resumen.getByText('Todavía no hay prendas en el carrito.')).toBeHidden();
}

async function completarCheckout(page: Page, cvv: string) {
  await page.getByLabel('Nombre', { exact: true }).fill(datos.nombre);
  await page.getByLabel('Dirección', { exact: true }).fill(datos.direccion);
  await page.getByLabel('Email', { exact: true }).fill(datos.email);
  await page.getByLabel('País de envío', { exact: true }).selectOption(datos.pais);
  await page.getByLabel('Número de tarjeta', { exact: true }).fill(datos.tarjeta);
  await page.getByLabel('Vencimiento (MM/AA)', { exact: true }).fill(datos.vencimiento);
  await page.getByLabel('CVV', { exact: true }).fill(cvv);
  await page.getByRole('button', { name: 'Confirmar compra' }).click();
}

test.beforeEach(async ({ page }) => {
  await armarCarritoYIrAlCheckout(page);
});

// Revisado en la clase 4: prueba del hook PostToolUse
test('PAGO-01 · compra con datos válidos y CVV 123 confirma la orden', async ({ page }) => {
  await completarCheckout(page, '123');

  // Hay dos role="status" (toast del carrito y caja de éxito); se filtra la de la compra.
  const estado = page.getByRole('status').filter({ hasText: 'Compra confirmada' });
  await expect(estado).toContainText(/✅ Compra confirmada\. Orden MM-\d+/);
  await expect(estado).toContainText('Envío a Argentina');
  await expect(estado).toContainText('Te enviamos un email de confirmación (ver Bandeja).');
});

test('PAGO-02 · CVV de 2 dígitos muestra error y no confirma la compra', async ({ page }) => {
  await completarCheckout(page, '12');

  // Mensaje general del formulario.
  await expect(page.getByRole('alert').filter({ hasText: 'Revisá los campos marcados.' })).toBeVisible();

  // Error en el campo CVV (dentro de la sección "2. Pago").
  const cvv = page.getByLabel('CVV', { exact: true });
  await expect(cvv).toHaveAttribute('aria-invalid', 'true');
  await expect(
    page.getByRole('region', { name: '2. Pago' }).getByRole('alert').filter({ hasText: 'El CVV debe tener 3 o 4 dígitos.' }),
  ).toBeVisible();

  // La compra no se confirma y seguimos en el checkout.
  await expect(page.getByText(/Compra confirmada/)).toHaveCount(0);
  await expect(page).toHaveURL(/\/checkout$/);
  await expect(page.getByRole('button', { name: 'Confirmar compra' })).toBeVisible();
});
