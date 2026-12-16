import {
  AlertTriangle,
  Check,
  ClipboardCopy,
  Download,
  ExternalLink,
  Info,
  Sparkles,
  Star,
} from 'lucide-react';
import { SUBJECTS } from '../data/curriculaNds';
import { formatStudentTask, type ExamFormat } from '../data/formatsCatalog';
import {
  AGILE_METHODS,
  FORMAT_CATEGORIES,
  K4_LABELS,
  LEGAL_CATEGORY_DESCRIPTIONS,
  type FormatCategoryId,
  type GlossaryEntry,
} from '../data/remixAndGlossary';
import {
  buildEvaluationToolkit,
  type PlannerFilters,
  type ScoredFormat,
} from '../domain/plannerEngine';
import {
  buildFormatElaborationPrompt,
  buildNewIdeasPrompt,
} from '../domain/promptGenerator';
import type { BookmarkEntry } from '../domain/projectCodec';
import { GlossaryText } from './GlossaryText';

interface FormatDeckProps {
  filters: PlannerFilters;
  scoredFormats: ScoredFormat[];
  bookmarks: readonly BookmarkEntry[];
  onUpdateFilters: (patch: Partial<PlannerFilters>) => void;
  onToggleBookmark: (scored: ScoredFormat) => void;
  onDownloadFbgConfig: (format: ExamFormat) => void;
  onCopyText: (text: string, message: string) => void;
  onSelectGlossaryTerm: (entry: GlossaryEntry, trigger: HTMLElement) => void;
}

export function FormatDeck({
  filters,
  scoredFormats,
  bookmarks,
  onUpdateFilters,
  onToggleBookmark,
  onDownloadFbgConfig,
  onCopyText,
  onSelectGlossaryTerm,
}: FormatDeckProps) {
  const recommendedCount = scoredFormats.filter((s) => s.isRecommended).length;
  const visibleLimit = filters.showAllFormats
    ? scoredFormats.length
    : Math.max(6, Math.min(9, recommendedCount || 6));
  const visibleFormats = scoredFormats.slice(0, visibleLimit);

  const categoryEntries: ['all' | FormatCategoryId, string][] = [
    ['all', 'Alle'],
    ...(Object.entries(FORMAT_CATEGORIES) as [FormatCategoryId, string][]),
  ];

  const activeAgileDescriptions = filters.agileMethods.map(
    (id) => `${AGILE_METHODS[id].label}: ${AGILE_METHODS[id].description}`,
  );

  return (
    <section aria-labelledby="deck-heading" className="format-deck-section">
      <div className="deck-header-bar">
        <h2 id="deck-heading">
          Passende Formate{' '}
          <span className="deck-count">
            ({recommendedCount} von {scoredFormats.length})
          </span>
        </h2>
        <button
          type="button"
          className="secondary-btn"
          onClick={() =>
            onCopyText(
              buildNewIdeasPrompt(filters),
              'Prompt für eigene Formatideen kopiert (für telli, Fobizz, Claude o. ä.).',
            )
          }
        >
          <Sparkles size={17} aria-hidden="true" />
          <span>Prompt für neue Ideen kopieren</span>
        </button>
      </div>

      <div
        className="category-bar"
        role="radiogroup"
        aria-label="Produktdimension filtern"
      >
        {categoryEntries.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="radio"
            className="filter-chip"
            aria-checked={filters.categoryFilter === id}
            onClick={() => onUpdateFilters({ categoryFilter: id })}
          >
            {label}
          </button>
        ))}
      </div>

      {visibleFormats.length === 0 ? (
        <div className="empty-deck">
          Keine Formate in dieser Kategorie gefunden.
        </div>
      ) : (
        <div className="card-deck">
          {visibleFormats.map((item, idx) => {
            const { format } = item;
            const isSaved = bookmarks.some(
              (b) => b.kind === 'format' && b.formatId === format.id,
            );
            const toolkit = buildEvaluationToolkit(format, filters);
            const taskText = formatStudentTask(
              format,
              filters.topic,
              filters.studentAddress,
            );
            const subjectName = SUBJECTS[filters.subject].name;

            return (
              <article
                key={format.id}
                className={`format-card${!item.isRecommended ? ' format-card--low' : ''}`}
              >
                <div className="format-card__tab">
                  {FORMAT_CATEGORIES[format.category]}
                </div>

                <h3>{format.title}</h3>

                <div className="fit-meter">
                  <span className="fit-meter__label">
                    Passung: <strong>{item.fitPercent}%</strong>
                  </span>
                  <div
                    className="fit-meter__track"
                    role="progressbar"
                    aria-label={`Passung für ${format.title}`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={item.fitPercent}
                  >
                    <div
                      className="fit-meter__fill"
                      style={{ width: `${item.fitPercent}%` }}
                    />
                  </div>
                </div>

                <p className="format-card__desc">
                  <GlossaryText
                    text={format.shortDescription}
                    onSelectTerm={onSelectGlossaryTerm}
                  />
                </p>

                <ul className="fit-reasons">
                  {item.reasons.map((r) => (
                    <li key={r} className="fit-reasons__ok">
                      <Check size={15} aria-hidden="true" />
                      <span>
                        <GlossaryText
                          text={r}
                          onSelectTerm={onSelectGlossaryTerm}
                        />
                      </span>
                    </li>
                  ))}
                  {item.warnings.map((w) => (
                    <li key={w} className="fit-reasons__warn">
                      <AlertTriangle size={15} aria-hidden="true" />
                      <span>
                        <GlossaryText
                          text={w}
                          onSelectTerm={onSelectGlossaryTerm}
                        />
                      </span>
                    </li>
                  ))}
                </ul>

                <div
                  className={`coupling-callout coupling-callout--${item.coupling.level}`}
                >
                  <Info size={16} aria-hidden="true" />
                  <div>
                    <strong>
                      <GlossaryText
                        text="Eigenleistung"
                        onSelectTerm={onSelectGlossaryTerm}
                      />{' '}
                      sichtbar durch:
                    </strong>{' '}
                    <GlossaryText
                      text={item.coupling.evidenceSummary}
                      onSelectTerm={onSelectGlossaryTerm}
                    />
                    <br />
                    <GlossaryText
                      text={item.coupling.message}
                      onSelectTerm={onSelectGlossaryTerm}
                    />
                  </div>
                </div>

                <details className="card-details" open={idx === 0}>
                  <summary>Aufgabe, Ablauf &amp; Bewertungsbaukasten</summary>
                  <div className="card-details__body">
                    <div className="detail-k">
                      Aufgabenimpuls ({filters.studentAddress === 'sie' ? 'Sie' : 'du/ihr'})
                    </div>
                    <blockquote className="task-quote">{taskText}</blockquote>

                    <div className="detail-k">
                      <GlossaryText
                        text="Ausprägung"
                        onSelectTerm={onSelectGlossaryTerm}
                      />{' '}
                      &amp; Varianten
                    </div>
                    <p>
                      <GlossaryText
                        text={format.variants}
                        onSelectTerm={onSelectGlossaryTerm}
                      />
                    </p>
                    {activeAgileDescriptions.length > 0 &&
                      format.timeNeeded >= 2 && (
                        <ul>
                          {activeAgileDescriptions.map((note) => (
                            <li key={note}>
                              <GlossaryText
                                text={note}
                                onSelectTerm={onSelectGlossaryTerm}
                              />
                            </li>
                          ))}
                        </ul>
                      )}

                    <div className="detail-k">Ablauf: Wie funktioniert es?</div>
                    <ol>
                      {format.steps.map((step) => (
                        <li key={step}>
                          <GlossaryText
                            text={step}
                            onSelectTerm={onSelectGlossaryTerm}
                          />
                        </li>
                      ))}
                    </ol>

                    <div className="detail-k">Praxisbeispiel</div>
                    <p>
                      <GlossaryText
                        text={format.example}
                        onSelectTerm={onSelectGlossaryTerm}
                      />
                    </p>

                    {item.subjectHint && (
                      <>
                        <div className="detail-k">Einsatz in {subjectName}</div>
                        <p>
                          <GlossaryText
                            text={item.subjectHint}
                            onSelectTerm={onSelectGlossaryTerm}
                          />
                        </p>
                      </>
                    )}

                    <div className="detail-k">Werkzeugtypen</div>
                    <p>{format.tools.join(' · ')}</p>

                    {format.sisterApp && (
                      <p className="sister-app-note">
                        Passendes Werkzeug aus der haak3-Familie:{' '}
                        <a
                          href={format.sisterApp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {format.sisterApp.name}
                        </a>{' '}
                        – {format.sisterApp.note}
                      </p>
                    )}

                    {format.didacticWarning && (
                      <p className="didactic-warning">
                        <strong>Wichtig:</strong> {format.didacticWarning}
                      </p>
                    )}

                    <div className="detail-k">
                      <GlossaryText
                        text="Bewertungsbaukasten"
                        onSelectTerm={onSelectGlossaryTerm}
                      />
                    </div>
                    {toolkit.map((sec) => (
                      <p key={sec.heading} className="bb-row">
                        <strong>{sec.heading}</strong>
                        {sec.items.join(' · ')}
                      </p>
                    ))}

                    <div className="detail-k">Rechtlicher Rahmen</div>
                    <p>
                      <GlossaryText
                        text={LEGAL_CATEGORY_DESCRIPTIONS[format.legalCategory]}
                        onSelectTerm={onSelectGlossaryTerm}
                      />
                    </p>
                  </div>
                </details>

                <div className="card-tags">
                  {format.k4.map((k) => (
                    <span key={k}>{K4_LABELS[k]}</span>
                  ))}
                  {format.mediaCompetence !== '—' && (
                    <span>
                      <GlossaryText
                        text={`Medienkompetenz: ${format.mediaCompetence}`}
                        onSelectTerm={onSelectGlossaryTerm}
                      />
                    </span>
                  )}
                </div>

                <div className="card-actions">
                  <button
                    type="button"
                    className={isSaved ? 'primary-btn' : 'secondary-btn'}
                    aria-pressed={isSaved}
                    onClick={() => onToggleBookmark(item)}
                  >
                    <Star size={16} aria-hidden="true" />
                    <span>{isSaved ? 'Gemerkt' : 'Merken'}</span>
                  </button>

                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={() =>
                      onCopyText(
                        buildFormatElaborationPrompt(format, filters),
                        `KI-Prompt für „${format.title}“ kopiert (ohne direkte KI-Bindung).`,
                      )
                    }
                  >
                    <ClipboardCopy size={16} aria-hidden="true" />
                    <span>Prompt für KI</span>
                  </button>

                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={() => onDownloadFbgConfig(format)}
                    title={`Fertige Config v5 für Feedbackbogen-Generator (${format.title}) herunterladen`}
                  >
                    <Download size={16} aria-hidden="true" />
                    <span>Bewertungsbogen (.json)</span>
                  </button>

                  <a
                    className="secondary-btn"
                    href="https://fbg.haak3.de/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Feedbackbogen-Generator öffnen für ${format.title} (öffnet in neuem Tab)`}
                  >
                    <span>fbg.haak3.de</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {(scoredFormats.length > visibleLimit || filters.showAllFormats) && (
        <div className="deck-more-wrap">
          <button
            type="button"
            className="secondary-btn"
            onClick={() =>
              onUpdateFilters({ showAllFormats: !filters.showAllFormats })
            }
          >
            {filters.showAllFormats
              ? 'Nur die passendsten zeigen'
              : `Alle ${scoredFormats.length} Formate zeigen`}
          </button>
        </div>
      )}
    </section>
  );
}
