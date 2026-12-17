import { expect, test } from '@playwright/test';

test.describe('Sprachwahl und lokalisierte Inhalte (#19, #20)', () => {
  test('Sprachumschalter ist standardkonform und erhaelt Projektinhalt', async ({
    page,
  }) => {
    await page.goto('/');

    const select = page.getByRole('combobox', { name: 'Sprache' });
    await expect(select).toHaveValue('de');

    const options = page.locator('.lang-switch option');
    await expect(options).toHaveCount(5);
    for (const [code, label, flag] of [
      ['de', 'Deutsch', '🇩🇪'],
      ['en', 'English', '🇬🇧'],
      ['fr', 'Français', '🇫🇷'],
      ['es', 'Español', '🇪🇸'],
      ['nl', 'Nederlands', '🇳🇱'],
    ] as const) {
      const option = page.locator(`.lang-switch option[value="${code}"]`);
      await expect(option).toHaveAttribute('lang', code);
      await expect(option).toHaveAttribute('aria-label', label);
      await expect(option).toContainText(flag);
    }

    const box = await select.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);

    const topic = page.locator('#pic-topic');
    await topic.fill('Klimawandel');
    await page.getByRole('button', { name: 'Merken', exact: true }).first().click();
    await expect.poll(
      () => page.evaluate(() => window.localStorage.getItem('pic.project.v1')),
    ).toContain('Klimawandel');

    await select.selectOption('en');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('combobox', { name: 'Language' })).toHaveValue('en');
    await expect(page.locator('.app-brand__tagline')).toHaveText(
      'Plan modern exam ideas locally in your browser',
    );
    await expect(page).toHaveTitle(
      'PruefungsideenCreator — Develop exam ideas locally in the browser',
    );

    // Projektinhalt bleibt waehrend und nach dem Sprachwechsel unveraendert.
    await expect(topic).toHaveValue('Klimawandel');
    await expect(
      page.getByRole('button', { name: 'Bookmarked', exact: true }).first(),
    ).toBeVisible();
    await expect.poll(
      () => page.evaluate(() => window.localStorage.getItem('pic.project.v1')),
    ).toContain('Klimawandel');
    await expect.poll(
      () => page.evaluate(() => window.localStorage.getItem('pic.locale.v1')),
    ).toBe('en');
  });

  test('Rechtsseite zeigt Hinweis und fuehrt zur deutschen Fassung', async ({
    page,
  }) => {
    await page.goto('/agb?lang=fr');

    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.locator('main h1')).toHaveText(
      'Conditions générales d’utilisation',
    );
    await expect(page.locator('main')).toContainText(
      'Cette traduction française a été générée par une intelligence artificielle. Seule la version allemande fait foi.',
    );
    await expect(page).toHaveTitle(/^Conditions \| PruefungsideenCreator$/);

    const germanLink = page
      .locator('main')
      .getByRole('link', { name: 'Ouvrir la version allemande' });
    await expect(germanLink).toHaveAttribute('href', '/agb?lang=de');
    await germanLink.click();

    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await expect(page).toHaveURL(/\/agb$/);
    await expect(page.locator('main h1')).toContainText(
      'Allgemeine Geschäftsbedingungen',
    );
  });

  test('Inhaltsseite und Ruecklink folgen der gewaehlten Sprache', async ({
    page,
  }) => {
    await page.goto('/');
    await page.getByRole('combobox', { name: 'Sprache' }).selectOption('es');

    await page.goto('/hilfe');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.locator('main h1')).toHaveText('Ayuda');
    await expect(page).toHaveTitle('Ayuda | PruefungsideenCreator');

    const backLink = page.getByRole('link', { name: 'Volver al taller' });
    await expect(backLink).toBeVisible();
    await backLink.click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole('combobox', { name: 'Idioma' })).toHaveValue('es');
  });
});
