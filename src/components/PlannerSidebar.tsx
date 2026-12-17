import { RotateCcw } from 'lucide-react';
import {
  getCompetenciesForSelection,
  getSubjectsForSchoolForm,
  SCHOOL_FORMS,
  type SchoolFormId,
  type SubjectId,
} from '../data/curriculaNds';
import {
  AGILE_METHODS,
  AI_ROLE_OPTIONS,
  K4_LABELS,
  SLIDER_DIMENSIONS,
  SOCIAL_OPTIONS,
  TECH_OPTIONS,
  TIME_OPTIONS,
  type AgileMethodId,
  type GlossaryEntry,
  type K4Id,
} from '../data/remixAndGlossary';
import type { PlannerFilters } from '../domain/plannerEngine';
import { useT } from '../i18n/context';
import type { UiKey } from '../i18n/ui';
import { GlossaryText } from './GlossaryText';

interface PlannerSidebarProps {
  filters: PlannerFilters;
  onUpdateFilters: (patch: Partial<PlannerFilters>) => void;
  onSelectGlossaryTerm: (entry: GlossaryEntry, trigger: HTMLElement) => void;
}

function toggleItem<T>(list: readonly T[], value: T): T[] {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

type Translate = (key: UiKey, vars?: Record<string, string | number>) => string;

function describeSliderPosition(
  value: number,
  left: string,
  right: string,
  t: Translate,
): string {
  if (value === 0) return t('sliderPos0', { value: left, n: 0 });
  if (value === 1) return t('sliderPos1', { value: left, n: 1 });
  if (value === 2) return t('sliderPos2', { n: 2 });
  if (value === 3) return t('sliderPos3', { value: right, n: 3 });
  return t('sliderPos4', { value: right, n: 4 });
}

export function PlannerSidebar({
  filters,
  onUpdateFilters,
  onSelectGlossaryTerm,
}: PlannerSidebarProps) {
  const t = useT();
  const sf = SCHOOL_FORMS[filters.schoolForm];
  const [minGrade, maxGrade] = sf.gradeRange;
  const grades = Array.from(
    { length: maxGrade - minGrade + 1 },
    (_, i) => minGrade + i,
  );
  const availableSubjects = getSubjectsForSchoolForm(
    filters.schoolForm,
    filters.grade,
  );
  const { competencies, source: kcSource } = getCompetenciesForSelection(
    filters.schoolForm,
    filters.subject,
    filters.grade,
  );
  const activeAiOption = AI_ROLE_OPTIONS.find((a) => a.id === filters.aiRole);

  return (
    <aside className="planner-sidebar" aria-label={t('plannerFiltersAria')}>
      <form
        className="planner-form"
        onSubmit={(event) => event.preventDefault()}
        autoComplete="off"
      >
        {/* 1. Rahmen */}
        <fieldset className="planner-fieldset">
          <legend>
            <span className="legend-num" aria-hidden="true">1</span>
            {t('plannerSectionFrame')}
          </legend>

          <div className="field-group">
            <label htmlFor="pic-school-form">{t('plannerSchoolFormLabel')}</label>
            <select
              id="pic-school-form"
              className="text-input"
              value={filters.schoolForm}
              onChange={(event) =>
                onUpdateFilters({
                  schoolForm: event.target.value as SchoolFormId,
                })
              }
            >
              {Object.values(SCHOOL_FORMS).map((form) => (
                <option key={form.id} value={form.id}>
                  {form.name}
                </option>
              ))}
            </select>
          </div>

          <div className="row-subject-grade">
            <div className="field-group">
              <label htmlFor="pic-subject">{t('plannerSubjectLabel')}</label>
              <select
                id="pic-subject"
                className="text-input"
                value={filters.subject}
                onChange={(event) =>
                  onUpdateFilters({
                    subject: event.target.value as SubjectId,
                    selectedCompetencies: [],
                  })
                }
              >
                {availableSubjects.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="field-group">
              <label htmlFor="pic-grade">{t('plannerGradeLabel')}</label>
              <select
                id="pic-grade"
                className="text-input"
                value={filters.grade}
                onChange={(event) =>
                  onUpdateFilters({ grade: Number(event.target.value) })
                }
              >
                {grades.map((g) => (
                  <option key={g} value={g}>
                    {t('plannerGradeOption', { n: g })}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="pic-topic">{t('plannerTopicLabel')}</label>
            <input
              id="pic-topic"
              className="text-input"
              type="text"
              maxLength={200}
              placeholder={t('plannerTopicPlaceholder')}
              value={filters.topic}
              onChange={(event) =>
                onUpdateFilters({ topic: event.target.value })
              }
            />
          </div>

          <div className="field-group">
            <span id="pic-address-label" className="group-label">
              {t('plannerAddressLabel')}
            </span>
            <div
              className="seg-group seg-group--2"
              role="radiogroup"
              aria-labelledby="pic-address-label"
            >
              <button
                type="button"
                role="radio"
                aria-checked={filters.studentAddress === 'du'}
                onClick={() => onUpdateFilters({ studentAddress: 'du' })}
              >
                {t('plannerAddressDu')}
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={filters.studentAddress === 'sie'}
                onClick={() => onUpdateFilters({ studentAddress: 'sie' })}
              >
                {t('plannerAddressSie')}
              </button>
            </div>
          </div>
        </fieldset>

        {/* 2. Ziel */}
        <fieldset className="planner-fieldset">
          <legend>
            <span className="legend-num" aria-hidden="true">2</span>
            {t('plannerSectionGoal')}
          </legend>

          <div className="field-group">
            <span id="pic-kc-label" className="group-label">
              {t('plannerCompetenciesLabel')}
            </span>
            <div className="chip-group" role="group" aria-labelledby="pic-kc-label">
              {competencies.map((comp) => {
                const pressed = filters.selectedCompetencies.includes(comp.label);
                return (
                  <button
                    key={comp.label}
                    type="button"
                    className="filter-chip"
                    aria-pressed={pressed}
                    onClick={() =>
                      onUpdateFilters({
                        selectedCompetencies: toggleItem(
                          filters.selectedCompetencies,
                          comp.label,
                        ),
                      })
                    }
                  >
                    {comp.label}
                  </button>
                );
              })}
            </div>
            <p className="field-hint">
              {t('plannerBasisPrefix')} <GlossaryText text={kcSource} onSelectTerm={onSelectGlossaryTerm} />
            </p>
          </div>

          <div className="field-group">
            <span id="pic-k4-label" className="group-label">
              {t('plannerK4Label')}
            </span>
            <div className="chip-group" role="group" aria-labelledby="pic-k4-label">
              {(Object.entries(K4_LABELS) as [K4Id, string][]).map(
                ([id, label]) => {
                  const pressed = filters.selectedK4.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      className="filter-chip"
                      aria-pressed={pressed}
                      onClick={() =>
                        onUpdateFilters({
                          selectedK4: toggleItem(filters.selectedK4, id),
                        })
                      }
                    >
                      {label}
                    </button>
                  );
                },
              )}
            </div>
          </div>
        </fieldset>

        {/* 3. Bedingungen */}
        <fieldset className="planner-fieldset">
          <legend>
            <span className="legend-num" aria-hidden="true">3</span>
            {t('plannerSectionConditions')}
          </legend>

          <div className="field-group">
            <span id="pic-time-label" className="group-label">{t('plannerTimeLabel')}</span>
            <div
              className="seg-group seg-group--3"
              role="radiogroup"
              aria-labelledby="pic-time-label"
            >
              {TIME_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={filters.timeFrame === opt.id}
                  onClick={() => onUpdateFilters({ timeFrame: opt.id })}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="field-group">
            <span id="pic-social-label" className="group-label">{t('plannerSocialLabel')}</span>
            <div
              className="seg-group seg-group--3"
              role="radiogroup"
              aria-labelledby="pic-social-label"
            >
              {SOCIAL_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={filters.socialForm === opt.id}
                  onClick={() => onUpdateFilters({ socialForm: opt.id })}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="field-group">
            <span id="pic-tech-label" className="group-label">
              {t('plannerTechLabel')}
            </span>
            <div
              className="seg-group seg-group--3"
              role="radiogroup"
              aria-labelledby="pic-tech-label"
            >
              {TECH_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={filters.techLevel === opt.id}
                  onClick={() => onUpdateFilters({ techLevel: opt.id })}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="field-group">
            <span id="pic-ai-label" className="group-label">
              {t('plannerAiRolePrefix')}
              <GlossaryText text="Setzung" onSelectTerm={onSelectGlossaryTerm} />
              {t('plannerAiRoleSuffix')}
            </span>
            <div
              className="seg-group seg-group--2"
              role="radiogroup"
              aria-labelledby="pic-ai-label"
            >
              {AI_ROLE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={filters.aiRole === opt.id}
                  onClick={() => onUpdateFilters({ aiRole: opt.id })}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {activeAiOption && (
              <p className="field-hint">
                <GlossaryText
                  text={`${activeAiOption.description} ${t('plannerAiCouplingHint')}`}
                  onSelectTerm={onSelectGlossaryTerm}
                />
              </p>
            )}
          </div>
        </fieldset>

        {/* 4. Ausprägung */}
        <fieldset className="planner-fieldset">
          <legend>
            <span className="legend-num" aria-hidden="true">4</span>
            {t('plannerSectionProfile')}
          </legend>

          <details className="slider-disclosure">
            <summary>{t('plannerSlidersSummary')}</summary>
            <div className="slider-disclosure__body">
              <p className="field-hint">
                {t('plannerSlidersHint')}
              </p>
              <div className="slider-list">
                {SLIDER_DIMENSIONS.map((dim, idx) => {
                  const val = filters.sliders[idx] ?? 2;
                  const inputId = `pic-slider-${idx}`;
                  return (
                    <div key={dim.title} className="slider-row">
                      <label htmlFor={inputId} className="slider-row__title">
                        {dim.title}
                      </label>
                      <input
                        id={inputId}
                        type="range"
                        min={0}
                        max={4}
                        step={1}
                        value={val}
                        aria-valuetext={describeSliderPosition(
                          val,
                          dim.leftPole,
                          dim.rightPole,
                          t,
                        )}
                        onChange={(event) => {
                          const next = [...filters.sliders];
                          next[idx] = Number(event.target.value);
                          onUpdateFilters({ sliders: next });
                        }}
                      />
                      <div className="slider-row__poles" aria-hidden="true">
                        <span>{dim.leftPole}</span>
                        <span>{dim.rightPole}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <button
                type="button"
                className="secondary-btn"
                onClick={() =>
                  onUpdateFilters({
                    sliders: SLIDER_DIMENSIONS.map(() => 2),
                  })
                }
              >
                <RotateCcw size={16} aria-hidden="true" />
                <span>{t('plannerSlidersReset')}</span>
              </button>
            </div>
          </details>

          <div className="field-group">
            <span id="pic-agile-label" className="group-label">
              {t('plannerAgileLabel')}
            </span>
            <div className="chip-group" role="group" aria-labelledby="pic-agile-label">
              {(
                Object.entries(AGILE_METHODS) as [
                  AgileMethodId,
                  { label: string; description: string },
                ][]
              ).map(([id, meta]) => {
                const pressed = filters.agileMethods.includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    className="filter-chip"
                    aria-pressed={pressed}
                    title={meta.description}
                    onClick={() =>
                      onUpdateFilters({
                        agileMethods: toggleItem(filters.agileMethods, id),
                      })
                    }
                  >
                    {meta.label}
                  </button>
                );
              })}
            </div>
          </div>
        </fieldset>
      </form>
    </aside>
  );
}
