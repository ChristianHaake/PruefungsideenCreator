import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';

const LIGHT = { background: 'rgb(244, 242, 239)', text: 'rgb(36, 33, 30)' };
const DARK = { background: 'rgb(20, 17, 15)', text: 'rgb(244, 241, 236)' };

async function readColors(page: Page) {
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

// Browser melden blockierte und rein beobachtete Ressourcen mit ähnlichen Konsolentexten.
async function observeCsp(page: Page) {
  const unexpected: string[] = [];
  const monitoring: string[] = [];
  await page.exposeFunction('recordCsp', (disposition: string, directive: string, cloudflare: boolean) => {
    const target = disposition === 'report' && cloudflare ? monitoring : unexpected;
    target.push(`${disposition}: ${directive}`);
  });
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (event) => {
      // Die Berichts-URL enthält variable Parameter. Übertrage nur die Zuordnung.
      const cloudflare = /(?:^|;)\s*report-uri\s+https:\/\/csp-reporting\.cloudflare\.com\/cdn-cgi\/script_monitor\/report(?:[?;\s]|$)/i
        .test(event.originalPolicy);
      const recorder = window as typeof window & {
        recordCsp: (mode: string, name: string, cloudflare: boolean) => Promise<void>;
      };
      void recorder.recordCsp(event.disposition, event.effectiveDirective, cloudflare);
    });
  });
  return { unexpected, monitoring };
}

test('Vorab-Skript und App starten unter der erzwungenen CSP', async ({ page, baseURL }, testInfo) => {
  const publishedPolicy = readFileSync('public/_headers', 'utf8').match(/^ +Content-Security-Policy: (.+)$/m)?.[1];
  if (!publishedPolicy) throw new Error('Content-Security-Policy fehlt in public/_headers');
  // Vite Preview wertet die Cloudflare-Datei nicht aus. Live bleibt die Antwort unverändert.
  const localHttp = baseURL && new URL(baseURL).protocol === 'http:' &&
    ['127.0.0.1', 'localhost', '[::1]'].includes(new URL(baseURL).hostname);
  // WebKit würde sonst die Assets des lokalen HTTP-Servers über HTTPS anfordern.
  const policy = localHttp ? publishedPolicy.replace('; upgrade-insecure-requests', '') : publishedPolicy;
  if (localHttp) {
    await page.route('/', async (route) => {
      const response = await route.fetch();
      await route.fulfill({ response, headers: { ...response.headers(), 'content-security-policy': policy } });
    });
  }
  const { unexpected, monitoring } = await observeCsp(page);
  const initial = await page.goto('/');
  expect(await initial?.headerValue('content-security-policy')).toBe(policy);
  await expect(page.getByRole('tab', { name: /^Rahmen/ })).toBeVisible();
  await page.evaluate(() => window.localStorage.setItem('pic.theme.v1', 'dark'));
  const reload = await page.reload();
  expect(await reload?.headerValue('content-security-policy')).toBe(policy);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('tab', { name: /^Rahmen/ })).toBeVisible();
  if (monitoring.length) {
    testInfo.annotations.push({ type: 'Cloudflare Report-Only', description: monitoring.join(', ') });
  }
  expect(unexpected).toEqual([]);
});

test('CSP-Prüfung erkennt blockierte Skripte trotz paralleler Überwachung', async ({ page }) => {
  const { unexpected, monitoring } = await observeCsp(page);
  // Alle Anfragen dieser Probe bleiben im Browser. Kein Bericht verlässt den Test.
  await page.route('**/*', (route) => {
    if (!route.request().isNavigationRequest()) return route.abort();
    return route.fulfill({
      contentType: 'text/html',
      headers: {
        'content-security-policy': "script-src 'none'",
        'content-security-policy-report-only':
          "script-src 'none'; report-uri https://csp-reporting.cloudflare.com/cdn-cgi/script_monitor/report?test",
      },
      body: '<script>document.title = "ausgeführt"</script>',
    });
  });
  await page.goto('https://csp-probe.invalid/');
  await expect.poll(() => unexpected).toContainEqual(expect.stringMatching(/^enforce: script-src/));
  await expect.poll(() => monitoring).toContainEqual(expect.stringMatching(/^report: script-src/));
  expect(await page.title()).toBe('');
});
