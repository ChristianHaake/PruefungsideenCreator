import {
  SCHOOL_FORMS,
  SUBJECTS,
  getLegalGuidance,
} from '../data/curriculaNds';
import { EXAM_FORMATS, formatStudentTask } from '../data/formatsCatalog';
import {
  AGILE_METHODS,
  AI_ROLE_OPTIONS,
  PDCA_STEPS,
  REMIX_CONSTANTS,
  SOCIAL_OPTIONS,
  TECH_OPTIONS,
  TIME_OPTIONS,
  type StudentAddress,
} from '../data/remixAndGlossary';
import {
  buildContextLabel,
  buildEvaluationToolkit,
  buildFormatSummaryText,
  describeActiveSliders,
  scoreFormats,
  type PlannerFilters,
} from './plannerEngine';
import type { BookmarkEntry, ExamIdeaProject } from './projectCodec';

export type ExportAbschnittTyp =
  | 'rahmen'
  | 'erlass'
  | 'formate'
  | 'aufgaben'
  | 'bewertung'
  | 'merkliste'
  | 'pdca';

export interface ExportEintrag {
  titel: string;
  absaetze: readonly string[];
  bullets: readonly string[];
}

export interface ExportAbschnitt {
  typ: ExportAbschnittTyp;
  titel: string;
  absaetze: readonly string[];
  bullets: readonly string[];
  schritte?: readonly string[];
  eintraege?: readonly ExportEintrag[];
}

export interface ExportDocumentMeta {
  titel: string;
  schulform: string;
  fach: string;
  jahrgang: number;
  thema: string;
  datum: string;
  erlasshinweis: string;
}

export interface ExportDocument {
  meta: ExportDocumentMeta;
  rahmenLabel: string;
  marke: StudentAddress;
  abschnitte: readonly ExportAbschnitt[];
}

export interface ExportOptions {
  /** ISO-Datum fuer tests; ohne Option gilt das aktuelle Datum. */
  datum?: string;
}

function findFormatBookmarkFormat(entry: BookmarkEntry) {
  return EXAM_FORMATS.find((format) => format.id === entry.formatId) ?? null;
}

/**
 * Erzeugt ein sprachneutrales Dokumentmodell aus dem Projektzustand.
 * Alle Renderer (Markdown, DOCX, ODT, Druckkopfzeile) bauen darauf auf.
 */
export function buildExportDocument(
  project: ExamIdeaProject,
  options: ExportOptions = {},
): ExportDocument {
  const filters: PlannerFilters = project.filters;
  const sub = SUBJECTS[filters.subject];
  const sf = SCHOOL_FORMS[filters.schoolForm];
  const legal = getLegalGuidance(filters.schoolForm, filters.subject);
  const datum = options.datum ?? new Date().toISOString();
  const cleanTopic = filters.topic.trim();
  const context = buildContextLabel(filters);

  const timeLabel =
    TIME_OPTIONS.find((t) => t.id === filters.timeFrame)?.label ?? '';
  const socialLabel =
    SOCIAL_OPTIONS.find((s) => s.id === filters.socialForm)?.label ?? '';
  const techLabel =
    TECH_OPTIONS.find((t) => t.id === filters.techLevel)?.label ?? '';
  const aiLabel =
    AI_ROLE_OPTIONS.find((k) => k.id === filters.aiRole)?.label ?? '';
  const addressLabel = filters.studentAddress === 'sie' ? 'Sie' : 'du/ihr';

  const rahmenBullets = [
    `Schulform: ${sf.name}`,
    `Jahrgang: ${filters.grade}`,
    `Fach: ${sub.name}`,
    `Thema: ${cleanTopic || 'offen'}`,
    `Zeitrahmen: ${timeLabel}`,
    `Sozialform: ${socialLabel}`,
    `Technik: ${techLabel}`,
    `KI-Setzung: ${aiLabel}`,
    `Ansprache: ${addressLabel}`,
  ];
  const sliderNotes = describeActiveSliders(filters.sliders);
  if (sliderNotes.length > 0) {
    rahmenBullets.push(`Schieberegler: ${sliderNotes.join('; ')}`);
  }
  if (filters.agileMethods.length > 0) {
    const agile = filters.agileMethods
      .map((id) => `${AGILE_METHODS[id].label}: ${AGILE_METHODS[id].description}`)
      .join('; ');
    rahmenBullets.push(`Agile Methoden: ${agile}`);
  }

  const formatBookmarks = project.bookmarks.filter(
    (b) => b.kind === 'format' && findFormatBookmarkFormat(b),
  );
  const textBookmarks = project.bookmarks.filter(
    (b) => b.kind !== 'format',
  );

  const empfohlen = scoreFormats(filters)
    .filter((s) => s.isRecommended)
    .slice(0, 8)
    .map((s) => s.format.title);

  const formateAbschnitt: ExportAbschnitt = {
    typ: 'formate',
    titel: 'Formate und Merkliste',
    absaetze:
      formatBookmarks.length === 0 && empfohlen.length === 0
        ? ['Es sind noch keine Formate gemerkt oder empfohlen.']
        : [],
    bullets: empfohlen,
    eintraege: formatBookmarks.map((entry) => {
      const format = findFormatBookmarkFormat(entry)!;
      const scored = scoreFormats(filters).find(
        (s) => s.format.id === format.id,
      );
      const summary = scored
        ? buildFormatSummaryText(scored, filters)
        : entry.text;
      return {
        titel: entry.title,
        absaetze: [summary],
        bullets:
          entry.updatedAt && entry.updatedAt !== entry.savedAt
            ? [`Kontext aktualisiert am ${entry.updatedAt.slice(0, 10)}`]
            : [],
      };
    }),
  };

  const aufgabenAbschnitt: ExportAbschnitt = {
    typ: 'aufgaben',
    titel: 'Aufgabenimpulse (du/ihr und Sie)',
    absaetze:
      formatBookmarks.length === 0
        ? ['Merke ein Format, um Aufgabenimpulse zu exportieren.']
        : [],
    bullets: [],
    eintraege: formatBookmarks.map((entry) => {
      const format = findFormatBookmarkFormat(entry)!;
      return {
        titel: entry.title,
        absaetze: [],
        bullets: [
          `du/ihr: ${formatStudentTask(format, cleanTopic, 'du')}`,
          `Sie: ${formatStudentTask(format, cleanTopic, 'sie')}`,
        ],
      };
    }),
  };

  const bewertungAbschnitt: ExportAbschnitt = {
    typ: 'bewertung',
    titel: 'Bewertungsbaukasten',
    absaetze: [
      `Konstanten des Aufgaben-Remix 5×4: ${REMIX_CONSTANTS.join(' | ')}`,
    ],
    bullets: [],
    eintraege: formatBookmarks.map((entry) => {
      const format = findFormatBookmarkFormat(entry)!;
      const toolkit = buildEvaluationToolkit(format, filters);
      return {
        titel: entry.title,
        absaetze: [],
        bullets: toolkit.map(
          (sec) => `${sec.heading}: ${sec.items.join('; ')}`,
        ),
      };
    }),
  };

  const merklisteAbschnitt: ExportAbschnitt = {
    typ: 'merkliste',
    titel: 'Weitere Merklisteneinträge',
    absaetze:
      textBookmarks.length === 0
        ? ['Die Merkliste enthält keine Remix- oder KI-Entwürfe.']
        : [],
    bullets: [],
    eintraege: textBookmarks.map((entry) => ({
      titel: entry.title,
      absaetze: [entry.text],
      bullets: [entry.context],
    })),
  };

  return {
    meta: {
      titel: cleanTopic || `Prüfungsideen ${sub.name}`,
      schulform: sf.name,
      fach: sub.name,
      jahrgang: filters.grade,
      thema: cleanTopic,
      datum,
      erlasshinweis: legal.badge,
    },
    rahmenLabel: context,
    marke: filters.studentAddress,
    abschnitte: [
      {
        typ: 'rahmen',
        titel: 'Rahmenbedingungen',
        absaetze: [],
        bullets: rahmenBullets,
      },
      {
        typ: 'erlass',
        titel: 'Erlasshinweis',
        absaetze: [`${legal.badge}: ${legal.summary}`, legal.details, legal.generalNote],
        bullets: [],
      },
      formateAbschnitt,
      aufgabenAbschnitt,
      bewertungAbschnitt,
      merklisteAbschnitt,
      {
        typ: 'pdca',
        titel: 'An der Schule verankern (PDCA)',
        absaetze: [],
        schritte: PDCA_STEPS.map((step) => `${step.phase}: ${step.text}`),
        bullets: [],
      },
    ],
  };
}

const DATE_FORMATTERS = new Map<string, Intl.DateTimeFormat>();

function getDateFormatter(locale: string): Intl.DateTimeFormat {
  let formatter = DATE_FORMATTERS.get(locale);
  if (!formatter) {
    try {
      formatter = new Intl.DateTimeFormat(locale, {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      });
    } catch {
      formatter = new Intl.DateTimeFormat('de', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      });
    }
    DATE_FORMATTERS.set(locale, formatter);
  }
  return formatter;
}

/** Formatiert das Export-Datum in der aktiven Locale; de bleibt Fallback. */
export function formatExportDate(datum: string, locale = 'de'): string {
  const parsed = new Date(datum);
  if (Number.isNaN(parsed.getTime())) return datum;
  return getDateFormatter(locale).format(parsed);
}

/** Erzeugt einen sicheren Dateinamen-Stamm aus Thema und Fach. */
export function buildExportFileStem(topic: string, subjectName: string): string {
  const base = topic.trim() || subjectName || 'pruefungsideen';
  const sanitized = base
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return sanitized || 'pruefungsideen';
}
