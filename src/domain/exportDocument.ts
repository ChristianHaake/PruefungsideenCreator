import type { StudentAddress } from '../data/remixAndGlossary';
import { deCatalog, fill, type Catalog } from '../data/catalog';
import {
  buildContextLabel,
  buildEvaluationToolkit,
  describeActiveSliders,
  scoreFormats,
  type PlannerFilters,
} from './plannerEngine';
import { formatStudentTask } from '../data/formatsCatalog';
import type { BookmarkEntry, ExamIdeaProject } from './projectCodec';

type ExportAbschnittTyp =
  | 'rahmen'
  | 'erlass'
  | 'formate'
  | 'aufgaben'
  | 'bewertung'
  | 'merkliste'
  | 'pdca';

interface ExportEintrag {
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

interface ExportDocumentMeta {
  titel: string;
  schulform: string;
  fach: string;
  jahrgang: number;
  thema: string;
  datum: string;
  erlasshinweis: string;
}

/** Sprachtragende Rahmenlabels fuer die Renderer (Markdown/DOCX/ODT/Druck). */
interface ExportDocumentLabels {
  context: string;
  date: string;
  address: string;
  decree: string;
  addressInformal: string;
  addressFormal: string;
}

export interface ExportDocument {
  /** Aktive Sprache des Katalogs; steuert die Datumsformatierung der Renderer. */
  locale: string;
  meta: ExportDocumentMeta;
  rahmenLabel: string;
  marke: StudentAddress;
  labels: ExportDocumentLabels;
  abschnitte: readonly ExportAbschnitt[];
}

interface ExportOptions {
  /** ISO-Datum fuer tests; ohne Option gilt das aktuelle Datum. */
  datum?: string;
}

function findFormatBookmarkFormat(catalog: Catalog, entry: BookmarkEntry) {
  return catalog.formats.find((format) => format.id === entry.formatId) ?? null;
}

export function exportTitle(filters: PlannerFilters, catalog: Catalog): string {
  return filters.topic.trim() || fill(catalog.texts.export.titleFallback, {
    subject: catalog.subjects[filters.subject].name,
  });
}

/**
 * Erzeugt das Dokumentmodell aus dem Projektzustand in der Sprache des
 * Katalogs (#37). Alle Renderer (Markdown, DOCX, ODT, Druckkopfzeile) bauen
 * darauf auf; gemerkte Eintraege behalten ihre gespeicherten Texte.
 */
export function buildExportDocument(
  project: ExamIdeaProject,
  catalog: Catalog = deCatalog,
  options: ExportOptions = {},
): ExportDocument {
  const filters: PlannerFilters = project.filters;
  const { texts } = catalog;
  const exp = texts.export;
  const sub = catalog.subjects[filters.subject];
  const sf = catalog.schoolForms[filters.schoolForm];
  const legal = catalog.legal(filters.schoolForm, filters.subject);
  const datum = options.datum ?? new Date().toISOString();
  const cleanTopic = filters.topic.trim();
  const context = buildContextLabel(filters, catalog);

  const timeLabel =
    catalog.timeOptions.find((t) => t.id === filters.timeFrame)?.label ?? '';
  const socialLabel =
    catalog.socialOptions.find((s) => s.id === filters.socialForm)?.label ?? '';
  const techLabel =
    catalog.techOptions.find((t) => t.id === filters.techLevel)?.label ?? '';
  const aiLabel =
    catalog.aiRoleOptions.find((k) => k.id === filters.aiRole)?.label ?? '';
  const addressLabel =
    filters.studentAddress === 'sie' ? exp.addressFormal : exp.addressInformal;

  const rahmenBullets = [
    `${exp.labelSchoolForm}: ${sf.name}`,
    `${exp.labelGrade}: ${filters.grade}`,
    `${exp.labelSubject}: ${sub.name}`,
    `${exp.labelTopic}: ${cleanTopic || exp.topicOpen}`,
    `${exp.labelTime}: ${timeLabel}`,
    `${exp.labelSocial}: ${socialLabel}`,
    `${exp.labelTech}: ${techLabel}`,
    `${exp.labelAi}: ${aiLabel}`,
    `${exp.labelAddress}: ${addressLabel}`,
  ];
  const sliderNotes = describeActiveSliders(filters.sliders, catalog);
  if (sliderNotes.length > 0) {
    rahmenBullets.push(`${exp.labelSliders}: ${sliderNotes.join('; ')}`);
  }
  if (filters.agileMethods.length > 0) {
    const agile = filters.agileMethods
      .map(
        (id) =>
          `${catalog.agileMethods[id].label}: ${catalog.agileMethods[id].description}`,
      )
      .join('; ');
    rahmenBullets.push(`${exp.labelAgile}: ${agile}`);
  }

  const formatBookmarks = project.bookmarks.filter(
    (b) => b.kind === 'format' && findFormatBookmarkFormat(catalog, b),
  );
  // Format-Merkliste mit nicht mehr aufloesbarer formatId (alter Katalogstand,
  // Handbearbeitung): bleibt mit gespeichertem Text im Formate-Abschnitt,
  // faellt nur aus den Abschnitten weg, die das Format-Objekt brauchen.
  const orphanFormatBookmarks = project.bookmarks.filter(
    (b) => b.kind === 'format' && !findFormatBookmarkFormat(catalog, b),
  );
  const textBookmarks = project.bookmarks.filter((b) => b.kind !== 'format');

  const empfohlen = scoreFormats(filters, catalog)
    .filter((s) => s.isRecommended)
    .slice(0, 8)
    .map((s) => s.format.title);

  const formateAbschnitt: ExportAbschnitt = {
    typ: 'formate',
    titel: exp.sectionFormats,
    absaetze:
      formatBookmarks.length + orphanFormatBookmarks.length === 0 &&
      empfohlen.length === 0
        ? [exp.formatsEmpty]
        : [],
    bullets: empfohlen,
    eintraege: [...formatBookmarks, ...orphanFormatBookmarks].map((entry) => {
      const bullets =
        entry.updatedAt &&
        entry.updatedAt !== entry.savedAt &&
        // Nur echte ISO-Daten anzeigen; Freitext aus Importen wuerde als
        // "Stand: repaired" o. a. im Export landen.
        /^\d{4}-\d{2}-\d{2}/.test(entry.updatedAt)
          ? [fill(exp.contextUpdated, { date: entry.updatedAt.slice(0, 10) })]
          : [];
      return {
        titel: entry.title,
        // Gespeicherte Texte bleiben in ihrer Sprache (#31).
        absaetze: [entry.text],
        bullets,
      };
    }),
  };

  const aufgabenAbschnitt: ExportAbschnitt = {
    typ: 'aufgaben',
    titel: exp.sectionTasks,
    absaetze: formatBookmarks.length === 0 ? [exp.tasksEmpty] : [],
    bullets: [],
    eintraege: formatBookmarks.map((entry) => {
      const format = findFormatBookmarkFormat(catalog, entry)!;
      return {
        titel: entry.title,
        absaetze: [],
        bullets: [
          `${exp.addressInformal}: ${formatStudentTask(format, cleanTopic, 'du', texts.context)}`,
          `${exp.addressFormal}: ${formatStudentTask(format, cleanTopic, 'sie', texts.context)}`,
        ],
      };
    }),
  };

  const bewertungAbschnitt: ExportAbschnitt = {
    typ: 'bewertung',
    titel: exp.sectionAssessment,
    absaetze: [
      fill(exp.constantsLine, {
        constants: catalog.remixConstants.join(' | '),
      }),
    ],
    bullets: [],
    eintraege: formatBookmarks.map((entry) => {
      const format = findFormatBookmarkFormat(catalog, entry)!;
      const toolkit = buildEvaluationToolkit(format, filters, catalog);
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
    titel: exp.sectionBookmarks,
    absaetze: textBookmarks.length === 0 ? [exp.bookmarksEmpty] : [],
    bullets: [],
    eintraege: textBookmarks.map((entry) => ({
      titel: entry.title,
      absaetze: [entry.text],
      bullets: [entry.context],
    })),
  };

  return {
    meta: {
      titel: exportTitle(filters, catalog),
      schulform: sf.name,
      fach: sub.name,
      jahrgang: filters.grade,
      thema: cleanTopic,
      datum,
      erlasshinweis: legal.badge,
    },
    locale: catalog.locale,
    rahmenLabel: context,
    marke: filters.studentAddress,
    labels: {
      context: exp.labelContext,
      date: exp.labelDate,
      address: exp.labelAddress,
      decree: exp.labelDecree,
      addressInformal: exp.addressInformal,
      addressFormal: exp.addressFormal,
    },
    abschnitte: [
      {
        typ: 'rahmen',
        titel: exp.sectionFrame,
        absaetze: [],
        bullets: rahmenBullets,
      },
      {
        typ: 'erlass',
        titel: exp.sectionDecree,
        absaetze: [`${legal.badge}: ${legal.summary}`, legal.details, legal.generalNote],
        bullets: [],
      },
      formateAbschnitt,
      aufgabenAbschnitt,
      bewertungAbschnitt,
      merklisteAbschnitt,
      {
        typ: 'pdca',
        titel: exp.sectionPdca,
        absaetze: [],
        schritte: catalog.pdcaSteps.map((step) => `${step.phase}: ${step.text}`),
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
    .slice(0, 48)
    .replace(/-+$/, '');
  return sanitized || 'pruefungsideen';
}

