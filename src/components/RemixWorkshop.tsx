import { useMemo, useState } from 'react';
import {
  BookmarkPlus,
  CheckCircle2,
  ClipboardCopy,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  REMIX_CONSTANTS,
  REMIX_DIMENSIONS,
  type AiRoleId,
  type GlossaryEntry,
} from '../data/remixAndGlossary';
import {
  buildLocalRemix,
  type LocalRemixOutput,
  type PlannerFilters,
  type RemixDraftInput,
} from '../domain/plannerEngine';
import { buildRemixPrompt } from '../domain/promptGenerator';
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
}

const AI_CODE_TO_ROLE: Record<string, AiRoleId> = {
  'K 01': 'K01',
  'K 02': 'K02',
  'K 03': 'K03',
  'K 04': 'K04',
};

export function RemixWorkshop({
  filters,
  remix,
  onUpdateRemix,
  onSetAiRole,
  onSaveRemixBookmark,
  onSaveAiImportBookmark,
  onCopyText,
  onSelectGlossaryTerm,
}: RemixWorkshopProps) {
  const [result, setResult] = useState<LocalRemixOutput | null>(null);
  const [taskError, setTaskError] = useState('');
  const [aiPasteOpen, setAiPasteOpen] = useState(false);
  const [aiPasteText, setAiPasteText] = useState('');

  const coreGroups = REMIX_DIMENSIONS.filter((d) =>
    ['Z', 'D', 'S'].includes(d.key),
  );
  const evidenceMoves =
    REMIX_DIMENSIONS.find((d) => d.key === 'E')?.moves ?? [];

  // Live-Kopplungs-Ampel: bewertet die aktuelle Auswahl ohne Klick.
  const livePreview = useMemo(() => {
    if (!remix.originalTask.trim()) return null;
    return buildLocalRemix(remix, filters);
  }, [remix, filters]);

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
      setTaskError('Bitte füge zuerst eine bestehende Aufgabenstellung ein.');
      document.getElementById('rm-task')?.focus();
      return;
    }
    setTaskError('');
    setResult(buildLocalRemix(remix, filters));
  };

  const handleCopyPrompt = () => {
    const prompt = buildRemixPrompt(remix, filters);
    onCopyText(
      prompt,
      'Remix-Prompt für Schul-KI kopiert (bitte keine Schülerdaten in externe KI eingeben).',
    );
  };

  const handleSaveExternalAi = () => {
    const trimmed = aiPasteText.trim();
    if (!trimmed) return;
    const base = remix.originalTask.trim();
    const title = base
      ? `KI-Remix: ${base.slice(0, 48)}${base.length > 48 ? ' …' : ''}`
      : 'Externer KI-Entwurf';
    onSaveAiImportBookmark(title, trimmed);
    setAiPasteText('');
    setAiPasteOpen(false);
  };

  return (
    <details className="remix-box">
      <summary>
        Bestehende Aufgabe remixen – Stresstest &amp; Umbau nach dem Aufgaben-Remix 5×4
      </summary>
      <div className="remix-box__body">
        <p className="field-hint">
          <GlossaryText
            text="Füge eine bisherige Aufgabe ein. Die Werkstatt prüft lokal die KI-Anfälligkeit und baut sie mit deiner KI-Setzung (links), einem Zug im Kern und einem Zug in WORAN um. Optional kannst du einen herstellerneutralen Prompt für telli, Fobizz oder andere KI-Tools kopieren."
            onSelectTerm={onSelectGlossaryTerm}
          />
        </p>

        <div className="field-group">
          <label htmlFor="rm-task">Bisherige Aufgabe im Wortlaut</label>
          <textarea
            id="rm-task"
            className="text-area"
            rows={3}
            aria-invalid={taskError ? 'true' : undefined}
            aria-describedby={taskError ? 'rm-task-err' : undefined}
            placeholder="z. B. „Verfasse eine Erörterung zum Thema Handyverbot an Schulen. Abgabe in zwei Wochen.“"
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
          <label htmlFor="rm-kern">Kernleistung (optional, ein Satz)</label>
          <input
            id="rm-kern"
            className="text-input"
            type="text"
            maxLength={500}
            placeholder="Was sollen Lernende können, das ihnen keine KI abnehmen soll?"
            value={remix.corePerformance}
            onChange={(event) =>
              onUpdateRemix({ corePerformance: event.target.value })
            }
          />
        </div>

        <div className="remix-select-row">
          <div className="field-group">
            <label htmlFor="rm-zug">Zug im Kern (WOZU, WAS, WIE)</label>
            <select
              id="rm-zug"
              className="text-input"
              value={remix.coreMoveCode}
              onChange={(event) =>
                onUpdateRemix({ coreMoveCode: event.target.value })
              }
            >
              <option value="">Automatisch passend wählen</option>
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
            <label htmlFor="rm-ev">Zug in WORAN (Evidenz)</label>
            <select
              id="rm-ev"
              className="text-input"
              value={remix.evidenceMoveCode}
              onChange={(event) =>
                onUpdateRemix({ evidenceMoveCode: event.target.value })
              }
            >
              <option value="">Automatisch passend zur Setzung</option>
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
          <h3 className="remix-matrix__title">5×4-Matrix: Züge direkt wählen</h3>
          <p className="remix-matrix__constants">
            <strong>Konstanten:</strong> {REMIX_CONSTANTS.join(' · ')}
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
                <strong>Kopplungs-Check (live):</strong>{' '}
                {livePreview.couplingNote}
              </span>
            </p>
          )}
          <div
            role="grid"
            aria-label="Aufgaben-Remix 5×4-Matrix"
            className="remix-matrix"
          >
            {REMIX_DIMENSIONS.map((dim) => (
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
            Ein Klick wählt den Zug. Ein erneuter Klick auf einen gewählten Zug kehrt zur automatischen Auswahl zurück.
          </p>
        </div>

        <div className="button-row">
          <button
            type="button"
            className="primary-btn"
            onClick={handleGenerateLocal}
          >
            <Wrench size={17} aria-hidden="true" />
            <span>Stresstest &amp; Remix lokal erzeugen</span>
          </button>
          <button
            type="button"
            className="secondary-btn"
            onClick={handleCopyPrompt}
          >
            <ClipboardCopy size={17} aria-hidden="true" />
            <span>Prompt für Schul-KI kopieren</span>
          </button>
          <button
            type="button"
            className="secondary-btn"
            aria-expanded={aiPasteOpen}
            onClick={() => setAiPasteOpen((o) => !o)}
          >
            <Sparkles size={17} aria-hidden="true" />
            <span>KI-Ergebnis auf Merkliste übernehmen</span>
          </button>
        </div>

        {aiPasteOpen && (
          <div className="ai-paste-panel">
            <label htmlFor="rm-ai-paste">
              Antwort deiner Schul-KI hier einfügen (bleibt lokal im Browser)
            </label>
            <textarea
              id="rm-ai-paste"
              className="text-area"
              rows={4}
              placeholder="Füge hier die Ausarbeitung aus telli, Fobizz, ChatGPT oder Claude ein …"
              value={aiPasteText}
              onChange={(event) => setAiPasteText(event.target.value)}
            />
            <div className="button-row">
              <button
                type="button"
                className="primary-btn"
                disabled={!aiPasteText.trim()}
                onClick={handleSaveExternalAi}
              >
                <BookmarkPlus size={17} aria-hidden="true" />
                <span>Auf Merkliste speichern</span>
              </button>
            </div>
          </div>
        )}

        {result && (
          <div className="remix-result" aria-label="Ergebnis des lokalen Aufgaben-Remix">
            <h3>1. Lokaler Stresstest</h3>
            <p>
              <strong>KI-Anfälligkeit: {result.susceptibility}.</strong>{' '}
              {result.susceptibilityReason}
            </p>

            <h3>2. Kernleistung</h3>
            <p>{result.corePerformance}</p>

            <h3>3. Bausteine (Aufgaben-Remix 5×4)</h3>
            <ul className="remix-moves-list">
              <li>
                <strong>Setzung (WOMIT):</strong> {result.settingMove.code}{' '}
                {result.settingMove.name} – {result.settingMove.description}
              </li>
              <li>
                <strong>Zug im Kern:</strong> {result.coreMove.code}{' '}
                {result.coreMove.name} – {result.coreMove.description}
              </li>
              <li>
                <strong>Zug in WORAN:</strong> {result.evidenceMove.code}{' '}
                {result.evidenceMove.name} – {result.evidenceMove.description}
              </li>
            </ul>

            <p
              className={`coupling-callout ${result.couplingPassed ? 'coupling-callout--ok' : 'coupling-callout--warn'}`}
            >
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>
                <strong>
                  Kopplungs-Check{' '}
                  {result.couplingPassed
                    ? 'bestanden:'
                    : 'nachschärfen empfohlen:'}
                </strong>{' '}
                {result.couplingNote}
              </span>
            </p>

            <h3>4. Umgebaute Aufgabenstellung (mit den 3 Konstanten)</h3>
            <blockquote className="task-quote">{result.remixedStudentTask}</blockquote>

            <p className="field-hint">
              <strong>Konstanten:</strong> {REMIX_CONSTANTS.join(' · ')}
            </p>
            <p className="field-hint">
              <strong>Passende Formate:</strong>{' '}
              {result.recommendedFormats.join(' · ')}
            </p>

            <div className="button-row">
              <button
                type="button"
                className="primary-btn"
                onClick={() => onSaveRemixBookmark(result)}
              >
                <BookmarkPlus size={17} aria-hidden="true" />
                <span>Remix auf die Merkliste</span>
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={() =>
                  onCopyText(result.summaryText, 'Aufgaben-Remix in die Zwischenablage kopiert.')
                }
              >
                <ClipboardCopy size={17} aria-hidden="true" />
                <span>Als Text kopieren</span>
              </button>
            </div>
          </div>
        )}

        <p className="field-hint">
          Hintergrund:{' '}
          <a
            href="https://unterrichten.digital/wp-content/uploads/2026/11/Aufgaben-Remix-5x4-KI.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Aufgaben-Remix 5×4 von Hauke Pölert (unterrichten.digital)
          </a>
        </p>
      </div>
    </details>
  );
}
