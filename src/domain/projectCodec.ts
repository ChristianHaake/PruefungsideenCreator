import { DE_TEXTS } from '../data/catalogTexts.de';
import { createDefaultFilters, createDefaultRemixDraft } from './plannerEngine';
import {
  PROJECT_FORMAT,
  PROJECT_SCHEMA_VERSION,
  validateProjectData,
  type ExamIdeaProject,
  type Msg,
  type ValidationResult,
} from './projectValidate';

// Oeffentliche Flaeche des Projekt-Codecs: Serialisierung/Dateiname/Parsing.
// Validierung, Typen und v1-Migration leben in projectValidate.ts und werden
// hier fuer Bestandsimporte weiter exportiert.
export { FIELD_LIMITS, migrateCompetencyLabels, PROJECT_FORMAT, PROJECT_SCHEMA_VERSION, validateProjectData } from './projectValidate';
export type { BookmarkEntry, ExamIdeaProject } from './projectValidate';

export const MAX_IMPORT_BYTES = 2 * 1024 * 1024; // 2 MB

const PROJECT_FILE_EXTENSION = '.pruefungsideen' as const;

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
    f.sliders.some((v) => v !== 2) ||
    f.timeFrame !== defaults.timeFrame ||
    f.socialForm !== defaults.socialForm ||
    f.techLevel !== defaults.techLevel ||
    f.aiRole !== defaults.aiRole ||
    f.categoryFilter !== defaults.categoryFilter ||
    f.showAllFormats !== defaults.showAllFormats ||
    f.studentAddress !== defaults.studentAddress;

  // Jede gesetzte Angabe zaehlt: fehlt eine, ueberschreibt ein Import oder ein
  // Beispielprojekt die Planung ohne Rueckfrage.
  const hasRemix =
    project.remix.originalTask.trim().length > 0 ||
    project.remix.corePerformance.trim().length > 0 ||
    project.remix.coreMoveCode.trim().length > 0 ||
    project.remix.evidenceMoveCode.trim().length > 0;

  return hasFiltersChanged || hasRemix || project.bookmarks.length > 0;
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
    .slice(0, 48)
    .replace(/-+$/, '');

  const stem = sanitized || 'pruefungsidee';
  return `${stem}${PROJECT_FILE_EXTENSION}`;
}
