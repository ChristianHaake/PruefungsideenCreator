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

  // Icon-only Undo/Redo contract in der Kontextleiste
  const undo = page.getByRole('button', { name: 'Rückgängig', exact: true });
  const redo = page.getByRole('button', { name: 'Wiederherstellen', exact: true });
  await expect(undo).toHaveText('');
  await expect(redo).toHaveText('');
  await expect(
    page.locator('.context-bar').getByRole('button', { name: 'Rückgängig', exact: true }),
  ).toBeVisible();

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

test('Inhaltsseite traegt den Fokus auf ihrer Ueberschrift', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Menü' }).click();
  await page.getByRole('link', { name: 'Hilfe' }).click();
  await expect(page).toHaveURL(/\/hilfe$/);

  const heading = page.locator('main h1');
  await expect(heading).toBeVisible();
  // Der Fokus liegt auf der Ueberschrift, auch wenn der Lazy-Chunk der
  // Inhaltsseite nachlaedt; `ContentPageView` fokussiert beim Mount.
  await expect(heading).toBeFocused();
});


test('Rückkehr aus der Hilfe erhält den Schritt auch nach dem Neuladen', async ({ page }) => {
  await page.goto('/?schritt=remix');
  await page.getByRole('button', { name: 'Menü' }).click();
  await page.getByRole('link', { name: 'Hilfe' }).click();
  await page.getByRole('link', { name: 'Zurück zum Arbeitsbereich' }).click();
  await expect(page).toHaveURL(/\?schritt=remix$/);
  await page.reload();
  await expect(page.locator('#panel-remix')).toBeVisible();
});
