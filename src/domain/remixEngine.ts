import { deCatalog, fill, type Catalog } from '../data/catalog';
import {
  buildContextLabel,
  scoreFormats,
  type PlannerFilters,
  type RemixDraftInput,
} from './plannerEngine';

/**
 * Aufgaben-Remix 5x4: Heuristik, Kopplungspruefung und Zusammenfassung.
 * scoreFormats und buildContextLabel bleiben bewusst im plannerEngine, damit
 * die Importrichtung eindeutig bleibt (remixEngine -> plannerEngine).
 */

type Susceptibility = 'hoch' | 'mittel' | 'gering';

export interface LocalRemixOutput {
  title: string;
  /** Code-Wert zur Weiterverarbeitung; Anzeige ueber susceptibilityLabel. */
  susceptibility: Susceptibility;
  susceptibilityLabel: string;
  susceptibilityReason: string;
  corePerformance: string;
  settingMove: { code: string; name: string; description: string };
  coreMove: { code: string; name: string; description: string };
  evidenceMove: { code: string; name: string; description: string };
  couplingPassed: boolean;
  couplingNote: string;
  remixedStudentTask: string;
  recommendedFormats: readonly string[];
  summaryText: string;
}

function matchesAnyKeyword(lower: string, keywords: readonly string[]): boolean {
  return keywords.some((keyword) => lower.includes(keyword));
}

export function buildLocalRemix(
  input: RemixDraftInput,
  filters: PlannerFilters,
  catalog: Catalog = deCatalog,
): LocalRemixOutput {
  const { texts } = catalog;
  const remixTexts = texts.remix;
  const rawTask = input.originalTask.trim();
  const lower = rawTask.toLowerCase();

  // Heuristic stress-test analysis for unguarded take-home text tasks
  const hasOralOrLive = matchesAnyKeyword(lower, remixTexts.stressKeywordsOral);
  const hasProcessOrLocal = matchesAnyKeyword(
    lower,
    remixTexts.stressKeywordsProcess,
  );

  let susceptibility: Susceptibility;
  let susceptibilityLabel: string;
  let susceptibilityReason: string;
  if (!hasOralOrLive && !hasProcessOrLocal) {
    susceptibility = 'hoch';
    susceptibilityLabel = remixTexts.susceptibilityHigh;
    susceptibilityReason = remixTexts.stressReasonHigh;
  } else if (hasOralOrLive && hasProcessOrLocal) {
    susceptibility = 'gering';
    susceptibilityLabel = remixTexts.susceptibilityLow;
    susceptibilityReason = remixTexts.stressReasonLow;
  } else {
    susceptibility = 'mittel';
    susceptibilityLabel = remixTexts.susceptibilityMedium;
    susceptibilityReason = remixTexts.stressReasonMedium;
  }

  const settingOption =
    catalog.aiRoleOptions.find((opt) => opt.id === filters.aiRole) ??
    catalog.aiRoleOptions[1]!;
  const settingMove = {
    code: settingOption.code,
    name: settingOption.label,
    description: settingOption.description,
  };

  const allCoreMoves = catalog.remixDimensions
    .filter((d) => ['Z', 'D', 'S'].includes(d.key))
    .flatMap((d) => d.moves);
  const defaultCoreCode =
    filters.aiRole === 'K01'
      ? 'S 01'
      : filters.aiRole === 'K04'
        ? 'D 01'
        : 'D 02';
  const coreMove =
    allCoreMoves.find((m) => m.code === input.coreMoveCode) ??
    allCoreMoves.find((m) => m.code === defaultCoreCode) ??
    allCoreMoves[0]!;

  const allEvidenceMoves =
    catalog.remixDimensions.find((d) => d.key === 'E')?.moves ?? [];
  const defaultEvCode =
    filters.aiRole === 'K01'
      ? 'E 01'
      : filters.aiRole === 'K03' || filters.aiRole === 'K04'
        ? 'E 02'
        : 'E 01';
  const evidenceMove =
    allEvidenceMoves.find((m) => m.code === input.evidenceMoveCode) ??
    allEvidenceMoves.find((m) => m.code === defaultEvCode) ??
    allEvidenceMoves[0]!;

  const legal = catalog.legal(filters.schoolForm, filters.subject);
  const needsOral =
    legal.requiresOralPresentationForReplacement &&
    evidenceMove.code !== 'E 01';
  const couplingPassed =
    !(
      filters.aiRole === 'K01' &&
      coreMove.code !== 'S 01' &&
      evidenceMove.code !== 'E 01'
    ) && !needsOral;

  let couplingNote: string;
  if (
    filters.aiRole === 'K01' &&
    coreMove.code !== 'S 01' &&
    evidenceMove.code !== 'E 01'
  ) {
    couplingNote = remixTexts.couplingNoteForbidden;
  } else if (needsOral) {
    couplingNote = fill(remixTexts.couplingNoteOral, {
      schoolForm: catalog.schoolForms[filters.schoolForm].name,
    });
  } else {
    couplingNote = fill(remixTexts.couplingNoteOk, {
      settingCode: settingMove.code,
      settingName: settingMove.name,
      evidenceCode: evidenceMove.code,
      evidenceName: evidenceMove.name,
    });
  }

  const corePerformance =
    input.corePerformance.trim() ||
    fill(remixTexts.defaultCorePerformance, {
      subject:
        filters.topic.trim() || catalog.subjects[filters.subject].name,
    });

  const topFormats = scoreFormats(filters, catalog)
    .slice(0, 3)
    .map((s) => s.format.title);

  const taskTemplateVars = {
    originalTask: rawTask,
    coreMoveCode: coreMove.code,
    settingCode: settingMove.code,
    evidenceMoveCode: evidenceMove.code,
    corePerformance,
    settingName: settingMove.name,
    settingDescription: settingMove.description,
    coreMoveName: coreMove.name,
    coreMoveDescription: coreMove.description,
    evidenceMoveName: evidenceMove.name,
    evidenceMoveDescription: evidenceMove.description,
  };
  const isSie = filters.studentAddress === 'sie';
  const remixedStudentTask = fill(
    isSie ? remixTexts.taskFormal : remixTexts.taskInformal,
    taskTemplateVars,
  );

  const title = fill(remixTexts.titlePrefix, {
    task: `${rawTask.slice(0, 52)}${rawTask.length > 52 ? ' …' : ''}`,
  });

  const summaryText = [
    title,
    `${texts.summary.frame}: ${buildContextLabel(filters, catalog)}`,
    '',
    fill(remixTexts.summaryStress, {
      value: susceptibilityLabel,
      reason: susceptibilityReason,
    }),
    fill(remixTexts.summaryCore, { core: corePerformance }),
    remixTexts.summaryMovesHeading,
    fill(remixTexts.summarySettingMove, {
      code: settingMove.code,
      name: settingMove.name,
      description: settingMove.description,
    }),
    fill(remixTexts.summaryCoreMoveHeading, {
      code: coreMove.code,
      name: coreMove.name,
      description: coreMove.description,
    }),
    fill(remixTexts.summaryEvidenceMoveHeading, {
      code: evidenceMove.code,
      name: evidenceMove.name,
      description: evidenceMove.description,
    }),
    fill(remixTexts.summaryCouplingMove, {
      result: couplingPassed
        ? remixTexts.couplingPassedLabel
        : remixTexts.couplingSharpenLabel,
      note: couplingNote,
    }),
    '',
    remixTexts.summaryRebuiltHeading,
    remixedStudentTask,
    '',
    fill(remixTexts.summaryFormats, { formats: topFormats.join(' · ') }),
  ].join('\n');

  return {
    title,
    susceptibility,
    susceptibilityLabel,
    susceptibilityReason,
    corePerformance,
    settingMove,
    coreMove,
    evidenceMove,
    couplingPassed,
    couplingNote,
    remixedStudentTask,
    recommendedFormats: topFormats,
    summaryText,
  };
}

/** Anzeige-Label der KI-Anfaelligkeit in der aktiven Sprache. */
export function susceptibilityLabel(
  value: Susceptibility,
  catalog: Catalog = deCatalog,
): string {
  const { remix } = catalog.texts;
  return value === 'hoch'
    ? remix.susceptibilityHigh
    : value === 'mittel'
      ? remix.susceptibilityMedium
      : remix.susceptibilityLow;
}
