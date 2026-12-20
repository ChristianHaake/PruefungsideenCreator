import { expect, test, type BrowserContext, type Page } from '@playwright/test';

const ZOOM_WINDOWS = [
  { window: 1280, height: 800 },
  { window: 1440, height: 900 },
  { window: 768, height: 800 },
  { window: 640, height: 800 },
];

interface AxNode {
  role?: { value?: string };
  name?: { value?: string };
  properties?: { name?: string; value?: { value?: unknown } }[];
  ignored?: boolean;
}

/**
 * Liest den Accessibility-Baum ueber das Chrome DevTools Protocol.
 * Dieser Baum ist die Grundlage, die ein Screenreader auswertet.
 */
async function axNodes(page: Page): Promise<AxNode[]> {
  const cdp = await page.context().newCDPSession(page);
  const tree = (await cdp.send('Accessibility.getFullAXTree')) as {
    nodes: AxNode[];
  };
  await cdp.detach();
  return tree.nodes.filter((node) => !node.ignored);
}

function roleOf(node: AxNode): string {
  return node.role?.value ?? '';
}

function nameOf(node: AxNode): string {
  return node.name?.value ?? '';
}

function propertyOf(node: AxNode, name: string): unknown {
  return node.properties?.find((entry) => entry.name === name)?.value?.value;
}

async function expectNoHorizontalOverflow(page: Page) {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(
    metrics.scrollWidth,
    `kein horizontaler Seitenueberlauf (scrollWidth ${metrics.scrollWidth} / clientWidth ${metrics.clientWidth})`,
  ).toBeLessThanOrEqual(metrics.clientWidth);
}

test('Startseite liefert benannte Bedienelemente und Landmarken', async ({ page, browserName }) => {
  // Ohne Intro-Banner gibt es keine erste Ueberschrift; der Test prueft
  // deshalb den Zustand mit sichtbarem Intro.

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  for (const role of ['banner', 'main', 'navigation', 'contentinfo'] as const) {
    await expect(page.getByRole(role).first()).toBeVisible();
  }
  await expect(page.getByRole('button', { name: '', exact: true })).toHaveCount(0);
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
  if (browserName !== 'chromium') return;
  const nodes = await axNodes(page);
  const roles = nodes.map(roleOf);

  expect(roles).toContain('banner');
  expect(roles).toContain('main');
  expect(roles).toContain('navigation');
  expect(roles).toContain('contentinfo');

  const unnamedButtons = nodes.filter(
    (node) => roleOf(node) === 'button' && nameOf(node).trim() === '',
  );
  expect(
    unnamedButtons,
    'jede Schaltflaeche braucht einen programmatischen Namen',
  ).toHaveLength(0);

  const firstLevelHeadings = nodes.filter(
    (node) =>
      roleOf(node) === 'heading' &&
      propertyOf(node, 'level') !== undefined &&
      Number(propertyOf(node, 'level')) === 1,
  );
  expect(firstLevelHeadings.length).toBeGreaterThanOrEqual(1);
});

test.describe('Barrierefreiheit: Screenreader-Baum und 200-Prozent-Zoom', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem('pic.intro-seen.v1', '1');
    });
  });

  test('Schrittnavigation meldet den aktiven Schritt', async ({ page, browserName }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const tablist = page.getByRole('tablist', { name: 'Arbeitsschritte' });
    await expect(tablist).toBeVisible();

    const tabs = page.getByRole('tab');
    await expect(tabs).toHaveCount(4);

    const active = page.locator('#tab-rahmen');
    await expect(active).toHaveAttribute('aria-selected', 'true');
    await expect(active).toHaveAttribute('tabindex', '0');
    await expect(active).toHaveAttribute('aria-controls', 'panel-rahmen');
    await expect(page.locator('#tab-formate')).toHaveAttribute('tabindex', '-1');

    await expect(page.getByRole('tab', { selected: true, name: /^Rahmen/ })).toHaveCount(1);
    if (browserName === 'chromium') {
      const nodes = await axNodes(page);
      const tabNode = nodes.find(
        (node) => roleOf(node) === 'tab' && nameOf(node).startsWith('Rahmen'),
      );
      expect(tabNode).toBeDefined();
      expect(propertyOf(tabNode!, 'selected')).toBe(true);
    }
  });

  test('Glossar-Panel liefert die Suche als Landmarke und Suchfeld', async ({
    page, browserName,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await page.getByRole('button', { name: 'Menü' }).click();
    await page.getByRole('button', { name: 'Glossar' }).click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('heading', { name: 'Glossar A–Z' })).toBeVisible();

    await expect(dialog.getByRole('search')).toHaveCount(1);
    await expect(dialog.getByRole('searchbox', { name: /Begriff suchen/ })).toBeVisible();
    if (browserName === 'chromium') {
      const nodes = await axNodes(page);
      const roles = nodes.map(roleOf);
      expect(roles.filter((role) => role === 'search')).toHaveLength(1);

      const searchBox = nodes.find((node) => roleOf(node) === 'searchbox');
      expect(searchBox).toBeDefined();
      expect(nameOf(searchBox!)).toContain('Begriff suchen');
    }
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
  });

  test('Statusmeldungen stehen in einer Live-Region ohne Fokuswechsel', async ({
    page, browserName,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const status = page.locator('[role="status"]');
    await expect(status).toHaveCount(1);

    await page.getByRole('button', { name: 'Projekt' }).click();
    await page.getByRole('button', { name: 'Beispiel laden …' }).click();
    await page
      .getByRole('button', { name: /Laden: Oberschule/ })
      .click();

    await expect(status).toContainText('Beispiel geladen');
    const focusedInsideStatus = await page.evaluate(() => {
      const node = document.querySelector('[role="status"]');
      return node ? node.contains(document.activeElement) : false;
    });
    expect(focusedInsideStatus).toBe(false);

    await expect(page.getByRole('status')).toContainText('Beispiel geladen');
    if (browserName === 'chromium') {
      const nodes = await axNodes(page);
      const statusNode = nodes.find((node) => roleOf(node) === 'status');
      expect(statusNode).toBeDefined();
      const announced = nodes.some(
        (node) =>
          roleOf(node) === 'StaticText' && nameOf(node).includes('Beispiel geladen'),
      );
      expect(announced, 'die Live-Region meldet den Text').toBe(true);
    }
  });

  test('Dialog Beispielbibliothek ist benannt, eingeschlossen und schliessbar', async ({
    page, browserName,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    await page.getByRole('button', { name: 'Projekt' }).click();
    await page.getByRole('button', { name: 'Beispiel laden …' }).click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();

    await expect(dialog).toHaveAccessibleName(/Beispielprojekt laden/);
    if (browserName === 'chromium') {
      const nodes = await axNodes(page);
      const dialogNode = nodes.find((node) => roleOf(node) === 'dialog');
      expect(dialogNode).toBeDefined();
      expect(nameOf(dialogNode!)).toContain('Beispielprojekt laden');
    }
    const focusInside = await page.evaluate(() => {
      const element = document.querySelector('dialog[open]');
      return element ? element.contains(document.activeElement) : false;
    });
    expect(focusInside).toBe(true);

    for (let round = 0; round < 8; round += 1) {
      await page.keyboard.press('Tab');
    }
    const focusStillInside = await page.evaluate(() => {
      const element = document.querySelector('dialog[open]');
      return element ? element.contains(document.activeElement) : false;
    });
    expect(focusStillInside).toBe(true);

    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
    // Der Menuepunkt verschwindet mit dem Menue. Der Fokus kehrt zum Ausloeser
    // des Projektmenues zurueck.
    await expect(page.getByRole('button', { name: 'Projekt' })).toBeFocused();
  });

  test('Tastaturbedienung des Hauptworkflows', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    const topic = page.getByLabel(/Thema \/ Unterrichtseinheit/i);
    await topic.focus();
    await page.keyboard.type('Tastaturprüfung');
    await expect(topic).toHaveValue('Tastaturprüfung');

    const menuTrigger = page.getByRole('button', { name: 'Menü' });
    await menuTrigger.focus();
    await page.keyboard.press('Enter');
    await expect(menuTrigger).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(menuTrigger).toHaveAttribute('aria-expanded', 'false');
    await expect(menuTrigger).toBeFocused();
  });

  test('Bedienziele messen mindestens 44 mal 44 CSS-Pixel', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    // Der Glossar-Eintrag liegt im Burgermenue.
    await page.getByRole('button', { name: 'Menü' }).click();

    const targets = [
      page.getByRole('button', { name: 'Glossar' }),
      page.getByRole('button', { name: 'Menü' }),
      page.getByRole('button', { name: 'Projekt' }),
      page.getByRole('button', { name: 'Exportieren' }),
      page.getByRole('button', { name: 'Rückgängig', exact: true }),
      page.getByRole('button', { name: 'Wiederherstellen', exact: true }),
      // Bei offenem Menue traegt auch das Menue einen Link "Unterstützen".
      page.locator('.app-footer').getByRole('link', { name: /Quellcode auf GitHub/i }),
      page.locator('.app-footer').getByRole('link', { name: 'Weitere Apps' }),
      page.locator('.app-footer').getByRole('link', { name: 'Unterstützen' }),
    ];

    for (const target of targets) {
      const box = await target.boundingBox();
      expect(box, 'Bedienziel ist sichtbar').not.toBeNull();
      expect(
        box!.width,
        `Breite von ${await target.getAttribute('aria-label') ?? target.textContent()}`,
      ).toBeGreaterThanOrEqual(43.5);
      expect(box!.height).toBeGreaterThanOrEqual(43.5);
    }
  });

  test('Bewegung wird bei prefers-reduced-motion unterdrueckt', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await page.getByRole('button', { name: 'Menü' }).click();

    const durations = await page.evaluate(() => {
      const buttons = Array.from(
        document.querySelectorAll<HTMLElement>(
          '.app-header [data-creator-menu-panel] > button',
        ),
      );
      const element = buttons.find((button) =>
        (button.textContent ?? '').includes('Glossar'),
      );
      if (!element) return [];
      const style = getComputedStyle(element);
      return [style.transitionDuration, style.animationDuration];
    });
    expect(durations.length, 'Glossar-Schaltflaeche gefunden').toBe(2);
    for (const duration of durations) {
      expect(duration === '0s' || duration === '0s, 0s').toBe(true);
    }
  });
});

test.describe('Barrierefreiheit: 200-Prozent-Zoom', () => {
  for (const size of ZOOM_WINDOWS) {
    test(`Fenster ${size.window} mal ${size.height} Pixel bei 200 Prozent Zoom ohne Ueberlauf`, async ({
      browser,
    }) => {
      const context: BrowserContext = await browser.newContext({
        viewport: { width: size.window / 2, height: size.height / 2 },
        deviceScaleFactor: 2,
        locale: 'de-DE',
      });
      const page = await context.newPage();
      await page.addInitScript(() => {
        window.localStorage.setItem('pic.intro-seen.v1', '1');
      });
      await page.goto('/');

      await expectNoHorizontalOverflow(page);

      const stepNav = page.getByRole('tablist', { name: 'Arbeitsschritte' });
      await expect(stepNav).toBeVisible();

      const tab = page.locator('#tab-rahmen');
      await expect(tab).toBeVisible();
      const box = await tab.boundingBox();
      expect(box!.height).toBeGreaterThanOrEqual(43.5);

      await context.close();
    });
  }
});
