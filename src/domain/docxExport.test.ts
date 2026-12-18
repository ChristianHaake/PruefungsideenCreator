import { describe, expect, it } from 'vitest';
import { unzipSync } from 'fflate';
import { EXAM_FORMATS } from '../data/formatsCatalog';
import { deCatalog } from '../data/catalog';
import { buildExportDocument } from './exportDocument';
import { buildDocxFilename, renderDocx } from './docxExport';
import { createEmptyProject } from './projectCodec';

function sampleProject() {
  const project = createEmptyProject('2026-12-17T10:00:00.000Z');
  project.filters.topic = 'Klimawandel';
  const podcast = EXAM_FORMATS.find((f) => f.id === 'pod') ?? EXAM_FORMATS[0]!;
  project.bookmarks = [
    {
      id: 'format-pod',
      kind: 'format',
      formatId: podcast.id,
      title: podcast.title,
      context: 'Oberschule, Jg. 8, Deutsch – Klimawandel',
      text: 'Zusammenfassung',
      savedAt: '2026-12-16T09:00:00.000Z',
      locale: 'de',
      contextLocale: 'de',
    },
  ];
  return project;
}

const REQUIRED_FILES = [
  '[Content_Types].xml',
  '_rels/.rels',
  'word/document.xml',
  'word/styles.xml',
  'word/_rels/document.xml.rels',
] as const;

describe('docxExport', () => {
  it('produces a ZIP with all required OOXML parts', async () => {
    const doc = buildExportDocument(sampleProject(), deCatalog, {
      datum: '2026-12-17T10:00:00.000Z',
    });
    const bytes = await renderDocx(doc);

    const files = unzipSync(bytes);
    for (const path of REQUIRED_FILES) {
      expect(files[path], `fehlender Pflichtteil: ${path}`).toBeDefined();
    }
  });

  it('contains headings, task impulse and meta in document.xml', async () => {
    // Festes Datum: Der Lauf darf nicht von Tageszeit oder Zeitzone abhaengen.
    const doc = buildExportDocument(sampleProject(), deCatalog, {
      datum: '2026-12-17T10:00:00.000Z',
    });
    const bytes = await renderDocx(doc);
    const xml = new TextDecoder().decode(unzipSync(bytes)['word/document.xml']);

    expect(xml).toContain('w:val="Heading1"');
    expect(xml).toContain('w:val="Title"');
    expect(xml).toContain('Aufgabenimpulse (du/ihr und Sie)');
    expect(xml).toContain('Klimawandel');
    expect(xml).toContain('17.12.2026');
    expect(xml).toContain('Oberschule, Jg. 8');
  });

  it('escapes XML special characters', async () => {
    const project = sampleProject();
    project.filters.topic = 'Drogen & Co: "Kritisch"';
    const doc = buildExportDocument(project, deCatalog, {
      datum: '2026-12-17T10:00:00.000Z',
    });
    const bytes = await renderDocx(doc);
    const xml = new TextDecoder().decode(unzipSync(bytes)['word/document.xml']);

    expect(xml).toContain('Drogen &amp; Co: &quot;Kritisch&quot;');
    expect(xml).not.toContain('Drogen & Co');
  });

  it('strips XML-illegal control characters from user text', async () => {
    const project = sampleProject();
    project.filters.topic = 'Klima\u0008wandel\u000BX\u001FY';
    const doc = buildExportDocument(project, deCatalog, {
      datum: '2026-12-17T10:00:00.000Z',
    });
    const bytes = await renderDocx(doc);
    const xml = new TextDecoder().decode(unzipSync(bytes)['word/document.xml']);

    // eslint-disable-next-line no-control-regex
    expect(xml).not.toMatch(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/);
    expect(xml).toContain('KlimawandelXY');
  });

  it('builds a slugged .docx filename', () => {
    expect(buildDocxFilename('Klimawandel', 'Deutsch')).toBe('klimawandel.docx');
  });
});
