import { FIELD_LIMITS } from '../domain/projectCodec';
import {
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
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
import type { StatusDescriptor, UiKey } from '../i18n/ui';
import { GlossaryText } from './GlossaryText';

interface RemixWorkshopProps {
  filters: PlannerFilters;
  remix: RemixDraftInput;
  aiPasteText: string;
  onAiPasteChange: (text: string) => void;
  onUpdateRemix: (patch: Partial<RemixDraftInput>) => void;
  onSetAiRole: (aiRole: AiRoleId) => void;
  onSaveRemixBookmark: (result: LocalRemixOutput) => void;
  onSaveAiImportBookmark: (title: string, text: string) => boolean;
  onCopyText: (text: string, label: StatusDescriptor) => void;
  onSelectGlossaryTerm: (entry: GlossaryEntry, trigger: HTMLElement) => void;
  /** Statusmeldung fuer stille Pfade (z. B. leere KI-Eingabe). */
  onStatus?: (message: StatusDescriptor) => void;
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
  aiPasteText,
  onAiPasteChange,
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
  const [resultRequested, setResultRequested] = useState(false);
  const [taskError, setTaskError] = useState<UiKey | null>(null);
  const [aiPasteOpen, setAiPasteOpen] = useState(Boolean(aiPasteText));
  const aiToggleRef = useRef<HTMLButtonElement>(null);

  const matrixRefs = useRef(new Map<string, HTMLButtonElement>());

  // Wandernder Tabstopp je Zeile (Muster aus `FormatDeck`). Pfeiltasten
  // bewegen den Fokus zwischen Zellen; Enter und Leertaste waehlen.
  const handleMatrixKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const dims = catalog.remixDimensions;
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>(
      'button[data-matrix-dim]',
    );
    if (!button) return;
    const dimKey = button.dataset.matrixDim;
    const colText = button.dataset.matrixCol;
    if (!dimKey || colText === undefined) return;
    const rowIndex = dims.findIndex((dim) => dim.key === dimKey);
    if (rowIndex < 0) return;
    const cols = dims[rowIndex]!.moves.length;
    let col = Number(colText);
    let nextRow = rowIndex;
    switch (event.key) {
      case 'ArrowRight':
        col = (col + 1) % cols;
        break;
      case 'ArrowLeft':
        col = (col - 1 + cols) % cols;
        break;
      case 'ArrowDown':
        nextRow = Math.min(rowIndex + 1, dims.length - 1);
        break;
      case 'ArrowUp':
        nextRow = Math.max(rowIndex - 1, 0);
        break;
      case 'Home':
        col = 0;
        break;
      case 'End':
        col = cols - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    const targetRow = dims[nextRow]!;
    if (nextRow !== rowIndex) {
      col = Math.min(col, targetRow.moves.length - 1);
    }
    const nextCode = targetRow.moves[col]!.code;
    const cellKey = `${targetRow.key}:${nextCode}`;
    requestAnimationFrame(() => {
      matrixRefs.current.get(cellKey)?.focus();
    });
  };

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

  // Das Ergebnis bleibt abgeleitet: Ein Sprachwechsel oder eine
  // Filteraenderung berechnet es aus dem aktiven Katalog neu.
  const result = resultRequested ? livePreview : null;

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
      setTaskError('remixTaskRequiredError');
      document.getElementById('rm-task')?.focus();
      return;
    }
    setTaskError(null);
    setResultRequested(true);
  };

  const handleCopyPrompt = () => {
    const prompt = buildRemixPrompt(remix, filters, catalog);
    onCopyText(prompt, { key: 'remixCopyPromptStatus' });
  };

  const handleSaveExternalAi = () => {
    const trimmed = aiPasteText.trim();
    if (!trimmed) {
      onStatus?.({ key: 'statusAiPasteEmpty' });
      return;
    }
    const base = remix.originalTask.trim();
    const title = base
      ? `${t('remixAiTitlePrefix')} ${base.slice(0, 48)}${base.length > 48 ? ' …' : ''}`
      : t('remixAiTitleFallback');
    if (!onSaveAiImportBookmark(title, trimmed)) return;
    onAiPasteChange('');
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
            maxLength={FIELD_LIMITS.originalTask}
            className="text-area"
            rows={3}
            aria-invalid={taskError ? 'true' : undefined}
            aria-describedby={taskError ? 'rm-task-err' : undefined}
            placeholder={t('remixTaskPlaceholder')}
            value={remix.originalTask}
            onChange={(event) => {
              if (taskError) setTaskError(null);
              onUpdateRemix({ originalTask: event.target.value });
            }}
          />
          {taskError && (
            <p id="rm-task-err" className="field-error" role="alert">
              {t(taskError)}
            </p>
          )}
        </div>

        <div className="button-row button-row--primary-action">
          <button
            type="button"
            className="primary-btn"
            onClick={handleGenerateLocal}
          >
            <Wrench size={17} aria-hidden="true" />
            <span>{t('remixGenerateButton')}</span>
          </button>
        </div>

        <div className="field-group">
          <label htmlFor="rm-kern">{t('remixCoreLabel')}</label>
          <input
            id="rm-kern"
            className="text-input"
            type="text"
            maxLength={FIELD_LIMITS.corePerformance}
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
          <details className="remix-matrix-disclosure">
            <summary className="remix-matrix__title">{t('remixMatrixTitle')}</summary>
            <p className="field-hint">{t('remixMatrixHintSelection')}</p>
            <p className="remix-matrix__constants">
              <strong>{t('remixConstantsLabel')}</strong> {catalog.remixConstants.join(' · ')}
            </p>
          <div
            role="grid"
            aria-label={t('remixMatrixAria')}
            className="remix-matrix"
            onKeyDown={handleMatrixKeyDown}
          >
            {catalog.remixDimensions.map((dim) => {
              const selectedIdx = dim.moves.findIndex((move) =>
                isMoveSelected(dim.key, move.code),
              );
              return (
                <div role="row" key={dim.key} className="remix-matrix__row">
                  <div role="rowheader" className="remix-matrix__dim">
                    {dim.title}
                  </div>
                  {dim.moves.map((move, moveIdx) => {
                    const selected = isMoveSelected(dim.key, move.code);
                    // Wandernder Tabstopp je Zeile: die gewaehlte Zelle,
                    // sonst die erste Zelle der Zeile.
                    const isTabStop =
                      selectedIdx >= 0 ? moveIdx === selectedIdx : moveIdx === 0;
                    return (
                      <div role="gridcell" key={move.code} className="remix-matrix__cell">
                        <button
                          type="button"
                          data-testid={`matrix-move-${move.code.replace(/\s+/g, '-')}`}
                          data-matrix-dim={dim.key}
                          data-matrix-col={moveIdx}
                          tabIndex={isTabStop ? 0 : -1}
                          ref={(node) => {
                            const cellKey = `${dim.key}:${move.code}`;
                            if (node) matrixRefs.current.set(cellKey, node);
                            else matrixRefs.current.delete(cellKey);
                          }}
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
              );
            })}
          </div>
          <p className="field-hint">
            {t('remixMatrixHint')}
          </p>
          </details>
        </div>

        <div className="button-row">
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
              maxLength={FIELD_LIMITS.bookmarkText}
              className="text-area"
              rows={4}
              placeholder={t('remixAiPastePlaceholder')}
              value={aiPasteText}
              onChange={(event) => onAiPasteChange(event.target.value)}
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
                onClick={() => onCopyText(result.summaryText, { key: 'remixCopyStatus' })}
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
