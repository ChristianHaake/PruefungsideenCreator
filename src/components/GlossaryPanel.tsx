import { useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { useCatalog } from '../data/catalogHooks';
import { useLocaleContext, useT } from '../i18n/context';
import { AppDialog } from './AppDialog';

interface GlossaryPanelProps {
  open: boolean;
  onClose: () => void;
  /** Begriffs-ID, an der das Panel positioniert wird. */
  targetEntryId: string | null;
  /** Ausloeser fuer die Fokusrueckgabe nach dem Schliessen. */
  returnFocus: React.RefObject<HTMLElement | null>;
}

/**
 * Glossar-Panel mit Suche. Das Panel ersetzt die Glossarliste am Seitenende;
 * Inline-Begriffe im Text oeffnen weiterhin den Definitionsdialog.
 */
export function GlossaryPanel({
  open,
  onClose,
  targetEntryId,
  returnFocus,
}: GlossaryPanelProps) {
  const t = useT();
  const { locale } = useLocaleContext();
  const catalog = useCatalog();
  const [query, setQuery] = useState('');
  const listRef = useRef<HTMLDListElement>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const entries = useMemo(
    () =>
      [...catalog.glossary]
        .sort((a, b) => a.term.localeCompare(b.term, locale))
        .filter(
          (entry) =>
            // Der gezielt geoeffnete Begriff bleibt sichtbar, auch wenn die
            // Suche aus einer frueheren Sitzung noch filtert.
            entry.id === targetEntryId ||
            !normalizedQuery ||
            entry.term.toLowerCase().includes(normalizedQuery) ||
            entry.definition.toLowerCase().includes(normalizedQuery) ||
            entry.aliases.some((alias) =>
              alias.toLowerCase().includes(normalizedQuery),
            ),
        ),
    [catalog.glossary, locale, normalizedQuery, targetEntryId],
  );

  // Das Panel scrollt zum gewaehlten Begriff und markiert ihn kurz.
  useEffect(() => {
    if (!open || !targetEntryId) return;
    let timer: number | undefined;
    const frame = requestAnimationFrame(() => {
      const target = listRef.current?.querySelector<HTMLElement>(
        `[data-entry-id="${targetEntryId}"]`,
      );
      if (!target) return;
      target.scrollIntoView({ block: 'center' });
      target.classList.add('glossary-card--hit');
      // Timer mitraeumen: ein alter Timer duerfte die Markierung des
      // naechsten Treffers nicht vorzeitig loeschen.
      timer = window.setTimeout(
        () => target.classList.remove('glossary-card--hit'),
        2400,
      );
    });
    return () => {
      cancelAnimationFrame(frame);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [open, targetEntryId]);

  return (
    <AppDialog
      open={open}
      preserveScroll={targetEntryId !== null}
      title={t('glossaryPanelTitle')}
      cancelLabel={t('close')}
      onCancel={onClose}
      returnFocus={returnFocus}
      className="app-dialog glossary-panel"
    >
      <p className="field-hint">{t('glossaryPanelHint')}</p>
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
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      {/* dl als Gruppen-Wrapper: gueltiges HTML um die dt/dd-Karten. */}
      <dl ref={listRef} className="glossary-grid glossary-grid--panel">
        {entries.length === 0 ? (
          <div className="glossary-card">
            <dt>{t('glossaryNoResultTitle')}</dt>
            <dd>{t('glossaryNoResultBody')}</dd>
          </div>
        ) : (
          entries.map((entry) => (
            <div
              key={entry.id}
              id={`g-${entry.id}`}
              data-entry-id={entry.id}
              className="glossary-card"
            >
              <dt>{entry.term}</dt>
              <dd>{entry.definition}</dd>
            </div>
          ))
        )}
      </dl>
    </AppDialog>
  );
}
