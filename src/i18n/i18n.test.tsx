import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { App } from '../App';
import { LOCALES } from './locales';
import { ui, UI_KEYS } from './ui';

describe('i18n Stufe 2 (#19)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.localStorage.setItem('pic.locale.v1', 'de');
    window.history.replaceState({}, '', '/');
  });

  it('bietet fuenf vollstaendige Sprachen mit Flagge, lang und vollem Sprachnamen', () => {
    render(<App />);

    const languageSelect = screen.getByRole('combobox', {
      name: 'Sprache',
    }) as HTMLSelectElement;
    const options = Array.from(languageSelect.options);

    expect(options).toHaveLength(5);
    expect(options.map((option) => option.value)).toEqual([
      'de',
      'en',
      'fr',
      'es',
      'nl',
    ]);
    for (const [index, meta] of LOCALES.entries()) {
      expect(options[index]!.textContent).toBe(meta.flag);
      expect(options[index]!.getAttribute('lang')).toBe(meta.htmlLang);
      expect(options[index]!.getAttribute('aria-label')).toBe(meta.label);
    }
    expect(LOCALES.map((meta) => meta.flag)).toEqual([
      '🇩🇪',
      '🇬🇧',
      '🇫🇷',
      '🇪🇸',
      '🇳🇱',
    ]);
  });

  it('wechselt durch alle fuenf Locales, setzt lang und persistiert die Wahl', () => {
    render(<App />);

    const select = screen.getByRole('combobox', {
      name: 'Sprache',
    }) as HTMLSelectElement;
    const exportLabels: Record<string, string> = {
      en: 'Export',
      fr: 'Exporter',
      es: 'Exportar',
      nl: 'Exporteren',
      de: 'Exportieren',
    };

    expect(document.documentElement.lang).toBe('de');
    expect(
      screen.getByRole('button', { name: 'Exportieren' }),
    ).toBeInTheDocument();

    for (const locale of ['en', 'fr', 'es', 'nl', 'de'] as const) {
      fireEvent.change(select, { target: { value: locale } });
      expect(document.documentElement.lang).toBe(locale);
      expect(window.localStorage.getItem('pic.locale.v1')).toBe(locale);
      expect(
        screen.getByRole('button', { name: exportLabels[locale] }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('combobox', {
          name: ui(locale, 'language'),
        }),
      ).toBeInTheDocument();
    }
  });

  it('nutzt die Browsersprache bei unbekanntem Speicherwert (jsdom: en)', () => {
    window.localStorage.setItem('pic.locale.v1', 'xx');
    render(<App />);

    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByRole('button', { name: 'Export' })).toBeInTheDocument();
  });

  it('behebt den nl-Platzhalter statusAiBookmarked auf {title}', () => {
    const text = ui('nl', 'statusAiBookmarked', { title: 'Entwurf A' });
    expect(text).toContain('Entwurf A');
    expect(text).not.toContain('{name}');
    expect(text).not.toContain('{title}');
  });

  it('liefert fuer jede Locale jeden UI-Schluessel nicht leer', () => {
    for (const meta of LOCALES) {
      for (const key of UI_KEYS) {
        const value = ui(meta.code, key);
        expect(value.trim().length, `${meta.code}:${key}`).toBeGreaterThan(0);
      }
    }
  });

  it('wendet den Link-Parameter ?lang=de einmalig an und entfernt ihn', () => {
    window.localStorage.setItem('pic.locale.v1', 'fr');
    window.history.replaceState({}, '', '/hilfe?lang=de');
    render(<App />);

    expect(document.documentElement.lang).toBe('de');
    expect(window.location.search).toBe('');
    expect(window.location.pathname).toBe('/hilfe');
  });
});
