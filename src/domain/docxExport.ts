import {
  buildExportFileStem,
  formatExportDate,
  type ExportAbschnitt,
  type ExportDocument,
} from './exportDocument';

const DOCX_MIME =
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function paragraph(text: string, style?: 'Title' | 'Heading1' | 'Heading2'): string {
  const pPr = style ? `<w:pPr><w:pStyle w:val="${style}"/></w:pPr>` : '';
  return `<w:p>${pPr}<w:r><w:t xml:space="preserve">${escapeXml(text)}</w:t></w:r></w:p>`;
}

function renderAbschnittXml(abschnitt: ExportAbschnitt): string {
  const parts: string[] = [paragraph(abschnitt.titel, 'Heading1')];
  for (const absatz of abschnitt.absaetze) {
    parts.push(paragraph(absatz));
  }
  for (const bullet of abschnitt.bullets) {
    parts.push(paragraph(`– ${bullet}`));
  }
  if (abschnitt.schritte) {
    abschnitt.schritte.forEach((schritt, index) => {
      parts.push(paragraph(`${index + 1}. ${schritt}`));
    });
  }
  for (const eintrag of abschnitt.eintraege ?? []) {
    parts.push(paragraph(eintrag.titel, 'Heading2'));
    for (const absatz of eintrag.absaetze) {
      parts.push(paragraph(absatz));
    }
    for (const bullet of eintrag.bullets) {
      parts.push(paragraph(`– ${bullet}`));
    }
  }
  return parts.join('');
}

function contentTypesXml(): string {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="${DOCX_MIME}.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`;
}

function rootRelsXml(): string {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`;
}

function documentRelsXml(): string {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;
}

function stylesXml(): string {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:sz w:val="22"/></w:rPr></w:rPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style><w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="240"/></w:pPr><w:rPr><w:b/><w:sz w:val="40"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:before="240" w:after="120"/></w:pPr><w:rPr><w:b/><w:sz w:val="30"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:before="180" w:after="90"/></w:pPr><w:rPr><w:b/><w:sz w:val="26"/></w:rPr></w:style></w:styles>`;
}

function documentXml(doc: ExportDocument): string {
  const body: string[] = [
    paragraph(doc.meta.titel, 'Title'),
    paragraph(`${doc.labels.context}: ${doc.rahmenLabel}`),
    paragraph(
      `${doc.labels.date}: ${formatExportDate(doc.meta.datum)} · ${doc.labels.address}: ${doc.marke === 'sie' ? doc.labels.addressFormal : doc.labels.addressInformal}`,
    ),
  ];
  for (const abschnitt of doc.abschnitte) {
    body.push(renderAbschnittXml(abschnitt));
  }
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body.join('')}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/></w:sectPr></w:body></w:document>`;
}

/**
 * Rendert das Export-Dokument als DOCX-Datei (minimaler OOXML-Writer).
 * fflate laedt per Dynamic Import erst beim Aufruf.
 */
export async function renderDocx(doc: ExportDocument): Promise<Uint8Array> {
  const { zipSync, strToU8 } = await import('fflate');
  return zipSync({
    '[Content_Types].xml': strToU8(contentTypesXml()),
    '_rels/.rels': strToU8(rootRelsXml()),
    'word/document.xml': strToU8(documentXml(doc)),
    'word/styles.xml': strToU8(stylesXml()),
    'word/_rels/document.xml.rels': strToU8(documentRelsXml()),
  });
}

export const DOCX_CONTENT_TYPE = DOCX_MIME;

/** Erzeugt den Dateinamen fuer den DOCX-Export. */
export function buildDocxFilename(
  topic: string,
  subjectName: string,
): string {
  return `${buildExportFileStem(topic, subjectName)}.docx`;
}
