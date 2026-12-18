import { useMemo, type ReactNode } from 'react';
import type { GlossaryEntry } from '../data/remixAndGlossary';
import { useCatalog } from '../data/catalogHooks';
import { buildAliasIndex } from './glossaryLinks';

interface GlossaryTextProps {
  text: string;
  onSelectTerm: (entry: GlossaryEntry, trigger: HTMLElement) => void;
  /**
   * Begriffs-IDs, die in diesem Text verlinkt werden duerfen. Ohne diese
   * Einschraenkung wird jeder Begriff an seinem ersten Vorkommen im Text
   * verlinkt.
   */
  linkable?: ReadonlySet<string>;
}

/**
 * Hebt Glossarbegriffe im Text hervor. Aliase und Eintraege kommen aus dem
 * aktiven Katalog (#34); die Regex wird je Sprache aufgebaut.
 */
export function GlossaryText({ text, onSelectTerm, linkable }: GlossaryTextProps) {
  const catalog = useCatalog();
  const index = useMemo(
    () => buildAliasIndex(catalog.glossary),
    [catalog.glossary],
  );

  const usedIds = new Set<string>();
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  // Eigene Regex-Instanz pro Aufruf: Der gemeinsame Regex bleibt unveraendert.
  const glossaryRegex = new RegExp(index.source, index.flags);
  glossaryRegex.lastIndex = 0;
  while ((match = glossaryRegex.exec(text)) !== null) {
    const matchedText = match[0];
    const entry = index.aliasToEntry.get(matchedText);
    if (!entry) continue;
    if (usedIds.has(entry.id)) continue;
    if (linkable && !linkable.has(entry.id)) continue;
    usedIds.add(entry.id);

    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    nodes.push(
      <button
        key={`${entry.id}-${match.index}`}
        type="button"
        className="glossary-term"
        aria-haspopup="dialog"
        onClick={(event) => onSelectTerm(entry, event.currentTarget)}
      >
        {matchedText}
      </button>,
    );
    lastIndex = match.index + matchedText.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return <>{nodes}</>;
}
