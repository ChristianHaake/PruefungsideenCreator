import type { CreatorLocale } from '../creator/creator-copy';
import type { SkillEntry } from '../content/skills';
import { SKILLS, loadSkills } from '../content/skills';
import {
  COMPETENCY_TAG_LABELS,
  SCHOOL_FORMS,
  SUBJECTS,
  competencyId,
  resolveCompetencyStage,
  type CompetencyRef,
  type CompetencyStage,
  type CompetencyTagId,
  type LegalGuidance,
  type SchoolFormDef,
  type SchoolFormId,
  type SubjectDef,
  type SubjectGroupId,
  type SubjectId,
} from './curriculaNds';
import { EXAM_FORMATS, type ExamFormat } from './formatsCatalog';
import { EXAMPLE_PROJECTS, type ExampleProject } from './exampleProjects';
import {
  AGILE_METHODS,
  AI_ROLE_OPTIONS,
  EVIDENCE_LABELS,
  FORMAT_CATEGORIES,
  GLOSSARY,
  K4_LABELS,
  LEGAL_CATEGORY_DESCRIPTIONS,
  PDCA_STEPS,
  REMIX_CONSTANTS,
  REMIX_DIMENSIONS,
  SLIDER_DIMENSIONS,
  SOCIAL_OPTIONS,
  TECH_OPTIONS,
  TIME_OPTIONS,
  type AgileMethodId,
  type AiRoleId,
  type EvidenceCode,
  type FormatCategoryId,
  type GlossaryEntry,
  type K4Id,
  type LegalCategoryId,
  type RemixDimension,
  type SocialFormFilterId,
  type TechLevelId,
  type TimeFrameId,
} from './remixAndGlossary';
import type { CatalogTexts } from './catalogTexts';
import { fill } from './catalogTexts';
import { DE_TEXTS } from './catalogTexts.de';
import type {
  CurriculaOverlay,
  ExamplesOverlay,
  FormatsOverlay,
  LocaleOverlayModule,
  RemixOverlay,
} from './locales/overlayTypes';

export { fill };

/** Aufgeloeste Fachsicht des Katalogs (Struktur aus dem de-Kanon, Texte lokalisiert). */
export interface CatalogSubject {
  id: SubjectId;
  name: string;
  groups: readonly SubjectGroupId[];
  minGradeByForm?: Partial<Record<SchoolFormId, number>>;
  stages: {
    sek1: StageView;
    gs?: StageView;
    go?: StageView;
  };
}

export interface StageView {
  competencies: readonly CompetencyRef[];
  source: string;
}

/**
 * Aufgeloeste Katalogsicht einer Sprache (#31, #32-#36).
 * Deutsche Module bleiben Struktur- und Codequelle; die Overlays liefern
 * die Fachtexte der jeweiligen Locale.
 */
export interface Catalog {
  locale: CreatorLocale;
  /** Domänen-Textbausteine der aktiven Sprache. */
  texts: CatalogTexts;
  /** Alle 33 Formate; Struktur aus dem Kanon, Fachtexte lokalisiert. */
  formats: readonly ExamFormat[];
  formatById: ReadonlyMap<string, ExamFormat>;
  schoolForms: Record<SchoolFormId, SchoolFormDef>;
  subjects: Record<SubjectId, CatalogSubject>;
  competencyTags: Record<CompetencyTagId, string>;
  k4Labels: Record<K4Id, string>;
  formatCategories: Record<FormatCategoryId, string>;
  timeOptions: readonly { id: TimeFrameId; label: string }[];
  socialOptions: readonly { id: SocialFormFilterId; label: string }[];
  techOptions: readonly { id: TechLevelId; label: string }[];
  aiRoleOptions: readonly {
    id: AiRoleId;
    code: string;
    label: string;
    description: string;
  }[];
  evidenceLabels: Record<'E00' | EvidenceCode, string>;
  remixConstants: readonly string[];
  remixDimensions: readonly RemixDimension[];
  sliderDimensions: readonly {
    title: string;
    leftPole: string;
    rightPole: string;
  }[];
  agileMethods: Record<AgileMethodId, { label: string; description: string }>;
  legalCategoryDescriptions: Record<LegalCategoryId, string>;
  pdcaSteps: readonly { phase: string; text: string }[];
  glossary: readonly GlossaryEntry[];
  examples: readonly ExampleProject[];
  skills: readonly SkillEntry[];
  /** Erlasshinweis fuer Schulform und Fach in der aktiven Sprache. */
  legal(schoolFormId: SchoolFormId, subjectId: SubjectId): LegalGuidance;
  /** Kompetenz-Auswahl fuer Schulform, Fach und Jahrgang (lokalisierte Labels). */
  competenciesForSelection(
    schoolFormId: SchoolFormId,
    subjectId: SubjectId,
    grade: number,
  ): { competencies: readonly CompetencyRef[]; source: string };
  /** Stufe, die die Auswahl fuer Schulform und Jahrgang nutzt. */
  competencyStage(
    schoolFormId: SchoolFormId,
    subjectId: SubjectId,
    grade: number,
  ): CompetencyStage;
  /** Kompetenz-Lookup per stabiler ID inklusive Fach. */
  competencyIndex: ReadonlyMap<string, CompetencyRef & { subjectId: SubjectId }>;
}

export type {
  LegalGuidance,
  SchoolFormDef,
  SubjectDef,
  CompetencyRef,
  CompetencyStage,
  GlossaryEntry,
  RemixDimension,
};

// ---------------------------------------------------------------------------
// Text-Merge
// ---------------------------------------------------------------------------

function mergeTexts<T>(base: T, overlay: unknown): T {
  if (
    overlay === null ||
    overlay === undefined ||
    typeof overlay !== 'object' ||
    Array.isArray(overlay) ||
    typeof base !== 'object' ||
    base === null ||
    Array.isArray(base)
  ) {
    return overlay === undefined ? base : (overlay as T);
  }
  const result: Record<string, unknown> = {
    ...(base as Record<string, unknown>),
  };
  for (const [key, value] of Object.entries(
    overlay as Record<string, unknown>,
  )) {
    if (value === undefined) continue;
    result[key] = mergeTexts((base as Record<string, unknown>)[key], value);
  }
  return result as T;
}

// ---------------------------------------------------------------------------
// Overlays anwenden
// ---------------------------------------------------------------------------

function applyFormatsOverlay(
  overlay: FormatsOverlay,
): ExamFormat[] {
  return EXAM_FORMATS.map((format) => {
    const entry = overlay[format.id];
    if (!entry) return format;
    const next: ExamFormat = {
      ...format,
      title: entry.title ?? format.title,
      shortDescription: entry.shortDescription ?? format.shortDescription,
      mediaCompetence: entry.mediaCompetence ?? format.mediaCompetence,
      taskDu: entry.taskDu ?? format.taskDu,
      taskSie: entry.taskSie ?? format.taskSie,
      variants: entry.variants ?? format.variants,
      steps: entry.steps ?? format.steps,
      example: entry.example ?? format.example,
      subjectHints:
        entry.subjectHints !== undefined && Object.keys(entry.subjectHints).length > 0
          ? { ...format.subjectHints, ...entry.subjectHints }
          : format.subjectHints,
      tools: entry.tools ?? format.tools,
      productCriteria: entry.productCriteria ?? format.productCriteria,
    };
    if (entry.sisterAppNote !== undefined && format.sisterApp) {
      next.sisterApp = { ...format.sisterApp, note: entry.sisterAppNote };
    }
    if (entry.didacticWarning !== undefined) {
      next.didacticWarning = entry.didacticWarning;
    }
    if (entry.fbgCustomCriteria !== undefined) {
      next.fbgCustomCriteria = entry.fbgCustomCriteria;
    }
    return next;
  });
}

function localizeStage(
  subjectId: SubjectId,
  stage: CompetencyStage,
  stageInfo: { competencies: readonly { label: string; tags: readonly CompetencyTagId[] }[]; source: string },
  overlay?: {
    competencies?: Partial<Record<string, string>>;
    sources?: Partial<Record<CompetencyStage, string>>;
  },
): StageView {
  return {
    competencies: stageInfo.competencies.map((item, index) => {
      const id = competencyId(subjectId, stage, index);
      return {
        ...item,
        id,
        stage,
        index,
        label: overlay?.competencies?.[id] ?? item.label,
      };
    }),
    source: overlay?.sources?.[stage] ?? stageInfo.source,
  };
}

function buildSubjects(overlay: CurriculaOverlay): Record<SubjectId, CatalogSubject> {
  const subjects = {} as Record<SubjectId, CatalogSubject>;
  for (const [subjectId, def] of Object.entries(SUBJECTS) as [
    SubjectId,
    SubjectDef,
  ][]) {
    const subjectOverlay = overlay.subjects?.[subjectId];
    subjects[subjectId] = {
      id: subjectId,
      name: subjectOverlay?.name ?? def.name,
      groups: def.groups,
      minGradeByForm: def.minGradeByForm,
      stages: {
        sek1: localizeStage(subjectId, 'sek1', def.sek1, subjectOverlay),
        gs: def.gs
          ? localizeStage(subjectId, 'gs', def.gs, subjectOverlay)
          : undefined,
        go: def.go
          ? localizeStage(subjectId, 'go', def.go, subjectOverlay)
          : undefined,
      },
    };
  }
  return subjects;
}

function applyRemixOverlay(overlay: RemixOverlay) {
  const remixDimensions: RemixDimension[] = REMIX_DIMENSIONS.map((dim) => {
    const dimOverlay = overlay.remixDimensions?.[dim.key];
    return {
      key: dim.key,
      title: dimOverlay?.title ?? dim.title,
      moves: dim.moves.map((move) => ({
        code: move.code,
        name: dimOverlay?.moves?.[move.code]?.name ?? move.name,
        description:
          dimOverlay?.moves?.[move.code]?.description ?? move.description,
      })),
    };
  });

  const sliderDimensions = SLIDER_DIMENSIONS.map((dim, index) => {
    const dimOverlay = overlay.sliderDimensions?.[index];
    return {
      title: dimOverlay?.title ?? dim.title,
      leftPole: dimOverlay?.leftPole ?? dim.leftPole,
      rightPole: dimOverlay?.rightPole ?? dim.rightPole,
    };
  });

  const agileMethods = {} as Record<
    AgileMethodId,
    { label: string; description: string }
  >;
  for (const [id, meta] of Object.entries(AGILE_METHODS) as [
    AgileMethodId,
    { label: string; description: string },
  ][]) {
    const o = overlay.agileMethods?.[id];
    agileMethods[id] = {
      label: o?.label ?? meta.label,
      description: o?.description ?? meta.description,
    };
  }

  const aiRoleOptions = AI_ROLE_OPTIONS.map((role) => {
    const o = overlay.aiRoles?.[role.id];
    return {
      ...role,
      label: o?.label ?? role.label,
      description: o?.description ?? role.description,
    };
  });

  const glossary: GlossaryEntry[] = GLOSSARY.map((entry) => {
    const o = overlay.glossary?.[entry.id];
    return {
      id: entry.id,
      term: o?.term ?? entry.term,
      aliases: o?.aliases ?? entry.aliases,
      definition: o?.definition ?? entry.definition,
    };
  });

  return {
    k4Labels: { ...K4_LABELS, ...(overlay.k4Labels ?? {}) },
    formatCategories: { ...FORMAT_CATEGORIES, ...(overlay.formatCategories ?? {}) },
    timeOptions: TIME_OPTIONS.map((o) => ({
      id: o.id,
      label: overlay.timeOptions?.[o.id] ?? o.label,
    })),
    socialOptions: SOCIAL_OPTIONS.map((o) => ({
      id: o.id,
      label: overlay.socialOptions?.[o.id] ?? o.label,
    })),
    techOptions: TECH_OPTIONS.map((o) => ({
      id: o.id,
      label: overlay.techOptions?.[o.id] ?? o.label,
    })),
    aiRoleOptions,
    evidenceLabels: { ...EVIDENCE_LABELS, ...(overlay.evidenceLabels ?? {}) },
    remixConstants: overlay.remixConstants ?? REMIX_CONSTANTS,
    remixDimensions,
    sliderDimensions,
    agileMethods,
    legalCategoryDescriptions: {
      ...LEGAL_CATEGORY_DESCRIPTIONS,
      ...(overlay.legalCategoryDescriptions ?? {}),
    },
    pdcaSteps: overlay.pdcaSteps ?? PDCA_STEPS,
    glossary,
  };
}

function applyExamplesOverlay(overlay: ExamplesOverlay): ExampleProject[] {
  return EXAMPLE_PROJECTS.map((example) => {
    const entry = overlay[example.id];
    if (!entry) return example;
    return {
      ...example,
      label: entry.label ?? example.label,
      description: entry.description ?? example.description,
      project: {
        ...example.project,
        filters: {
          ...example.project.filters,
          topic: entry.topic ?? example.project.filters.topic,
        },
      },
    };
  });
}

// ---------------------------------------------------------------------------
// Erlasshinweis je Schulform (Texte aus dem Katalog, Logik schulformspezifisch)
// ---------------------------------------------------------------------------

export function buildLegalGuidance(
  texts: CatalogTexts,
  schoolFormId: SchoolFormId,
  subjectId: SubjectId,
  subjectName: string,
): LegalGuidance {
  const legal = texts.legal;
  const generalNote = legal.generalNote;

  if (schoolFormId === 'allgemein') {
    return {
      badge: fill(legal.allgemein.badge, { subject: subjectName }),
      summary: legal.allgemein.summary,
      details: legal.allgemein.details,
      generalNote,
      requiresOralPresentationForReplacement: false,
    };
  }

  if (schoolFormId === 'hs' || schoolFormId === 'rs' || schoolFormId === 'obs') {
    const coreHalf: readonly SubjectId[] = [
      'de', 'ma', 'en', 'fs2', 'bio', 'ch', 'ph', 'nw',
      'ek', 'gesch', 'pol', 'gl',
    ];
    let badge: string;
    if (subjectId === 'sp') {
      badge = legal.hsrs.badgeSport;
    } else if (['mu', 'ku', 'inf'].includes(subjectId)) {
      badge = fill(legal.hsrs.badgeCreative, { subject: subjectName });
    } else if (coreHalf.includes(subjectId)) {
      badge = fill(legal.hsrs.badgeCoreHalf, { subject: subjectName });
    } else {
      badge = fill(legal.hsrs.badgeOtherHalf, { subject: subjectName });
    }

    let details = legal.hsrs.details;
    if (subjectId === 'en' || subjectId === 'fs2') {
      details += legal.hsrs.detailsForeignLanguage;
    } else if (subjectId === 'de') {
      details += legal.hsrs.detailsGerman;
    }

    return {
      badge,
      summary: legal.hsrs.summary,
      details,
      generalNote,
      requiresOralPresentationForReplacement: false,
    };
  }

  if (schoolFormId === 'gym') {
    const badge =
      subjectId === 'sp'
        ? legal.gym.badgeSport
        : fill(legal.gym.badgeDefault, { subject: subjectName });
    let details = legal.gym.details;
    if (subjectId === 'en' || subjectId === 'fs2') {
      details += legal.gym.detailsForeignLanguage;
    }
    return {
      badge,
      summary: legal.gym.summary,
      details,
      generalNote,
      requiresOralPresentationForReplacement: true,
    };
  }

  if (schoolFormId === 'igs') {
    const badge =
      subjectId === 'sp'
        ? legal.igs.badgeSport
        : ['mu', 'ku', 'inf'].includes(subjectId)
          ? fill(legal.igs.badgeCreative, { subject: subjectName })
          : fill(legal.igs.badgeDefault, { subject: subjectName });
    let details = legal.igs.details;
    if (subjectId === 'en' || subjectId === 'fs2') {
      details += legal.igs.detailsForeignLanguage;
    }
    return {
      badge,
      summary: legal.igs.summary,
      details,
      generalNote,
      requiresOralPresentationForReplacement: true,
    };
  }

  if (schoolFormId === 'kgs') {
    const noWritten = subjectId === 'sp' || subjectId === 'ds';
    const badge = noWritten
      ? fill(legal.kgs.badgeNoWritten, { subject: subjectName })
      : fill(legal.kgs.badgeDefault, { subject: subjectName });
    let details = legal.kgs.details;
    if (subjectId === 'ku') {
      details += legal.kgs.detailsArt;
    }
    if (subjectId === 'en' || subjectId === 'fs2') {
      details += legal.kgs.detailsForeignLanguage;
    }
    return {
      badge,
      summary: legal.kgs.summary,
      details,
      generalNote,
      requiresOralPresentationForReplacement: true,
    };
  }

  if (schoolFormId === 'gs') {
    const branch = subjectId === 'de' ? legal.gsGerman : legal.gsOther;
    return {
      badge: branch.badge,
      summary: branch.summary,
      details: branch.details,
      generalNote,
      requiresOralPresentationForReplacement: false,
    };
  }

  if (schoolFormId === 'go') {
    return {
      badge: legal.go.badge,
      summary: legal.go.summary,
      details: legal.go.details,
      generalNote,
      requiresOralPresentationForReplacement: false,
    };
  }

  // Foerderschule Lernen (fl)
  return {
    badge: legal.fl.badge,
    summary: legal.fl.summary,
    details: legal.fl.details,
    generalNote,
    requiresOralPresentationForReplacement: false,
  };
}

// ---------------------------------------------------------------------------
// Katalog zusammensetzen
// ---------------------------------------------------------------------------

function buildCatalog(
  locale: CreatorLocale,
  texts: CatalogTexts,
  formats: readonly ExamFormat[],
  curriculaOverlay: CurriculaOverlay,
  subjects: Record<SubjectId, CatalogSubject>,
  competencyTags: Record<CompetencyTagId, string>,
  remix: ReturnType<typeof applyRemixOverlay>,
  examples: readonly ExampleProject[],
  skills: readonly SkillEntry[],
): Catalog {
  const formatById = new Map(formats.map((f) => [f.id, f]));

  const schoolForms = {} as Record<SchoolFormId, SchoolFormDef>;
  for (const [id, def] of Object.entries(SCHOOL_FORMS) as [
    SchoolFormId,
    SchoolFormDef,
  ][]) {
    schoolForms[id] = {
      ...def,
      name: curriculaOverlay.schoolForms?.[id] ?? def.name,
    };
  }

  const competencyIndex = new Map<
    string,
    CompetencyRef & { subjectId: SubjectId }
  >();
  for (const [subjectId, subject] of Object.entries(subjects) as [
    SubjectId,
    CatalogSubject,
  ][]) {
    for (const stage of [subject.stages.sek1, subject.stages.gs, subject.stages.go]) {
      if (!stage) continue;
      for (const ref of stage.competencies) {
        competencyIndex.set(ref.id, { ...ref, subjectId });
      }
    }
  }

  const legal = (schoolFormId: SchoolFormId, subjectId: SubjectId) =>
    buildLegalGuidance(texts, schoolFormId, subjectId, subjects[subjectId].name);

  const competenciesForSelection = (
    schoolFormId: SchoolFormId,
    subjectId: SubjectId,
    grade: number,
  ) => {
    const stage = resolveCompetencyStage(schoolFormId, subjectId, grade);
    const stageView = subjects[subjectId].stages[stage] ?? subjects[subjectId].stages.sek1;
    return { competencies: stageView.competencies, source: stageView.source };
  };

  return {
    locale,
    texts,
    formats,
    formatById,
    schoolForms,
    subjects,
    competencyTags,
    k4Labels: remix.k4Labels,
    formatCategories: remix.formatCategories,
    timeOptions: remix.timeOptions,
    socialOptions: remix.socialOptions,
    techOptions: remix.techOptions,
    aiRoleOptions: remix.aiRoleOptions,
    evidenceLabels: remix.evidenceLabels,
    remixConstants: remix.remixConstants,
    remixDimensions: remix.remixDimensions,
    sliderDimensions: remix.sliderDimensions,
    agileMethods: remix.agileMethods,
    legalCategoryDescriptions: remix.legalCategoryDescriptions,
    pdcaSteps: remix.pdcaSteps,
    glossary: remix.glossary,
    examples,
    skills,
    legal,
    competenciesForSelection,
    competencyStage: (schoolFormId, subjectId, grade) =>
      resolveCompetencyStage(schoolFormId, subjectId, grade),
    competencyIndex,
  };
}

/** Deutscher Kanon-Katalog; synchron verfuegbar (Fallback, Migration, Tests). */
export const deCatalog: Catalog = buildCatalog(
  'de',
  DE_TEXTS,
  EXAM_FORMATS,
  {},
  buildSubjects({}),
  { ...COMPETENCY_TAG_LABELS },
  applyRemixOverlay({}),
  EXAMPLE_PROJECTS,
  SKILLS,
);

// Dynamische Overlay-Loader: jede Locale landet in eigenen Chunks (#22).
const OVERLAY_LOADERS: Record<
  Exclude<CreatorLocale, 'de'>,
  () => Promise<LocaleOverlayModule>
> = {
  en: async () => ({
    formats: (await import('./locales/en/formats.ts')).formatsOverlay,
    curricula: (await import('./locales/en/curricula.ts')).curriculaOverlay,
    remix: (await import('./locales/en/remix.ts')).remixOverlay,
    examples: (await import('./locales/en/examples.ts')).examplesOverlay,
    texts: (await import('./locales/en/texts.ts')).textsOverlay,
  }),
  fr: async () => ({
    formats: (await import('./locales/fr/formats.ts')).formatsOverlay,
    curricula: (await import('./locales/fr/curricula.ts')).curriculaOverlay,
    remix: (await import('./locales/fr/remix.ts')).remixOverlay,
    examples: (await import('./locales/fr/examples.ts')).examplesOverlay,
    texts: (await import('./locales/fr/texts.ts')).textsOverlay,
  }),
  es: async () => ({
    formats: (await import('./locales/es/formats.ts')).formatsOverlay,
    curricula: (await import('./locales/es/curricula.ts')).curriculaOverlay,
    remix: (await import('./locales/es/remix.ts')).remixOverlay,
    examples: (await import('./locales/es/examples.ts')).examplesOverlay,
    texts: (await import('./locales/es/texts.ts')).textsOverlay,
  }),
  nl: async () => ({
    formats: (await import('./locales/nl/formats.ts')).formatsOverlay,
    curricula: (await import('./locales/nl/curricula.ts')).curriculaOverlay,
    remix: (await import('./locales/nl/remix.ts')).remixOverlay,
    examples: (await import('./locales/nl/examples.ts')).examplesOverlay,
    texts: (await import('./locales/nl/texts.ts')).textsOverlay,
  }),
};

const catalogCache = new Map<Exclude<CreatorLocale, 'de'>, Promise<Catalog>>();

/**
 * Laedt den Katalog einer Sprache. Deutsch steht synchron bereit; die
 * anderen Locales laden ihre Overlays per dynamischem Import und fusionieren
 * sie mit dem de-Kanon. Bei fehlgeschlagenem Import wirft die Funktion;
 * der Aufrufer faellt auf deCatalog zurueck.
 */
export async function loadCatalog(locale: CreatorLocale): Promise<Catalog> {
  if (locale === 'de') return deCatalog;
  const cached = catalogCache.get(locale);
  if (cached) return cached;

  const promise = (async () => {
    const overlays = await OVERLAY_LOADERS[locale]();
    const skills = await loadSkills(locale);
    const remix = applyRemixOverlay(overlays.remix);
    return buildCatalog(
      locale,
      mergeTexts(DE_TEXTS, overlays.texts),
      applyFormatsOverlay(overlays.formats),
      overlays.curricula,
      buildSubjects(overlays.curricula),
      { ...COMPETENCY_TAG_LABELS, ...(overlays.curricula.competencyTags ?? {}) },
      remix,
      applyExamplesOverlay(overlays.examples),
      skills,
    );
  })();

  catalogCache.set(locale, promise);
  promise.catch(() => {
    // Fehlgeschlagene Ladeversuche werden verworfen; ein neuer Aufruf
    // versucht den Import erneut.
    catalogCache.delete(locale);
  });
  return promise;
}

/** Setzt den Overlay-Cache zurueck (fuer Tests). */
export function resetCatalogCache(): void {
  catalogCache.clear();
}
