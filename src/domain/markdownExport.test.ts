import { describe, expect, it } from 'vitest';
import { EXAM_FORMATS } from '../data/formatsCatalog';
import { deCatalog } from '../data/catalog';
import { buildExportDocument } from './exportDocument';
import { buildMarkdownFilename, renderMarkdown } from './markdownExport';
import { createEmptyProject, type ExamIdeaProject } from './projectCodec';

function projectWithBookmarks(
  studentAddress: 'du' | 'sie',
): ExamIdeaProject {
  const project = createEmptyProject('2026-12-17T10:00:00.000Z');
  project.filters.studentAddress = studentAddress;
  project.filters.topic = 'Klimawandel';
  const podcast = EXAM_FORMATS.find((f) => f.id === 'pod') ?? EXAM_FORMATS[0]!;
  project.bookmarks = [
    {
      id: 'format-pod',
      kind: 'format',
      formatId: podcast.id,
      title: podcast.title,
      context: 'Oberschule, Jg. 8, Deutsch – Klimawandel',
      text: 'Zusammenfassung des Formats',
      savedAt: '2026-12-16T09:00:00.000Z',
      locale: 'de',
      contextLocale: 'de',
    },
    {
      id: 'remix-1',
      kind: 'remix',
      title: 'Aufgaben-Remix: Erörterung',
      context: 'Oberschule, Jg. 8, Deutsch – Klimawandel',
      text: 'Remix-Text mit Stresstest und Kopplungs-Check.',
      savedAt: '2026-12-16T09:05:00.000Z',
      locale: 'de',
      contextLocale: 'de',
    },
  ];
  return project;
}

describe('markdownExport', () => {
  it('renders an empty project with structure and no bookmark entries', () => {
    const doc = buildExportDocument(
      createEmptyProject('2026-12-17T08:00:00.000Z'),
      deCatalog,
      {
        datum: '2026-12-17T08:00:00.000Z',
      },
    );
    const md = renderMarkdown(doc);

    expect(md).toContain('# Prüfungsideen Deutsch');
    expect(md).toContain('## Rahmenbedingungen');
    expect(md).toContain('## Erlasshinweis');
    expect(md).toContain('## Formate und Merkliste');
    expect(md).not.toContain('### ');
    expect(md).toContain('## An der Schule verankern (PDCA)');
    expect(md).toContain('1. Plan:');
    expect(md).not.toContain('### ');
  });

  it('haelt Zeilenumbrueche aus Thema und Merkliste einzeilig', () => {
    const project = projectWithBookmarks('du');
    project.filters.topic = 'Thema\n# Fremdueberschrift';
    project.bookmarks[1]!.title = 'Titel\n## Fremd';

    const md = renderMarkdown(
      buildExportDocument(project, deCatalog, { datum: '2026-12-17T10:00:00.000Z' }),
    );

    expect(md).not.toContain('\n# Fremdueberschrift');
    expect(md).toContain('### Titel ## Fremd');
  });

  it('formatiert das Datum in der Sprache des Katalogs', async () => {
    const { loadCatalog } = await import('../data/catalog');
    const en = await loadCatalog('en');
    const md = renderMarkdown(
      buildExportDocument(createEmptyProject('2026-12-17T12:00:00.000Z'), en, {
        datum: '2026-12-17T12:00:00.000Z',
      }),
    );

    expect(md).toContain('12/17/2026');
  });

  it('renders bookmarks with summary, task impulses per address and evaluation', () => {
    const doc = buildExportDocument(projectWithBookmarks('du'), deCatalog, {
      datum: '2026-12-17T10:00:00.000Z',
    });
    const md = renderMarkdown(doc);

    expect(md).toContain('### Aufgaben-Remix: Erörterung');
    expect(md).toContain('Remix-Text mit Stresstest und Kopplungs-Check.');
    expect(md).toContain('du/ihr: ');
    expect(md).toContain('Sie: ');
    expect(md).toContain('Klimawandel');
    expect(md).not.toContain('{T}');
    expect(md).toContain('Konstanten des Aufgaben-Remix 5×4:');
    expect(md).toContain('Bewertungsbaukasten');
    expect(md).toContain('17.12.2026');
  });

  it('follows the Sie address in the exported summary text', () => {
    const doc = buildExportDocument(projectWithBookmarks('sie'), deCatalog, {
      datum: '2026-12-17T10:00:00.000Z',
    });
    const md = renderMarkdown(doc);

    expect(md).toContain('**Ansprache:** Sie');
    // Gespeicherte Texte bleiben unveraendert; der Rahmen folgt der Locale.
    expect(md).toContain('**Rahmen:** Oberschule');
  });

  it('builds a slugged .md filename from topic and subject', () => {
    expect(buildMarkdownFilename('Klimawandel & Küsten', 'Deutsch')).toBe(
      'klimawandel-kusten.md',
    );
    expect(buildMarkdownFilename('', 'Deutsch')).toBe('deutsch.md');
  });
});
