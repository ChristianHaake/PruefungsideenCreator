import { expect, test } from '@playwright/test';

const WIDTHS = [320, 360, 390, 768, 1440];

test('mobiler Filter-Drawer und Karteikarten ohne horizontalen Seitenueberlauf', async ({
  page,
}) => {
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 780 });
    await page.goto('/');

    const hasNoOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    );
    expect(hasNoOverflow, `kein Seitenueberlauf bei ${width} px`).toBe(true);

    const trigger = page.getByRole('button', { name: 'Filter anpassen' });
    if (width < 960) {
      await expect(trigger).toBeVisible();
      await expect(trigger).toHaveAttribute('aria-expanded', 'false');
      await trigger.click();
      await expect(trigger).toHaveAttribute('aria-expanded', 'true');
      await expect(page.locator('#pic-filter-panel')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(trigger).toHaveAttribute('aria-expanded', 'false');
      await expect(trigger).toBeFocused();
    } else {
      await expect(trigger).toBeHidden();
      await expect(page.locator('#pic-filter-panel')).toBeVisible();
    }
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
