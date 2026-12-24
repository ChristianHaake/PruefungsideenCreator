import { useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  ClipboardCopy,
  Download,
  ExternalLink,
  Info,
  MoreVertical,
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
import type { StatusDescriptor } from '../i18n/ui';
import { AppDialog } from './AppDialog';
import { CardOverflowMenu } from './CardOverflowMenu';
import { GlossaryText } from './GlossaryText';
import { collectLinkTargets } from './glossaryLinks';

interface FormatDeckProps {
  filters: PlannerFilters;
  scoredFormats: ScoredFormat[];
  bookmarks: readonly BookmarkEntry[];
  onUpdateFilters: (patch: Partial<PlannerFilters>) => void;
  onToggleBookmark: (scored: ScoredFormat) => void;
  onDownloadFbgConfig: (format: ExamFormat) => void;
  onCopyText: (text: string, message: StatusDescriptor) => void;
  onSelectGlossaryTerm: (entry: GlossaryEntry, trigger: HTMLElement) => void;
}

/** Glossar-Anker ueber stabile Eintrags-IDs statt deutscher Aliase. */
function useGlossaryTerm(id: string, fallback: string): string {
  const catalog = useCatalog();
  return catalog.glossary.find((entry) => entry.id === id)?.term ?? fallback;
}

interface FormatCardProps {
  item: ScoredFormat;
  filters: PlannerFilters;
  isSaved: boolean;
  showFitMeter: boolean;
  onToggleBookmark: (scored: ScoredFormat) => void;
  onDownloadFbgConfig: (format: ExamFormat) => void;
  onCopyText: (text: string, message: StatusDescriptor) => void;
  onSelectGlossaryTerm: (entry: GlossaryEntry, trigger: HTMLElement) => void;
}

/**
 * Ergebniskarte. Sie traegt die Entscheidung: Titel, ein Satz, hoechstens ein
 * Grund und eine Warnung, Aufgabenimpuls und sichtbare Aktionen. Die
 * Begruendung bleibt im Detaildialog.
 */
function FormatCard({
  item,
  filters,
  isSaved,
  showFitMeter,
  onToggleBookmark,
  onDownloadFbgConfig,
  onCopyText,
  onSelectGlossaryTerm,
}: FormatCardProps) {
  const t = useT();
  const catalog = useCatalog();
  const { format } = item;
  const [detailsOpen, setDetailsOpen] = useState(false);
  const detailsTriggerRef = useRef<HTMLButtonElement>(null);

  // Genau ein modaler Dialog: Ein Glossarbegriff im Detaildialog schliesst
  // den Dialog. Die Fokusrueckgabe traegt der Details-Knopf der Karte,
  // weil er auch nach dem Schliessen montiert bleibt.
  const handleCardGlossaryTerm = (entry: GlossaryEntry, trigger: HTMLElement) => {
    if (detailsOpen) {
      setDetailsOpen(false);
      onSelectGlossaryTerm(entry, detailsTriggerRef.current ?? trigger);
      return;
    }
    onSelectGlossaryTerm(entry, trigger);
  };

  const eigenleistungTerm = useGlossaryTerm('eigen', 'Eigenleistung');
  const auspraegungTerm = useGlossaryTerm('auspr', 'Ausprägung');
  const bbkTerm = useGlossaryTerm('bbk', 'Bewertungsbaukasten');

  const toolkit = buildEvaluationToolkit(format, filters, catalog);
  const taskText = formatStudentTask(
    format,
    filters.topic,
    filters.studentAddress,
    catalog.texts.context,
  );
  const subjectName = catalog.subjects[filters.subject].name;
  const address = t(
    filters.studentAddress === 'sie'
      ? 'addressFormalShort'
      : 'addressInformalShort',
  );
  const activeAgileDescriptions = filters.agileMethods.map(
    (id) => `${catalog.agileMethods[id].label}: ${catalog.agileMethods[id].description}`,
  );

  // Hoechstens ein Grund und eine Warnung. Die Warnung steht vorn.
  const reason = item.reasons[0] ?? null;
  const warning = item.warnings[0] ?? null;

  // Glossarverweise je Karte: nur das erste Vorkommen, hoechstens fuenf.
  const mediaText =
    format.mediaCompetence !== '—'
      ? `${t('formatMediaCompetencePrefix')} ${format.mediaCompetence}`
      : '';
  const cardTexts = [
    format.shortDescription,
    ...(warning ? [warning] : []),
    ...(reason ? [reason] : []),
    eigenleistungTerm,
    item.coupling.message,
    mediaText,
  ];
  const linkTargets = collectLinkTargets(cardTexts, catalog.glossary, 5);
  const descLinkable = linkTargets[0];
  let linkIndex = 1;
  const warningLinkable = warning ? linkTargets[linkIndex++] : undefined;
  const reasonLinkable = reason ? linkTargets[linkIndex++] : undefined;
  const eigenLinkable = linkTargets[linkIndex++];
  const couplingLinkable = linkTargets[linkIndex++];
  const mediaLinkable = linkTargets[linkIndex];

  return (
    <>
      <article
        className={`format-card${!item.isRecommended ? ' format-card--low' : ''}`}
      >
        <div className="format-card__tab">
          {catalog.formatCategories[format.category]}
        </div>

        <h3>{format.title}</h3>

        {showFitMeter ? (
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
        ) : (
          <p className="fit-equal">{t('formatFitEqual')}</p>
        )}

        <p className="format-card__desc">
          <GlossaryText
            text={format.shortDescription}
            onSelectTerm={handleCardGlossaryTerm}
            linkable={descLinkable}
          />
        </p>

        <details className="card-task" open>
          <summary>{t('formatTaskPromptLabel', { address })}</summary>
          <blockquote className="task-quote">{taskText}</blockquote>
        </details>

        {warning && (
          <ul className="fit-reasons">
            <li className="fit-reasons__warn">
              <AlertTriangle size={15} aria-hidden="true" />
              <span>
                <GlossaryText
                  text={warning}
                  onSelectTerm={handleCardGlossaryTerm}
                  linkable={warningLinkable}
                />
              </span>
            </li>
          </ul>
        )}

        {item.coupling.level === 'warn' && (
          <p className="format-card__coupling format-card__coupling--warn">
            <Info size={16} aria-hidden="true" />
            <span>
              <strong>
                <GlossaryText
                  text={eigenleistungTerm}
                  onSelectTerm={handleCardGlossaryTerm}
                  linkable={eigenLinkable}
                />{' '}
                {t('formatCouplingEvidenceSuffix')}
              </strong>{' '}
              <GlossaryText
                text={item.coupling.message}
                onSelectTerm={handleCardGlossaryTerm}
                linkable={couplingLinkable}
              />
            </span>
          </p>
        )}

        <details className="card-why">
          <summary>{t('cardWhyTitle')}</summary>
          <div className="card-why__body">
            {reason && (
              <ul className="fit-reasons">
                <li className="fit-reasons__ok">
                  <Check size={15} aria-hidden="true" />
                  <span>
                    <GlossaryText
                      text={reason}
                      onSelectTerm={handleCardGlossaryTerm}
                      linkable={reasonLinkable}
                    />
                  </span>
                </li>
              </ul>
            )}

            {item.coupling.level !== 'warn' && (
              <p className="format-card__coupling format-card__coupling--ok">
                <Info size={16} aria-hidden="true" />
                <span>
                  <strong>
                    <GlossaryText
                      text={eigenleistungTerm}
                      onSelectTerm={handleCardGlossaryTerm}
                      linkable={eigenLinkable}
                    />{' '}
                    {t('formatCouplingEvidenceSuffix')}
                  </strong>{' '}
                  <GlossaryText
                    text={item.coupling.message}
                    onSelectTerm={handleCardGlossaryTerm}
                    linkable={couplingLinkable}
                  />
                </span>
              </p>
            )}
          </div>
        </details>

        <div className="card-tags">
          {format.k4.map((k) => (
            <span key={k}>{catalog.k4Labels[k]}</span>
          ))}
          {format.mediaCompetence !== '—' && (
            <span>
              <GlossaryText
                text={mediaText}
                onSelectTerm={handleCardGlossaryTerm}
                linkable={mediaLinkable}
              />
            </span>
          )}
        </div>

        <div className="card-actions">
          <button
            type="button"
            className="primary-btn"
            aria-pressed={isSaved}
            onClick={() => onToggleBookmark(item)}
          >
            <Star size={16} aria-hidden="true" />
            <span>
              {isSaved ? t('formatBookmarkSaved') : t('formatBookmarkAdd')}
            </span>
          </button>

          <button
            ref={detailsTriggerRef}
            type="button"
            className="secondary-btn"
            onClick={() => setDetailsOpen(true)}
          >
            <span>{t('cardDetailsButton')}</span>
          </button>

          <CardOverflowMenu
            label={t('cardMoreActionsLabel', { title: format.title })}
            trigger={<MoreVertical size={17} aria-hidden="true" />}
          >
            <button
              type="button"
              role="menuitem"
              onClick={() =>
                onCopyText(buildFormatElaborationPrompt(format, filters, catalog), {
                  key: 'formatCopyPromptStatus',
                  vars: { title: format.title },
                })
              }
            >
              <ClipboardCopy size={17} aria-hidden="true" />
              <span>{t('formatCopyPromptButton')}</span>
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => onDownloadFbgConfig(format)}
              title={t('formatFbgDownloadTitle', { title: format.title })}
            >
              <Download size={17} aria-hidden="true" />
              <span>{t('formatFbgDownloadButton')}</span>
            </button>
            <a
              href="https://fbg.haak3.de/"
              target="_blank"
              rel="noopener noreferrer"
              role="menuitem"
              aria-label={t('formatFbgOpenAria', { title: format.title })}
            >
              <ExternalLink size={17} aria-hidden="true" />
              <span>fbg.haak3.de</span>
            </a>
          </CardOverflowMenu>
        </div>
      </article>

      <AppDialog
        open={detailsOpen}
        title={t('cardDetailsTitle', { title: format.title })}
        cancelLabel={t('close')}
        onCancel={() => setDetailsOpen(false)}
        returnFocus={detailsTriggerRef}
        className="app-dialog card-details-dialog"
      >
        <div className="detail-k">
          {t('formatTaskPromptLabel', { address })}
        </div>
        <blockquote className="task-quote">{taskText}</blockquote>

        <div className="detail-k">
          {auspraegungTerm} {t('formatVariantsSuffix')}
        </div>
        <p>
          <GlossaryText
            text={format.variants}
            onSelectTerm={handleCardGlossaryTerm}
          />
        </p>
        {activeAgileDescriptions.length > 0 && format.timeNeeded >= 2 && (
          <ul>
            {activeAgileDescriptions.map((note) => (
              <li key={note}>
                <GlossaryText
                  text={note}
                  onSelectTerm={handleCardGlossaryTerm}
                />
              </li>
            ))}
          </ul>
        )}

        <div className="detail-k">{t('formatFlowLabel')}</div>
        <ol>
          {format.steps.map((step) => (
            <li key={step}>
              <GlossaryText text={step} onSelectTerm={handleCardGlossaryTerm} />
            </li>
          ))}
        </ol>

        <div className="detail-k">{t('formatExampleLabel')}</div>
        <p>
          <GlossaryText text={format.example} onSelectTerm={handleCardGlossaryTerm} />
        </p>

        {item.subjectHint && (
          <>
            <div className="detail-k">
              {t('formatSubjectUse', { subject: subjectName })}
            </div>
            <p>
              <GlossaryText
                text={item.subjectHint}
                onSelectTerm={handleCardGlossaryTerm}
              />
            </p>
          </>
        )}

        <div className="detail-k">{t('formatToolTypesLabel')}</div>
        <p>{format.tools.join(' · ')}</p>

        {format.sisterApp && (
          <p className="sister-app-note">
            {t('formatSisterAppPrefix')}{' '}
            <a href={format.sisterApp.url} target="_blank" rel="noopener noreferrer">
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
          <GlossaryText text={bbkTerm} onSelectTerm={handleCardGlossaryTerm} />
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
            onSelectTerm={handleCardGlossaryTerm}
          />
        </p>
      </AppDialog>
    </>
  );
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
  const recommendedCount = scoredFormats.filter((s) => s.isRecommended).length;
  const visibleLimit = filters.showAllFormats
    ? scoredFormats.length
    : Math.max(6, Math.min(9, recommendedCount || 6));
  const visibleFormats = scoredFormats.slice(0, visibleLimit);
  const fitValues = visibleFormats.map((item) => item.fitPercent);
  const fitSpread =
    fitValues.length > 0 ? Math.max(...fitValues) - Math.min(...fitValues) : 0;
  const showFitMeter = fitSpread >= 5;

  const categoryRefs = useRef(new Map<'all' | FormatCategoryId, HTMLButtonElement>());
  const categoryEntries: ['all' | FormatCategoryId, string][] = [
    ['all', t('formatCategoryAll')],
    ...(Object.entries(catalog.formatCategories) as [FormatCategoryId, string][]),
  ];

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
            onCopyText(buildNewIdeasPrompt(filters, catalog), {
              key: 'formatCopyNewPromptStatus',
            })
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
        onKeyDown={(event) => {
          // Radiogroup mit wanderndem Tabstopp: nur die ausgewaehlte
          // Kategorie ist im Tabstopp, Pfeiltasten wechseln die Auswahl.
          const index = categoryEntries.findIndex(
            ([id]) => id === filters.categoryFilter,
          );
          if (index < 0) return;
          let nextIndex: number | null = null;
          if (event.key === 'ArrowRight' || event.key === 'ArrowDown')
            nextIndex = (index + 1) % categoryEntries.length;
          else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
            nextIndex = (index - 1 + categoryEntries.length) % categoryEntries.length;
          if (nextIndex === null) return;
          event.preventDefault();
          const [nextId] = categoryEntries[nextIndex]!;
          onUpdateFilters({ categoryFilter: nextId });
          requestAnimationFrame(() => {
            categoryRefs.current
              .get(nextId)
              ?.focus();
          });
        }}
      >
        {categoryEntries.map(([id, label]) => {
          const checked = filters.categoryFilter === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              className="filter-chip"
              aria-checked={checked}
              tabIndex={checked ? 0 : -1}
              ref={(node) => {
                if (node) categoryRefs.current.set(id, node);
                else categoryRefs.current.delete(id);
              }}
              onClick={() => onUpdateFilters({ categoryFilter: id })}
            >
              {label}
            </button>
          );
        })}
      </div>

      {visibleFormats.length === 0 ? (
        <div className="empty-deck">
          {t('formatDeckEmpty')}
        </div>
      ) : (
        <div className="card-deck">
          {visibleFormats.map((item) => {
            const { format } = item;
            const isSaved = bookmarks.some(
              (b) => b.kind === 'format' && b.formatId === format.id,
            );
            return (
              <FormatCard
                key={format.id}
                item={item}
                filters={filters}
                isSaved={isSaved}
                showFitMeter={showFitMeter}
                onToggleBookmark={onToggleBookmark}
                onDownloadFbgConfig={onDownloadFbgConfig}
                onCopyText={onCopyText}
                onSelectGlossaryTerm={onSelectGlossaryTerm}
              />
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
