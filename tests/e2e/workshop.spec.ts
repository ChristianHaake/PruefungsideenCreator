import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';

test('Werkstatt: Beispiel, Ansprache, Erlass, FBG-Download, Merkliste mit Update, Projekt-Export und -Import', async ({
  page,
}) => {
  await page.goto('/');

  // 1. Intro und Beispielbibliothek
  await expect(
    page.getByRole('heading', { name: /Alternative Prüfungsformate passend planen/ }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Mit Beispiel starten' }).click();
  const topic = page.locator('#pic-topic');
  await expect(topic).not.toHaveValue('');

  // 2. Ansprache umschalten
  const sieRadio = page.getByRole('radio', { name: /Sie \(Oberstufe \/ formal\)/ });
  await sieRadio.click();
  await expect(sieRadio).toHaveAttribute('aria-checked', 'true');

  // 3. Erlass-Banner zeigt den Rahmen der Beispiel-Schulform
  await expect(page.locator('.legal-banner')).toContainText('Erlassrahmen');
  await expect(page.locator('.legal-badge')).toBeVisible();

  // 4. FBG-v5-Download von der ersten Karte
  const [fbgDownload] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Bewertungsbogen (.json)' }).first().click(),
  ]);
  expect(fbgDownload.suggestedFilename()).toMatch(/^feedbackbogen-.*\.json$/);
  const fbgJson = JSON.parse(
    readFileSync((await fbgDownload.path())!, 'utf8'),
  ) as { schemaVersion: number };
  expect(fbgJson.schemaVersion).toBe(5);

  // 5. Format auf die Merkliste
  await page.getByRole('button', { name: 'Merken', exact: true }).first().click();
  await expect(
    page.getByRole('button', { name: 'Gemerkt', exact: true }).first(),
  ).toBeVisible();

  // 6. Kontext aendern → Hinweis und Aktualisieren-Button (#13)
  await topic.fill('Klimawandel');
  await expect(page.getByText('Planungskontext geändert')).toBeVisible();
  await page
    .getByRole('button', { name: /an den aktuellen Kontext anpassen/ })
    .first()
    .click();
  await expect(page.getByRole('status')).toContainText('Kontext von');
  await expect(page.getByText('Planungskontext geändert')).toHaveCount(0);

  // 7. Projektdatei exportieren und erneut importieren (#10-#13-Kette)
  await page.getByRole('button', { name: 'Exportieren' }).click();
  const [projectDownload] = await Promise.all([
    page.waitForEvent('download'),
    page
      .getByRole('button', { name: 'Projektdatei exportieren (.pruefungsideen)' })
      .click(),
  ]);
  expect(projectDownload.suggestedFilename()).toMatch(/\.pruefungsideen$/);

  await page.setInputFiles(
    'input[type="file"]',
    (await projectDownload.path())!,
  );
  const dialog = page.getByRole('dialog');
  await expect(dialog).toContainText('Aktuelle Planung durch Datei ersetzen?');
  await dialog.getByRole('button', { name: 'Planung ersetzen' }).click();
  await expect(page.getByRole('status')).toContainText('wurde geladen');
  await expect(topic).toHaveValue('Klimawandel');
});

test('Tastatur: Filter-Drawer schliesst per Escape mit Fokusrueckgabe', async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 900 });
  await page.goto('/');

  const trigger = page.getByRole('button', { name: 'Filter anpassen' });
  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toBeFocused();
});

test('Arbeitsbereich bleibt bei 320 px ohne horizontalen Ueberlauf', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/');

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});
