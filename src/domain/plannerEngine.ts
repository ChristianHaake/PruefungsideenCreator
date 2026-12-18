import type { SchoolFormId, SubjectId } from '../data/curriculaNds';
import type { ExamFormat } from '../data/formatsCatalog';
import type {
  AgileMethodId,
  AiRoleId,
  FormatCategoryId,
  K4Id,
  SocialFormFilterId,
  StudentAddress,
  TechLevelId,
  TimeFrameId,
} from '../data/remixAndGlossary';
import {
  deCatalog,
  fill,
  type Catalog,
} from '../data/catalog';
import { formatStudentTask } from '../data/formatsCatalog';

export interface PlannerFilters {
  schoolForm: SchoolFormId;
  subject: SubjectId;
  grade: number;
  topic: string;
  /** Stabile, sprachneutrale Kompetenz-IDs (Schema 2, #31). */
  selectedCompetencyIds: string[];
  selectedK4: K4Id[];
  timeFrame: TimeFrameId;
  socialForm: SocialFormFilterId;
  techLevel: TechLevelId;
  aiRole: AiRoleId;
  sliders: number[]; // length 10, values 0..4
  agileMethods: AgileMethodId[];
  categoryFilter: 'all' | FormatCategoryId;
  showAllFormats: boolean;
  studentAddress: StudentAddress;
}

export interface RemixDraftInput {
  originalTask: string;
  corePerformance: string;
  coreMoveCode: string; // e.g. 'D 01' or '' for automatic choice
  evidenceMoveCode: string; // e.g. 'E 01' or '' for automatic choice
}

export function createDefaultFilters(): PlannerFilters {
  return {
    schoolForm: 'obs',
    subject: 'de',
    grade: 8,
    topic: '',
    selectedCompetencyIds: [],
    selectedK4: [],
    timeFrame: '2',
    socialForm: 'x',
    techLevel: '1',
    aiRole: 'K02',
    sliders: deCatalog.sliderDimensions.map(() => 2),
    agileMethods: [],
    categoryFilter: 'all',
    showAllFormats: false,
    studentAddress: 'du',
  };
}

/**
 * Zaehlt die Filter, die vom Ausgangszustand abweichen.
 * Die Zahl dient als kurzer Status in der mobilen Filterleiste.
 */
export function countActiveFilters(filters: PlannerFilters): number {
  const defaults = createDefaultFilters();
  const active: boolean[] = [
    filters.schoolForm !== defaults.schoolForm,
    filters.subject !== defaults.subject,
    filters.grade !== defaults.grade,
    filters.topic.trim().length > 0,
    filters.selectedCompetencyIds.length > 0,
    filters.selectedK4.length > 0,
    filters.timeFrame !== defaults.timeFrame,
    filters.socialForm !== defaults.socialForm,
    filters.techLevel !== defaults.techLevel,
    filters.aiRole !== defaults.aiRole,
    filters.categoryFilter !== defaults.categoryFilter,
    filters.studentAddress !== defaults.studentAddress,
    filters.agileMethods.length > 0,
    filters.sliders.some((value, index) => value !== defaults.sliders[index]),
  ];
  return active.filter(Boolean).length;
}

/**
 * Zaehlt die tatsaechlich gesetzten Angaben fuer den Reiter-Status.
 * Sieben Felder sind immer gesetzt; weitere Angaben zaehlen nur, wenn sie
 * vom Ausgangszustand abweichen oder befuellt sind.
 */
export function countSetFilters(filters: PlannerFilters): number {
  const defaults = createDefaultFilters();
  const setFields = 7;
  const extras = [
    filters.topic.trim().length > 0,
    filters.selectedCompetencyIds.length > 0,
    filters.selectedK4.length > 0,
    filters.agileMethods.length > 0,
    filters.sliders.some((value, index) => value !== defaults.sliders[index]),
    filters.categoryFilter !== defaults.categoryFilter,
    filters.studentAddress !== defaults.studentAddress,
  ].filter(Boolean).length;
  return setFields + extras;
}

/**
 * Beschreibt die vier immer gesetzten Bedingungen in der Sprache des Katalogs.
 */
export function describeActiveConditions(
  filters: PlannerFilters,
  catalog: Catalog = deCatalog,
): string[] {
  const { texts } = catalog;
  const timeOption = catalog.timeOptions.find((entry) => entry.id === filters.timeFrame);
  const socialOption = catalog.socialOptions.find((entry) => entry.id === filters.socialForm);
  const techOption = catalog.techOptions.find((entry) => entry.id === filters.techLevel);
  const aiOption = catalog.aiRoleOptions.find((entry) => entry.id === filters.aiRole);

  return [
    `${texts.codec.labelTime}: ${timeOption?.label ?? ''}`,
    `${texts.codec.labelSocial}: ${socialOption?.label ?? ''}`,
    `${texts.codec.labelTech}: ${techOption?.label ?? ''}`,
    `${texts.codec.labelAiRole}: ${aiOption?.label ?? ''}`,
  ];
}

export function createDefaultRemixDraft(): RemixDraftInput {
  return {
    originalTask: '',
    corePerformance: '',
    coreMoveCode: '',
    evidenceMoveCode: '',
  };
}

export function aiRoleLevel(aiRole: AiRoleId): 0 | 1 | 2 {
  switch (aiRole) {
    case 'K01':
      return 0;
    case 'K02':
      return 1;
    case 'K03':
    case 'K04':
      return 2;
  }
}

export interface CouplingEvaluation {
  level: 'ok' | 'hint' | 'warn';
  evidenceSummary: string;
  message: string;
}

export function formatEvidenceSummary(
  format: ExamFormat,
  catalog: Catalog = deCatalog,
): string {
  const { evidenceLabels, texts } = catalog;
  if (format.evidenceCodes.length === 0) {
    return fill(texts.coupling.evidenceOnlyProduct, {
      label: evidenceLabels.E00,
    });
  }
  return format.evidenceCodes
    .map((code) => `${code[0]} ${code.slice(1)} ${evidenceLabels[code]}`)
    .join(', ');
}

export function evaluateCouplingCheck(
  format: ExamFormat,
  aiRole: AiRoleId,
  schoolForm: SchoolFormId,
  subject: SubjectId,
  catalog: Catalog = deCatalog,
): CouplingEvaluation {
  const ev = format.evidenceCodes;
  const has = (code: (typeof ev)[number]) => ev.includes(code);
  const evidenceSummary = formatEvidenceSummary(format, catalog);
  const legal = catalog.legal(schoolForm, subject);
  const { coupling } = catalog.texts;
  const supervisedInSitu =
    (format.legalCategory === 'sc' || format.legalCategory === 'hm') &&
    format.timeNeeded === 1;

  // Fix B-02: AI-mandatory formats cannot satisfy K01 ("Ohne KI")
  if (aiRole === 'K01' && format.aiLevelNeeded > 0) {
    return {
      level: 'warn',
      evidenceSummary,
      message: coupling.warnAiMandatory,
    };
  }

  let baseLevel: 'ok' | 'hint' | 'warn';
  let baseMsg: string;

  if (aiRole === 'K01') {
    if (supervisedInSitu || has('E01')) {
      baseLevel = 'ok';
      baseMsg = coupling.okSupervised;
    } else if (has('E02') && has('E04')) {
      baseLevel = 'hint';
      baseMsg = coupling.hintNoPresence;
    } else {
      baseLevel = 'warn';
      baseMsg = coupling.warnNoPresence;
    }
  } else if (has('E01') && has('E02')) {
    baseLevel = 'ok';
    baseMsg = coupling.okBoth;
  } else if (has('E01') || has('E02')) {
    baseLevel = 'ok';
    baseMsg = fill(coupling.okSingle, {
      evidence: has('E01')
        ? catalog.evidenceLabels.E01
        : catalog.evidenceLabels.E02,
    });
  } else if (has('E03') || has('E04')) {
    baseLevel = 'hint';
    baseMsg = coupling.hintContext;
  } else {
    baseLevel = 'warn';
    baseMsg = coupling.warnOpen;
  }

  // Fix R-02: School-form oral presentation requirement for 'hm' formats
  if (legal.requiresOralPresentationForReplacement && format.legalCategory === 'hm') {
    baseMsg += coupling.decreeOral;
    if (baseLevel === 'ok' && !has('E01')) {
      baseLevel = 'hint';
    }
  }

  return {
    level: baseLevel,
    evidenceSummary,
    message: baseMsg,
  };
}

export function getSubjectHintForFormat(
  format: ExamFormat,
  subjectId: SubjectId,
): string {
  const hints = format.subjectHints;
  if (hints[subjectId]) return hints[subjectId]!;
  const catalog = deCatalog;
  const sub = catalog.subjects[subjectId];
  const isForeignLang = ['en', 'fs2', 'la'].includes(subjectId);
  if (isForeignLang && hints.fs) return hints.fs;
  for (const group of sub.groups) {
    if (hints[group]) return hints[group]!;
  }
  return hints.all ?? '';
}

export interface ToolkitSection {
  heading: string;
  items: readonly string[];
}

export function buildEvaluationToolkit(
  format: ExamFormat,
  filters: PlannerFilters,
  catalog: Catalog = deCatalog,
): ToolkitSection[] {
  const sub = catalog.subjects[filters.subject];
  const { toolkit } = catalog.texts;
  const usesAi = format.aiLevelNeeded > 0 || aiRoleLevel(filters.aiRole) > 0;
  const sections: ToolkitSection[] = [
    {
      heading: toolkit.constantsHeading,
      items: catalog.remixConstants,
    },
    {
      heading: toolkit.generalHeading,
      items: toolkit.generalItems,
    },
    {
      heading: toolkit.productHeading,
      items: format.productCriteria,
    },
    {
      heading: toolkit.subjectHeading,
      items: [
        toolkit.subjectItems[0]!,
        toolkit.subjectItems[1]!,
        ...(filters.selectedCompetencyIds.length > 0
          ? [
              fill(toolkit.subjectItems[2]!, {
                labels: resolveCompetencyLabels(filters, catalog).join(', '),
              }),
            ]
          : []),
      ],
    },
  ];

  if (
    sub.groups.includes('spr') ||
    format.category === 'tx' ||
    format.category === 'au'
  ) {
    sections.push({
      heading: toolkit.languageHeading,
      items: toolkit.languageItems,
    });
  }

  const presItems: string[] = [];
  if (format.legalCategory === 'dp' || format.legalCategory === 'mu') {
    presItems.push(toolkit.presentationOral);
  }
  if (['fo', 'vi', 'pr'].includes(format.category)) {
    presItems.push(toolkit.presentationVisual);
  }
  presItems.push(toolkit.reflection);
  sections.push({
    heading: toolkit.presentationHeading,
    items: presItems,
  });

  sections.push({
    heading: toolkit.processHeading,
    items: [
      ...toolkit.processItems,
      ...(usesAi ? toolkit.processAiItems : []),
    ],
  });

  if (format.socialForms.includes('G') || (filters.sliders[9] ?? 2) >= 3) {
    sections.push({
      heading: toolkit.peerHeading,
      items: toolkit.peerItems,
    });
  }

  return sections;
}

/** Löst Kompetenz-IDs in die lokalisierten Labels der aktiven Sprache auf. */
export function resolveCompetencyLabels(
  filters: PlannerFilters,
  catalog: Catalog,
): string[] {
  return filters.selectedCompetencyIds
    .map((id) => catalog.competencyIndex.get(id)?.label)
    .filter((label): label is string => Boolean(label));
}

export interface ScoredFormat {
  format: ExamFormat;
  score: number;
  fitPercent: number;
  subjectFit: 0 | 1 | 2 | 3;
  isRecommended: boolean;
  reasons: string[];
  warnings: string[];
  coupling: CouplingEvaluation;
  subjectHint: string;
}

export function scoreFormats(
  filters: PlannerFilters,
  catalog: Catalog = deCatalog,
): ScoredFormat[] {
  const { texts } = catalog;
  const scoreTexts = texts.score;
  const sub = catalog.subjects[filters.subject];
  const { competencies } = catalog.competenciesForSelection(
    filters.schoolForm,
    filters.subject,
    filters.grade,
  );
  const competencyTagMap = new Map(
    competencies.map((item) => [item.id, item.tags]),
  );

  // Dynamic normalization ceiling so active filters don't saturate multiple cards at 100%
  const activeSliderCount = filters.sliders.filter((v) => v <= 1 || v >= 3).length;
  const maxPossibleScore =
    30 + // subjectFit 3 * 10
    3 + // AI affinity
    2 + // Coupling ok
    Math.min(9, filters.selectedK4.length * 3) +
    Math.min(12, filters.selectedCompetencyIds.length * 4) +
    activeSliderCount * 2.5;

  const scored = catalog.formats.map((format): ScoredFormat => {
    const subjectFit = Math.max(
      ...sub.groups.map((g) => format.subjectGroupFit[g]),
    ) as 0 | 1 | 2 | 3;
    let score = subjectFit * 10;
    const reasons: string[] = [];
    const warnings: string[] = [];

    if (subjectFit === 3) {
      reasons.push(fill(scoreTexts.fitHigh, { subject: sub.name }));
    } else if (subjectFit === 2) {
      reasons.push(fill(scoreTexts.fitMedium, { subject: sub.name }));
    } else if (subjectFit === 1) {
      warnings.push(fill(scoreTexts.fitLow, { subject: sub.name }));
    } else {
      warnings.push(fill(scoreTexts.fitNone, { subject: sub.name }));
    }

    if (filters.grade < format.minGrade) {
      score -= Math.min(18, (format.minGrade - filters.grade) * 5);
      warnings.push(fill(scoreTexts.minGrade, { grade: format.minGrade }));
    }

    const timeVal = Number(filters.timeFrame);
    if (format.timeNeeded > timeVal) {
      score -= 8 * (format.timeNeeded - timeVal);
      warnings.push(
        format.timeNeeded === 3 ? scoreTexts.timeProject : scoreTexts.timeHours,
      );
    } else if (format.timeNeeded < timeVal) {
      score -= 1;
    }

    const techVal = Number(filters.techLevel);
    if (format.techNeeded > techVal) {
      score -= 12;
      warnings.push(
        format.techNeeded === 2 ? scoreTexts.techLaptop : scoreTexts.techTablet,
      );
    }

    const currentAiLvl = aiRoleLevel(filters.aiRole);
    if (format.aiLevelNeeded > currentAiLvl) {
      score -= 16;
      warnings.push(
        format.aiLevelNeeded === 2 ? scoreTexts.aiActive : scoreTexts.aiSupport,
      );
    }

    if (format.aiAffinity.includes(filters.aiRole)) {
      const roleLabel =
        catalog.aiRoleOptions.find((opt) => opt.id === filters.aiRole)?.label ??
        filters.aiRole;
      score += 3;
      reasons.push(fill(scoreTexts.roleFit, { role: roleLabel }));
    }

    const coupling = evaluateCouplingCheck(
      format,
      filters.aiRole,
      filters.schoolForm,
      filters.subject,
      catalog,
    );
    if (coupling.level === 'warn') {
      score -= 6;
      warnings.push(scoreTexts.couplingSharpen);
    } else if (coupling.level === 'ok') {
      score += 2;
    }

    if (
      filters.socialForm !== 'x' &&
      !format.socialForms.includes(filters.socialForm)
    ) {
      score -= 5;
      warnings.push(
        format.socialForms === 'G' ? scoreTexts.socialGroup : scoreTexts.socialSingle,
      );
    }

    const matchedK4 = filters.selectedK4.filter((k) => format.k4.includes(k));
    if (matchedK4.length > 0) {
      score += matchedK4.length * 3;
      reasons.push(
        fill(scoreTexts.k4Promotes, {
          labels: matchedK4.map((k) => catalog.k4Labels[k]).join(', '),
        }),
      );
    }

    const matchedCompetencies = filters.selectedCompetencyIds.filter((id) => {
      const tags = competencyTagMap.get(id) ?? [];
      return tags.some((tag) => format.competencyTags.includes(tag));
    });

    if (matchedCompetencies.length > 0) {
      score += Math.min(12, matchedCompetencies.length * 4);
      const labels = matchedCompetencies
        .map((id) => competencies.find((c) => c.id === id)?.label ?? id)
        .join(', ');
      reasons.push(fill(scoreTexts.competenciesCover, { labels }));
    } else if (filters.selectedCompetencyIds.length > 0) {
      score -= 4;
      warnings.push(scoreTexts.competenciesEdge);
    }

    const L = filters.sliders;
    const matchedSliders: string[] = [];
    if ((L[0] ?? 2) >= 3 && format.timeNeeded >= 2) {
      score += 2;
      matchedSliders.push(scoreTexts.sliderLabels[0]!);
    }
    if ((L[0] ?? 2) <= 1 && format.timeNeeded === 1) {
      score += 2;
      matchedSliders.push(scoreTexts.sliderLabels[0]!);
    }
    if ((L[2] ?? 2) >= 3 && (format.aiLevelNeeded > 0 || format.techNeeded > 0)) {
      score += 2;
      matchedSliders.push(scoreTexts.sliderLabels[2]!);
    }
    if ((L[2] ?? 2) <= 1 && format.techNeeded === 0 && format.aiLevelNeeded === 0) {
      score += 3;
      matchedSliders.push(scoreTexts.sliderLabels[2]!);
    }
    if ((L[3] ?? 2) >= 3 && ['fo', 'au', 'vi'].includes(format.category)) {
      score += 3;
      matchedSliders.push(scoreTexts.sliderLabels[3]!);
    }
    if ((L[3] ?? 2) <= 1 && format.category === 'tx') {
      score += 3;
      matchedSliders.push(scoreTexts.sliderLabels[3]!);
    }
    if ((L[4] ?? 2) >= 3 && format.socialForms.includes('G')) {
      score += 3;
      matchedSliders.push(scoreTexts.sliderLabels[4]!);
    }
    if ((L[4] ?? 2) <= 1 && format.socialForms.includes('E')) {
      score += 2;
      matchedSliders.push(scoreTexts.sliderLabels[4]!);
    }
    if ((L[5] ?? 2) <= 1) {
      if (['sc', 'hm', 'mu'].includes(format.legalCategory)) {
        score += 3;
        matchedSliders.push(scoreTexts.sliderLabels[5]!);
      }
      if (format.timeNeeded === 3) score -= 4;
    }
    if ((L[5] ?? 2) >= 3 && format.timeNeeded >= 2) {
      score += 2;
      matchedSliders.push(scoreTexts.sliderLabels[6]!);
    }
    if (
      (L[6] ?? 2) >= 3 &&
      ['diy', 'fors', 'chal', 'samm', 'upc', 'alc'].includes(format.id)
    ) {
      score += 3;
      matchedSliders.push(scoreTexts.sliderLabels[7]!);
    }
    if ((L[7] ?? 2) <= 1 && format.techNeeded === 0) {
      score += 3;
      matchedSliders.push(scoreTexts.sliderLabels[8]!);
    }
    if ((L[7] ?? 2) >= 3 && format.techNeeded > 0) {
      score += 2;
      matchedSliders.push(scoreTexts.sliderLabels[8]!);
    }
    if (
      (L[8] ?? 2) >= 3 &&
      ['alc', 'port', 'blog', 'diy', 'chal'].includes(format.id)
    ) {
      score += 3;
      matchedSliders.push(scoreTexts.sliderLabels[9]!);
    }
    if (
      (L[9] ?? 2) >= 3 &&
      ['blog', 'port', 'wiki', 'diy', 'post', 'erkl', 'kis', 'deb'].includes(
        format.id,
      )
    ) {
      score += 2;
      matchedSliders.push(scoreTexts.sliderLabels[10]!);
    }
    if (matchedSliders.length > 0) {
      reasons.push(
        fill(scoreTexts.slidersFit, {
          labels: [...new Set(matchedSliders)].join(', '),
        }),
      );
    }

    const subjectHint = getSubjectHintForFormat(format, filters.subject);
    const fitPercent = Math.max(
      8,
      Math.min(100, Math.round((Math.max(0, score) / maxPossibleScore) * 100)),
    );

    return {
      format,
      score,
      fitPercent,
      subjectFit,
      isRecommended: subjectFit >= 2 && score >= 16,
      reasons,
      warnings,
      coupling,
      subjectHint,
    };
  });

  return scored
    .filter(
      (item) =>
        filters.categoryFilter === 'all' ||
        item.format.category === filters.categoryFilter,
    )
    .sort((a, b) => b.score - a.score);
}

export function buildContextLabel(
  filters: PlannerFilters,
  catalog: Catalog = deCatalog,
): string {
  const { texts } = catalog;
  const sf = catalog.schoolForms[filters.schoolForm].name;
  const sub = catalog.subjects[filters.subject].name;
  const cleanTopic = filters.topic.trim();
  return `${sf}, ${fill(texts.context.gradeShort, { n: filters.grade })}, ${sub}${
    cleanTopic ? fill(texts.context.topicSuffix, { topic: cleanTopic }) : ''
  }`;
}

export function describeActiveSliders(
  sliders: readonly number[],
  catalog: Catalog = deCatalog,
): string[] {
  const template = catalog.texts.summary.sliderPosition;
  return catalog.sliderDimensions
    .map((dim, index) => {
      const val = sliders[index] ?? 2;
      if (val <= 1) {
        return fill(template, { title: dim.title, pole: dim.leftPole, n: val });
      }
      if (val >= 3) {
        return fill(template, { title: dim.title, pole: dim.rightPole, n: val });
      }
      return '';
    })
    .filter(Boolean);
}

export function buildFormatSummaryText(
  scored: ScoredFormat,
  filters: PlannerFilters,
  catalog: Catalog = deCatalog,
): string {
  const { format, coupling, subjectHint } = scored;
  const { texts } = catalog;
  const summary = texts.summary;
  const context = buildContextLabel(filters, catalog);
  const task = formatStudentTask(format, filters.topic, filters.studentAddress, texts.context);
  const sliderNotes = describeActiveSliders(filters.sliders, catalog);
  const agileNotes = filters.agileMethods.map(
    (id) => `${catalog.agileMethods[id].label}: ${catalog.agileMethods[id].description}`,
  );
  const toolkit = buildEvaluationToolkit(format, filters, catalog);
  const legal = catalog.legal(filters.schoolForm, filters.subject);

  const timeOption = catalog.timeOptions.find((t) => t.id === filters.timeFrame);
  const socialOption = catalog.socialOptions.find((s) => s.id === filters.socialForm);
  const techOption = catalog.techOptions.find((t) => t.id === filters.techLevel);
  const aiOption = catalog.aiRoleOptions.find((k) => k.id === filters.aiRole);

  const lines: string[] = [
    `${format.title} (${catalog.formatCategories[format.category]})`,
    `${summary.frame}: ${context}`,
    `${summary.settings}: ${timeOption?.label ?? ''} · ${summary.socialFormLabel}: ${socialOption?.label ?? ''} · ${summary.techLabel}: ${techOption?.label ?? ''} · ${summary.aiSettingLabel}: ${aiOption?.label ?? ''}`,
    '',
    format.shortDescription,
    '',
    fill(summary.taskLabel, {
      address:
        filters.studentAddress === 'sie' ? summary.addressFormal : summary.addressInformal,
    }),
    task,
    '',
    fill(summary.variantsLabel, { variants: format.variants }),
  ];

  if (sliderNotes.length > 0) {
    lines.push(fill(summary.slidersLabel, { notes: sliderNotes.join('; ') }));
  }
  if (agileNotes.length > 0 && format.timeNeeded >= 2) {
    lines.push(summary.agileLabel, ...agileNotes.map((n) => `- ${n}`));
  }

  lines.push(
    '',
    summary.flowLabel,
    ...format.steps.map((step, i) => `${i + 1}. ${step}`),
    '',
    fill(summary.exampleLabel, { example: format.example }),
  );

  if (subjectHint) {
    lines.push(
      fill(summary.subjectUseLabel, {
        subject: catalog.subjects[filters.subject].name,
        hint: subjectHint,
      }),
    );
  }
  lines.push(fill(summary.toolsLabel, { tools: format.tools.join(', ') }));
  if (format.didacticWarning) {
    lines.push(fill(summary.hintLabel, { warning: format.didacticWarning }));
  }

  lines.push(
    '',
    fill(summary.couplingLabel, {
      evidence: coupling.evidenceSummary,
      message: coupling.message,
    }),
    '',
    summary.toolkitLabel,
    ...toolkit.map((sec) => `- ${sec.heading}: ${sec.items.join('; ')}`),
    '',
    fill(summary.legalLabel, {
      schoolForm: catalog.schoolForms[filters.schoolForm].name,
      description: catalog.legalCategoryDescriptions[format.legalCategory],
      badge: legal.badge,
    }),
  );

  return lines.join('\n');
}

export type Susceptibility = 'hoch' | 'mittel' | 'gering';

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

