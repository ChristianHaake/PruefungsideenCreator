import { expect, test } from '@playwright/test';
import { hostOffersAllLocales } from './helpers/locale-host';

test.describe('Sprachwahl und lokalisierte Inhalte (#19, #20)', () => {
  test('Sprachumschalter ist standardkonform und erhaelt Projektinhalt', async ({
    page,
    baseURL,
  }) => {
    await page.goto('/');

    // Der Produktions-Host gibt nur Deutsch frei (#39). Dort wird kein
    // Sprachumschalter gerendert; die Projektinhalte muessen trotzdem
    // erhalten bleiben.
    if (!hostOffersAllLocales(baseURL)) {
      await expect(page.locator('html')).toHaveAttribute('lang', 'de');
      await expect(page.locator('.lang-switch')).toHaveCount(0);

      const topic = page.locator('#pic-topic');
      await expect(topic).toBeVisible();
      await topic.fill('Klimawandel');
      await page.goto('/?schritt=formate');
      await page.getByRole('button', { name: 'Merken', exact: true }).first().click();
      await expect
        .poll(() => page.evaluate(() => window.localStorage.getItem('pic.project.v1')))
        .toContain('Klimawandel');
      return;
    }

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
      await expect(option).toHaveAttribute('aria-label', new RegExp(`^${label}(?: \\(.*\\))?$`));
      await expect(option).toContainText(flag);
    }

    const box = await select.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);

    // Das Thema steht in Schritt 1 (Rahmen).
    const topic = page.locator('#pic-topic');
    await expect(topic).toBeVisible();
    await topic.fill('Klimawandel');

    // Die Merkliste-Buttons stehen in Schritt 2 (Formate).
    await page.goto('/?schritt=formate');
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

    // Die Ansprache-Optionen stehen in Schritt 1.
    await page.goto('/?schritt=rahmen');
    await expect(
      page.getByRole('radio', { name: 'Neutral / informal (secondary)' }),
    ).toBeVisible();
    await expect(
      page.getByRole('radio', { name: 'Formal (upper secondary)' }),
    ).toBeVisible();
    await expect(
      page.getByRole('contentinfo').getByRole('link', { name: 'More apps' }),
    ).toBeVisible();

    // Projektinhalt bleibt waehrend und nach dem Sprachwechsel unveraendert.
    await expect(topic).toHaveValue('Klimawandel');
    await expect.poll(
      () => page.evaluate(() => window.localStorage.getItem('pic.project.v1')),
    ).toContain('Klimawandel');
    await expect.poll(
      () => page.evaluate(() => window.localStorage.getItem('pic.locale.v1')),
    ).toBe('en');

    // Der Merkstatus steht in Schritt 2.
    await page.goto('/?schritt=formate');
    await expect(
      page.getByRole('button', { name: 'Bookmarked', exact: true }).first(),
    ).toBeVisible();

    // Der Aufgabentext der Karte liegt im Detaildialog.
    await page.goto('/?schritt=rahmen');
    await topic.fill('');
    await page.goto('/?schritt=formate');
    await page
      .locator('.format-card')
      .first()
      .getByRole('button', { name: 'Details' })
      .click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('.task-quote')).toContainText(
      'your current lesson topic',
    );
  });

  test('Rechtsseite zeigt Hinweis und fuehrt zur deutschen Fassung', async ({
    page,
    baseURL,
  }) => {
    await page.goto('/agb?lang=fr');

    // Ohne Sprachfreigabe faellt die Seite auf Deutsch zurueck und zeigt
    // keinen Hinweis auf die franzoesische Uebersetzung (#39).
    if (!hostOffersAllLocales(baseURL)) {
      await expect(page.locator('html')).toHaveAttribute('lang', 'de');
      await expect(page.locator('main h1')).toContainText(
        'Allgemeine Geschäftsbedingungen',
      );
      await expect(page).toHaveURL(/\/agb$/);
      return;
    }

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
    baseURL,
  }) => {
    await page.goto('/');

    // Auf dem Produktions-Host gibt es keinen Sprachumschalter; die Seite
    // bleibt deutsch (#39).
    if (!hostOffersAllLocales(baseURL)) {
      await expect(page.locator('html')).toHaveAttribute('lang', 'de');
      await expect(page.locator('.lang-switch')).toHaveCount(0);
      await page.goto('/hilfe');
      await expect(page.locator('main h1')).toHaveText('Hilfe');
      await expect(page).toHaveTitle('Hilfe | PruefungsideenCreator');
      return;
    }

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

test.describe('Katalog-Lokalisierung (M5, #31-#36)', () => {
  test('Fachinhalte wechseln mit der Sprache und Merkliste bleibt erhalten', async ({
    page,
    baseURL,
  }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem('pic.intro-seen.v1', '1');
    });
    await page.goto('/');

    // Der Katalogwechsel ueber die Sprachwahl setzt einen freigegebenen
    // Sprachsatz voraus. Auf dem Produktions-Host bleibt der deutsche
    // Katalog aktiv (#39).
    if (!hostOffersAllLocales(baseURL)) {
      await expect(page.locator('html')).toHaveAttribute('lang', 'de');
      await expect(page.locator('.lang-switch')).toHaveCount(0);
      // Der Vergleich des Elements mit sich selbst waere immer wahr; geprueft
      // wird, dass ueberhaupt ein deutscher Kartentitel steht.
      const germanTitle = (await page.locator('.format-card h3').first().textContent()) ?? '';
      expect(germanTitle.trim().length).toBeGreaterThan(0);
      return;
    }

    // Das Thema steht in Schritt 1 (Rahmen).
    const topic = page.locator('#pic-topic');
    await topic.fill('Klimawandel');

    // Deutscher Katalog: erster Kartenitel vor dem Sprachwechsel.
    const firstCardTitle = page.locator('.format-card h3').first();
    const germanTitle = (await firstCardTitle.textContent()) ?? '';

    // Fachname in der Fachauswahl wechselt mit dem Katalog.
    const subjectSelect = page.locator('#pic-subject');
    const germanSubject = await subjectSelect.locator('option').first().textContent();

    await page.getByRole('combobox', { name: 'Sprache' }).selectOption('en');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    // Der Katalog folgt asynchron; danach weichen Fachtexte vom Deutschen ab.
    await expect(firstCardTitle).not.toHaveText(germanTitle);
    const englishSubject = await subjectSelect.locator('option').first().textContent();
    expect(englishSubject).not.toBe(germanSubject);

    // Projektinhalt (Thema) bleibt ueber den Katalogwechsel erhalten.
    await expect(topic).toHaveValue('Klimawandel');

    // Ein gemerkter Eintrag behaelt seine Sprache und zeigt die Markierung.
    // Die Karten liegen in Schritt 2 (Formate).
    await page.goto('/?schritt=formate');
    await page
      .getByRole('button', { name: 'Bookmark', exact: true })
      .first()
      .click();
    await expect(
      page.getByRole('button', { name: 'Bookmarked', exact: true }).first(),
    ).toBeVisible();

    await page.getByRole('combobox', { name: 'Language' }).selectOption('de');
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await expect(firstCardTitle).toHaveText(germanTitle);

    // Die Merkliste steht in Schritt 4.
    await page.goto('/?schritt=merkliste');
    await expect(
      page.locator('.bookmark-list').locator('.bookmark-item__locale').first(),
    ).toContainText('English');
  });
});

test('Produktions-Host sperrt Sprachentwürfe auch über URL und Speicher (#39)', async ({ page, baseURL }) => {
  // Prüft den gebauten Stand unter der Produktions-Hostname-Regel. Alle
  // Anfragen gehen an den konfigurierten Testserver, kein Live-Deployment.
  const testOrigin = new URL(baseURL!).origin;
  const productionOrigin = 'https://pic.haak3.de';
  await page.route(`${productionOrigin}/**`, async (route) => {
    const testUrl = route.request().url().replace(productionOrigin, testOrigin);
    await route.fulfill({ response: await route.fetch({ url: testUrl }) });
  });
  await page.addInitScript(() => {
    window.localStorage.setItem('pic.locale.v1', 'fr');
  });
  await page.goto(`${productionOrigin}/hilfe?lang=es`);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(page.locator('main h1')).toHaveText('Hilfe');
  await expect(page.locator('.lang-switch')).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => window.localStorage.getItem('pic.locale.v1'))).toBe('de');
  await expect(page).toHaveURL(`${productionOrigin}/hilfe`);
});

test('Statusmeldung und Remix-Ergebnis folgen dem Sprachwechsel (#43)', async ({
  page,
  baseURL,
}) => {
  // Schluesseldeskriptoren und das abgeleitete Remix-Ergebnis brauchen den
  // freigegebenen Sprachsatz der Pruef-Hosts (#39).
  if (!hostOffersAllLocales(baseURL)) return;

  await page.addInitScript(() => {
    window.localStorage.setItem('pic.intro-seen.v1', '1');
  });
  await page.goto('/?schritt=formate');

  // Schluesseldeskriptor: die Meldung wechselt mit der Sprache.
  await page
    .getByRole('button', { name: 'Merken', exact: true })
    .first()
    .click();
  const status = page.locator('.status-banner');
  await expect(status).toContainText('liegt auf der Merkliste');
  await page.getByRole('combobox', { name: 'Sprache' }).selectOption('en');
  await expect(status).toContainText('is on the bookmarks');
  await expect(status).not.toContainText('liegt auf der Merkliste');

  // Das Remix-Ergebnis entsteht neu aus dem aktiven Katalog.
  await page.goto('/?schritt=remix');
  await page
    .locator('#rm-task')
    .fill('Verfasse eine Erörterung zum Handyverbot.');
  await page
    .getByRole('button', { name: 'Run stress test & remix locally' })
    .click();
  const result = page.locator('.remix-result');
  await expect(result).toBeVisible();
  await expect(result).toContainText('1. Local stress test');

  await page.getByRole('combobox', { name: 'Language' }).selectOption('de');
  await expect(result).toContainText('1. Lokaler Stresstest');
  await expect(result).not.toContainText('1. Local stress test');
});

