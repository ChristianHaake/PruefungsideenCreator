import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { App } from './App';
import { CORRUPT_BACKUP_KEY, STORAGE_KEY } from './state/useProjectState';

/** Wechselt in den Schritt "Formate", damit die Ergebniskarten sichtbar sind. */
function openStep(step: 'rahmen' | 'formate' | 'remix' | 'merkliste') {
  fireEvent.click(screen.getByRole('tab', { name: new RegExp(stepLabel(step), 'i') }));
}

function stepLabel(step: 'rahmen' | 'formate' | 'remix' | 'merkliste'): string {
  return { rahmen: 'Rahmen', formate: 'Formate', remix: 'Remix', merkliste: 'Merkliste' }[
    step
  ];
}

describe('PruefungsideenCreator App', () => {
  beforeEach(() => {
    window.localStorage.clear();
    // jsdom meldet en-US; die App-Chrome-Tests pruefen die deutsche Fassung.
    window.localStorage.setItem('pic.locale.v1', 'de');
    window.history.replaceState({}, '', '/');
  });

  it('shows the intro banner on first visit and loads an example', async () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /Alternative Prüfungsformate passend planen/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Mit Beispiel starten' }));

    await waitFor(() => {
      expect(
        screen.queryByRole('heading', { name: /Alternative Prüfungsformate passend planen/i }),
      ).not.toBeInTheDocument();
    });

    const topicInput = screen.getByLabelText(/Thema \/ Unterrichtseinheit/i) as HTMLInputElement;
    expect(topicInput.value.length).toBeGreaterThan(0);
  });

  it('switches student address between du and Sie on format cards and saves bookmarks', async () => {
    window.localStorage.setItem('pic.intro-seen.v1', '1');
    render(<App />);

    const topicInput = screen.getByLabelText(/Thema \/ Unterrichtseinheit/i);
    fireEvent.change(topicInput, { target: { value: 'Klimawandel' } });

    const sieRadio = screen.getByRole('radio', { name: /Sie \(Oberstufe \/ formal\)/i });
    fireEvent.click(sieRadio);
    expect(sieRadio).toHaveAttribute('aria-checked', 'true');

    openStep('formate');
    const firstCard = document.querySelector('article.format-card');
    expect(firstCard).not.toBeNull();
    fireEvent.click(within(firstCard as HTMLElement).getByRole('button', { name: /^Merken$/i }));

    expect(within(firstCard as HTMLElement).getByRole('button', { name: /^Gemerkt$/i })).toBeInTheDocument();

    openStep('merkliste');
    expect(
      screen.getByRole('heading', { name: 'Merkliste anlegen' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Gemerkte Ideen' }),
    ).toBeInTheDocument();
  });

  it('supports undo and redo after editing filters', async () => {
    window.localStorage.setItem('pic.intro-seen.v1', '1');
    render(<App />);

    const topicInput = screen.getByLabelText(/Thema \/ Unterrichtseinheit/i) as HTMLInputElement;
    fireEvent.change(topicInput, { target: { value: 'Demokratie' } });
    expect(topicInput.value).toBe('Demokratie');

    const undoButton = screen.getByRole('button', { name: 'Rückgängig' });
    fireEvent.click(undoButton);
    expect(topicInput.value).toBe('');

    const redoButton = screen.getByRole('button', { name: 'Wiederherstellen' });
    fireEvent.click(redoButton);
    expect(topicInput.value).toBe('Demokratie');
  });

  it('resets the workspace only after confirmation', async () => {
    window.localStorage.setItem('pic.intro-seen.v1', '1');
    render(<App />);

    const topicInput = screen.getByLabelText(/Thema \/ Unterrichtseinheit/i) as HTMLInputElement;
    fireEvent.change(topicInput, { target: { value: 'Medienkritik' } });

    fireEvent.click(screen.getByRole('button', { name: 'Projekt' }));
    fireEvent.click(screen.getByRole('button', { name: 'Zurücksetzen' }));

    const dialog = screen.getByRole('dialog');
    fireEvent.click(within(dialog).getByRole('button', { name: 'Abbrechen' }));
    expect(topicInput.value).toBe('Medienkritik');

    fireEvent.click(screen.getByRole('button', { name: 'Projekt' }));
    fireEvent.click(screen.getByRole('button', { name: 'Zurücksetzen' }));
    const confirmDialog = screen.getByRole('dialog');
    fireEvent.click(within(confirmDialog).getByRole('button', { name: 'Zurücksetzen' }));

    await waitFor(() => {
      expect(topicInput.value).toBe('');
    });
  });

  it('quarantines corrupt localStorage data and shows a recovery banner', () => {
    window.localStorage.setItem('pic.intro-seen.v1', '1');
    window.localStorage.setItem(STORAGE_KEY, '{broken-json');

    render(<App />);

    expect(window.localStorage.getItem(CORRUPT_BACKUP_KEY)).toBe('{broken-json');
    expect(screen.getByRole('alert')).toHaveTextContent(/beschädigt/i);
  });

  it('preserves state when visiting /unterstuetzung and /kontakt routes and renders Weitere Apps', async () => {
    window.localStorage.setItem('pic.intro-seen.v1', '1');
    render(<App />);

    const topicInput = screen.getByLabelText(/Thema \/ Unterrichtseinheit/i) as HTMLInputElement;
    fireEvent.change(topicInput, { target: { value: 'Robotik' } });

    fireEvent.click(screen.getByRole('button', { name: 'Menü' }));
    fireEvent.click(screen.getByRole('link', { name: 'Kontakt' }));
    // ContentPageView laedt per React.lazy (#22) — therefore asynchronous.
    expect(await screen.findByRole('heading', { name: /Kontakt/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: /Zurück zum Arbeitsbereich/i }));
    expect(
      (screen.getByLabelText(/Thema \/ Unterrichtseinheit/i) as HTMLInputElement).value,
    ).toBe('Robotik');

    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByText('Weitere Apps')).toBeInTheDocument();
  });

  it('links the public repository in the footer and renders no React warning', () => {
    window.localStorage.setItem('pic.intro-seen.v1', '1');
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(<App />);

    const footer = screen.getByRole('contentinfo');
    const repoLink = within(footer).getByRole('link', {
      name: /Quellcode auf GitHub/i,
    });
    expect(repoLink).toHaveAttribute(
      'href',
      'https://github.com/ChristianHaake/PruefungsideenCreator',
    );
    expect(repoLink).toHaveAttribute('target', '_blank');
    expect(repoLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(consoleError).not.toHaveBeenCalled();

    consoleError.mockRestore();
  });

  it('switches the step via the step navigation and keeps it in the URL', () => {
    window.localStorage.setItem('pic.intro-seen.v1', '1');
    render(<App />);

    expect(screen.getByRole('tab', { name: /Rahmen/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );

    fireEvent.click(screen.getByRole('tab', { name: /Formate/i }));

    expect(screen.getByRole('tab', { name: /Formate/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(new URLSearchParams(window.location.search).get('schritt')).toBe('formate');
  });

  it('fuehrt mit der sichtbaren Weiter-Schaltflaeche durch die Schritte', () => {
    window.localStorage.setItem('pic.intro-seen.v1', '1');
    render(<App />);

    fireEvent.click(
      screen.getByRole('button', { name: /Weiter zu den Formaten/ }),
    );
    expect(screen.getByRole('tab', { name: /Formate/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(
      screen.getByRole('button', { name: /Weiter zur Merkliste/ }),
    ).toBeInTheDocument();
  });

  it('opens the card details in a dialog and closes it again', () => {
    window.localStorage.setItem('pic.intro-seen.v1', '1');
    render(<App />);

    openStep('formate');
    fireEvent.click(screen.getAllByRole('button', { name: /^Details$/i })[0]!);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveTextContent(/Details zu/);
    fireEvent.click(within(dialog).getByRole('button', { name: 'Schließen' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens the glossary panel from the burger menu', () => {
    window.localStorage.setItem('pic.intro-seen.v1', '1');
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Menü' }));
    fireEvent.click(screen.getByRole('button', { name: 'Glossar' }));

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveTextContent(/Glossar A–Z/);
    expect(within(dialog).getByRole('searchbox', { name: /Begriff suchen/i })).toBeInTheDocument();
  });

  it('loads a curated example project from the project menu', async () => {
    window.localStorage.setItem('pic.intro-seen.v1', '1');
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Projekt' }));
    fireEvent.click(screen.getByRole('button', { name: 'Beispiel laden …' }));

    const dialog = screen.getByRole('dialog');
    fireEvent.click(
      within(dialog).getByRole('button', {
        name: 'Laden: Oberschule, Jg. 8, Deutsch (Kurzgeschichten)',
      }),
    );

    await waitFor(() => {
      expect(
        (screen.getByLabelText(/Thema \/ Unterrichtseinheit/i) as HTMLInputElement).value,
      ).toBe('Kurzgeschichten');
    });
  });

  it('protects existing input before an example overwrites the project', async () => {
    window.localStorage.setItem('pic.intro-seen.v1', '1');
    render(<App />);

    const topicInput = screen.getByLabelText(/Thema \/ Unterrichtseinheit/i) as HTMLInputElement;
    fireEvent.change(topicInput, { target: { value: 'Medienkritik' } });

    fireEvent.click(screen.getByRole('button', { name: 'Projekt' }));
    fireEvent.click(screen.getByRole('button', { name: 'Beispiel laden …' }));

    const dialog = screen.getByRole('dialog');
    fireEvent.click(
      within(dialog).getByRole('button', {
        name: 'Laden: Oberschule, Jg. 8, Deutsch (Kurzgeschichten)',
      }),
    );

    const confirmDialog = await screen.findByRole('dialog');
    expect(confirmDialog).toHaveTextContent(/Aktuelle Planung durch Beispiel ersetzen/i);

    fireEvent.click(within(confirmDialog).getByRole('button', { name: 'Abbrechen' }));
    expect(topicInput.value).toBe('Medienkritik');
  });

  it('asks before the example start overwrites an existing plan', async () => {
    render(<App />);

    const topicInput = screen.getByLabelText(/Thema \/ Unterrichtseinheit/i) as HTMLInputElement;
    fireEvent.change(topicInput, { target: { value: 'Medienkritik' } });

    fireEvent.click(screen.getByRole('button', { name: 'Mit Beispiel starten' }));

    const confirmDialog = await screen.findByRole('dialog');
    expect(confirmDialog).toHaveTextContent(/Aktuelle Planung durch Beispiel ersetzen/i);
    fireEvent.click(within(confirmDialog).getByRole('button', { name: 'Abbrechen' }));
    expect(topicInput.value).toBe('Medienkritik');
  });
});
