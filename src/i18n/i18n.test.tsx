import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { App } from '../App';

describe('Sprachumschalter (i18n Stufe 1, #19)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.localStorage.setItem('pic.locale.v1', 'de');
    window.history.replaceState({}, '', '/');
  });

  it('setzt lang, persistiert die Wahl und uebersetzt die Chrome-Texte', () => {
    render(<App />);

    // De-Start: Export-Menue traegt den deutschen Label.
    expect(document.documentElement.lang).toBe('de');
    expect(
      screen.getByRole('button', { name: 'Exportieren' }),
    ).toBeInTheDocument();

    const languageSelect = screen.getByRole('combobox', {
      name: 'Sprache',
    }) as HTMLSelectElement;
    fireEvent.change(languageSelect, { target: { value: 'en' } });

    expect(document.documentElement.lang).toBe('en');
    expect(window.localStorage.getItem('pic.locale.v1')).toBe('en');
    expect(screen.getByRole('button', { name: 'Export' })).toBeInTheDocument();
  });

  it('nutzt die Browsersprache bei unbekanntem Speicherwert (jsdom: en)', () => {
    // Unbekannter Wert im Speicher fuehrt zu resolveInitialLocale ->
    // Browsersprache; jsdom meldet en-US, also en.
    window.localStorage.setItem('pic.locale.v1', 'xx');
    render(<App />);

    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByRole('button', { name: 'Export' })).toBeInTheDocument();
  });
});
