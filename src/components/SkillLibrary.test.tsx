import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { SKILLS } from '../content/skills';
import { SkillLibrary } from './SkillLibrary';

describe('SkillLibrary', () => {
  it('zeigt Überschrift, Schritte und beide Skills mit Vorschau', () => {
    const { container } = render(
      <SkillLibrary onCopyText={vi.fn()} onDownloadFile={vi.fn()} />,
    );

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'KI-Skills für deine Schul-KI',
      }),
    ).toBeInTheDocument();
    const steps = container.querySelector('.skill-steps');
    expect(steps).not.toBeNull();
    expect(steps!.querySelectorAll('li')).toHaveLength(3);
    expect(steps).toHaveTextContent('Skill laden:');
    expect(steps).toHaveTextContent('Projektdatei importieren');

    for (const skill of SKILLS) {
      expect(
        screen.getByRole('heading', { level: 3, name: skill.title }),
      ).toBeInTheDocument();
    }
    expect(screen.getAllByRole('button', { name: 'Kopieren' })).toHaveLength(
      SKILLS.length,
    );
    expect(
      screen.getAllByRole('button', { name: 'Download (.md)' }),
    ).toHaveLength(SKILLS.length);
    expect(screen.getAllByText(/^Vorschau:/)).toHaveLength(SKILLS.length);
    expect(
      screen.getByLabelText(`Vollständiger Inhalt von ${SKILLS[0]!.fileName}`)
        .textContent,
    ).toBe(SKILLS[0]!.content);
  });

  it('übergibt Skill-Text und Statusmeldung beim Kopieren', () => {
    const onCopyText = vi.fn();
    render(<SkillLibrary onCopyText={onCopyText} onDownloadFile={vi.fn()} />);

    fireEvent.click(screen.getAllByRole('button', { name: 'Kopieren' })[0]!);

    expect(onCopyText).toHaveBeenCalledWith(
      SKILLS[0]!.content,
      expect.stringContaining(SKILLS[0]!.title),
    );
    const message = onCopyText.mock.calls[0]![1] as string;
    expect(message).toMatch(/kopiert/i);
    expect(message).toMatch(/keine personenbezogenen Schülerdaten/i);
  });

  it('übergibt Dateinamen und Inhalt beim Download', () => {
    const onDownloadFile = vi.fn();
    render(<SkillLibrary onCopyText={vi.fn()} onDownloadFile={onDownloadFile} />);

    fireEvent.click(
      screen.getAllByRole('button', { name: 'Download (.md)' })[0]!,
    );

    expect(onDownloadFile).toHaveBeenCalledWith(
      SKILLS[0]!.fileName,
      SKILLS[0]!.content,
    );
  });
});

describe('Skill-Download in der App', () => {
  const originalCreateObjectURL = URL.createObjectURL;
  const originalRevokeObjectURL = URL.revokeObjectURL;

  afterEach(() => {
    vi.restoreAllMocks();
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      writable: true,
      value: originalCreateObjectURL,
    });
    Object.defineProperty(URL, 'revokeObjectURL', {
      configurable: true,
      writable: true,
      value: originalRevokeObjectURL,
    });
  });

  it('erzeugt einen Download-Anker mit Markdown-Dateinamen und MIME-Typ', async () => {
    // Der Download ist Gegenstand dieses Tests, nicht die Ladezeit des Markdown-Moduls.
    await import('./ContentPageView');
    window.localStorage.setItem('pic.intro-seen.v1', '1');
    // jsdom meldet en-US; dieser Test prueft die deutsche Statusmeldung.
    window.localStorage.setItem('pic.locale.v1', 'de');
    window.history.replaceState({}, '', '/hilfe');
    const createObjectURL = vi.fn((blob: Blob) => {
      void blob;
      return 'blob:skill-preview';
    });
    const revokeObjectURL = vi.fn();
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      writable: true,
      value: createObjectURL,
    });
    Object.defineProperty(URL, 'revokeObjectURL', {
      configurable: true,
      writable: true,
      value: revokeObjectURL,
    });
    let downloadedName = '';
    const clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(function (this: HTMLAnchorElement) {
        downloadedName = this.download;
      });

    render(<App />);
    // ContentPageView laedt per React.lazy (#22) — therefore asynchronous.
    expect(
      await screen.findByRole('heading', { name: 'KI-Skills für deine Schul-KI' }, { timeout: 5000 }),
    ).toBeInTheDocument();
    fireEvent.click(
      screen.getAllByRole('button', { name: 'Download (.md)' })[0]!,
    );

    expect(downloadedName).toBe(`${SKILLS[0]!.id}-SKILL.md`);
    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(createObjectURL).toHaveBeenCalledTimes(1);
    expect(createObjectURL.mock.calls[0]?.[0].type).toBe(
      'text/markdown;charset=utf-8',
    );
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:skill-preview');
    expect(screen.getByRole('status')).toHaveTextContent(/heruntergeladen/i);
  }, 15000);
});
