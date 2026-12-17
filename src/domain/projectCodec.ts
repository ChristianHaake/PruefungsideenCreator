import type { CreatorLocale } from '../creator/creator-copy';
import {
  getCompetenciesForSelection,
  SCHOOL_FORMS,
  SUBJECTS,
  type SchoolFormId,
  type SubjectId,
} from '../data/curriculaNds';
import type { CodecTexts } from '../data/catalogTexts';
import { DE_TEXTS } from '../data/catalogTexts.de';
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
/**
 * Schema 2 (#31): Kompetenzen als sprachneutrale IDs, Merkliste mit
 * Sprachmarkierung. Version 1 bleibt beim Lesen zulaessig und wird
 * migriert; geschrieben wird immer Version 2.
 */
export const PROJECT_SCHEMA_VERSION = 2 as const;
export const MIN_SUPPORTED_SCHEMA_VERSION = 1 as const;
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
  competencyId: 80,
} as const;

export interface BookmarkEntry {
  id: string;
  kind: 'format' | 'remix' | 'ai-import';
  formatId?: string;
  title: string;
  context: string;
  text: string;
  savedAt: string;
  /** Sprache von title und text (#31); fehlend bedeutet de (Bestand). */
  locale: CreatorLocale;
  /** Sprache des Kontexts; fehlend bedeutet de (Bestand). */
  contextLocale: CreatorLocale;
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

export interface ProjectMigration {
  fromVersion: number;
  /** Deutsche Labels aus v1-Dateien, die keiner Kompetenz-ID zuzuordnen waren. */
  droppedCompetencyLabels: string[];
}

export type ValidationResult =
  | { ok: true; project: ExamIdeaProject; migration?: ProjectMigration }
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
    f.selectedCompetencyIds.length > 0 ||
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

type Msg = CodecTexts;

function field(msg: Msg, template: keyof CodecTexts, vars?: Record<string, string | number>): string {
  const raw = msg[template] as string;
  if (!vars) return raw;
  return raw.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
}

function readBoundedString(
  msg: Msg,
  raw: unknown,
  limit: number,
  label: string,
  fallback?: string,
): { ok: true; value: string } | { ok: false; error: string } {
  if (raw === undefined && fallback !== undefined) {
    return { ok: true, value: fallback };
  }
  if (typeof raw !== 'string') {
    return { ok: false, error: field(msg, 'fieldMissing', { label }) };
  }
  if (raw.length > limit) {
    return {
      ok: false,
      error: field(msg, 'fieldTooLong', { label, limit }),
    };
  }
  return { ok: true, value: raw };
}

function validateEnum<T extends string>(
  msg: Msg,
  raw: unknown,
  allowed: readonly T[],
  label: string,
): { ok: true; value: T } | { ok: false; error: string } {
  if (typeof raw !== 'string' || !allowed.includes(raw as T)) {
    return { ok: false, error: field(msg, 'invalidEnum', { label }) };
  }
  return { ok: true, value: raw as T };
}

function parseProjectJsonInternal(
  rawText: string,
  byteLength: number,
  msg: Msg,
): ValidationResult {
  if (byteLength > MAX_IMPORT_BYTES) {
    return { ok: false, error: msg.importTooLarge };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, error: msg.invalidJson };
  }

  return validateProjectData(parsed, msg);
}

export function parseProjectJson(
  rawText: string,
  byteLength?: number,
  msg: Msg = DE_TEXTS.codec,
): ValidationResult {
  const actualBytes = byteLength ?? new TextEncoder().encode(rawText).byteLength;
  return parseProjectJsonInternal(rawText, actualBytes, msg);
}

/**
 * Löst die deutschen Kompetenz-Labels einer v1-Datei gegen den kanonischen
 * Schulform-Fach-Jahrgangs-Schnitt auf (#31). Nicht auflösbare Labels werden
 * verworfen und gezählt zurückgegeben (kein stiller Verlust).
 */
export function migrateCompetencyLabels(
  schoolFormId: SchoolFormId,
  subjectId: SubjectId,
  grade: number,
  labels: readonly string[],
): { ids: string[]; dropped: string[] } {
  const { competencies } = getCompetenciesForSelection(
    schoolFormId,
    subjectId,
    grade,
  );
  const byLabel = new Map(competencies.map((c) => [c.label, c.id]));
  const ids: string[] = [];
  const dropped: string[] = [];
  for (const label of labels) {
    const id = byLabel.get(label);
    if (id) {
      ids.push(id);
    } else {
      dropped.push(label);
    }
  }
  return { ids, dropped };
}

const SUPPORTED_LOCALES = new Set(['de', 'en', 'fr', 'es', 'nl']);

function readBookmarkLocale(raw: unknown): CreatorLocale {
  return typeof raw === 'string' && SUPPORTED_LOCALES.has(raw)
    ? (raw as CreatorLocale)
    : 'de';
}

export function validateProjectData(
  data: unknown,
  msg: Msg = DE_TEXTS.codec,
): ValidationResult {
  if (!isRecord(data)) {
    return { ok: false, error: msg.expectedObject };
  }

  if (data.format !== PROJECT_FORMAT) {
    return { ok: false, error: msg.unknownFormat };
  }

  if (
    typeof data.schemaVersion !== 'number' ||
    !Number.isInteger(data.schemaVersion)
  ) {
    return { ok: false, error: msg.schemaMissing };
  }

  if (data.schemaVersion > PROJECT_SCHEMA_VERSION) {
    return {
      ok: false,
      error: field(msg, 'schemaTooNew', { version: data.schemaVersion }),
    };
  }

  if (data.schemaVersion < MIN_SUPPORTED_SCHEMA_VERSION) {
    return { ok: false, error: msg.schemaUnknown };
  }

  const sourceVersion = data.schemaVersion;
  let migration: ProjectMigration | undefined;
  if (sourceVersion < PROJECT_SCHEMA_VERSION) {
    migration = { fromVersion: sourceVersion, droppedCompetencyLabels: [] };
  }

  if (!isRecord(data.filters)) {
    return { ok: false, error: msg.filtersMissing };
  }

  const f = data.filters;
  const schoolForm = validateEnum(
    msg,
    f.schoolForm,
    Object.keys(SCHOOL_FORMS) as SchoolFormId[],
    msg.labelSchoolForm,
  );
  if (!schoolForm.ok) return schoolForm;

  const subject = validateEnum(
    msg,
    f.subject,
    Object.keys(SUBJECTS) as SubjectId[],
    msg.labelSubject,
  );
  if (!subject.ok) return subject;

  if (
    typeof f.grade !== 'number' ||
    !Number.isInteger(f.grade) ||
    f.grade < 1 ||
    f.grade > 13
  ) {
    return { ok: false, error: msg.gradeRange };
  }

  const topic = readBoundedString(msg, f.topic, FIELD_LIMITS.topic, msg.labelTopic, '');
  if (!topic.ok) return topic;

  const timeFrame = validateEnum(
    msg,
    f.timeFrame,
    TIME_OPTIONS.map((t) => t.id) as TimeFrameId[],
    msg.labelTime,
  );
  if (!timeFrame.ok) return timeFrame;

  const socialForm = validateEnum(
    msg,
    f.socialForm,
    SOCIAL_OPTIONS.map((s) => s.id) as SocialFormFilterId[],
    msg.labelSocial,
  );
  if (!socialForm.ok) return socialForm;

  const techLevel = validateEnum(
    msg,
    f.techLevel,
    TECH_OPTIONS.map((t) => t.id) as TechLevelId[],
    msg.labelTech,
  );
  if (!techLevel.ok) return techLevel;

  const aiRole = validateEnum(
    msg,
    f.aiRole,
    AI_ROLE_OPTIONS.map((a) => a.id) as AiRoleId[],
    msg.labelAiRole,
  );
  if (!aiRole.ok) return aiRole;

  const categoryFilter = validateEnum(
    msg,
    f.categoryFilter ?? 'all',
    ['all', ...(Object.keys(FORMAT_CATEGORIES) as FormatCategoryId[])],
    msg.labelCategory,
  );
  if (!categoryFilter.ok) return categoryFilter;

  const studentAddress = validateEnum(
    msg,
    f.studentAddress ?? 'du',
    ['du', 'sie'] as StudentAddress[],
    msg.labelAddress,
  );
  if (!studentAddress.ok) return studentAddress;

  // Kompetenzen: v1 als deutsche Labels (Migration), v2 als IDs.
  let selectedCompetencyIds: string[];
  if (sourceVersion < 2) {
    if (
      !Array.isArray(f.selectedCompetencies) ||
      f.selectedCompetencies.length > FIELD_LIMITS.maxCompetencies ||
      !f.selectedCompetencies.every(
        (item) => typeof item === 'string' && item.length <= 200,
      )
    ) {
      return { ok: false, error: msg.competenciesInvalid };
    }
    const resolved = migrateCompetencyLabels(
      schoolForm.value,
      subject.value,
      f.grade,
      f.selectedCompetencies as string[],
    );
    selectedCompetencyIds = resolved.ids;
    migration!.droppedCompetencyLabels = resolved.dropped;
  } else {
    if (
      f.selectedCompetencyIds === undefined &&
      Array.isArray(f.selectedCompetencies)
    ) {
      // Toleranter Lesepfad: v2-Dateien mit uebergebenen Labels akzeptieren
      // wir nicht; sie fallen auf den Fehler unten.
    }
    if (
      !Array.isArray(f.selectedCompetencyIds) ||
      f.selectedCompetencyIds.length > FIELD_LIMITS.maxCompetencies ||
      !f.selectedCompetencyIds.every(
        (item) => typeof item === 'string' && item.length <= FIELD_LIMITS.competencyId,
      )
    ) {
      return { ok: false, error: msg.competenciesInvalid };
    }
    // Vor der GO-Liste nutzten Oberstufenprojekte die gleichnamigen Sek-I-IDs.
    // Andere Faecher, Schulformen und unbekannte IDs bleiben unveraendert.
    selectedCompetencyIds = (f.selectedCompetencyIds as string[]).map((id) => {
      if (schoolForm.value !== 'go' || subject.value !== 'gesch') return id;
      const match = /^gesch:sek1:([0-3])$/.exec(id);
      return match ? `gesch:go:${match[1]}` : id;
    });
    if (schoolForm.value === 'go' && subject.value === 'gesch') {
      selectedCompetencyIds = [...new Set(selectedCompetencyIds)];
    }
  }

  const k4Allowed = Object.keys(K4_LABELS) as K4Id[];
  if (
    !Array.isArray(f.selectedK4) ||
    f.selectedK4.length > 4 ||
    !f.selectedK4.every(
      (item) => typeof item === 'string' && k4Allowed.includes(item as K4Id),
    )
  ) {
    return { ok: false, error: msg.k4Invalid };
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
    return { ok: false, error: msg.agileInvalid };
  }

  const rawSliders = f.sliders ?? SLIDER_DIMENSIONS.map(() => 2);
  if (
    !Array.isArray(rawSliders) ||
    rawSliders.length !== SLIDER_DIMENSIONS.length ||
    !rawSliders.every(
      (v) => typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 4,
    )
  ) {
    return { ok: false, error: msg.slidersInvalid };
  }

  const remixRaw = isRecord(data.remix) ? data.remix : {};
  const originalTask = readBoundedString(
    msg,
    remixRaw.originalTask,
    FIELD_LIMITS.originalTask,
    msg.labelRemixTask,
    '',
  );
  if (!originalTask.ok) return originalTask;

  const corePerformance = readBoundedString(
    msg,
    remixRaw.corePerformance,
    FIELD_LIMITS.corePerformance,
    msg.labelCorePerformance,
    '',
  );
  if (!corePerformance.ok) return corePerformance;

  const coreMoveCode = readBoundedString(
    msg,
    remixRaw.coreMoveCode,
    16,
    msg.labelCoreMove,
    '',
  );
  if (!coreMoveCode.ok) return coreMoveCode;

  const evidenceMoveCode = readBoundedString(
    msg,
    remixRaw.evidenceMoveCode,
    16,
    msg.labelEvidenceMove,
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
      error: field(msg, 'bookmarksTooMany', { limit: FIELD_LIMITS.maxBookmarks }),
    };
  }

  const bookmarks: BookmarkEntry[] = [];
  for (const item of rawBookmarks) {
    if (!isRecord(item)) {
      return { ok: false, error: msg.bookmarkNotObject };
    }
    const id = readBoundedString(msg, item.id, 80, msg.labelBookmarkId);
    if (!id.ok) return id;
    const kind = validateEnum(
      msg,
      item.kind ?? 'format',
      ['format', 'remix', 'ai-import'],
      msg.labelBookmarkKind,
    );
    if (!kind.ok) return kind;
    const title = readBoundedString(
      msg,
      item.title,
      FIELD_LIMITS.bookmarkTitle,
      msg.labelBookmarkTitle,
    );
    if (!title.ok) return title;
    const context = readBoundedString(
      msg,
      item.context,
      FIELD_LIMITS.bookmarkContext,
      msg.labelBookmarkContext,
      '',
    );
    if (!context.ok) return context;
    const text = readBoundedString(
      msg,
      item.text,
      FIELD_LIMITS.bookmarkText,
      msg.labelBookmarkText,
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
      locale: readBookmarkLocale(item.locale),
      contextLocale: readBookmarkLocale(item.contextLocale),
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

  const project: ExamIdeaProject = {
    format: PROJECT_FORMAT,
    schemaVersion: PROJECT_SCHEMA_VERSION,
    updatedAt,
    filters: {
      schoolForm: schoolForm.value,
      subject: subject.value,
      grade: f.grade,
      topic: topic.value,
      selectedCompetencyIds,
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
  };

  if (
    migration &&
    migration.droppedCompetencyLabels.length === 0 &&
    sourceVersion === PROJECT_SCHEMA_VERSION
  ) {
    migration = undefined;
  }

  return migration ? { ok: true, project, migration } : { ok: true, project };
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
