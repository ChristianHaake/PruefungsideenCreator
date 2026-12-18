import { createRef } from 'react';
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppDialog } from './AppDialog';

const originalShowModal = HTMLDialogElement.prototype.showModal;

function stubShowModalWithScroll(scrollTop: number) {
  HTMLDialogElement.prototype.showModal = vi.fn(function (
    this: HTMLDialogElement,
  ) {
    this.open = true;
    this.scrollTop = scrollTop;
  });
}

afterEach(() => {
  cleanup();
  HTMLDialogElement.prototype.showModal = originalShowModal;
});

function renderDialog(preserveScroll = false) {
  const returnFocus = createRef<HTMLElement>();
  return render(
    <AppDialog
      open
      title="Testdialog"
      cancelLabel="Schließen"
      onCancel={vi.fn()}
      returnFocus={returnFocus}
      preserveScroll={preserveScroll}
    >
      <p>Inhalt</p>
    </AppDialog>,
  );
}

describe('AppDialog', () => {
  it('setzt die Scrollposition nach dem Oeffnen auf null und fokussiert Schliessen', () => {
    stubShowModalWithScroll(420);
    renderDialog();

    const dialog = screen.getByRole('dialog', { name: 'Testdialog' });
    expect(dialog.scrollTop).toBe(0);
    expect(
      within(dialog).getByRole('button', { name: 'Schließen' }),
    ).toHaveFocus();
  });

  it('erhaelt die Scrollposition mit preserveScroll', () => {
    stubShowModalWithScroll(420);
    renderDialog(true);

    const dialog = screen.getByRole('dialog', { name: 'Testdialog' });
    expect(dialog.scrollTop).toBe(420);
  });
});
