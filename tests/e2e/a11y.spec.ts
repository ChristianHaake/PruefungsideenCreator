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

test.describe('Barrierefreiheit: Screenreader-Baum und 200-Prozent-Zoom', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem('pic.intro-seen.v1', '1');
    });
  });

  test('Startseite liefert benannte Bedienelemente und Landmarken', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const nodes = await axNodes(page);
    const roles = nodes.map(roleOf);

    expect(roles).toContain('banner');
    expect(roles).toContain('main');
    expect(roles).toContain('navigation');
    expect(roles).toContain('contentinfo');
    expect(roles.filter((role) => role === 'search')).toHaveLength(1);

    const unnamedButtons = nodes.filter(
      (node) => roleOf(node) === 'button' && nameOf(node).trim() === '',
    );
    expect(
      unnamedButtons,
      'jede Schaltflaeche braucht einen programmatischen Namen',
    ).toHaveLength(0);

    const searchBox = nodes.find((node) => roleOf(node) === 'searchbox');
    expect(searchBox).toBeDefined();
    expect(nameOf(searchBox!)).toContain('Begriff suchen');

    const firstLevelHeadings = nodes.filter(
      (node) =>
        roleOf(node) === 'heading' &&
        propertyOf(node, 'level') !== undefined &&
        Number(propertyOf(node, 'level')) === 1,
    );
    expect(firstLevelHeadings.length).toBeGreaterThanOrEqual(1);
  });

  test('Filterleiste meldet ihren Zustand und gibt den Fokus zurueck', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const trigger = page.getByRole('button', { name: 'Filter anpassen' });
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');

    const nodes = await axNodes(page);
    const triggerNode = nodes.find(
      (node) => roleOf(node) === 'button' && nameOf(node) === 'Filter anpassen',
    );
    expect(triggerNode).toBeDefined();
    expect(propertyOf(triggerNode!, 'expanded')).toBe(true);

    await page.keyboard.press('Escape');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger).toBeFocused();
  });

  test('Statusmeldungen stehen in einer Live-Region ohne Fokuswechsel', async ({
    page,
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

    const nodes = await axNodes(page);
    const statusNode = nodes.find((node) => roleOf(node) === 'status');
    expect(statusNode).toBeDefined();
    const announced = nodes.some(
      (node) =>
        roleOf(node) === 'StaticText' && nameOf(node).includes('Beispiel geladen'),
    );
    expect(announced, 'die Live-Region meldet den Text').toBe(true);
  });

  test('Dialog Beispielbibliothek ist benannt, eingeschlossen und schliessbar', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    await page.getByRole('button', { name: 'Projekt' }).click();
    await page.getByRole('button', { name: 'Beispiel laden …' }).click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();

    const nodes = await axNodes(page);
    const dialogNode = nodes.find((node) => roleOf(node) === 'dialog');
    expect(dialogNode).toBeDefined();
    expect(nameOf(dialogNode!)).toContain('Beispielprojekt laden');

    const focusInside = await page.evaluate(() => {
      const element = document.querySelector('[data-creator-dialog]');
      return element ? element.contains(document.activeElement) : false;
    });
    expect(focusInside).toBe(true);

    for (let round = 0; round < 8; round += 1) {
      await page.keyboard.press('Tab');
    }
    const focusStillInside = await page.evaluate(() => {
      const element = document.querySelector('[data-creator-dialog]');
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

    const targets = [
      page.getByRole('button', { name: 'Filter anpassen' }),
      page.getByRole('button', { name: 'Menü' }),
      page.getByRole('button', { name: 'Projekt' }),
      page.getByRole('link', { name: /Quellcode auf GitHub/i }),
      page.getByRole('link', { name: 'Weitere Apps' }),
      page.getByRole('link', { name: 'Unterstützen' }),
    ];

    for (const target of targets) {
      const box = await target.boundingBox();
      expect(box, 'Bedienziel ist sichtbar').not.toBeNull();
      expect(box!.width, `Breite von ${await target.getAttribute('aria-label') ?? target.textContent()}`).toBeGreaterThanOrEqual(43.5);
      expect(box!.height).toBeGreaterThanOrEqual(43.5);
    }
  });

  test('Bewegung wird bei prefers-reduced-motion unterdrueckt', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const durations = await page.evaluate(() => {
      const element = document.querySelector('.filter-bar__trigger');
      if (!element) return [];
      const style = getComputedStyle(element);
      return [style.transitionDuration, style.animationDuration];
    });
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

      const trigger = page.getByRole('button', { name: 'Filter anpassen' });
      await expect(trigger).toBeVisible();
      const box = await trigger.boundingBox();
      expect(box!.height).toBeGreaterThanOrEqual(43.5);

      await trigger.click();
      await expect(trigger).toHaveAttribute('aria-expanded', 'true');
      await expectNoHorizontalOverflow(page);

      await page.keyboard.press('Escape');
      await expect(trigger).toBeFocused();

      await context.close();
    });
  }
});
