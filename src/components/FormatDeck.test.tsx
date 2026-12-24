import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { deCatalog } from '../data/catalog';
import { createDefaultFilters, scoreFormats } from '../domain/plannerEngine';
import { FormatDeck } from './FormatDeck';

function renderDeck() {
  const filters = createDefaultFilters();
  filters.topic = 'Klimawandel';
  const base = scoreFormats(filters, deCatalog)[0]!;
  const item = {
    ...base,
    reasons: ['Grund eins', 'Grund zwei', 'Grund drei'],
    warnings: ['Warnung eins', 'Warnung zwei'],
  };
  const result = render(
    <FormatDeck
      filters={filters}
      scoredFormats={[item]}
      bookmarks={[]}
      onUpdateFilters={vi.fn()}
      onToggleBookmark={vi.fn()}
      onDownloadFbgConfig={vi.fn()}
      onCopyText={vi.fn()}
      onSelectGlossaryTerm={vi.fn()}
    />,
  );
  return { ...result, filters, item };
}

describe('FormatDeck', () => {
  it('zeigt hoechstens einen Grund und eine Warnung mit Warnung zuerst', () => {
    renderDeck();
    const card = document.querySelector('article.format-card') as HTMLElement;
    const items = Array.from(card.querySelectorAll('.fit-reasons li'));

    expect(items).toHaveLength(2);
    expect(items[0]).toHaveClass('fit-reasons__warn');
    expect(items[0]).toHaveTextContent('Warnung eins');
    expect(items[1]).toHaveClass('fit-reasons__ok');
    expect(items[1]).toHaveTextContent('Grund eins');
    expect(within(card).queryByText('Warnung zwei')).not.toBeInTheDocument();
    expect(within(card).queryByText('Grund zwei')).not.toBeInTheDocument();
  });

  it('zeigt Aufgabenimpuls, zwei sichtbare Aktionen und das Aktionsmenue auf der Karte', () => {
    renderDeck();
    const card = document.querySelector('article.format-card') as HTMLElement;
    const task = card.querySelector('details.card-task');

    expect(task).not.toBeNull();
    expect(task?.querySelector('summary')).not.toBeNull();
    expect(task?.querySelector('blockquote.task-quote')).toHaveTextContent(
      'Klimawandel',
    );
    expect(card.querySelectorAll('.card-actions > button')).toHaveLength(2);
    for (const name of ['Merken', 'Details']) {
      expect(within(card).getByRole('button', { name })).toBeInTheDocument();
    }
    fireEvent.click(within(card).getByRole('button', { name: /Weitere Aktionen/ }));
    expect(within(card).getByRole('menuitem', { name: 'Prompt für KI' })).toBeInTheDocument();
    expect(
      within(card).getByRole('menuitem', {
        name: 'Bewertungsbogen (.json) für fbg.haak3.de',
      }),
    ).toBeInTheDocument();
    expect(within(card).getByRole('menuitem', { name: /Feedbackbogen-Generator/ })).toBeInTheDocument();
  });

  it('haelt Glossarbegriffe begrenzt und zeigt bei gleicher Passung keine Balken', () => {
    renderDeck();
    const card = document.querySelector('article.format-card') as HTMLElement;

    expect(card.querySelectorAll('button.glossary-term').length).toBeGreaterThan(0);
    expect(card.querySelectorAll('button.glossary-term').length).toBeLessThanOrEqual(5);
    expect(card.querySelector('[role="progressbar"]')).toBeNull();
    expect(
      screen.getByText('Alle gezeigten Formate passen gleich gut'),
    ).toBeInTheDocument();
  });
});
