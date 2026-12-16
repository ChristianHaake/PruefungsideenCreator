import { describe, expect, it } from 'vitest';
import { pageMarkdown, resolveRoute } from './pages';

describe('content pages (#20)', () => {
  it('loest deutsche Seiten und Route-Standard auf', () => {
    const page = resolveRoute('/hilfe');
    expect(page?.slug).toBe('hilfe');
    expect(page?.markdown).toContain('# Hilfe');
    expect(resolveRoute('/')).toBeNull();
    expect(resolveRoute('/unbekannt')).toBeNull();
  });

  it('serviert die englische Fassung, wenn vorhanden', () => {
    expect(pageMarkdown('agb', 'en')).toContain('# Terms of use');
    expect(pageMarkdown('agb', 'en')).toContain('German version');
    expect(resolveRoute('/agb', 'en')?.markdown).toContain('# Terms of use');
  });

  it('faellt fuer fehlende Locales auf deutsch zurueck', () => {
    for (const slug of [
      'hilfe',
      'ueber',
      'kontakt',
      'unterstuetzung',
      'agb',
      'datenschutz',
      'impressum',
    ] as const) {
      const german = pageMarkdown(slug, 'de');
      expect(german.length).toBeGreaterThan(50);
      expect(pageMarkdown(slug, 'fr')).toBe(german);
      expect(pageMarkdown(slug, 'es')).toBe(german);
      expect(pageMarkdown(slug, 'nl')).toBe(german);
    }
  });
});
