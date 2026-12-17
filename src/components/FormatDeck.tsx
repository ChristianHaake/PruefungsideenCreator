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
import { formatStudentTask, type ExamFormat } from '../data/formatsCatalog';
import type {
  FormatCategoryId,
  GlossaryEntry,
} from '../data/remixAndGlossary';
import { useCatalog } from '../data/catalogHooks';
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
import { useT } from '../i18n/context';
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

/** Glossar-Anker ueber stabile Eintrags-IDs statt deutscher Aliase. */
function useGlossaryTerm(id: string, fallback: string): string {
  const catalog = useCatalog();
  return catalog.glossary.find((entry) => entry.id === id)?.term ?? fallback;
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
  const t = useT();
  const catalog = useCatalog();
  const eigenleistungTerm = useGlossaryTerm('eigen', 'Eigenleistung');
  const auspraegungTerm = useGlossaryTerm('auspr', 'Ausprägung');
  const bbkTerm = useGlossaryTerm('bbk', 'Bewertungsbaukasten');
  const recommendedCount = scoredFormats.filter((s) => s.isRecommended).length;
  const visibleLimit = filters.showAllFormats
    ? scoredFormats.length
    : Math.max(6, Math.min(9, recommendedCount || 6));
  const visibleFormats = scoredFormats.slice(0, visibleLimit);

  const categoryEntries: ['all' | FormatCategoryId, string][] = [
    ['all', t('formatCategoryAll')],
    ...(Object.entries(catalog.formatCategories) as [FormatCategoryId, string][]),
  ];

  const activeAgileDescriptions = filters.agileMethods.map(
    (id) => `${catalog.agileMethods[id].label}: ${catalog.agileMethods[id].description}`,
  );

  return (
    <section aria-labelledby="deck-heading" className="format-deck-section">
      <div className="deck-header-bar">
        <h2 id="deck-heading">
          {t('formatDeckTitle')}{' '}
          <span className="deck-count">
            {t('formatDeckCount', {
              recommended: recommendedCount,
              total: scoredFormats.length,
            })}
          </span>
        </h2>
        <button
          type="button"
          className="secondary-btn"
          onClick={() =>
            onCopyText(
              buildNewIdeasPrompt(filters, catalog),
              t('formatCopyNewPromptStatus'),
            )
          }
        >
          <Sparkles size={17} aria-hidden="true" />
          <span>{t('formatCopyNewPrompt')}</span>
        </button>
      </div>

      <div
        className="category-bar"
        role="radiogroup"
        aria-label={t('formatCategoryAria')}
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
          {t('formatDeckEmpty')}
        </div>
      ) : (
        <div className="card-deck">
          {visibleFormats.map((item, idx) => {
            const { format } = item;
            const isSaved = bookmarks.some(
              (b) => b.kind === 'format' && b.formatId === format.id,
            );
            const toolkit = buildEvaluationToolkit(format, filters, catalog);
            const taskText = formatStudentTask(
              format,
              filters.topic,
              filters.studentAddress,
              catalog.texts.context,
            );
            const subjectName = catalog.subjects[filters.subject].name;

            return (
              <article
                key={format.id}
                className={`format-card${!item.isRecommended ? ' format-card--low' : ''}`}
              >
                <div className="format-card__tab">
                  {catalog.formatCategories[format.category]}
                </div>

                <h3>{format.title}</h3>

                <div className="fit-meter">
                  <span className="fit-meter__label">
                    {t('formatFitLabel')} <strong>{item.fitPercent}%</strong>
                  </span>
                  <div
                    className="fit-meter__track"
                    role="progressbar"
                    aria-label={t('formatFitAria', { title: format.title })}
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
                        text={eigenleistungTerm}
                        onSelectTerm={onSelectGlossaryTerm}
                      />{' '}
                      {t('formatCouplingEvidenceSuffix')}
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
                  <summary>{t('formatDetailsSummary')}</summary>
                  <div className="card-details__body">
                    <div className="detail-k">
                      {t('formatTaskPromptLabel', {
                        address: t(
                          filters.studentAddress === 'sie'
                            ? 'addressFormalShort'
                            : 'addressInformalShort',
                        ),
                      })}
                    </div>
                    <blockquote className="task-quote">{taskText}</blockquote>

                    <div className="detail-k">
                      <GlossaryText
                        text={auspraegungTerm}
                        onSelectTerm={onSelectGlossaryTerm}
                      />{' '}
                      {t('formatVariantsSuffix')}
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

                    <div className="detail-k">{t('formatFlowLabel')}</div>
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

                    <div className="detail-k">{t('formatExampleLabel')}</div>
                    <p>
                      <GlossaryText
                        text={format.example}
                        onSelectTerm={onSelectGlossaryTerm}
                      />
                    </p>

                    {item.subjectHint && (
                      <>
                        <div className="detail-k">
                          {t('formatSubjectUse', { subject: subjectName })}
                        </div>
                        <p>
                          <GlossaryText
                            text={item.subjectHint}
                            onSelectTerm={onSelectGlossaryTerm}
                          />
                        </p>
                      </>
                    )}

                    <div className="detail-k">{t('formatToolTypesLabel')}</div>
                    <p>{format.tools.join(' · ')}</p>

                    {format.sisterApp && (
                      <p className="sister-app-note">
                        {t('formatSisterAppPrefix')}{' '}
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
                        <strong>{t('formatImportantPrefix')}</strong> {format.didacticWarning}
                      </p>
                    )}

                    <div className="detail-k">
                      <GlossaryText
                        text={bbkTerm}
                        onSelectTerm={onSelectGlossaryTerm}
                      />
                    </div>
                    {toolkit.map((sec) => (
                      <p key={sec.heading} className="bb-row">
                        <strong>{sec.heading}</strong>
                        {sec.items.join(' · ')}
                      </p>
                    ))}

                    <div className="detail-k">{t('formatLegalLabel')}</div>
                    <p>
                      <GlossaryText
                        text={catalog.legalCategoryDescriptions[format.legalCategory]}
                        onSelectTerm={onSelectGlossaryTerm}
                      />
                    </p>
                  </div>
                </details>

                <div className="card-tags">
                  {format.k4.map((k) => (
                    <span key={k}>{catalog.k4Labels[k]}</span>
                  ))}
                  {format.mediaCompetence !== '—' && (
                    <span>
                      <GlossaryText
                        text={`${t('formatMediaCompetencePrefix')} ${format.mediaCompetence}`}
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
                    <span>
                      {isSaved ? t('formatBookmarkSaved') : t('formatBookmarkAdd')}
                    </span>
                  </button>

                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={() =>
                      onCopyText(
                        buildFormatElaborationPrompt(format, filters, catalog),
                        t('formatCopyPromptStatus', { title: format.title }),
                      )
                    }
                  >
                    <ClipboardCopy size={16} aria-hidden="true" />
                    <span>{t('formatCopyPromptButton')}</span>
                  </button>

                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={() => onDownloadFbgConfig(format)}
                    title={t('formatFbgDownloadTitle', { title: format.title })}
                  >
                    <Download size={16} aria-hidden="true" />
                    <span>{t('formatFbgDownloadButton')}</span>
                  </button>

                  <a
                    className="secondary-btn"
                    href="https://fbg.haak3.de/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t('formatFbgOpenAria', { title: format.title })}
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
              ? t('formatShowLess')
              : t('formatShowAll', { n: scoredFormats.length })}
          </button>
        </div>
      )}
    </section>
  );
}
