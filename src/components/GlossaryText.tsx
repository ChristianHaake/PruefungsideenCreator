import type { ReactNode } from 'react';
import { GLOSSARY, type GlossaryEntry } from '../data/remixAndGlossary';

const ALIAS_TO_ENTRY = new Map<string, GlossaryEntry>();
const ALL_ALIASES: string[] = [];

for (const entry of GLOSSARY) {
  for (const alias of entry.aliases) {
    ALIAS_TO_ENTRY.set(alias, entry);
    ALL_ALIASES.push(alias);
  }
}

ALL_ALIASES.sort((a, b) => b.length - a.length);

const ESCAPED_ALIASES = ALL_ALIASES.map((a) =>
  a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
);
const GLOSSARY_REGEX = new RegExp(
  `(?<![\\p{L}\\p{N}])(${ESCAPED_ALIASES.join('|')})(?![\\p{L}\\p{N}])`,
  'gu',
);

interface GlossaryTextProps {
  text: string;
  onSelectTerm: (entry: GlossaryEntry, trigger: HTMLElement) => void;
}

export function GlossaryText({ text, onSelectTerm }: GlossaryTextProps) {
  const usedIds = new Set<string>();
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  // Eigene Regex-Instanz pro Aufruf: Der gemeinsame Regex bleibt unveraendert.
  const glossaryRegex = new RegExp(GLOSSARY_REGEX.source, GLOSSARY_REGEX.flags);
  glossaryRegex.lastIndex = 0;
  while ((match = glossaryRegex.exec(text)) !== null) {
    const matchedText = match[0];
    const entry = ALIAS_TO_ENTRY.get(matchedText);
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
