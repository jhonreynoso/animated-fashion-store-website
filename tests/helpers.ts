import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';

/** Collects everything that should never happen while the page is in use. */
export function watchProblems(page: Page): string[] {
  const problems: string[] = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(message.text());
  });
  page.on('response', (response) => {
    if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
  });
  return problems;
}

/** Accessibility problems that stop someone from using the page. */
export async function findSeriousViolations(page: Page): Promise<string[]> {
  const { violations } = await new AxeBuilder({ page }).analyze();
  return violations
    .filter(({ impact }) => impact === 'serious' || impact === 'critical')
    .map(({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target.join(' ')).join(', ')}`);
}

export const bagCount = (page: Page) => page.locator('[data-section="header"] [data-ref="count"]');

export async function addDress(page: Page, size: string): Promise<void> {
  await page.goto('./#piece-emerald-dress');
  await page.getByText(size, { exact: true }).locator('visible=true').click();
  await page.getByRole('button', { name: 'Añadir a la bolsa' }).click();
}
