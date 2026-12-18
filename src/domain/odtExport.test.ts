import { describe, expect, it } from 'vitest';
import { unzipSync } from 'fflate';
import { EXAM_FORMATS } from '../data/formatsCatalog';
import { deCatalog } from '../data/catalog';
import { buildExportDocument } from './exportDocument';
import { buildOdtFilename, renderOdt } from './odtExport';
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
  'META-INF/manifest.xml',
  'content.xml',
  'styles.xml',
  'meta.xml',
] as const;

describe('odtExport', () => {
  it('stores the uncompressed mimetype entry first in the ZIP', async () => {
    const bytes = await renderOdt(buildExportDocument(sampleProject(), deCatalog));

    // Lokaler Dateiheader beginnt bei Offset 0: PK\x03\x04 + 26 fixe Bytes + Name.
    expect([bytes[0], bytes[1]]).toEqual([0x50, 0x4b]);
    const name = new TextDecoder().decode(bytes.slice(30, 38));
    expect(name).toBe('mimetype');
    // Kompressionsmethode im lokalen Header (Offset 8..9): 0 = stored.
    expect(bytes[8]).toBe(0);
    expect(bytes[9]).toBe(0);
    const files = unzipSync(bytes);
    expect(new TextDecoder().decode(files['mimetype'])).toBe(
      'application/vnd.oasis.opendocument.text',
    );
  });

  it('contains all required ODF parts and the manifest', async () => {
    const bytes = await renderOdt(buildExportDocument(sampleProject(), deCatalog));
    const files = unzipSync(bytes);

    for (const path of REQUIRED_FILES) {
      expect(files[path], `fehlender Pflichtteil: ${path}`).toBeDefined();
    }
    const manifest = new TextDecoder().decode(files['META-INF/manifest.xml']);
    expect(manifest).toContain('content.xml');
    expect(manifest).toContain('application/vnd.oasis.opendocument.text');
  });

  it('contains meta, headings and tasks in content.xml', async () => {
    const bytes = await renderOdt(buildExportDocument(sampleProject(), deCatalog));
    const content = new TextDecoder().decode(
      unzipSync(bytes)['content.xml'],
    );

    expect(content).toContain('text:outline-level="1"');
    expect(content).toContain('Aufgabenimpulse (du/ihr und Sie)');
    expect(content).toContain('Oberschule, Jg. 8');
    expect(content).toContain('Klimawandel');
    expect(content).not.toContain('{T}');
  });

  it('names generator and date in meta.xml', async () => {
    const bytes = await renderOdt(
      buildExportDocument(sampleProject(), deCatalog, {
        datum: '2026-12-17T10:00:00.000Z',
      }),
    );
    const meta = new TextDecoder().decode(unzipSync(bytes)['meta.xml']);

    expect(meta).toContain('PruefungsideenCreator');
    expect(meta).toContain('2026-12-17T10:00:00.000Z');
  });

  it('strips XML-illegal control characters from user text', async () => {
    const project = sampleProject();
    project.filters.topic = 'Klima\u0008wandel\u001FY';
    const bytes = await renderOdt(buildExportDocument(project, deCatalog));
    const xml = new TextDecoder().decode(unzipSync(bytes)['content.xml']);

    // eslint-disable-next-line no-control-regex
    expect(xml).not.toMatch(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/);
    expect(xml).toContain('KlimawandelY');
  });

  it('builds a slugged .odt filename', () => {
    expect(buildOdtFilename('Klimawandel & Küsten', 'Deutsch')).toBe(
      'klimawandel-kusten.odt',
    );
  });
});
