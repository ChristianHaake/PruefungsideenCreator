import { expect, test } from '@playwright/test';

const LIGHT = { background: 'rgb(244, 242, 239)', text: 'rgb(36, 33, 30)' };
const DARK = { background: 'rgb(20, 17, 15)', text: 'rgb(244, 241, 236)' };

async function readColors(page: import('@playwright/test').Page) {
  return page.evaluate(() => ({
    background: getComputedStyle(document.body).backgroundColor,
    text: getComputedStyle(document.body).color,
  }));
}

test('Darstellungsumschalter im Burgermenue waehlt Hell und Dunkel manuell', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');

  // Ohne gespeicherte Wahl folgt die App weiterhin der Systemvorgabe.
  expect(await readColors(page)).toEqual(DARK);

  const menuTrigger = page.getByRole('button', { name: 'Menü' });
  await menuTrigger.click();

  const group = page.getByRole('group', { name: 'Darstellung: Dunkel' });
  await expect(group).toBeVisible();
  // Nach der Wahl wechselt der Gruppenname auf den neuen Modus; die
  // Schaltflaechen werden deshalb seitenweit aufgeloest.
  const light = page.getByRole('button', { name: 'Hell', exact: true });
  const dark = page.getByRole('button', { name: 'Dunkel', exact: true });
  await expect(dark).toHaveAttribute('aria-pressed', 'true');
  await expect(light).toHaveAttribute('aria-pressed', 'false');

  // Standard: jede Schaltflaeche mindestens 44 CSS px hoch.
  for (const control of [light, dark]) {
    const box = await control.boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
  }

  await light.click();
  await expect(light).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  expect(await readColors(page)).toEqual(LIGHT);

  // Das Menue bleibt offen; die Wahl uebersteht einen Neuladen.
  await expect(menuTrigger).toHaveAttribute('aria-expanded', 'true');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  expect(await readColors(page)).toEqual(LIGHT);

  await menuTrigger.click();
  await page.getByRole('group', { name: 'Darstellung: Hell' })
    .getByRole('button', { name: 'Dunkel' })
    .click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(await readColors(page)).toEqual(DARK);
});

test('Manuelle Wahl schlaegt die Systemvorgabe in beiden Richtungen', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });

  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  expect(await readColors(page)).toEqual(LIGHT);
  await page.getByRole('button', { name: 'Menü' }).click();
  await page.getByRole('group', { name: 'Darstellung: Hell' })
    .getByRole('button', { name: 'Dunkel' })
    .click();
  expect(await readColors(page)).toEqual(DARK);

  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Menü' }).click();
  await page.getByRole('group', { name: 'Darstellung: Dunkel' })
    .getByRole('button', { name: 'Hell' })
    .click();
  expect(await readColors(page)).toEqual(LIGHT);
});

test('Vorab-Skript laeuft ohne CSP-Verstoss', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto('/');
  await page.evaluate(() => window.localStorage.setItem('pic.theme.v1', 'dark'));
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(errors.filter((entry) => /Content Security Policy/i.test(entry))).toEqual([]);
});
