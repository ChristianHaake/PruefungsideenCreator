import { describe, expect, it } from 'vitest';
import { UI_KEYS, UI_RESOURCES } from './ui';

const LOCALES = ['de', 'en', 'fr', 'es', 'nl'] as const;

/** Extrahiert die {platzhalter}-Namen eines UI-Templates, sortiert. */
function placeholders(template: string): string[] {
  return [...template.matchAll(/\{(\w+)\}/g)]
    .map((match) => match[1]!)
    .sort();
}

describe('ui Paritaet', () => {
  it('alle fuenf Locales decken exakt den Schluesselumfang von UI_KEYS ab', () => {
    for (const locale of LOCALES) {
      expect(Object.keys(UI_RESOURCES[locale]).sort()).toEqual(
        [...UI_KEYS].sort(),
      );
    }
  });

  it('Placeholder-Sets stimmen je Schluessel mit dem deutschen Original ueberein', () => {
    for (const key of UI_KEYS) {
      const expected = placeholders(UI_RESOURCES.de[key]);
      for (const locale of LOCALES) {
        // Der bestehende i18n-Test kann fehlende Keys nicht fangen, weil
        // ui() still auf de faellt; dieser Test schliesst beide Luecken.
        expect(placeholders(UI_RESOURCES[locale][key])).toEqual(expected);
      }
    }
  });
});
