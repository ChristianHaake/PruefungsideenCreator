import { expect, test } from '@playwright/test';

test.describe('KI-Skills im Hilfe-Bereich', () => {
  test('zeigt Skill-Sektion mit Kopieren, Download und Vorschau', async ({
    page,
    context, browserName,
  }) => {
    if (browserName === 'chromium') {
      await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    }
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/hilfe');

    await expect(
      page.getByRole('heading', { level: 2, name: 'KI-Skills für deine Schul-KI' }),
    ).toBeVisible();
    await expect(page.locator('.skill-steps li')).toHaveCount(3);
    await expect(page.locator('.skill-card')).toHaveCount(2);
    await expect(
      page.getByRole('heading', { level: 3, name: /Prüfungsaufgabe ausarbeiten/ }),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { level: 3, name: /Projektdatei erzeugen/ }),
    ).toBeVisible();

    await page.getByRole('button', { name: 'Kopieren' }).first().click();
    await expect(page.getByRole('status')).toContainText('kopiert');

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download (.md)' }).first().click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe(
      'pruefungsideen-ausarbeitung-SKILL.md',
    );

    const preview = page.locator('.skill-card details').first();
    await preview.locator('summary').click();
    await expect(preview.locator('pre')).toBeVisible();
    await expect(preview.locator('pre')).toContainText(
      'name: pruefungsideen-ausarbeitung',
    );
  });

  test('ohne horizontalen Seitenueberlauf bei 320 px mit offenen Vorschauen', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto('/hilfe');

    const summaries = page.locator('.skill-card summary');
    const count = await summaries.count();
    for (let index = 0; index < count; index += 1) {
      await summaries.nth(index).click();
    }

    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth);
  });
});
