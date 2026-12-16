import { expect, test } from '@playwright/test';

test('Export-Menue bietet Druckmodi, Markdown, DOCX, ODT und Projektdatei an', async ({
  page,
}) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Exportieren' }).click();
  for (const label of [
    'Als PDF drucken (Merkliste)',
    'Als PDF drucken (Gesamtansicht)',
    'Als Markdown exportieren (.md)',
    'Als Word-Dokument (.docx)',
    'Als LibreOffice-Dokument (.odt)',
    'Projektdatei exportieren (.pruefungsideen)',
  ]) {
    await expect(page.getByRole('button', { name: label })).toBeVisible();
  }
  await page.keyboard.press('Escape');
});

test('Druck-Kopfzeile erscheint nur im Druckbild, Bedienelemente bleiben ausgeblendet', async ({
  page,
}) => {
  await page.goto('/');

  // Am Bildschirm bleibt die Kopfzeile unsichtbar.
  await expect(page.locator('.print-header')).toBeHidden();

  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.print-header')).toBeVisible();
  await expect(page.locator('.print-header')).toContainText('Prüfungsideen');
  await expect(page.locator('.filter-bar')).toBeHidden();
  await expect(page.locator('.planner-sidebar-wrapper')).toBeHidden();
  await expect(page.locator('.project-action-bar')).toBeHidden();
  await expect(page.locator('.app-header')).toBeHidden();
  await expect(page.locator('.app-footer')).toBeHidden();

  // Gesamtansicht zeigt die Formate weiterhin im Druckbild.
  await expect(page.locator('.print-formate')).toBeVisible();
  await page.emulateMedia({ media: 'screen' });
});

test('Merkliste-Druckmodus blendet die Formatkarten aus', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Exportieren' }).click();
  await page
    .getByRole('button', { name: 'Als PDF drucken (Merkliste)' })
    .click();

  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.print-header')).toBeVisible();
  await expect(page.locator('.print-formate')).toBeHidden();
  await expect(page.locator('.lower-sections')).toBeVisible();
  await page.emulateMedia({ media: 'screen' });
});
