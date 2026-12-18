import { useMemo, useRef, useState } from 'react';
import {
  BookmarkPlus,
  CheckCircle2,
  ClipboardCopy,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { AiRoleId, GlossaryEntry } from '../data/remixAndGlossary';
import { useCatalog } from '../data/catalogHooks';
import type { PlannerFilters, RemixDraftInput } from '../domain/plannerEngine';
import {
  buildLocalRemix,
  type LocalRemixOutput,
} from '../domain/remixEngine';
import { buildRemixPrompt } from '../domain/promptGenerator';
import { useT } from '../i18n/context';
import { GlossaryText } from './GlossaryText';

interface RemixWorkshopProps {
  filters: PlannerFilters;
  remix: RemixDraftInput;
  onUpdateRemix: (patch: Partial<RemixDraftInput>) => void;
  onSetAiRole: (aiRole: AiRoleId) => void;
  onSaveRemixBookmark: (result: LocalRemixOutput) => void;
  onSaveAiImportBookmark: (title: string, text: string) => void;
  onCopyText: (text: string, label: string) => void;
  onSelectGlossaryTerm: (entry: GlossaryEntry, trigger: HTMLElement) => void;
  /** Statusmeldung fuer stille Pfade (z. B. leere KI-Eingabe). */
  onStatus?: (message: string) => void;
}

const AI_CODE_TO_ROLE: Record<string, AiRoleId> = {
  'K 01': 'K01',
  'K 02': 'K02',
  'K 03': 'K03',
  'K 04': 'K04',
};

/**
 * Aufgaben-Remix in Schritt 3. Der Abschnitt ist immer sichtbar; die 5x4-Matrix
 * bleibt bedienbar und die Ergebnisse stehen direkt darunter.
 */
export function RemixWorkshop({
  filters,
  remix,
  onUpdateRemix,
  onSetAiRole,
  onSaveRemixBookmark,
  onSaveAiImportBookmark,
  onCopyText,
  onSelectGlossaryTerm,
  onStatus,
}: RemixWorkshopProps) {
  const t = useT();
  const catalog = useCatalog();
  const [result, setResult] = useState<LocalRemixOutput | null>(null);
  const [taskError, setTaskError] = useState('');
  const [aiPasteOpen, setAiPasteOpen] = useState(false);
  const [aiPasteText, setAiPasteText] = useState('');
  const aiToggleRef = useRef<HTMLButtonElement>(null);

  const coreGroups = catalog.remixDimensions.filter((d) =>
    ['Z', 'D', 'S'].includes(d.key),
  );
  const evidenceMoves =
    catalog.remixDimensions.find((d) => d.key === 'E')?.moves ?? [];

  // Live-Kopplungs-Ampel: bewertet die aktuelle Auswahl ohne Klick.
  const livePreview = useMemo(() => {
    if (!remix.originalTask.trim()) return null;
    return buildLocalRemix(remix, filters, catalog);
  }, [remix, filters, catalog]);

  const aiMoveCode = `K ${filters.aiRole.slice(1)}`;
  const isMoveSelected = (dimensionKey: string, moveCode: string): boolean => {
    if (dimensionKey === 'K') return moveCode === aiMoveCode;
    if (dimensionKey === 'E') return moveCode === remix.evidenceMoveCode;
    return moveCode === remix.coreMoveCode;
  };

  const handleMatrixPick = (
    dimensionKey: 'Z' | 'D' | 'S' | 'K' | 'E',
    moveCode: string,
  ) => {
    if (dimensionKey === 'K') {
      const role = AI_CODE_TO_ROLE[moveCode];
      if (role) onSetAiRole(role);
      return;
    }
    if (dimensionKey === 'E') {
      // Erneuter Klick kehrt zur automatischen Evidenzwahl zurueck.
      onUpdateRemix({
        evidenceMoveCode: remix.evidenceMoveCode === moveCode ? '' : moveCode,
      });
      return;
    }
    onUpdateRemix({
      coreMoveCode: remix.coreMoveCode === moveCode ? '' : moveCode,
    });
  };

  const handleGenerateLocal = () => {
    if (!remix.originalTask.trim()) {
      setTaskError(t('remixTaskRequiredError'));
      document.getElementById('rm-task')?.focus();
      return;
    }
    setTaskError('');
    setResult(buildLocalRemix(remix, filters, catalog));
  };

  const handleCopyPrompt = () => {
    const prompt = buildRemixPrompt(remix, filters, catalog);
    onCopyText(
      prompt,
      t('remixCopyPromptStatus'),
    );
  };

  const handleSaveExternalAi = () => {
    const trimmed = aiPasteText.trim();
    if (!trimmed) {
      onStatus?.(t('statusAiPasteEmpty'));
      return;
    }
    const base = remix.originalTask.trim();
    const title = base
      ? `${t('remixAiTitlePrefix')} ${base.slice(0, 48)}${base.length > 48 ? ' …' : ''}`
      : t('remixAiTitleFallback');
    onSaveAiImportBookmark(title, trimmed);
    setAiPasteText('');
    setAiPasteOpen(false);
    // Der Speicher-Knopf verschwindet mit dem Panel; der Fokus geht zurueck
    // auf den Umschalter, statt auf dem Body zu landen.
    requestAnimationFrame(() => aiToggleRef.current?.focus());
  };

  return (
    <section className="remix-box" aria-labelledby="remix-heading">
      <h2 id="remix-heading" className="remix-box__title">
        {t('remixSummary')}
      </h2>
      <div className="remix-box__body">
        <p className="field-hint">
          <GlossaryText
            text={t('remixIntro')}
            onSelectTerm={onSelectGlossaryTerm}
          />
        </p>

        <div className="field-group">
          <label htmlFor="rm-task">{t('remixTaskLabel')}</label>
          <textarea
            id="rm-task"
            className="text-area"
            rows={3}
            aria-invalid={taskError ? 'true' : undefined}
            aria-describedby={taskError ? 'rm-task-err' : undefined}
            placeholder={t('remixTaskPlaceholder')}
            value={remix.originalTask}
            onChange={(event) => {
              if (taskError) setTaskError('');
              onUpdateRemix({ originalTask: event.target.value });
            }}
          />
          {taskError && (
            <p id="rm-task-err" className="field-error" role="alert">
              {taskError}
            </p>
          )}
        </div>

        <div className="field-group">
          <label htmlFor="rm-kern">{t('remixCoreLabel')}</label>
          <input
            id="rm-kern"
            className="text-input"
            type="text"
            maxLength={500}
            placeholder={t('remixCorePlaceholder')}
            value={remix.corePerformance}
            onChange={(event) =>
              onUpdateRemix({ corePerformance: event.target.value })
            }
          />
        </div>

        <div className="remix-select-row">
          <div className="field-group">
            <label htmlFor="rm-zug">{t('remixCoreMoveLabel')}</label>
            <select
              id="rm-zug"
              className="text-input"
              value={remix.coreMoveCode}
              onChange={(event) =>
                onUpdateRemix({ coreMoveCode: event.target.value })
              }
            >
              <option value="">{t('remixCoreMoveAuto')}</option>
              {coreGroups.map((grp) => (
                <optgroup key={grp.key} label={grp.title}>
                  {grp.moves.map((m) => (
                    <option key={m.code} value={m.code}>
                      {m.code} {m.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label htmlFor="rm-ev">{t('remixEvidenceMoveLabel')}</label>
            <select
              id="rm-ev"
              className="text-input"
              value={remix.evidenceMoveCode}
              onChange={(event) =>
                onUpdateRemix({ evidenceMoveCode: event.target.value })
              }
            >
              <option value="">{t('remixEvidenceMoveAuto')}</option>
              {evidenceMoves.map((m) => (
                <option key={m.code} value={m.code}>
                  {m.code} {m.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 5×4-Matrix (Iteration 1, Issue #15) */}
        <div className="remix-matrix-wrap">
          <h3 className="remix-matrix__title">{t('remixMatrixTitle')}</h3>
          <p className="remix-matrix__constants">
            <strong>{t('remixConstantsLabel')}</strong> {catalog.remixConstants.join(' · ')}
          </p>
          {livePreview && (
            <p
              className={`coupling-callout ${
                livePreview.couplingPassed
                  ? 'coupling-callout--ok'
                  : 'coupling-callout--warn'
              }`}
              role="status"
            >
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>
                <strong>{t('remixCouplingLive')}</strong>{' '}
                {livePreview.couplingNote}
              </span>
            </p>
          )}
          <div
            role="grid"
            aria-label={t('remixMatrixAria')}
            className="remix-matrix"
          >
            {catalog.remixDimensions.map((dim) => (
              <div role="row" key={dim.key} className="remix-matrix__row">
                <div role="rowheader" className="remix-matrix__dim">
                  {dim.title}
                </div>
                {dim.moves.map((move) => {
                  const selected = isMoveSelected(dim.key, move.code);
                  return (
                    <div role="gridcell" key={move.code} className="remix-matrix__cell">
                      <button
                        type="button"
                        data-testid={`matrix-move-${move.code.replace(/\s+/g, '-')}`}
                        className={`remix-matrix__move${selected ? ' remix-matrix__move--on' : ''}`}
                        aria-pressed={selected}
                        aria-label={`${move.code} ${move.name}`}
                        aria-describedby={`matrix-${dim.key}-${move.code.split(' ')[1]}-desc`}
                        onClick={() => handleMatrixPick(dim.key, move.code)}
                      >
                        <span className="remix-matrix__code" aria-hidden="true">{move.code}</span>
                        <span className="remix-matrix__name" aria-hidden="true">{move.name}</span>
                        <span
                          id={`matrix-${dim.key}-${move.code.split(' ')[1]}-desc`}
                          className="remix-matrix__desc"
                        >
                          {move.description}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <p className="field-hint">
            {t('remixMatrixHint')}
          </p>
        </div>

        <div className="button-row">
          <button
            type="button"
            className="primary-btn"
            onClick={handleGenerateLocal}
          >
            <Wrench size={17} aria-hidden="true" />
            <span>{t('remixGenerateButton')}</span>
          </button>
          <button
            type="button"
            className="secondary-btn"
            onClick={handleCopyPrompt}
          >
            <ClipboardCopy size={17} aria-hidden="true" />
            <span>{t('remixCopyPromptButton')}</span>
          </button>
          <button
            type="button"
            className="secondary-btn"
            ref={aiToggleRef}
            aria-expanded={aiPasteOpen}
            onClick={() => setAiPasteOpen((o) => !o)}
          >
            <Sparkles size={17} aria-hidden="true" />
            <span>{t('remixOpenAiPasteButton')}</span>
          </button>
        </div>

        {aiPasteOpen && (
          <div className="ai-paste-panel">
            <label htmlFor="rm-ai-paste">
              {t('remixAiPasteLabel')}
            </label>
            <textarea
              id="rm-ai-paste"
              className="text-area"
              rows={4}
              placeholder={t('remixAiPastePlaceholder')}
              value={aiPasteText}
              onChange={(event) => setAiPasteText(event.target.value)}
            />
            <div className="button-row">
              <button
                type="button"
                className="primary-btn"
                onClick={handleSaveExternalAi}
              >
                <BookmarkPlus size={17} aria-hidden="true" />
                <span>{t('remixSaveAiButton')}</span>
              </button>
            </div>
          </div>
        )}

        {result && (
          <div
            className="remix-result"
            role="region"
            aria-label={t('remixResultAria')}
          >
            <h3>{t('remixResultStep1')}</h3>
            <p>
              <strong>
                {t('remixResultSusceptibility', { value: result.susceptibilityLabel })}
              </strong>{' '}
              {result.susceptibilityReason}
            </p>

            <h3>{t('remixResultStep2')}</h3>
            <p>{result.corePerformance}</p>

            <h3>{t('remixResultStep3')}</h3>
            <ul className="remix-moves-list">
              <li>
                <strong>{t('remixSettingLabel')}</strong> {result.settingMove.code}{' '}
                {result.settingMove.name} – {result.settingMove.description}
              </li>
              <li>
                <strong>{t('remixCoreMoveResultLabel')}</strong> {result.coreMove.code}{' '}
                {result.coreMove.name} – {result.coreMove.description}
              </li>
              <li>
                <strong>{t('remixEvidenceMoveResultLabel')}</strong> {result.evidenceMove.code}{' '}
                {result.evidenceMove.name} – {result.evidenceMove.description}
              </li>
            </ul>

            <p
              className={`coupling-callout ${result.couplingPassed ? 'coupling-callout--ok' : 'coupling-callout--warn'}`}
            >
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>
                <strong>
                  {t('remixCouplingLabel')}{' '}
                  {result.couplingPassed
                    ? t('remixCouplingPassed')
                    : t('remixCouplingWarn')}
                </strong>{' '}
                {result.couplingNote}
              </span>
            </p>

            <h3>{t('remixResultStep4')}</h3>
            <blockquote className="task-quote">{result.remixedStudentTask}</blockquote>

            <p className="field-hint">
              <strong>{t('remixConstantsLabel')}</strong> {catalog.remixConstants.join(' · ')}
            </p>
            <p className="field-hint">
              <strong>{t('remixRecommendedFormatsLabel')}</strong>{' '}
              {result.recommendedFormats.join(' · ')}
            </p>

            <div className="button-row">
              <button
                type="button"
                className="primary-btn"
                onClick={() => onSaveRemixBookmark(result)}
              >
                <BookmarkPlus size={17} aria-hidden="true" />
                <span>{t('remixSaveBookmarkButton')}</span>
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={() =>
                  onCopyText(result.summaryText, t('remixCopyStatus'))
                }
              >
                <ClipboardCopy size={17} aria-hidden="true" />
                <span>{t('remixCopyTextButton')}</span>
              </button>
            </div>
          </div>
        )}

        <p className="field-hint">
          {t('remixBackgroundPrefix')}{' '}
          <a
            href="https://unterrichten.digital/wp-content/uploads/2026/11/Aufgaben-Remix-5x4-KI.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('remixBackgroundLink')}
          </a>
        </p>
      </div>
    </section>
  );
}
