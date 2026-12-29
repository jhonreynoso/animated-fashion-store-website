import { expect, test } from '@playwright/test';

import { addDress, bagCount } from './helpers';

test('a look leads to its piece, and the piece to the bag', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('link', { name: 'Elegir talla de Vestido Esmeralda' }).click();
  await expect(page.getByRole('heading', { name: 'Vestido Esmeralda', level: 2 })).toBeFocused();

  await page.getByText('M', { exact: true }).locator('visible=true').click();
  await page.getByRole('button', { name: 'Añadir a la bolsa' }).click();
  await expect(bagCount(page)).toHaveText('1');
  await expect(page.getByRole('button', { name: 'Está en tu bolsa' })).toBeVisible();

  await page.getByRole('link', { name: 'Bolsa' }).click();
  const bag = page.getByRole('region', { name: 'Bolsa' });
  await expect(bag.getByText('Esmeralda / Talla M')).toBeVisible();
  await expect(bag.locator('[data-ref="subtotal"]')).toHaveText('RD$ 5,400');
});

test('asks for the size before adding a garment', async ({ page }) => {
  await page.goto('./#piece-olive-coat');
  await page.getByRole('button', { name: 'Añadir a la bolsa' }).click();
  await expect(page.getByText('Elige una talla para añadirla')).toBeVisible();
  await expect(page.getByRole('radio', { name: 'XS' })).toBeFocused();
  await expect(bagCount(page)).toHaveText('0');
});

test('a handbag goes straight to the bag, and fast clicks are all counted', async ({ page }) => {
  await page.goto('./');
  const add = page.getByRole('button', { name: /Bolso Nuez a la bolsa/ });
  await add.click();
  await add.click();
  await add.click();
  await expect(bagCount(page)).toHaveText('3');
  await expect(page.locator('[data-section="shopping-bag"]')).toBeHidden();
  await expect(page.locator('.falling-piece')).toHaveCount(0);
});

test('quantities, removing and the empty bag', async ({ page }) => {
  await addDress(page, 'S');
  await page.goto('./#bag');
  const bag = page.getByRole('region', { name: 'Bolsa' });
  await bag.getByRole('button', { name: 'Uno más' }).click();
  await expect(bag.locator('[data-ref="subtotal"]')).toHaveText('RD$ 10,800');
  await bag.getByRole('button', { name: 'Quitar Vestido Esmeralda' }).click();
  await expect(bag.getByText('Todavía está vacía')).toBeVisible();
  await expect(bag.getByRole('button', { name: 'Finalizar compra' })).toBeHidden();
  await expect(bagCount(page)).toHaveText('0');
});

test('the bag is still there after reloading', async ({ page }) => {
  await addDress(page, 'L');
  await expect(bagCount(page)).toHaveText('1');
  await page.reload();
  await expect(bagCount(page)).toHaveText('1');
});
