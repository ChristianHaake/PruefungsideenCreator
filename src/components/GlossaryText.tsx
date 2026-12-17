import { useMemo, type ReactNode } from 'react';
import type { GlossaryEntry } from '../data/remixAndGlossary';
import { useCatalog } from '../data/catalogHooks';

interface GlossaryTextProps {
  text: string;
  onSelectTerm: (entry: GlossaryEntry, trigger: HTMLElement) => void;
}

function buildAliasIndex(glossary: readonly GlossaryEntry[]) {
  const aliasToEntry = new Map<string, GlossaryEntry>();
  const allAliases: string[] = [];
  for (const entry of glossary) {
    for (const alias of entry.aliases) {
      aliasToEntry.set(alias, entry);
      allAliases.push(alias);
    }
  }
  allAliases.sort((a, b) => b.length - a.length);
  const escaped = allAliases.map((a) => a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const source = `(?<![\\p{L}\\p{N}])(${escaped.join('|')})(?![\\p{L}\\p{N}])`;
  return { aliasToEntry, source, flags: 'gu' };
}

/**
 * Hebt Glossarbegriffe im Text hervor. Aliase und Eintraege kommen aus dem
 * aktiven Katalog (#34); die Regex wird je Sprache aufgebaut.
 */
export function GlossaryText({ text, onSelectTerm }: GlossaryTextProps) {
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
    if (!entry || usedIds.has(entry.id)) {
      continue;
    }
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
