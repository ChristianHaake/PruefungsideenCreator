import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import {
  createDefaultFilters,
  createDefaultRemixDraft,
} from '../domain/plannerEngine';
import type { AiRoleId } from '../data/remixAndGlossary';
import { RemixWorkshop } from './RemixWorkshop';

function setup(overrides?: {
  aiRole?: 'K01' | 'K02' | 'K03' | 'K04';
  originalTask?: string;
  coreMoveCode?: string;
  evidenceMoveCode?: string;
}) {
  const filters = createDefaultFilters();
  if (overrides?.aiRole) filters.aiRole = overrides.aiRole;
  const remix = createDefaultRemixDraft();
  if (overrides?.originalTask !== undefined) {
    remix.originalTask = overrides.originalTask;
  }
  remix.coreMoveCode = overrides?.coreMoveCode ?? '';
  remix.evidenceMoveCode = overrides?.evidenceMoveCode ?? '';

  const onUpdateRemix = vi.fn();
  const onSetAiRole = vi.fn();
  render(
    <RemixWorkshop
      filters={filters}
      remix={remix}
      aiPasteText=""
      onAiPasteChange={vi.fn()}
      onUpdateRemix={onUpdateRemix}
      onSetAiRole={onSetAiRole}
      onSaveRemixBookmark={vi.fn()}
      onSaveAiImportBookmark={vi.fn()}
      onCopyText={vi.fn()}
      onSelectGlossaryTerm={vi.fn()}
    />,
  );
  // details-Aufklapper oeffnen, damit die Matrix im Baum liegt.
  fireEvent.click(screen.getByText(/Bestehende Aufgabe remixen/));
  return { onUpdateRemix, onSetAiRole };
}

describe('RemixWorkshop 5×4-Matrix', () => {
  it('marks the active KI setzung and core/evidence moves as pressed', () => {
    setup({
      aiRole: 'K02',
      coreMoveCode: 'D 01',
      evidenceMoveCode: 'E 02',
    });

    expect(
      screen.getByRole('button', { name: /K 02 KI als Tutor/ }),
    ).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByRole('button', { name: /D 01 Urteilen/ }),
    ).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByRole('button', { name: /E 02 Prozess-Evidenz/ }),
    ).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByRole('button', { name: /K 01 Ohne KI/ }),
    ).toHaveAttribute('aria-pressed', 'false');
  });

  it('writes a core move pick into the remix draft', () => {
    const { onUpdateRemix } = setup();
    fireEvent.click(screen.getByRole('button', { name: /D 03 Transferieren/ }));
    expect(onUpdateRemix).toHaveBeenCalledWith({ coreMoveCode: 'D 03' });
  });

  it('writes an evidence move pick into the remix draft', () => {
    const { onUpdateRemix } = setup();
    fireEvent.click(screen.getByRole('button', { name: /E 03 Kontext-Evidenz/ }));
    expect(onUpdateRemix).toHaveBeenCalledWith({ evidenceMoveCode: 'E 03' });
  });

  it('maps a setzung pick to the AI role filter', () => {
    const { onSetAiRole } = setup();
    fireEvent.click(
      screen.getByRole('button', { name: /K 04 KI als Gegenstand/ }),
    );
    expect(onSetAiRole).toHaveBeenCalledWith('K04' satisfies AiRoleId);
  });

  it('shows the live coupling callout once a task is present', () => {
    setup({
      originalTask: 'Verfasse eine Erörterung zum Handyverbot.',
      aiRole: 'K01',
    });

    const status = screen.getByRole('status');
    expect(status).toHaveTextContent(/Kopplungs-Check \(live\)/);
  });

  it('highlights the three constants from the issue wording', () => {
    setup();
    const banner = screen.getByText(/Kriterientransparenz:/);
    expect(banner.textContent).toContain('Quellen-/KI-Transparenz');
    expect(banner.textContent).toContain('Eigenleistung:');
  });
});
