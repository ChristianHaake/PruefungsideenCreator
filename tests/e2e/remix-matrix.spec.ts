import { expect, test } from '@playwright/test';

async function openMatrix(page: import('@playwright/test').Page) {
  // Die Matrix liegt in Schritt 3 als Detailansicht der Auswahlfelder;
  // sie ist eingeklappt und wird vor dem Zugriff geoeffnet.
  await page.goto('/?schritt=remix');
  await expect(page.locator('#panel-remix')).toBeVisible();
  await page.locator('.remix-matrix-disclosure > summary').click();
  const grid = page.getByRole('grid', { name: 'Aufgaben-Remix 5×4-Matrix' });
  await expect(grid).toBeVisible();
  return grid;
}

test('Matrix-Auswahl synchronisiert Remix und Kopplungs-Ampel', async ({
  page,
}) => {
  const grid = await openMatrix(page);

  await grid.getByTestId('matrix-move-D-01').click();
  await expect(grid.getByTestId('matrix-move-D-01')).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(page.locator('#rm-zug')).toHaveValue('D 01');

  // Live-Ampel erscheint erst mit eingefügter Aufgabe.
  await page
    .locator('#rm-task')
    .fill('Verfasse eine Erörterung zum Handyverbot.');
  await expect(page.getByRole('status')).toContainText('Kopplungs-Check (live)');

  // KI-Setzung in der Matrix steuert die Planungsfilter.
  await grid.getByTestId('matrix-move-K-01').click();
  await expect(grid.getByTestId('matrix-move-K-01')).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});

test('Matrix bleibt ohne horizontalen Überlauf bei 320 und 768 Pixel', async ({
  page,
}) => {
  const grid = await openMatrix(page);

  for (const width of [320, 768]) {
    await page.setViewportSize({ width, height: 800 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    await expect(grid.getByTestId('matrix-move-E-01')).toBeVisible();
  }
});

test('Matrix bedient Zellen per Pfeiltasten, Home und End', async ({ page }) => {
  const grid = await openMatrix(page);

  // Zeile D hat keine Auswahl; ihr Tabstopp ist die erste Zelle.
  const firstCell = grid.getByTestId('matrix-move-D-01');
  await firstCell.focus();
  await expect(firstCell).toBeFocused();

  await page.keyboard.press('ArrowRight');
  await expect(grid.getByTestId('matrix-move-D-02')).toBeFocused();

  // ArrowDown wechselt die Zeile (Reihenfolge Z, D, S, K, E)
  // und behaelt die Spalte.
  await page.keyboard.press('ArrowDown');
  await expect(grid.getByTestId('matrix-move-S-02')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(grid.getByTestId('matrix-move-K-02')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(grid.getByTestId('matrix-move-E-02')).toBeFocused();

  await page.keyboard.press('Home');
  await expect(grid.getByTestId('matrix-move-E-01')).toBeFocused();

  await page.keyboard.press('End');
  await expect(grid.getByTestId('matrix-move-E-04')).toBeFocused();

  // ArrowUp behaelt die Spalte: K-04 statt K-01.
  await page.keyboard.press('ArrowUp');
  await expect(grid.getByTestId('matrix-move-K-04')).toBeFocused();

  // Enter waehlt die fokussierte Zelle.
  await page.keyboard.press('Enter');
  await expect(grid.getByTestId('matrix-move-K-04')).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});

