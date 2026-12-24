import { useRef } from 'react';
import { ClipboardCopy, RefreshCw, Trash2 } from 'lucide-react';
import { useLocaleContext, useT } from '../i18n/context';
import { LOCALES } from '../i18n/locales';
import type { BookmarkEntry } from '../domain/projectCodec';
import type { StatusDescriptor } from '../i18n/ui';

interface BookmarkSectionProps {
  bookmarks: readonly BookmarkEntry[];
  currentContext: string;
  onRemoveBookmark: (id: string) => void;
  onUpdateBookmark: (id: string) => void;
  onCopyText: (text: string, message: StatusDescriptor) => void;
}

/**
 * Merkliste in Schritt 4. Glossar und PDCA stehen nicht mehr hier; das
 * Glossar oeffnet das Header-Panel, PDCA ist ein aufklappbarer Info-Block.
 */
export function BookmarkSection({
  bookmarks,
  currentContext,
  onRemoveBookmark,
  onUpdateBookmark,
  onCopyText,
}: BookmarkSectionProps) {
  const t = useT();
  const { locale } = useLocaleContext();
  const listRef = useRef<HTMLUListElement>(null);

  const handleRemove = (id: string, index: number) => {
    onRemoveBookmark(id);
    requestAnimationFrame(() => {
      const buttons = listRef.current?.querySelectorAll<HTMLButtonElement>(
        'button[data-remove-bookmark]',
      );
      if (!buttons || buttons.length === 0) {
        // Letzter Eintrag geloescht: ohne Fallback faellt der Fokus nach
        // body; die Ueberschrift ist mit tabIndex=-1 fokussierbar.
        document.getElementById('merkliste-heading')?.focus();
        return;
      }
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
    <section className="lower-section" aria-labelledby="merkliste-heading">
      {/* Die Ueberschrift benennt die Sektion fuer Screenreader und dient als
          Fokusrueckgabe; sichtbar ist die Aktionsleiste darunter. */}
      <h2 id="merkliste-heading" tabIndex={-1} className="visually-hidden">
        {t('bookmarkListTitle')}
      </h2>
      <div className="deck-header-bar">
        <p className="deck-header-bar__title">
          {t('bookmarkListTitle')}{' '}
          {bookmarks.length > 0 && (
            <span className="deck-count">({bookmarks.length})</span>
          )}
        </p>
        <button
          type="button"
          className="secondary-btn"
          disabled={bookmarks.length === 0}
          onClick={() =>
            onCopyText(
              bookmarks.map((b) => b.text).join('\n\n———\n\n'),
              { key: 'bookmarkCopyAllStatus' },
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
            // Kontext nur in derselben Sprache vergleichen: nach einem
            // Sprachwechsel unterscheiden sich die Texte, nicht die Auswahl.
            const contextStale =
              item.contextLocale === locale &&
              currentContext.length > 0 &&
              item.context !== currentContext;
            const localeLabel = (code: string) =>
              LOCALES.find((meta) => meta.code === code)?.label ?? code;
            const showsLocale = item.locale !== locale;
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
                        onCopyText(item.text, {
                          key: 'bookmarkCopyStatus',
                          vars: { title: item.title },
                        })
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
  );
}
