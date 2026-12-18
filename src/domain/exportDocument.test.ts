import { describe, expect, it } from 'vitest';
import { deCatalog } from '../data/catalog';
import { buildExportDocument } from './exportDocument';
import { createEmptyProject } from './projectCodec';

describe('exportDocument', () => {
  it('behaelt Format-Merklisten mit nicht aufloesbarer formatId im Formate-Abschnitt', () => {
    const project = createEmptyProject();
    project.bookmarks = [
      {
        id: 'bm-orphan',
        kind: 'format',
        formatId: 'existiert-nicht-im-katalog',
        title: 'Altes Format',
        context: 'Alter Katalogstand',
        text: 'Gespeicherter Aufgabentext',
        savedAt: '2026-01-01T10:00:00.000Z',
        locale: 'de',
        contextLocale: 'de',
      },
    ];

    const doc = buildExportDocument(project, deCatalog, {
      datum: '2026-06-01T10:00:00.000Z',
    });
    const formate = doc.abschnitte.find((a) => a.typ === 'formate');
    const serialized = JSON.stringify(formate);
    expect(serialized).toContain('Altes Format');
    expect(serialized).toContain('Gespeicherter Aufgabentext');
  });

  it('zeigt updatedAt nur bei ISO-Datum als Stand an', () => {
    const project = createEmptyProject();
    project.bookmarks = [
      {
        id: 'bm-free',
        kind: 'format',
        formatId: 'pod',
        title: 'Podcast',
        context: 'Kontext',
        text: 'Text',
        savedAt: '2026-01-01T10:00:00.000Z',
        updatedAt: 'repaired',
        locale: 'de',
        contextLocale: 'de',
      },
    ];

    const doc = buildExportDocument(project, deCatalog, {
      datum: '2026-06-01T10:00:00.000Z',
    });
    const serialized = JSON.stringify(doc.abschnitte);
    expect(serialized).not.toContain('repaired');
  });
});
