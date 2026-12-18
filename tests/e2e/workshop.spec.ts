import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';

test('Werkstatt: Beispiel, Ansprache, Erlass, FBG-Download, Merkliste mit Update, Projekt-Speicherung und -Import', async ({
  page,
}) => {
  await page.goto('/');

  // 1. Intro und Beispielbibliothek
  await expect(
    page.getByRole('heading', { name: /Alternative Prüfungsformate passend planen/ }),
  ).toBeVisible();

  // Eine gefüllte Planung wird nicht ohne Rückfrage überschrieben.
  await page.locator('#pic-topic').fill('Zwischentopic');
  await page.getByRole('button', { name: 'Mit Beispiel starten' }).click();
  const confirmDialog = page.getByRole('dialog');
  await expect(confirmDialog).toContainText(
    'Aktuelle Planung durch Beispiel ersetzen?',
  );
  await confirmDialog
    .getByRole('button', { name: 'Planung ersetzen' })
    .click();

  const topic = page.locator('#pic-topic');
  await expect(topic).not.toHaveValue('');

  // 2. Ansprache umschalten (Schritt Rahmen)
  const sieRadio = page.getByRole('radio', { name: /Sie \(Oberstufe \/ formal\)/ });
  await sieRadio.click();
  await expect(sieRadio).toHaveAttribute('aria-checked', 'true');

  // 3. Erlass-Banner zeigt den Rahmen der Beispiel-Schulform
  await expect(page.locator('.legal-banner')).toContainText('Rahmen');
  await expect(page.locator('.legal-badge')).toBeVisible();

  // 4. FBG-v5-Download aus dem Überlaufmenü der ersten Karte (Schritt Formate)
  await page.getByRole('tab', { name: /Formate/ }).click();
  await expect(page.locator('#panel-formate')).toBeVisible();
  const firstCard = page.locator('.format-card').first();
  await firstCard.locator('[data-card-overflow] button').click();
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
  await firstCard.getByRole('button', { name: 'Merken', exact: true }).click();
  await expect(
    firstCard.getByRole('button', { name: 'Gemerkt', exact: true }),
  ).toBeVisible();

  // 6. Kontext aendern → Hinweis und Aktualisieren-Button in der Merkliste
  await page.getByRole('tab', { name: /^Rahmen/ }).click();
  await topic.fill('Klimawandel');
  await page.getByRole('tab', { name: /Merkliste/ }).click();
  await expect(page.locator('.bookmark-item__stale-hint')).toBeVisible();
  await page
    .getByRole('button', { name: /an den aktuellen Kontext anpassen/ })
    .first()
    .click();
  await expect(page.getByRole('status')).toContainText('Kontext von');
  await expect(page.locator('.bookmark-item__stale-hint')).toHaveCount(0);

  // 7. Projekt speichern und erneut importieren (#10-#13-Kette)
  await page.getByRole('button', { name: 'Projekt' }).click();
  const [projectDownload] = await Promise.all([
    page.waitForEvent('download'),
    page
      .getByRole('button', { name: 'Projekt speichern (.pruefungsideen)' })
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

test('Filterformular ist in Schritt Rahmen immer erreichbar', async ({ page }) => {
  await page.goto('/');

  // Der Filter-Drawer ist abgeschafft; die Filter stehen in Schritt 1.
  await expect(page.getByRole('button', { name: 'Filter anpassen' })).toHaveCount(0);
  await expect(page.locator('#pic-filter-panel')).toHaveCount(0);

  await expect(page.locator('#panel-rahmen')).toBeVisible();
  await expect(page.locator('.planner-form')).toBeVisible();
  await expect(page.locator('.planner-fieldset')).toHaveCount(4);
  await expect(page.locator('#pic-topic')).toBeVisible();

  // Der Wechsel in einen anderen Schritt blendet die Filter aus, zurück
  // in Schritt Rahmen sind sie wieder da.
  await page.getByRole('tab', { name: /Formate/ }).click();
  await expect(page.locator('#panel-formate')).toBeVisible();
  await expect(page.locator('#panel-rahmen')).toBeHidden();
  await page.getByRole('tab', { name: /^Rahmen/ }).click();
  await expect(page.locator('.planner-form')).toBeVisible();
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
