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

test.describe('Arbeitsflaeche: Schrittnavigation, Detaildialog und Kontextleiste', () => {
  test('Schrittnavigation wechselt per Pfeiltaste und End', async ({ page }) => {
    await openWorkSurface(page, 'rahmen');

    const active = page.locator('#tab-rahmen');
    await expect(active).toHaveAttribute('aria-selected', 'true');
    await active.focus();
    await expect(active).toBeFocused();

    await page.keyboard.press('ArrowRight');
    await expect(page.locator('#tab-formate')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(page).toHaveURL(/schritt=formate/);
    await expect(page.locator('#panel-formate')).toBeVisible();

    await page.keyboard.press('End');
    await expect(page.locator('#tab-remix')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(page).toHaveURL(/schritt=remix/);
    await expect(page.locator('#panel-remix')).toBeVisible();
  });

  test('Radiogruppen in Schritt 1 folgen dem Fokus per Pfeiltasten', async ({ page }) => {
    await openWorkSurface(page, 'rahmen');

    // Optionale Feineinstellung oeffnen, damit Zeitrahmen, Sozialform und Technik sichtbar sind.
    await page.locator('.planner-refine__summary').click();

    // Jede Radiogruppe hat genau einen Tabstopp.
    const groups = [
      'Ansprache in Aufgabenimpulsen für Lernende',
      'Zeitrahmen',
      'Sozialform',
      'Technik in der Lerngruppe',
    ];
    for (const name of groups) {
      const group = page.getByRole('radiogroup', { name });
      const total = await group.getByRole('radio').count();
      expect(total).toBeGreaterThanOrEqual(2);
      await expect(group.locator('button[tabindex="0"]')).toHaveCount(1);
      await expect(group.locator('button[tabindex="-1"]')).toHaveCount(total - 1);
    }
    const aiGroup = page.getByRole('radiogroup', { name: /KI-Rolle/ });
    await expect(aiGroup.locator('button[tabindex="0"]')).toHaveCount(1);

    // Die Auswahl folgt dem Fokus.
    const ansprache = page.getByRole('radiogroup', {
      name: 'Ansprache in Aufgabenimpulsen für Lernende',
    });
    const du = ansprache.getByRole('radio', { name: 'du / ihr (Sek I / GS)' });
    const sie = ansprache.getByRole('radio', { name: 'Sie (Oberstufe / formal)' });
    await expect(du).toHaveAttribute('aria-checked', 'true');
    await du.focus();
    await page.keyboard.press('ArrowRight');
    await expect(sie).toBeFocused();
    await expect(sie).toHaveAttribute('aria-checked', 'true');
    await expect(du).toHaveAttribute('aria-checked', 'false');

    // Zeitrahmen: Home und End springen an Anfang und Ende.
    const zeit = page.getByRole('radiogroup', { name: 'Zeitrahmen' });
    await zeit.getByRole('radio', { checked: true }).focus();
    await page.keyboard.press('Home');
    await expect(zeit.locator('button[aria-checked="true"]')).toBeFocused();
    const firstLabel = await zeit
      .getByRole('radio', { checked: true })
      .textContent();
    await page.keyboard.press('End');
    const lastLabel = await zeit
      .getByRole('radio', { checked: true })
      .textContent();
    expect(lastLabel).not.toBe(firstLabel);
    await expect(zeit.locator('button[aria-checked="true"]')).toBeFocused();
  });


  test('Glossarbegriff im Detaildialog haelt genau einen Dialog offen', async ({
    page,
  }) => {
    await openWorkSurface(page, 'formate');

    const firstCard = page.locator('.format-card').first();
    const detailsButton = firstCard.getByRole('button', { name: 'Details' });
    await detailsButton.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();

    // Der Glossarbegriff im Detaildialog schliesst den Detaildialog;
    // genau ein modaler Dialog bleibt offen.
    await dialog.locator('button.glossary-term').first().click();
    await expect(page.locator('dialog[open]')).toHaveCount(1);
    const glossaryDialog = page.getByRole('dialog');
    await expect(glossaryDialog).toBeVisible();
    await expect(
      glossaryDialog.getByRole('button', { name: 'Schließen' }),
    ).toBeFocused();

    // Nach dem Schliessen liegt der Fokus auf dem Details-Knopf der Karte.
    await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open]')).toHaveCount(0);
    await expect(detailsButton).toBeFocused();
  });

  test('Direktlink und Browser-Zurueck stellen den Schritt wieder her', async ({
    page,
  }) => {
    await openWorkSurface(page, 'merkliste');

    await expect(page.locator('#panel-merkliste')).toBeVisible();
    await expect(page.locator('#tab-merkliste')).toHaveAttribute(
      'aria-selected',
      'true',
    );

    await page.getByRole('tab', { name: /^Rahmen/ }).click();
    await expect(page.locator('#panel-rahmen')).toBeVisible();
    await expect(page).toHaveURL(/schritt=rahmen/);

    await page.goBack();
    await expect(page.locator('#panel-merkliste')).toBeVisible();
    await expect(page.locator('#tab-merkliste')).toHaveAttribute(
      'aria-selected',
      'true',
    );
  });

  test('Detaildialog einer Karte oeffnet, schliesst und gibt den Fokus zurueck', async ({
    page,
  }) => {
    await openWorkSurface(page, 'formate');

    const firstCard = page.locator('.format-card').first();
    const detailsButton = firstCard.getByRole('button', { name: 'Details' });
    await detailsButton.click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole('heading', { name: /^Details zu \u201e.+\u201c$/ }),
    ).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(detailsButton).toBeFocused();
  });

  test('Detaildialog und Glossar oeffnen oben und fokussieren Schliessen', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 600 });
    await openWorkSurface(page, 'formate');

    const detailsButton = page
      .locator('.format-card')
      .first()
      .getByRole('button', { name: 'Details' });
    await detailsButton.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Schließen' })).toBeFocused();
    await expect.poll(() => dialog.evaluate((element) => element.scrollTop)).toBe(0);
    await page.keyboard.press('Escape');

    await page.getByRole('button', { name: 'Menü' }).click();
    await page.getByRole('button', { name: 'Glossar' }).click();
    const glossary = page.getByRole('dialog');
    await expect(glossary).toBeVisible();
    await expect(
      glossary.getByRole('button', { name: 'Schließen' }),
    ).toBeFocused();
    await expect
      .poll(() => glossary.evaluate((element) => element.scrollTop))
      .toBe(0);
  });

  test('Frisches Projekt zeigt sieben Angaben und die Feineinstellungs-Vorschau', async ({
    page,
  }) => {
    await openWorkSurface(page, 'rahmen');

    // Die Zaehlung der gesetzten Angaben steht unter der Schrittueberschrift,
    // die Kachel zeigt den Zweck des Schritts.
    await expect(page.locator('#tab-rahmen')).toContainText(
      'Schulform, Fach, KI-Rolle',
    );
    await expect(page.locator('.step-heading__status')).toContainText(
      '7 Angaben gesetzt',
    );
    const preview = page.locator('.planner-refine__preview');
    await expect(preview).toContainText('Zeitrahmen');
    await expect(preview).toContainText('Sozialform');
    await expect(preview).toContainText('Technik');
  });

  test('Kontextleiste erscheint beim Hochscrollen wieder am Viewport-Oberrand', async ({ page }) => {
    await openWorkSurface(page, 'formate');

    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });
    await page.evaluate(() => {
      window.scrollBy(0, -240);
    });

    const contextBar = page.locator('.context-bar');
    await expect(contextBar).toBeVisible();
    const box = await contextBar.boundingBox();
    expect(box).not.toBeNull();
    expect(
      box!.y,
      'Oberkante der Kontextleiste ' + box!.y + ' px vom Viewport-Oberrand',
    ).toBeLessThanOrEqual(80);
  });

  test('Karten einer Zeile werden nicht gestreckt', async ({ page }) => {
    await openWorkSurface(page, 'formate');

    const cards = page.locator('.format-card');
    await expect(cards.first()).toBeVisible();

    // Das Raster darf die Karten nicht auf die Reihenhoehe strecken. Geprueft
    // wird die Ausrichtung des Rasters selbst, nicht die Hoehe zweier Karten:
    // Karten mit aehnlich langem Inhalt sind gleich hoch und wuerden einen
    // Hoehenvergleich faelschlich als Streckung werten lassen.
    const deck = await page.evaluate(() => {
      const element = document.querySelector('.card-deck');
      if (!element) return { align: '', rowCount: 0 };
      const style = getComputedStyle(element);
      const cards = Array.from(element.querySelectorAll('.format-card'));
      const rowTops = new Set(
        cards.map((card) => Math.round(card.getBoundingClientRect().top)),
      );
      return { align: style.alignItems, rowCount: rowTops.size };
    });

    expect(deck.align).toBe('start');
    expect(deck.rowCount).toBeGreaterThan(0);
  });

  test('Vor der ersten Karte liegen hoechstens 15 fokussierbare Elemente', async ({
    page,
  }) => {
    await openWorkSurface(page, 'formate');

    const before = await page.evaluate(() => {
      const firstCard = document.querySelector('.format-card');
      if (!firstCard) return { count: -1, labels: [] as string[] };
      const candidates = Array.from(
        document.querySelectorAll<HTMLElement>(
          'a[href],button,input,select,textarea,summary,[tabindex]',
        ),
      ).filter(
        (element) =>
          element.getClientRects().length > 0 &&
          !element.hasAttribute('disabled') &&
          element.getAttribute('tabindex') !== '-1' &&
          !element.closest('[hidden]'),
      );
      const preceding = candidates.filter(
        (element) =>
          element.compareDocumentPosition(firstCard) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      );
      return {
        count: preceding.length,
        labels: preceding.map(
          (element) =>
            element.getAttribute('aria-label') ??
            element.textContent?.trim().slice(0, 40) ??
            element.tagName,
        ),
      };
    });

    // Ohne Karte liefert die Zaehlung -1 und wuerde die Obergrenze bestehen.
    expect(before.count).toBeGreaterThanOrEqual(0);
    expect(
      before.count,
      'Elemente vor der ersten Karte: ' + before.labels.join(' | '),
    ).toBeLessThanOrEqual(15);
  });

  test('Hoechstens fuenf Glossarbegriffe je Karte', async ({ page }) => {
    await openWorkSurface(page, 'formate');

    const counts = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.format-card')).map(
        (card) => card.querySelectorAll('button.glossary-term').length,
      ),
    );
    expect(counts.length).toBeGreaterThan(0);
    for (const count of counts) {
      expect(count).toBeLessThanOrEqual(5);
    }
  });

  test('Regler, Sprachwahl und Glossarbegriffe sind ausreichend gross', async ({
    page,
  }) => {
    await openWorkSurface(page, 'rahmen');

    // Die Regler liegen in der optionalen Feineinstellung.
    await page.locator('.planner-refine__summary').click();
    await page.locator('.slider-disclosure summary').click();

    const sliders = page.locator('input[type="range"]');
    const sliderCount = await sliders.count();
    expect(sliderCount).toBeGreaterThan(0);
    for (let index = 0; index < sliderCount; index += 1) {
      const box = await sliders.nth(index).boundingBox();
      expect(box, 'Regler ist sichtbar').not.toBeNull();
      expect(box!.height, 'Hoehe des Reglers ' + index).toBeGreaterThanOrEqual(44);
    }

    const languageSelect = page.getByRole('combobox', { name: 'Sprache' });
    const selectBox = await languageSelect.boundingBox();
    expect(selectBox).not.toBeNull();
    expect(selectBox!.height).toBeGreaterThanOrEqual(44);
    expect(selectBox!.width).toBeGreaterThanOrEqual(44);

    await page.goto('/?schritt=formate');
    const terms = page.locator('.format-card button.glossary-term');
    const termCount = await terms.count();
    expect(termCount).toBeGreaterThan(0);
    for (let index = 0; index < termCount; index += 1) {
      const box = await terms.nth(index).boundingBox();
      expect(box, 'Glossarbegriff ist sichtbar').not.toBeNull();
      expect(
        box!.height,
        'Hoehe des Glossarbegriffs ' + index,
      ).toBeGreaterThanOrEqual(24);
    }
  });

  test('Druckbild im Dark Mode bleibt kontraststark', async ({ page }) => {
    await openWorkSurface(page, 'formate');

    await page.emulateMedia({ colorScheme: 'dark', media: 'print' });

    const result = await page.evaluate(() => {
      const parse = (value: string) => {
        const match = value.match(/rgba?\(([^)]+)\)/);
        if (!match) return null;
        const parts = match[1].split(/[,\s/]+/).filter(Boolean).map(Number);
        return { r: parts[0] ?? 0, g: parts[1] ?? 0, b: parts[2] ?? 0 };
      };
      const luminance = (color: { r: number; g: number; b: number }) => {
        const channel = (value: number) => {
          const c = value / 255;
          return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        };
        return (
          0.2126 * channel(color.r) +
          0.7152 * channel(color.g) +
          0.0722 * channel(color.b)
        );
      };
      const body = document.body;
      const style = getComputedStyle(body);
      const foreground = parse(style.color);
      let background = parse(style.backgroundColor);
      let element: HTMLElement | null = body;
      while (element && style.backgroundColor === 'rgba(0, 0, 0, 0)') {
        element = element.parentElement;
        if (!element) break;
        background = parse(getComputedStyle(element).backgroundColor);
      }
      if (!foreground || !background) {
        return { ratio: 0, color: style.color, background: style.backgroundColor };
      }
      const l1 = luminance(foreground);
      const l2 = luminance(background);
      const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      return { ratio, color: style.color, background: style.backgroundColor };
    });

    expect(
      result.ratio,
      'Textfarbe ' + result.color + ' auf ' + result.background,
    ).toBeGreaterThanOrEqual(4.5);
  });
});
