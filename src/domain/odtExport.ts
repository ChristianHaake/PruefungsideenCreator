import {
  buildExportFileStem,
  formatExportDate,
  type ExportAbschnitt,
  type ExportDocument,
} from './exportDocument';

const ODT_MIME = 'application/vnd.oasis.opendocument.text';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function heading(text: string, level: 1 | 2): string {
  return `<text:h text:outline-level="${level}">${escapeXml(text)}</text:h>`;
}

function para(text: string): string {
  return `<text:p>${escapeXml(text)}</text:p>`;
}

function renderAbschnittXml(abschnitt: ExportAbschnitt): string {
  const parts: string[] = [heading(abschnitt.titel, 1)];
  for (const absatz of abschnitt.absaetze) {
    parts.push(para(absatz));
  }
  for (const bullet of abschnitt.bullets) {
    parts.push(para(`– ${bullet}`));
  }
  if (abschnitt.schritte) {
    abschnitt.schritte.forEach((schritt, index) => {
      parts.push(para(`${index + 1}. ${schritt}`));
    });
  }
  for (const eintrag of abschnitt.eintraege ?? []) {
    parts.push(heading(eintrag.titel, 2));
    for (const absatz of eintrag.absaetze) {
      parts.push(para(absatz));
    }
    for (const bullet of eintrag.bullets) {
      parts.push(para(`– ${bullet}`));
    }
  }
  return parts.join('');
}

function contentXml(doc: ExportDocument): string {
  const officeText: string[] = [
    heading(doc.meta.titel, 1),
    para(`${doc.labels.context}: ${doc.rahmenLabel}`),
    para(
      `${doc.labels.date}: ${formatExportDate(doc.meta.datum)} · ${doc.labels.address}: ${doc.marke === 'sie' ? doc.labels.addressFormal : doc.labels.addressInformal}`,
    ),
  ];
  for (const abschnitt of doc.abschnitte) {
    officeText.push(renderAbschnittXml(abschnitt));
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<office:document-content xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0" office:version="1.3"><office:body><office:text>${officeText.join('')}</office:text></office:body></office:document-content>`;
}

function stylesXml(): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<office:document-styles xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" office:version="1.3"><office:styles/></office:document-styles>`;
}

function metaXml(doc: ExportDocument): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<office:document-meta xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:meta="urn:oasis:names:tc:opendocument:xmlns:meta:1.0" office:version="1.3"><office:meta><dc:title>${escapeXml(doc.meta.titel)}</dc:title><dc:date>${escapeXml(doc.meta.datum)}</dc:date><meta:generator>PruefungsideenCreator</meta:generator></office:meta></office:document-meta>`;
}

function manifestXml(): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.3"><manifest:file-entry manifest:full-path="/" manifest:media-type="${ODT_MIME}"/><manifest:file-entry manifest:full-path="content.xml" manifest:media-type="text/xml"/><manifest:file-entry manifest:full-path="styles.xml" manifest:media-type="text/xml"/><manifest:file-entry manifest:full-path="meta.xml" manifest:media-type="text/xml"/></manifest:manifest>`;
}

/**
 * Rendert das Export-Dokument als ODT-Datei (ODF 1.3).
 * Der Eintrag `mimetype` bleibt unkomprimiert und steht an erster Stelle.
 * Ohne diese Reihenfolge verweigert LibreOffice die Datei.
 * fflate laedt per Dynamic Import erst beim Aufruf.
 */
export async function renderOdt(doc: ExportDocument): Promise<Uint8Array> {
  const { zipSync, strToU8 } = await import('fflate');
  return zipSync({
    mimetype: [strToU8(ODT_MIME), { level: 0 }],
    'META-INF/manifest.xml': strToU8(manifestXml()),
    'content.xml': strToU8(contentXml(doc)),
    'styles.xml': strToU8(stylesXml()),
    'meta.xml': strToU8(metaXml(doc)),
  });
}

export const ODT_CONTENT_TYPE = ODT_MIME;

/** Erzeugt den Dateinamen fuer den ODT-Export. */
export function buildOdtFilename(
  topic: string,
  subjectName: string,
): string {
  return `${buildExportFileStem(topic, subjectName)}.odt`;
}
