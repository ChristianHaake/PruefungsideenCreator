import { deCatalog, fill, type Catalog } from '../data/catalog';
import type { ExamFormat } from '../data/formatsCatalog';
import {
  describeActiveSliders,
  evaluateCouplingCheck,
  resolveCompetencyLabels,
  type PlannerFilters,
  type RemixDraftInput,
} from './plannerEngine';

function buildSharedContextBlock(
  filters: PlannerFilters,
  catalog: Catalog,
): string {
  const { texts } = catalog;
  const prompt = texts.prompt;
  const sf = catalog.schoolForms[filters.schoolForm];
  const sub = catalog.subjects[filters.subject];
  const { competencies } = catalog.competenciesForSelection(
    filters.schoolForm,
    filters.subject,
    filters.grade,
  );
  const legal = catalog.legal(filters.schoolForm, filters.subject);
  const timeLabel =
    catalog.timeOptions.find((t) => t.id === filters.timeFrame)?.label ?? '';
  const socialLabel =
    catalog.socialOptions.find((s) => s.id === filters.socialForm)?.label ?? '';
  const techLabel =
    catalog.techOptions.find((t) => t.id === filters.techLevel)?.label ?? '';
  const aiLabel =
    catalog.aiRoleOptions.find((k) => k.id === filters.aiRole)?.label ?? '';
  const k4List = filters.selectedK4
    .map((k) => catalog.k4Labels[k])
    .join(', ');
  const sliderNotes = describeActiveSliders(filters.sliders, catalog);
  const agileNotes = filters.agileMethods
    .map((id) => catalog.agileMethods[id].label)
    .join(', ');
  const addressRule =
    filters.studentAddress === 'sie'
      ? prompt.addressRuleFormal
      : prompt.addressRuleInformal;
  const region =
    filters.schoolForm === 'allgemein' ? prompt.regionOpen : prompt.regionNational;
  const conditions = `${texts.codec.labelTime} ${timeLabel}; ${texts.codec.labelSocial} ${socialLabel}; ${texts.codec.labelTech} ${techLabel}`;

  return fill(prompt.contextBlock, {
    region,
    schoolForm: sf.name,
    grade: filters.grade,
    subject: sub.name,
    topic: filters.topic.trim() || prompt.topicOpen,
    competencies:
      filters.selectedCompetencyIds.length > 0
        ? resolveCompetencyLabels(filters, catalog).join('; ')
        : fill(prompt.competenciesOpen, {
            labels: competencies.map((c) => c.label).join('; '),
          }),
    k4: k4List || prompt.k4Open,
    conditions,
    aiRole: aiLabel,
    legalSummary: legal.summary,
    legalDetails: legal.details,
    sliders: sliderNotes.join('; ') || prompt.slidersBalancedFallback,
    agile: agileNotes || prompt.agileOpen,
    addressRule,
    rules: prompt.rules,
  });
}

export function buildFormatElaborationPrompt(
  format: ExamFormat,
  filters: PlannerFilters,
  catalog: Catalog = deCatalog,
): string {
  const { texts } = catalog;
  const prompt = texts.prompt;
  const coupling = evaluateCouplingCheck(
    format,
    filters.aiRole,
    filters.schoolForm,
    filters.subject,
    catalog,
  );
  const roleScope =
    filters.schoolForm === 'allgemein'
      ? prompt.regionScopeOpen
      : prompt.regionScopeNational;

  return fill(prompt.formatElaborationTemplate, {
    roleScope,
    formatTitle: format.title,
    description: format.shortDescription,
    steps: format.steps.join(' -> '),
    example: format.example,
    criteria: format.productCriteria.join('; '),
    couplingEvidence: coupling.evidenceSummary,
    couplingMessage: coupling.message,
    contextBlock: buildSharedContextBlock(filters, catalog),
  });
}

export function buildRemixPrompt(
  input: RemixDraftInput,
  filters: PlannerFilters,
  catalog: Catalog = deCatalog,
): string {
  const { texts } = catalog;
  const prompt = texts.prompt;
  const bzOverview = catalog.remixDimensions
    .map(
      (d) =>
        `${d.title}: ${d.moves
          .map((m) => `${m.code} ${m.name} (${m.description})`)
          .join('; ')}`,
    )
    .join('\n');

  const roleOption = catalog.aiRoleOptions.find((a) => a.id === filters.aiRole);
  const catalogNames = catalog.formats.map((f) => f.title).join('; ');

  return fill(prompt.remixTemplate, {
    overview: bzOverview,
    originalTask:
      input.originalTask.trim() || prompt.taskPlaceholder,
    corePerformance: input.corePerformance.trim() || prompt.coreOpen,
    settingMove: roleOption
      ? `${roleOption.code} ${roleOption.label}`
      : prompt.roleOpen,
    coreMoveCode: input.coreMoveCode || prompt.coreAuto,
    evidenceMoveCode: input.evidenceMoveCode || prompt.evidenceAuto,
    catalogNames,
    contextBlock: buildSharedContextBlock(filters, catalog),
  });
}

export function buildNewIdeasPrompt(
  filters: PlannerFilters,
  catalog: Catalog = deCatalog,
): string {
  const { texts } = catalog;
  const known = catalog.formats.map((f) => f.title).join(', ');
  return fill(texts.prompt.newIdeasTemplate, {
    knownFormats: known,
    contextBlock: buildSharedContextBlock(filters, catalog),
  });
}
