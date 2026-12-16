import { useRef, useState } from 'react';
import { ClipboardCopy, RefreshCw, Search, Trash2 } from 'lucide-react';
import { GLOSSARY, PDCA_STEPS } from '../data/remixAndGlossary';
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
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const listRef = useRef<HTMLUListElement>(null);

  const normalizedQuery = glossaryQuery.trim().toLowerCase();
  const filteredGlossary = [...GLOSSARY]
    .sort((a, b) => a.term.localeCompare(b.term, 'de'))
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
            Merkliste{' '}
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
                'Alle gemerkten Prüfungsideen als Text kopiert.',
              )
            }
          >
            <ClipboardCopy size={17} aria-hidden="true" />
            <span>Alle als Text kopieren</span>
          </button>
        </div>

        <ul ref={listRef} className="bookmark-list">
          {bookmarks.length === 0 ? (
            <li className="bookmark-empty">
              Noch nichts gemerkt. Mit „Merken“ auf einer Karte oder im
              Aufgaben-Remix legst du Entwürfe für die Fachkonferenz hier ab.
            </li>
          ) : (
            bookmarks.map((item, idx) => {
              const contextStale =
                currentContext.length > 0 && item.context !== currentContext;
              return (
              <li key={item.id} className="bookmark-item">
                <div className="bookmark-item__head">
                  <div>
                    <strong>{item.title}</strong>
                    {item.context && (
                      <small className="bookmark-item__ctx">{item.context}</small>
                    )}
                    {contextStale && (
                      <p className="bookmark-item__stale-hint">
                        Planungskontext geändert: {currentContext}
                      </p>
                    )}
                  </div>
                  <div className="bookmark-item__actions">
                    {contextStale && (
                      <button
                        type="button"
                        className="secondary-btn"
                        aria-label={`„${item.title}“ an den aktuellen Kontext anpassen`}
                        onClick={() => handleUpdate(item.id, idx)}
                      >
                        <RefreshCw size={16} aria-hidden="true" />
                        <span>Aktualisieren</span>
                      </button>
                    )}
                    <button
                      type="button"
                      className="secondary-btn"
                      aria-label={`„${item.title}“ als Text kopieren`}
                      onClick={() =>
                        onCopyText(
                          item.text,
                          `„${item.title}“ in die Zwischenablage kopiert.`,
                        )
                      }
                    >
                      <ClipboardCopy size={16} aria-hidden="true" />
                      <span>Kopieren</span>
                    </button>
                    <button
                      type="button"
                      data-remove-bookmark=""
                      className="secondary-btn secondary-btn--danger"
                      aria-label={`„${item.title}“ von der Merkliste entfernen`}
                      onClick={() => handleRemove(item.id, idx)}
                    >
                      <Trash2 size={16} aria-hidden="true" />
                      <span>Entfernen</span>
                    </button>
                  </div>
                </div>
                <details className="bookmark-item__preview">
                  <summary>Entwurfstext anzeigen</summary>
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
        <h2 id="pdca-heading">An der Schule verankern (PDCA)</h2>
        <p className="field-hint">
          Alternative Leistungsnachweise gelingen nachhaltig als gemeinsamer
          Schulentwicklungsprozess: Die Gesamtkonferenz setzt den Rahmen (§ 34
          Abs. 2 Nr. 5 NSchG), die Fachkonferenz beschließt konkrete Formate
          und Kriterien (§ 35 Abs. 1 NSchG).
        </p>
        <ol className="pdca-grid">
          {PDCA_STEPS.map((step) => (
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
          <h2 id="glossar-heading">Begriffe von A bis Z</h2>
          <div className="glossary-search" role="search">
            <label htmlFor="pic-glossary-search">
              <Search size={16} aria-hidden="true" />
              <span>Begriff suchen</span>
            </label>
            <input
              id="pic-glossary-search"
              className="text-input"
              type="search"
              placeholder="z. B. Evidenz, Setzung, Kolloquium"
              value={glossaryQuery}
              onChange={(event) => setGlossaryQuery(event.target.value)}
            />
          </div>
        </div>
        <p className="field-hint">
          Gepunktet unterstrichene Fachbegriffe in der Werkstatt öffnen ihre
          Erklärung direkt per Klick oder Tastatur.
        </p>
        <dl className="glossary-grid">
          {filteredGlossary.length === 0 ? (
            <div className="glossary-card">
              <dt>Kein Treffer</dt>
              <dd>Bitte passe deinen Suchbegriff an.</dd>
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
