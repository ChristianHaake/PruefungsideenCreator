import {
  buildExportFileStem,
  formatExportDate,
  type ExportAbschnitt,
  type ExportDocument,
} from './exportDocument';

function renderAbschnitt(markdown: string[], abschnitt: ExportAbschnitt): void {
  markdown.push(`## ${abschnitt.titel}`, '');

  for (const absatz of abschnitt.absaetze) {
    markdown.push(absatz, '');
  }

  for (const bullet of abschnitt.bullets) {
    markdown.push(`- ${bullet}`);
  }
  if (abschnitt.bullets.length > 0) {
    markdown.push('');
  }

  if (abschnitt.schritte) {
    abschnitt.schritte.forEach((schritt, index) => {
      markdown.push(`${index + 1}. ${schritt}`);
    });
    markdown.push('');
  }

  for (const eintrag of abschnitt.eintraege ?? []) {
    markdown.push(`### ${eintrag.titel}`, '');
    for (const absatz of eintrag.absaetze) {
      markdown.push(absatz, '');
    }
    for (const bullet of eintrag.bullets) {
      markdown.push(`- ${bullet}`);
    }
    if (eintrag.bullets.length > 0) {
      markdown.push('');
    }
  }
}

/** Rendert das Export-Dokument als Markdown-Text (Sprache folgt dem Katalog). */
export function renderMarkdown(doc: ExportDocument): string {
  const markdown: string[] = [
    `# ${doc.meta.titel}`,
    '',
    `**${doc.labels.context}:** ${doc.rahmenLabel}`,
    '',
    `**${doc.labels.date}:** ${formatExportDate(doc.meta.datum)}`,
    '',
    `**${doc.labels.address}:** ${doc.marke === 'sie' ? doc.labels.addressFormal : doc.labels.addressInformal} · **${doc.labels.decree}:** ${doc.meta.erlasshinweis}`,
    '',
  ];

  for (const abschnitt of doc.abschnitte) {
    renderAbschnitt(markdown, abschnitt);
  }

  return `${markdown.join('\n').trimEnd()}\n`;
}

/** Erzeugt den Dateinamen fuer den Markdown-Export. */
export function buildMarkdownFilename(
  topic: string,
  subjectName: string,
): string {
  return `${buildExportFileStem(topic, subjectName)}.md`;
}
