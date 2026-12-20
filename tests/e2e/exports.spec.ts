import { unzipSync, strFromU8 } from 'fflate';
import { expect, test } from '@playwright/test';

test('Export-Menue bietet Druckmodi, Markdown, DOCX und ODT an', async ({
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
  ]) {
    await expect(page.getByRole('button', { name: label })).toBeVisible();
  }

  // Das Speichern der Projektdatei liegt im Projektmenue, nicht im Exportmenue.
  await expect(
    page.getByRole('button', { name: 'Projektdatei exportieren (.pruefungsideen)' }),
  ).toHaveCount(0);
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
  await expect(page.locator('.app-header')).toBeHidden();
  await expect(page.locator('.app-footer')).toBeHidden();

  // Schrittnavigation und Kontextleiste gehoeren nicht ins Druckbild.
  await expect(page.locator('.step-nav')).toBeHidden();
  await expect(page.locator('.context-bar')).toBeHidden();

  // Die Gesamtansicht druckt alle Arbeitsschritte.
  await expect(page.locator('#panel-formate')).toBeVisible();
  await expect(page.locator('#panel-rahmen')).toBeVisible();
  await expect(page.locator('#panel-remix')).toBeVisible();
  await expect(page.locator('#panel-merkliste')).toBeVisible();

  await page.emulateMedia({ media: 'screen' });
});

test('Merkliste-Druckmodus blendet die uebrigen Arbeitsschritte aus', async ({
  page,
}) => {
  await page.goto('/');
  // Der native Druckdialog blockiert Firefox im Headless-Modus.
  await page.evaluate(() => { window.print = () => window.dispatchEvent(new Event('afterprint')); });
  await page.getByRole('button', { name: 'Exportieren' }).click();
  await page
    .getByRole('button', { name: 'Als PDF drucken (Merkliste)' })
    .click();

  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.print-header')).toBeVisible();
  await expect(page.locator('#panel-merkliste')).toBeVisible();
  await expect(page.locator('#panel-formate')).toBeHidden();
  await expect(page.locator('.context-bar')).toBeHidden();
  await expect(page.locator('.step-nav')).toBeHidden();
  await page.emulateMedia({ media: 'screen' });
});

test('Synchrones afterprint stellt beide Klappbereiche wieder her', async ({ page }) => {
  await page.goto('/');
  await page.locator('.legal-banner summary').click();
  await page.evaluate(() => {
    window.print = () => {
      document.body.dataset.printOpen = String(
        document.querySelectorAll('.legal-banner[open], .pdca-disclosure[open]').length,
      );
      window.dispatchEvent(new Event('afterprint'));
    };
  });
  await page.getByRole('button', { name: 'Exportieren' }).click();
  await page.getByRole('button', { name: 'Als PDF drucken (Gesamtansicht)' }).click();
  await expect(page.locator('body')).toHaveAttribute('data-print-open', '2');
  await expect(page.locator('.legal-banner')).toHaveJSProperty('open', true);
  await expect(page.locator('.pdca-disclosure')).toHaveJSProperty('open', false);
});

test('Dokumentexport liefert lesbare Markdown- und Office-Dateien', async ({ page }) => {
  await page.goto('/');
  await page.locator('#pic-topic').fill('Wasserkreislauf');
  for (const extension of ['md', 'docx', 'odt']) {
    await page.getByRole('button', { name: 'Exportieren' }).click();
    const pending = page.waitForEvent('download');
    await page.getByRole('button', { name: '(.' + extension + ')' }).click();
    const download = await pending;
    expect(download.suggestedFilename().endsWith('.' + extension)).toBe(true);
    const bytes = await (await download.createReadStream()).toArray();
    const content = Buffer.concat(bytes);
    if (extension === 'md') expect(content.toString()).toContain('Wasserkreislauf');
    else {
      const file = extension === 'odt' ? 'content.xml' : 'word/document.xml';
      expect(strFromU8(unzipSync(content)[file]!)).toContain('Wasserkreislauf');
    }
  }
});
