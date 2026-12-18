import type { GlossaryEntry } from '../data/remixAndGlossary';

export interface AliasIndex {
  aliasToEntry: Map<string, GlossaryEntry>;
  source: string;
  flags: string;
}

/** baut den Alias-Index eines Glossars (längste Aliase zuerst). */
export function buildAliasIndex(glossary: readonly GlossaryEntry[]): AliasIndex {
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
 * Verteilt die Glossarverweise einer Karte auf ihre Texte: Jeder Begriff wird
 * nur an seinem ersten Vorkommen in der Karte verlinkt, hoechstens `max`
 * Verweise pro Karte.
 *
 * Rueckgabe: je Textindex die Menge der Begriffs-IDs, die in diesem Text
 * verlinkt werden duerfen.
 */
export function collectLinkTargets(
  texts: readonly string[],
  glossary: readonly GlossaryEntry[],
  max: number,
): ReadonlySet<string>[] {
  const index = buildAliasIndex(glossary);
  const targets: Set<string>[] = texts.map(() => new Set<string>());
  const assigned = new Set<string>();
  let total = 0;

  for (let textIndex = 0; textIndex < texts.length; textIndex += 1) {
    const regex = new RegExp(index.source, index.flags);
    let match: RegExpExecArray | null;
    while ((match = regex.exec(texts[textIndex]!)) !== null) {
      const entry = index.aliasToEntry.get(match[0]);
      if (!entry) continue;
      if (assigned.has(entry.id)) continue;
      if (total >= max) break;
      assigned.add(entry.id);
      total += 1;
      targets[textIndex]!.add(entry.id);
    }
    if (total >= max) break;
  }

  return targets;
}
