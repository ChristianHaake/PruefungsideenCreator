/**
 * XML-1.0-Escaping fuer die DOCX- und ODT-Renderer. Entfernt zusaetzlich
 * alle in XML 1.0 unzulaessigen Zeichen (U+0000-U+0008, U+000B, U+000C,
 * U+000E-U+001F, U+FFFE, U+FFFF): Nutztext aus importierten Projekten kann
 * sie enthalten, Word/LibreOffice wuerden die Datei sonst als korrupt
 * verwerfen.
 */
// Die Control-Zeichen sind hier absichtlich das Ziel der Regex.
// eslint-disable-next-line no-control-regex
const ILLEGAL_XML_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g;

export function escapeXml(value: string): string {
  return value
    .replace(ILLEGAL_XML_CHARS, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
