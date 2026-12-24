import { FIELD_LIMITS } from '../domain/projectCodec';
import { useRef, type KeyboardEvent } from 'react';
import { RotateCcw } from 'lucide-react';
import type { SchoolFormId, SubjectId } from '../data/curriculaNds';
import type { AgileMethodId, GlossaryEntry, K4Id } from '../data/remixAndGlossary';
import { useCatalog } from '../data/catalogHooks';
import { describeActiveConditions, type PlannerFilters } from '../domain/plannerEngine';
import { useT } from '../i18n/context';
import type { StatusDescriptor, UiKey } from '../i18n/ui';
import { GlossaryText } from './GlossaryText';

interface PlannerSidebarProps {
  filters: PlannerFilters;
  onUpdateFilters: (patch: Partial<PlannerFilters>) => void;
  onSelectGlossaryTerm: (entry: GlossaryEntry, trigger: HTMLElement) => void;
  /** Statusmeldung fuer stille Pfade (z. B. Regler zuruecksetzen). */
  onStatus?: (message: StatusDescriptor) => void;
}

function toggleItem<T>(list: readonly T[], value: T): T[] {
  return list.includes(value)
    ? list.filter((entry) => entry !== value)
    : [...list, value];
}

interface RadioOption<T extends string> {
  id: T;
  label: string;
}

interface RadioGroupProps<T extends string> {
  labelledBy: string;
  className: string;
  options: readonly RadioOption<T>[];
  value: T;
  onChange: (id: T) => void;
}

/**
 * Radiogruppe mit wanderndem Tabstopp (Muster aus `FormatDeck`). Nur die
 * gewaehlte Option liegt im Tabstopp. Pfeiltasten, `Home` und `End` wechseln
 * die Auswahl, und der Fokus folgt auf die neue Schaltflaeche.
 */
function RadioGroup<T extends string>({
  labelledBy,
  className,
  options,
  value,
  onChange,
}: RadioGroupProps<T>) {
  const refs = useRef(new Map<T, HTMLButtonElement>());

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = options.findIndex((opt) => opt.id === value);
    if (index < 0) return;
    let nextId: T | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextId = options[(index + 1) % options.length]!.id;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextId = options[(index - 1 + options.length) % options.length]!.id;
    } else if (event.key === 'Home') {
      nextId = options[0]!.id;
    } else if (event.key === 'End') {
      nextId = options[options.length - 1]!.id;
    }
    if (nextId === null) return;
    event.preventDefault();
    const target = nextId;
    onChange(target);
    requestAnimationFrame(() => {
      refs.current.get(target)?.focus();
    });
  };

  return (
    <div
      className={className}
      role="radiogroup"
      aria-labelledby={labelledBy}
      onKeyDown={handleKeyDown}
    >
      {options.map((opt) => {
        const checked = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            ref={(node) => {
              if (node) refs.current.set(opt.id, node);
              else refs.current.delete(opt.id);
            }}
            onClick={() => onChange(opt.id)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

function describeSliderPosition(
  value: number,
  leftPole: string,
  rightPole: string,
  t: (key: UiKey, vars?: Record<string, string | number>) => string,
): string {
  const template = ['sliderPos0', 'sliderPos1', 'sliderPos2', 'sliderPos3', 'sliderPos4'][
    value
  ] as UiKey;
  const pole = value <= 2 ? leftPole : rightPole;
  return t(template, { value: pole, n: value });
}

/**
 * Filter des Arbeitsbereichs. Sie stehen in Schritt 1 und sind dort
 * zweispaltig angeordnet; es gibt keinen mobilen Drawer mehr.
 */
export function PlannerSidebar({
  filters,
  onUpdateFilters,
  onSelectGlossaryTerm,
  onStatus,
}: PlannerSidebarProps) {
  const t = useT();
  const catalog = useCatalog();
  const availableSubjects = Object.values(catalog.subjects).filter((sub) => {
    const sf = catalog.schoolForms[filters.schoolForm];
    const minGrade = sub.minGradeByForm?.[sf.id];
    return minGrade === undefined || filters.grade >= minGrade;
  });
  // Volle Jahrgangsspanne der gewaehlten Schulform statt der Vereinigung
  // aller Fach-Mindestnoten: Noten 2, 4, 5, 9 bis 13 waren nicht waehlbar
  // und geladene Projekte zeigten einen leeren Select (D1).
  const [minGrade, maxGrade] =
    catalog.schoolForms[filters.schoolForm].gradeRange;
  const grades = Array.from(
    { length: maxGrade - minGrade + 1 },
    (_, idx) => minGrade + idx,
  );
  const { competencies, source: kcSource } = catalog.competenciesForSelection(
    filters.schoolForm,
    filters.subject,
    filters.grade,
  );
  const activeAiOption = catalog.aiRoleOptions.find(
    (a) => a.id === filters.aiRole,
  );
  const aiSettingTerm =
    catalog.glossary.find((entry) => entry.id === 'setzung')?.term ?? 'Setzung';
  const refinePreview = describeActiveConditions(filters, catalog)
    .slice(0, 3)
    .join(' · ');

  return (
    <aside className="planner-sidebar" aria-label={t('plannerFiltersAria')}>
      <form
        className="planner-form"
        onSubmit={(event) => event.preventDefault()}
        autoComplete="off"
      >
        {/* Kernangaben: Rahmen */}
        <fieldset className="planner-fieldset">
          <legend>{t('plannerSectionFrame')}</legend>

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
              {Object.values(catalog.schoolForms).map((form) => (
                <option key={form.id} value={form.id}>
                  {catalog.schoolForms[form.id].name}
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
                    selectedCompetencyIds: [],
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
              maxLength={FIELD_LIMITS.topic}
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
            <RadioGroup
              labelledBy="pic-address-label"
              className="seg-group seg-group--2"
              options={[
                { id: 'du', label: t('plannerAddressDu') },
                { id: 'sie', label: t('plannerAddressSie') },
              ]}
              value={filters.studentAddress}
              onChange={(id) => onUpdateFilters({ studentAddress: id })}
            />
          </div>
        </fieldset>

        {/* Kernangaben: Kompetenzen & KI-Rolle */}
        <fieldset className="planner-fieldset">
          <legend>{t('plannerSectionGoal')}</legend>

          <div className="field-group">
            <span id="pic-kc-label" className="group-label">
              {t('plannerCompetenciesLabel')}
            </span>
            <div className="chip-group" role="group" aria-labelledby="pic-kc-label">
              {competencies.map((comp) => {
                const pressed = filters.selectedCompetencyIds.includes(comp.id);
                return (
                  <button
                    key={comp.id}
                    type="button"
                    className="filter-chip"
                    aria-pressed={pressed}
                    onClick={() =>
                      onUpdateFilters({
                        selectedCompetencyIds: toggleItem(
                          filters.selectedCompetencyIds,
                          comp.id,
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
            <span id="pic-ai-label" className="group-label">
              {t('plannerAiRolePrefix')}
              {t('plannerAiRoleSuffix')}
            </span>
            <RadioGroup
              labelledBy="pic-ai-label"
              className="seg-group seg-group--2"
              options={catalog.aiRoleOptions.map((opt) => ({
                id: opt.id,
                label: opt.label,
              }))}
              value={filters.aiRole}
              onChange={(id) => onUpdateFilters({ aiRole: id })}
            />
            {activeAiOption && (
              <p className="field-hint">
                <GlossaryText
                  text={`${aiSettingTerm}: ${t('plannerAiCouplingHint')}`}
                  onSelectTerm={onSelectGlossaryTerm}
                />{' '}
                {activeAiOption.description}
              </p>
            )}
          </div>
        </fieldset>

        {/* Optionale Feineinstellung (Progressive Disclosure) */}
        <details className="planner-refine">
          <summary className="planner-refine__summary">
            <span className="planner-refine__title">{t('plannerRefineSummary')}</span>
            <span className="planner-refine__preview">{refinePreview}</span>
          </summary>

          <div className="planner-refine__body">
            <fieldset className="planner-fieldset">
              <legend>{t('plannerSectionConditions')}</legend>

              <div className="field-group">
                <span id="pic-time-label" className="group-label">{t('plannerTimeLabel')}</span>
                <RadioGroup
                  labelledBy="pic-time-label"
                  className="seg-group seg-group--3"
                  options={catalog.timeOptions.map((opt) => ({
                    id: opt.id,
                    label: opt.label,
                  }))}
                  value={filters.timeFrame}
                  onChange={(id) => onUpdateFilters({ timeFrame: id })}
                />
              </div>

              <div className="field-group">
                <span id="pic-social-label" className="group-label">{t('plannerSocialLabel')}</span>
                <RadioGroup
                  labelledBy="pic-social-label"
                  className="seg-group seg-group--3"
                  options={catalog.socialOptions.map((opt) => ({
                    id: opt.id,
                    label: opt.label,
                  }))}
                  value={filters.socialForm}
                  onChange={(id) => onUpdateFilters({ socialForm: id })}
                />
              </div>

              <div className="field-group">
                <span id="pic-tech-label" className="group-label">{t('plannerTechLabel')}</span>
                <RadioGroup
                  labelledBy="pic-tech-label"
                  className="seg-group seg-group--3"
                  options={catalog.techOptions.map((opt) => ({
                    id: opt.id,
                    label: opt.label,
                  }))}
                  value={filters.techLevel}
                  onChange={(id) => onUpdateFilters({ techLevel: id })}
                />
              </div>
            </fieldset>

            <fieldset className="planner-fieldset">
              <legend>{t('plannerSectionProfile')}</legend>

              <div className="field-group">
                <span id="pic-k4-label" className="group-label">
                  {t('plannerK4Label')}
                </span>
                <div className="chip-group" role="group" aria-labelledby="pic-k4-label">
                  {(Object.entries(catalog.k4Labels) as [K4Id, string][]).map(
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

              <details className="slider-disclosure">
                <summary>{t('plannerSlidersSummary')}</summary>
                <div className="slider-disclosure__body">
                  <p className="field-hint">
                    {t('plannerSlidersHint')}
                  </p>
                  <div className="slider-list">
                    {catalog.sliderDimensions.map((dim, idx) => {
                      const val = filters.sliders[idx] ?? 2;
                      const inputId = `pic-slider-${idx}`;
                      return (
                        <div key={`${dim.title}-${idx}`} className="slider-row">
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
                    onClick={() => {
                      onUpdateFilters({
                        sliders: catalog.sliderDimensions.map(() => 2),
                      });
                      onStatus?.({ key: 'statusSlidersReset' });
                    }}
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
                    Object.entries(catalog.agileMethods) as [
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
          </div>
        </details>
      </form>
    </aside>
  );
}
