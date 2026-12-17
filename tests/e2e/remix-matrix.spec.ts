import { expect, test } from '@playwright/test';

async function openMatrix(page: import('@playwright/test').Page) {
  await page.goto('/');
  await page
    .getByText('Bestehende Aufgabe remixen – Stresstest & Umbau')
    .click();
  const grid = page.getByRole('grid', { name: 'Aufgaben-Remix 5×4-Matrix' });
  await expect(grid).toBeVisible();
  return grid;
}

test('Matrix-Auswahl synchronisiert Remix und Kopplungs-Ampel', async ({
  page,
}) => {
  const grid = await openMatrix(page);

  await grid
    .getByRole('button', { name: /D 01 Urteilen & Position beziehen/ })
    .click();
  await expect(
    grid.getByRole('button', { name: /D 01 Urteilen & Position beziehen/ }),
  ).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#rm-zug')).toHaveValue('D 01');

  // Live-Ampel erscheint erst mit eingefügter Aufgabe.
  await page
    .locator('#rm-task')
    .fill('Verfasse eine Erörterung zum Handyverbot.');
  await expect(page.getByRole('status')).toContainText('Kopplungs-Check (live)');

  // KI-Setzung in der Matrix steuert die Planungsfilter.
  await grid
    .getByRole('button', { name: /K 01 Ohne KI – begründet begrenzt/ })
    .click();
  await expect(
    grid.getByRole('button', { name: /K 01 Ohne KI – begründet begrenzt/ }),
  ).toHaveAttribute('aria-pressed', 'true');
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
    await expect(
      grid.getByRole('button', { name: 'E 01 Echtzeit-Evidenz', exact: true }),
    ).toBeVisible();
  }
});
