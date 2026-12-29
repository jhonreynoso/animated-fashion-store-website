import { expect, test } from '@playwright/test';

import { findSeriousViolations, watchProblems } from './helpers';

const VIEWS = ['#looks', '#rail', '#piece-emerald-dress', '#bag'];

test('looks change with the arrows, the dots and quick clicks', async ({ page }) => {
  await page.goto('./');
  const title = page.getByRole('region', { name: 'Looks' }).getByRole('heading', { level: 2 });
  await expect(title).toHaveText('Mesa para dos');
  await page.getByRole('button', { name: 'Look siguiente' }).click();
  await expect(title).toHaveText('Domingo lento');
  const previous = page.getByRole('button', { name: 'Look anterior' });
  await previous.click();
  await previous.click();
  await previous.click();
  await expect(title).toHaveText('Domingo lento');
  await page.getByRole('button', { name: 'Ver el look Ciudad temprano' }).click();
  await expect(title).toHaveText('Ciudad temprano');
});

test('the back button undoes each step', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('link', { name: 'El perchero' }).click();
  await page.getByRole('link', { name: /^Abrigo Bruma/ }).click();
  await expect(page.getByRole('heading', { name: 'Abrigo Bruma' })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole('heading', { name: 'La selección' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Abrigo Bruma' })).toBeHidden();
  await page.goBack();
  await expect(page.getByRole('heading', { name: 'Mesa para dos' })).toBeVisible();
});

for (const view of VIEWS) {
  test(`${view} fits the screen, is accessible and has no errors`, async ({ page }) => {
    const problems = watchProblems(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`./${view}`);
    await page.waitForLoadState('networkidle');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    expect(await findSeriousViolations(page)).toEqual([]);
    expect(problems).toEqual([]);
  });
}

test('with reduced motion the bag is never animated', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page.getByRole('button', { name: /Bolso Nuez a la bolsa/ }).click();
  await expect(page.locator('[data-section="shopping-bag"]')).toBeHidden();
  await expect(page.locator('[data-ref="announcer"]')).toHaveText('Bolso Nuez está en tu bolsa.');
});
