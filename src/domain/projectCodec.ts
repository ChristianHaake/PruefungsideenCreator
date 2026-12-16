import {
  SCHOOL_FORMS,
  SUBJECTS,
  type SchoolFormId,
  type SubjectId,
} from '../data/curriculaNds';
import {
  AGILE_METHODS,
  AI_ROLE_OPTIONS,
  FORMAT_CATEGORIES,
  K4_LABELS,
  SLIDER_DIMENSIONS,
  SOCIAL_OPTIONS,
  TECH_OPTIONS,
  TIME_OPTIONS,
  type AgileMethodId,
  type AiRoleId,
  type FormatCategoryId,
  type K4Id,
  type SocialFormFilterId,
  type StudentAddress,
  type TechLevelId,
  type TimeFrameId,
} from '../data/remixAndGlossary';
import {
  createDefaultFilters,
  createDefaultRemixDraft,
  type PlannerFilters,
  type RemixDraftInput,
} from './plannerEngine';

export const PROJECT_FORMAT = 'haak3.pruefungsideen' as const;
export const PROJECT_SCHEMA_VERSION = 1 as const;
export const PROJECT_FILE_EXTENSION = '.pruefungsideen' as const;
export const MAX_IMPORT_BYTES = 2 * 1024 * 1024; // 2 MB

export const FIELD_LIMITS = {
  topic: 200,
  originalTask: 4000,
  corePerformance: 500,
  bookmarkTitle: 200,
  bookmarkContext: 240,
  bookmarkText: 12000,
  maxBookmarks: 50,
  maxCompetencies: 30,
} as const;

export interface BookmarkEntry {
  id: string;
  kind: 'format' | 'remix' | 'ai-import';
  formatId?: string;
  title: string;
  context: string;
  text: string;
  savedAt: string;
  /** Optionaler Zeitstempel der letzten Kontext-Aktualisierung (ISO). */
  updatedAt?: string;
}

export interface ExamIdeaProject {
  format: typeof PROJECT_FORMAT;
  schemaVersion: typeof PROJECT_SCHEMA_VERSION;
  updatedAt: string;
  filters: PlannerFilters;
  remix: RemixDraftInput;
  bookmarks: BookmarkEntry[];
}

export type ValidationResult =
  | { ok: true; project: ExamIdeaProject }
  | { ok: false; error: string };

export function createEmptyProject(
  now = new Date().toISOString(),
): ExamIdeaProject {
  return {
    format: PROJECT_FORMAT,
    schemaVersion: PROJECT_SCHEMA_VERSION,
    updatedAt: now,
    filters: createDefaultFilters(),
    remix: createDefaultRemixDraft(),
    bookmarks: [],
  };
}

export function isProjectNonEmpty(project: ExamIdeaProject): boolean {
  const defaults = createDefaultFilters();
  const f = project.filters;
  const hasFiltersChanged =
    f.schoolForm !== defaults.schoolForm ||
    f.subject !== defaults.subject ||
    f.grade !== defaults.grade ||
    f.topic.trim().length > 0 ||
    f.selectedCompetencies.length > 0 ||
    f.selectedK4.length > 0 ||
    f.agileMethods.length > 0 ||
    f.sliders.some((v) => v !== 2);

  const hasRemix =
    project.remix.originalTask.trim().length > 0 ||
    project.remix.corePerformance.trim().length > 0;

  return hasFiltersChanged || hasRemix || project.bookmarks.length > 0;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readBoundedString(
  raw: unknown,
  limit: number,
  label: string,
  fallback?: string,
): { ok: true; value: string } | { ok: false; error: string } {
  if (raw === undefined && fallback !== undefined) {
    return { ok: true, value: fallback };
  }
  if (typeof raw !== 'string') {
    return {
      ok: false,
      error: `Projektdatei ungültig: Feld „${label}“ fehlt oder ist kein Text.`,
    };
  }
  if (raw.length > limit) {
    return {
      ok: false,
      error: `Projektdatei ungültig: Feld „${label}“ überschreitet das Limit von ${limit} Zeichen.`,
    };
  }
  return { ok: true, value: raw };
}

function validateEnum<T extends string>(
  raw: unknown,
  allowed: readonly T[],
  label: string,
): { ok: true; value: T } | { ok: false; error: string } {
  if (typeof raw !== 'string' || !allowed.includes(raw as T)) {
    return {
      ok: false,
      error: `Projektdatei ungültig: Ungültiger Wert für „${label}“.`,
    };
  }
  return { ok: true, value: raw as T };
}

export function parseProjectJson(
  rawText: string,
  byteLength?: number,
): ValidationResult {
  const actualBytes = byteLength ?? new TextEncoder().encode(rawText).byteLength;
  if (actualBytes > MAX_IMPORT_BYTES) {
    return {
      ok: false,
      error:
        'Import abgebrochen: Die Datei ist größer als 2 MB. Bitte wähle eine gültige PruefungsideenCreator-Projektdatei.',
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return {
      ok: false,
      error:
        'Import fehlgeschlagen: Die Datei enthält kein gültiges JSON. Dein aktueller Entwurf bleibt unverändert.',
    };
  }

  return validateProjectData(parsed);
}

export function validateProjectData(data: unknown): ValidationResult {
  if (!isRecord(data)) {
    return {
      ok: false,
      error: 'Projektdatei ungültig: Erwartet wurde ein JSON-Objekt.',
    };
  }

  if (data.format !== PROJECT_FORMAT) {
    return {
      ok: false,
      error:
        'Import abgebrochen: Unbekanntes Dateiformat. Bitte öffne eine Datei aus PruefungsideenCreator (.pruefungsideen).',
    };
  }

  if (
    typeof data.schemaVersion !== 'number' ||
    !Number.isInteger(data.schemaVersion)
  ) {
    return {
      ok: false,
      error: 'Projektdatei ungültig: Schema-Version fehlt.',
    };
  }

  if (data.schemaVersion > PROJECT_SCHEMA_VERSION) {
    return {
      ok: false,
      error: `Import abgebrochen: Die Datei nutzt eine neuere Schema-Version (${data.schemaVersion}), die diese App-Version noch nicht unterstützt.`,
    };
  }

  if (data.schemaVersion < 1) {
    return {
      ok: false,
      error: 'Projektdatei ungültig: Unbekannte Schema-Version.',
    };
  }

  if (!isRecord(data.filters)) {
    return {
      ok: false,
      error: 'Projektdatei ungültig: Der Bereich „filters“ fehlt.',
    };
  }

  const f = data.filters;
  const schoolForm = validateEnum(
    f.schoolForm,
    Object.keys(SCHOOL_FORMS) as SchoolFormId[],
    'Schulform',
  );
  if (!schoolForm.ok) return schoolForm;

  const subject = validateEnum(
    f.subject,
    Object.keys(SUBJECTS) as SubjectId[],
    'Fach',
  );
  if (!subject.ok) return subject;

  if (
    typeof f.grade !== 'number' ||
    !Number.isInteger(f.grade) ||
    f.grade < 1 ||
    f.grade > 13
  ) {
    return {
      ok: false,
      error: 'Projektdatei ungültig: Jahrgang muss zwischen 1 und 13 liegen.',
    };
  }

  const topic = readBoundedString(f.topic, FIELD_LIMITS.topic, 'Thema', '');
  if (!topic.ok) return topic;

  const timeFrame = validateEnum(
    f.timeFrame,
    TIME_OPTIONS.map((t) => t.id) as TimeFrameId[],
    'Zeitrahmen',
  );
  if (!timeFrame.ok) return timeFrame;

  const socialForm = validateEnum(
    f.socialForm,
    SOCIAL_OPTIONS.map((s) => s.id) as SocialFormFilterId[],
    'Sozialform',
  );
  if (!socialForm.ok) return socialForm;

  const techLevel = validateEnum(
    f.techLevel,
    TECH_OPTIONS.map((t) => t.id) as TechLevelId[],
    'Technik',
  );
  if (!techLevel.ok) return techLevel;

  const aiRole = validateEnum(
    f.aiRole,
    AI_ROLE_OPTIONS.map((a) => a.id) as AiRoleId[],
    'KI-Rolle',
  );
  if (!aiRole.ok) return aiRole;

  const categoryFilter = validateEnum(
    f.categoryFilter ?? 'all',
    ['all', ...(Object.keys(FORMAT_CATEGORIES) as FormatCategoryId[])],
    'Kategoriefilter',
  );
  if (!categoryFilter.ok) return categoryFilter;

  const studentAddress = validateEnum(
    f.studentAddress ?? 'du',
    ['du', 'sie'] as StudentAddress[],
    'Ansprache',
  );
  if (!studentAddress.ok) return studentAddress;

  if (
    !Array.isArray(f.selectedCompetencies) ||
    f.selectedCompetencies.length > FIELD_LIMITS.maxCompetencies ||
    !f.selectedCompetencies.every(
      (item) => typeof item === 'string' && item.length <= 200,
    )
  ) {
    return {
      ok: false,
      error: 'Projektdatei ungültig: Kompetenzbereiche sind fehlerhaft.',
    };
  }

  const k4Allowed = Object.keys(K4_LABELS) as K4Id[];
  if (
    !Array.isArray(f.selectedK4) ||
    f.selectedK4.length > 4 ||
    !f.selectedK4.every(
      (item) => typeof item === 'string' && k4Allowed.includes(item as K4Id),
    )
  ) {
    return {
      ok: false,
      error: 'Projektdatei ungültig: 4K-Auswahl ist fehlerhaft.',
    };
  }

  const agileAllowed = Object.keys(AGILE_METHODS) as AgileMethodId[];
  const rawAgile = f.agileMethods ?? [];
  if (
    !Array.isArray(rawAgile) ||
    rawAgile.length > 3 ||
    !rawAgile.every(
      (item) =>
        typeof item === 'string' && agileAllowed.includes(item as AgileMethodId),
    )
  ) {
    return {
      ok: false,
      error: 'Projektdatei ungültig: Agile Methoden sind fehlerhaft.',
    };
  }

  const rawSliders = f.sliders ?? SLIDER_DIMENSIONS.map(() => 2);
  if (
    !Array.isArray(rawSliders) ||
    rawSliders.length !== SLIDER_DIMENSIONS.length ||
    !rawSliders.every(
      (v) => typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 4,
    )
  ) {
    return {
      ok: false,
      error: 'Projektdatei ungültig: Schieberegler-Werte sind fehlerhaft.',
    };
  }

  const remixRaw = isRecord(data.remix) ? data.remix : {};
  const originalTask = readBoundedString(
    remixRaw.originalTask,
    FIELD_LIMITS.originalTask,
    'Remix-Aufgabe',
    '',
  );
  if (!originalTask.ok) return originalTask;

  const corePerformance = readBoundedString(
    remixRaw.corePerformance,
    FIELD_LIMITS.corePerformance,
    'Kernleistung',
    '',
  );
  if (!corePerformance.ok) return corePerformance;

  const coreMoveCode = readBoundedString(
    remixRaw.coreMoveCode,
    16,
    'Kernzug',
    '',
  );
  if (!coreMoveCode.ok) return coreMoveCode;

  const evidenceMoveCode = readBoundedString(
    remixRaw.evidenceMoveCode,
    16,
    'Evidenzzug',
    '',
  );
  if (!evidenceMoveCode.ok) return evidenceMoveCode;

  const rawBookmarks = data.bookmarks ?? [];
  if (
    !Array.isArray(rawBookmarks) ||
    rawBookmarks.length > FIELD_LIMITS.maxBookmarks
  ) {
    return {
      ok: false,
      error: `Projektdatei ungültig: Merkliste überschreitet ${FIELD_LIMITS.maxBookmarks} Einträge.`,
    };
  }

  const bookmarks: BookmarkEntry[] = [];
  for (const item of rawBookmarks) {
    if (!isRecord(item)) {
      return {
        ok: false,
        error: 'Projektdatei ungültig: Merklisteneintrag ist kein Objekt.',
      };
    }
    const id = readBoundedString(item.id, 80, 'Merklisten-ID');
    if (!id.ok) return id;
    const kind = validateEnum(
      item.kind ?? 'format',
      ['format', 'remix', 'ai-import'],
      'Merklisten-Typ',
    );
    if (!kind.ok) return kind;
    const title = readBoundedString(
      item.title,
      FIELD_LIMITS.bookmarkTitle,
      'Merklisten-Titel',
    );
    if (!title.ok) return title;
    const context = readBoundedString(
      item.context,
      FIELD_LIMITS.bookmarkContext,
      'Merklisten-Kontext',
      '',
    );
    if (!context.ok) return context;
    const text = readBoundedString(
      item.text,
      FIELD_LIMITS.bookmarkText,
      'Merklisten-Text',
    );
    if (!text.ok) return text;

    bookmarks.push({
      id: id.value,
      kind: kind.value,
      formatId:
        typeof item.formatId === 'string' && item.formatId.length <= 64
          ? item.formatId
          : undefined,
      title: title.value,
      context: context.value,
      text: text.value,
      savedAt:
        typeof item.savedAt === 'string' && item.savedAt.length <= 64
          ? item.savedAt
          : new Date().toISOString(),
      // Fehlendes updatedAt bleibt gueltig; ungueltige Werte werden verworfen.
      updatedAt:
        typeof item.updatedAt === 'string' && item.updatedAt.length <= 64
          ? item.updatedAt
          : undefined,
    });
  }

  const updatedAt =
    typeof data.updatedAt === 'string' && data.updatedAt.length <= 64
      ? data.updatedAt
      : new Date().toISOString();

  return {
    ok: true,
    project: {
      format: PROJECT_FORMAT,
      schemaVersion: PROJECT_SCHEMA_VERSION,
      updatedAt,
      filters: {
        schoolForm: schoolForm.value,
        subject: subject.value,
        grade: f.grade,
        topic: topic.value,
        selectedCompetencies: f.selectedCompetencies as string[],
        selectedK4: f.selectedK4 as K4Id[],
        timeFrame: timeFrame.value,
        socialForm: socialForm.value,
        techLevel: techLevel.value,
        aiRole: aiRole.value,
        sliders: rawSliders as number[],
        agileMethods: rawAgile as AgileMethodId[],
        categoryFilter: categoryFilter.value,
        showAllFormats: Boolean(f.showAllFormats),
        studentAddress: studentAddress.value,
      },
      remix: {
        originalTask: originalTask.value,
        corePerformance: corePerformance.value,
        coreMoveCode: coreMoveCode.value,
        evidenceMoveCode: evidenceMoveCode.value,
      },
      bookmarks,
    },
  };
}

export function serializeProject(project: ExamIdeaProject): string {
  return JSON.stringify(project, null, 2) + '\n';
}

export function buildProjectFilename(
  topic: string,
  subjectName: string,
): string {
  const base = topic.trim() || subjectName || 'pruefungsidee';
  const sanitized = base
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);

  const stem = sanitized || 'pruefungsidee';
  return `${stem}${PROJECT_FILE_EXTENSION}`;
}
