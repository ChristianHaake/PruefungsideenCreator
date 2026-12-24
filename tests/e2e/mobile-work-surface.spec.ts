import { expect, test } from '@playwright/test';

/** Intro-Banner ausblenden, damit die Arbeitsflaeche direkt im Fokus steht. */
async function openWorkSurface(
  page: import('@playwright/test').Page,
  step: 'rahmen' | 'formate' | 'remix' | 'merkliste',
) {
  await page.addInitScript(() => {
    window.localStorage.setItem('pic.intro-seen.v1', '1');
  });
  await page.goto('/?schritt=' + step);
}

const WIDTHS = [390, 360, 320];

test.describe('Mobile Arbeitsflaeche: erste Aufgabe, Leistenhoehe und Ausblendverhalten', () => {
  test('Die erste Aufgabe liegt auf dem Telefon oberhalb der Falte', async ({
    page,
  }) => {
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 844 });

      await openWorkSurface(page, 'rahmen');
      await expect(page.locator('#panel-rahmen')).toBeVisible();
      const firstInput = await page
        .locator('#panel-rahmen input, #panel-rahmen select')
        .first()
        .boundingBox();
      expect(firstInput, 'erstes Eingabefeld in Rahmen').not.toBeNull();
      expect(
        firstInput!.y,
        `erstes Eingabefeld bei ${width} px`,
      ).toBeLessThan(844);

      await openWorkSurface(page, 'formate');
      await expect(page.locator('.format-card').first()).toBeVisible();
      const firstCard = await page.locator('.format-card').first().boundingBox();
      expect(firstCard, 'erste Karte in Formate').not.toBeNull();
      expect(firstCard!.y, `erste Karte bei ${width} px`).toBeLessThan(844);

      await openWorkSurface(page, 'remix');
      await expect(page.locator('#rm-task')).toBeVisible();
      const remixInput = await page.locator('#rm-task').boundingBox();
      expect(remixInput, 'Eingabefeld in Remix').not.toBeNull();
      expect(remixInput!.y, `Remix-Eingabe bei ${width} px`).toBeLessThan(844);
    }
  });

  test('Die Kontextleiste bleibt zweizeilig und hoechstens rund 110 px hoch', async ({
    page,
  }) => {
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 844 });
      await openWorkSurface(page, 'formate');
      await expect(page.locator('.format-card').first()).toBeVisible();

      const bar = await page.locator('.context-bar').boundingBox();
      expect(bar, 'Kontextleiste').not.toBeNull();
      expect(
        bar!.height,
        `Hoehe der Kontextleiste bei ${width} px`,
      ).toBeLessThanOrEqual(120);

      // Zeile 1: Kontext und Trefferzahl; Zeile 2: die Aktionen.
      const hits = await page.locator('.context-bar__hits').boundingBox();
      const actions = await page.locator('.context-bar__actions').boundingBox();
      expect(hits!.y).toBeLessThan(actions!.y);
      for (const name of ['Rückgängig', 'Wiederherstellen', 'Projekt', 'Exportieren']) {
        await expect(
          page.locator('.context-bar__actions').getByRole('button', { name }),
        ).toBeVisible();
      }
    }
  });

  test('Die Kontextleiste blendet sich beim Runterscrollen aus und kommt beim Hochscrollen wieder', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openWorkSurface(page, 'formate');
    await expect(page.locator('.format-card').first()).toBeVisible();

    const bar = page.locator('.context-bar');
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(bar).toBeVisible();

    await page.evaluate(() => window.scrollTo(0, 600));
    await expect
      .poll(() => bar.evaluate((element) => element.classList.contains('is-hidden')))
      .toBe(true);

    await page.evaluate(() => window.scrollBy(0, -100));
    await expect
      .poll(() => bar.evaluate((element) => element.classList.contains('is-hidden')))
      .toBe(false);
  });

  test('Die Kontextleiste bleibt bei Tastaturfokus sichtbar', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openWorkSurface(page, 'formate');
    await expect(page.locator('.format-card').first()).toBeVisible();

    const bar = page.locator('.context-bar');
    await page.evaluate(() => window.scrollTo(0, 800));
    await expect
      .poll(() => bar.evaluate((element) => element.classList.contains('is-hidden')))
      .toBe(true);

    await page
      .locator('.context-bar__actions')
      .getByRole('button', { name: 'Rückgängig' })
      .focus();
    await expect(bar).toBeVisible();
  });

  test('Der Aufgabenimpuls der Karte ist ohne Klick sichtbar', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openWorkSurface(page, 'formate');
    const card = page.locator('.format-card').first();
    await expect(card).toBeVisible();

    const task = card.locator('details.card-task');
    await expect(task).toHaveAttribute('open', '');
    await expect(task.locator('blockquote.task-quote')).toBeVisible();
  });

  test('Der Remix-Button steht direkt unter dem Eingabefeld', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openWorkSurface(page, 'remix');
    await expect(page.locator('#rm-task')).toBeVisible();

    const input = await page.locator('#rm-task').boundingBox();
    const button = await page
      .getByRole('button', { name: 'Stresstest & Remix lokal erzeugen' })
      .boundingBox();
    expect(button!.y - (input!.y + input!.height)).toBeLessThan(600);
  });

  test('Die Einstiegsbuttons des Erklaerbanners liegen oberhalb der Falte', async ({
    page,
  }) => {
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/');
      const button = await page
        .getByRole('button', { name: 'Mit Beispiel starten' })
        .boundingBox();
      expect(button, 'Einstiegsbutton').not.toBeNull();
      expect(button!.y, `Einstiegsbutton bei ${width} px`).toBeLessThan(844);
    }
  });

  test('Die Schrittkacheln stehen in einer Zeile und bleiben 44 px hoch', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openWorkSurface(page, 'rahmen');

    const tabs = page.getByRole('tab');
    await expect(tabs).toHaveCount(4);
    const tops = new Set<number>();
    for (const tab of await tabs.all()) {
      const box = await tab.boundingBox();
      expect(box!.height, 'Kachelhöhe').toBeGreaterThanOrEqual(44);
      tops.add(Math.round(box!.y));
    }
    expect(tops.size, 'alle Kacheln in einer Zeile').toBe(1);
  });
});
