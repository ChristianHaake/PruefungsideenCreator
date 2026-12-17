import { expect, test } from '@playwright/test';
import { expectCreatorFooter } from '../creator/creator-footer-contract';

test('Creator shell, menu Escape return, responsive footer and direct legal routes', async ({
  page,
}) => {
  await page.goto('/');

  // Header info menu opens and closes on Escape while returning focus
  const menuTrigger = page.getByRole('button', { name: 'Menü' });
  await expect(menuTrigger).toHaveAttribute('aria-expanded', 'false');
  await menuTrigger.click();
  await expect(menuTrigger).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('link', { name: 'Hilfe' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menuTrigger).toHaveAttribute('aria-expanded', 'false');
  await expect(menuTrigger).toBeFocused();

  // Outside pointerdown closes the menu
  await menuTrigger.click();
  await expect(menuTrigger).toHaveAttribute('aria-expanded', 'true');
  await page.locator('.app-local-badge').click();
  await expect(menuTrigger).toHaveAttribute('aria-expanded', 'false');

  // Icon-only Undo/Redo contract
  await expect(page.getByRole('button', { name: 'Rückgängig', exact: true })).toHaveText('');
  await expect(page.getByRole('button', { name: 'Wiederholen', exact: true })).toHaveText('');

  // Footer contract across required standard widths
  for (const width of [320, 360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 780 });
    await expectCreatorFooter(page, 'Weitere Apps');
  }

  // Direct route navigation
  await page.setViewportSize({ width: 1280, height: 800 });
  for (const route of [
    '/hilfe',
    '/ueber',
    '/kontakt',
    '/unterstuetzung',
    '/agb',
    '/datenschutz',
    '/impressum',
  ]) {
    await page.goto(route);
    await expect(page.locator('main h1')).toBeVisible();
  }
});
