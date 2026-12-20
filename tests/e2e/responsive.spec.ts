import { expect, test } from '@playwright/test';

const WIDTHS = [320, 360, 384, 390, 640, 720, 768, 1440];

test('Arbeitsflaeche bleibt ohne horizontalen Seitenueberlauf und die Schrittnavigation ist bedienbar', async ({
  page,
}) => {
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 780 });
    await page.goto('/?schritt=formate');

    const hasNoOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    );
    expect(hasNoOverflow, `kein Seitenueberlauf bei ${width} px`).toBe(true);

    const stepNav = page.getByRole('tablist', { name: 'Arbeitsschritte' });
    await expect(stepNav).toBeVisible();

    const tabs = page.getByRole('tab');
    await expect(tabs).toHaveCount(4);
    for (const tab of await tabs.all()) {
      await expect(tab).toBeVisible();
    }

    // Die Navigation schaltet das Panel; nur ein Panel ist sichtbar.
    await page.getByRole('tab', { name: /Merkliste/ }).click();
    await expect(page.locator('#panel-merkliste')).toBeVisible();
    await expect(page.locator('#panel-formate')).toBeHidden();
  }
});

test('Beispielbibliothek laesst sich ueber das Projektmenue oeffnen', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');

  await page.getByRole('button', { name: 'Projekt' }).click();
  await page.getByRole('button', { name: 'Beispiel laden …' }).click();

  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(
    page.getByRole('button', { name: /Laden: Oberschule/ }),
  ).toBeVisible();
});

test('Dark Mode folgt der Systemvorgabe des Browsers', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });

  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const dark = await page.evaluate(() => ({
    background: getComputedStyle(document.body).backgroundColor,
    text: getComputedStyle(document.body).color,
  }));
  expect(dark.background).toBe('rgb(20, 17, 15)');
  expect(dark.text).toBe('rgb(244, 241, 236)');

  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const light = await page.evaluate(() => ({
    background: getComputedStyle(document.body).backgroundColor,
    text: getComputedStyle(document.body).color,
  }));
  expect(light.background).toBe('rgb(244, 242, 239)');
  expect(light.text).toBe('rgb(36, 33, 30)');
});

test('Footer verlinkt das oeffentliche Repository', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');

  const repoLink = page.getByRole('link', { name: /Quellcode auf GitHub/i });
  await expect(repoLink).toHaveAttribute(
    'href',
    'https://github.com/ChristianHaake/PruefungsideenCreator',
  );
  await expect(repoLink).toHaveAttribute('rel', 'noopener noreferrer');
});

test('Langes Thema bleibt bei 320 Pixeln ohne Seitenüberlauf erhalten', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto('/');
  const topic = 'W'.repeat(200);
  await page.locator('#pic-topic').fill(topic);
  await expect(page.locator('.context-bar__value')).toContainText(topic);
  await page.getByRole('tab', { name: /Formate/ }).click();
  await page.getByRole('button', { name: 'Merken', exact: true }).first().click();
  await page.getByRole('tab', { name: /Merkliste.*1 Eintrag/ }).click();
  await expect(page.locator('.bookmark-item__ctx')).toContainText(topic);
  await page.reload();
  await expect(page.locator('#pic-topic')).toHaveValue(topic);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
