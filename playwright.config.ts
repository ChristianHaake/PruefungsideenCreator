import { defineConfig } from '@playwright/test';

const baseURL = process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:4197';
const runAllBrowsers = process.env.PLAYWRIGHT_BROWSERS === 'all';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  // Keine Wiederholungen: ein instabiler Test macht CI rot; Trace und
  // Screenshot liegen danach in den Artefakten.
  retries: 0,
  workers: 1,
  // html erzeugt playwright-report/; ohne diesen Reporter laeuft der
  // Artefakt-Upload in CI ins Leere.
  reporter: process.env.CI
    ? [['github'], ['html', { open: 'never' }]]
    : 'list',
  use: {
    baseURL,
    locale: 'de-DE',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    viewport: { width: 1280, height: 800 },
  },
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command: process.env.CI
          ? 'npm run preview -- --host 127.0.0.1 --port 4197'
          : 'npm run build && npm run preview -- --host 127.0.0.1 --port 4197',
        url: 'http://127.0.0.1:4197',
        reuseExistingServer: false,
        timeout: 120_000,
      },
  projects: runAllBrowsers
    ? [
        { name: 'chromium', use: { browserName: 'chromium' } },
        { name: 'firefox', use: { browserName: 'firefox' } },
        { name: 'webkit', use: { browserName: 'webkit' } },
      ]
    : [{ name: 'chromium', use: { browserName: 'chromium' } }],
});
