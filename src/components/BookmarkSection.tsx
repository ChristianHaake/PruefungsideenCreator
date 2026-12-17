import { useRef, useState } from 'react';
import { ClipboardCopy, RefreshCw, Search, Trash2 } from 'lucide-react';
import { useCatalog } from '../data/catalogHooks';
import { useLocaleContext, useT } from '../i18n/context';
import { LOCALES } from '../i18n/locales';
import type { BookmarkEntry } from '../domain/projectCodec';

interface BookmarkSectionProps {
  bookmarks: readonly BookmarkEntry[];
  currentContext: string;
  onRemoveBookmark: (id: string) => void;
  onUpdateBookmark: (id: string) => void;
  onCopyText: (text: string, message: string) => void;
}

export function BookmarkSection({
  bookmarks,
  currentContext,
  onRemoveBookmark,
  onUpdateBookmark,
  onCopyText,
}: BookmarkSectionProps) {
  const t = useT();
  const { locale } = useLocaleContext();
  const catalog = useCatalog();
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const listRef = useRef<HTMLUListElement>(null);

  const normalizedQuery = glossaryQuery.trim().toLowerCase();
  const filteredGlossary = [...catalog.glossary]
    .sort((a, b) => a.term.localeCompare(b.term, locale))
    .filter(
      (entry) =>
        !normalizedQuery ||
        entry.term.toLowerCase().includes(normalizedQuery) ||
        entry.definition.toLowerCase().includes(normalizedQuery) ||
        entry.aliases.some((alias) =>
          alias.toLowerCase().includes(normalizedQuery),
        ),
    );

  const handleRemove = (id: string, index: number) => {
    onRemoveBookmark(id);
    requestAnimationFrame(() => {
      const buttons = listRef.current?.querySelectorAll<HTMLButtonElement>(
        'button[data-remove-bookmark]',
      );
      if (!buttons || buttons.length === 0) return;
      const target = buttons[Math.min(index, buttons.length - 1)];
      target?.focus();
    });
  };

  // Nach der Aktualisierung verschwindet der Button; der Fokus
  // kehrt zur verbleibenden Kopieren-Schaltflaeche des Eintrags zurueck.
  const handleUpdate = (id: string, index: number) => {
    onUpdateBookmark(id);
    requestAnimationFrame(() => {
      const item = listRef.current?.children[index] as HTMLElement | undefined;
      item?.querySelector<HTMLButtonElement>('button')?.focus();
    });
  };

  return (
    <div className="lower-sections">
      {/* Merkliste */}
      <section className="lower-section" aria-labelledby="merkliste-heading">
        <div className="deck-header-bar">
          <h2 id="merkliste-heading">
            {t('bookmarkListTitle')}{' '}
            {bookmarks.length > 0 && (
              <span className="deck-count">({bookmarks.length})</span>
            )}
          </h2>
          <button
            type="button"
            className="secondary-btn"
            disabled={bookmarks.length === 0}
            onClick={() =>
              onCopyText(
                bookmarks.map((b) => b.text).join('\n\n———\n\n'),
                t('bookmarkCopyAllStatus'),
              )
            }
          >
            <ClipboardCopy size={17} aria-hidden="true" />
            <span>{t('copyAllBookmarks')}</span>
          </button>
        </div>

        <ul ref={listRef} className="bookmark-list">
          {bookmarks.length === 0 ? (
            <li className="bookmark-empty">
              {t('bookmarkEmpty')}
            </li>
          ) : (
            bookmarks.map((item, idx) => {
              const contextStale =
                currentContext.length > 0 && item.context !== currentContext;
              const localeLabel = (code: string) =>
                LOCALES.find((meta) => meta.code === code)?.label ?? code;
              const showsLocale =
                item.locale !== locale &&
                item.locale !== item.contextLocale;
              const showsContextLocale =
                item.contextLocale !== locale &&
                item.contextLocale !== item.locale;
              return (
              <li key={item.id} className="bookmark-item">
                <div className="bookmark-item__head">
                  <div>
                    <strong>{item.title}</strong>
                    {showsLocale && (
                      <small
                        className="bookmark-item__locale"
                        title={t('bookmarkLocaleBadge', { label: localeLabel(item.locale) })}
                      >
                        {t('bookmarkLocaleBadge', { label: localeLabel(item.locale) })}
                      </small>
                    )}
                    {showsContextLocale && (
                      <small
                        className="bookmark-item__locale"
                        title={t('bookmarkContextLocaleBadge', { label: localeLabel(item.contextLocale) })}
                      >
                        {t('bookmarkContextLocaleBadge', { label: localeLabel(item.contextLocale) })}
                      </small>
                    )}
                    {item.context && (
                      <small className="bookmark-item__ctx">{item.context}</small>
                    )}
                    {contextStale && (
                      <p className="bookmark-item__stale-hint">
                        {t('bookmarkContextChanged', { context: currentContext })}
                      </p>
                    )}
                  </div>
                  <div className="bookmark-item__actions">
                    {contextStale && (
                      <button
                        type="button"
                        className="secondary-btn"
                        aria-label={t('bookmarkUpdateAria', { title: item.title })}
                        onClick={() => handleUpdate(item.id, idx)}
                      >
                        <RefreshCw size={16} aria-hidden="true" />
                        <span>{t('bookmarkUpdateButton')}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      className="secondary-btn"
                      aria-label={t('bookmarkCopyAria', { title: item.title })}
                      onClick={() =>
                        onCopyText(
                          item.text,
                          t('bookmarkCopyStatus', { title: item.title }),
                        )
                      }
                    >
                      <ClipboardCopy size={16} aria-hidden="true" />
                      <span>{t('bookmarkCopyButton')}</span>
                    </button>
                    <button
                      type="button"
                      data-remove-bookmark=""
                      className="secondary-btn secondary-btn--danger"
                      aria-label={t('bookmarkRemoveAria', { title: item.title })}
                      onClick={() => handleRemove(item.id, idx)}
                    >
                      <Trash2 size={16} aria-hidden="true" />
                      <span>{t('bookmarkRemoveButton')}</span>
                    </button>
                  </div>
                </div>
                <details className="bookmark-item__preview">
                  <summary>{t('bookmarkShowDraft')}</summary>
                  <pre className="bookmark-item__pre">{item.text}</pre>
                </details>
              </li>
              );
            })
          )}
        </ul>
      </section>

      {/* PDCA / Schulentwicklung */}
      <section className="lower-section" aria-labelledby="pdca-heading">
        <h2 id="pdca-heading">{t('pdcaHeading')}</h2>
        <p className="field-hint">{t('pdcaIntro')}</p>
        <ol className="pdca-grid">
          {catalog.pdcaSteps.map((step) => (
            <li key={step.phase} className="pdca-card">
              <strong>{step.phase}</strong>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Glossar A-Z */}
      <section
        id="glossar"
        className="lower-section"
        aria-labelledby="glossar-heading"
      >
        <div className="deck-header-bar">
          <h2 id="glossar-heading">{t('glossaryHeading')}</h2>
          <div className="glossary-search" role="search">
            <label htmlFor="pic-glossary-search">
              <Search size={16} aria-hidden="true" />
              <span>{t('glossarySearchLabel')}</span>
            </label>
            <input
              id="pic-glossary-search"
              className="text-input"
              type="search"
              placeholder={t('glossarySearchPlaceholder')}
              value={glossaryQuery}
              onChange={(event) => setGlossaryQuery(event.target.value)}
            />
          </div>
        </div>
        <p className="field-hint">
          {t('glossaryHint')}
        </p>
        <dl className="glossary-grid">
          {filteredGlossary.length === 0 ? (
            <div className="glossary-card">
              <dt>{t('glossaryNoResultTitle')}</dt>
              <dd>{t('glossaryNoResultBody')}</dd>
            </div>
          ) : (
            filteredGlossary.map((entry) => (
              <div
                key={entry.id}
                id={`g-${entry.id}`}
                className="glossary-card"
              >
                <dt>{entry.term}</dt>
                <dd>{entry.definition}</dd>
              </div>
            ))
          )}
        </dl>
      </section>
    </div>
  );
}
