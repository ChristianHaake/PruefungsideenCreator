import type { ExportDocument } from './domain/exportDocument';

const textMimeType = (filename: string) =>
  filename.toLowerCase().endsWith('.md')
    ? 'text/markdown;charset=utf-8'
    : 'application/json';

export function downloadFile(filename: string, data: string | Uint8Array, mimeType = textMimeType(filename)) {
  // fflate-Bytes sind zur Laufzeit ArrayBuffer-gestuetzt; der Cast brueckt
  // nur die BlobPart-Typ-Schere (Uint8Array<ArrayBufferLike>).
  const blob = new Blob([data as BlobPart], { type: mimeType });
  const objectUrl = URL.createObjectURL(blob);
  try {
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = filename;
    document.body.appendChild(anchor);
    try {
      anchor.click();
    } finally {
      anchor.remove();
    }
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export type DocumentFormat = 'md' | 'docx' | 'odt';

export async function downloadDocument(format: DocumentFormat, doc: ExportDocument) {
  const { thema, fach } = doc.meta;
  if (format === 'md') {
    const { renderMarkdown, buildMarkdownFilename } = await import('./domain/markdownExport');
    const filename = buildMarkdownFilename(thema, fach);
    downloadFile(filename, renderMarkdown(doc));
    return filename;
  }
  if (format === 'docx') {
    const { renderDocx, buildDocxFilename, DOCX_CONTENT_TYPE } = await import('./domain/docxExport');
    const filename = buildDocxFilename(thema, fach);
    downloadFile(filename, await renderDocx(doc), DOCX_CONTENT_TYPE);
    return filename;
  }
  const { renderOdt, buildOdtFilename, ODT_CONTENT_TYPE } = await import('./domain/odtExport');
  const filename = buildOdtFilename(thema, fach);
  downloadFile(filename, await renderOdt(doc), ODT_CONTENT_TYPE);
  return filename;
}
