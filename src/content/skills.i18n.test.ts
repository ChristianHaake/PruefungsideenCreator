import { describe, expect, it } from 'vitest';
import { loadCatalog, resetCatalogCache } from '../data/catalog';
import type { Catalog } from '../data/catalog';
import { validateProjectData } from '../domain/projectCodec';
import { loadSkills } from './skills';

const LOCALES = ['en', 'fr', 'es', 'nl'] as const;

/** Bindende Markierungsbegriffe je Locale (Datenschutz + Anbieterneutralitaet). */
const MARKERS = {
  en: {
    privacy: /personal student data/i,
    neutral: /vendor-neutral|independent of any (provider|vendor)/i,
  },
  fr: {
    privacy: /données personnelles d’élèves/i,
    neutral: /indépendant de tout fournisseur|sans lien avec un fournisseur/i,
  },
  es: {
    privacy: /datos personales del alumnado/i,
    neutral: /neutral respecto a proveedores|independiente de proveedores/i,
  },
  nl: {
    privacy: /persoonsgegevens van leerlingen/i,
    neutral: /leveranciersonafhankelijk/i,
  },
};

function normalize(text: string): string {
  return text.replace(/[\u00a0]/g, ' ').replace(/\s+/g, ' ').trim();
}

function extractJsonBlock(markdown: string): string {
  const match = markdown.match(/```json\s*\n([\s\S]*?)\n```/);
  expect(match, 'JSON-Block vorhanden').not.toBeNull();
  return match![1]!;
}

function frontmatter(markdown: string): string {
  const match = markdown.match(/^---\n([\s\S]*?)\n---/);
  expect(match, 'Frontmatter vorhanden').not.toBeNull();
  return match![1]!;
}

async function loadAll(locale: (typeof LOCALES)[number]) {
  resetCatalogCache();
  const [catalog, skills] = await Promise.all([
    loadCatalog(locale) as Promise<Catalog>,
    loadSkills(locale),
  ]);
  return { catalog, skills };
}

describe('Skill-Lokalisierung und 5×4-Parität (#36)', () => {
  it.each(LOCALES)('Ausarbeitungs-Skill %s ist wortgleich mit dem Remix-Overlay', async (locale) => {
    const { catalog, skills } = await loadAll(locale);
    const skill = skills.find((s) => s.id === 'pruefungsideen-ausarbeitung');
    expect(skill).toBeDefined();
    const text = normalize(skill!.content);

    for (const dimension of catalog.remixDimensions) {
      expect(text).toContain(normalize(dimension.title));
      for (const move of dimension.moves) {
        expect(text).toContain(`${move.code} ${normalize(move.name)}: ${normalize(move.description)}`);
      }
    }
    for (const constant of catalog.remixConstants) {
      expect(text).toContain(normalize(constant));
    }
    for (const label of Object.values(catalog.k4Labels)) {
      expect(text).toContain(normalize(label));
    }
  });

  it.each(LOCALES)('Skill %s traegt Frontmatter, Datenschutz und Neutralitaet', async (locale) => {
    const { skills } = await loadAll(locale);
    expect(skills).toHaveLength(2);
    for (const skill of skills) {
      const fm = frontmatter(skill.content);
      expect(fm).toContain(`name: ${skill.id}`);
      expect(fm).toMatch(/^description: .{20,}/m);
      expect(skill.fileName).toBe(`${skill.id}-${locale}-SKILL.md`);
      expect(skill.content).toMatch(MARKERS[locale].privacy);
      expect(skill.content).toMatch(MARKERS[locale].neutral);
      // Schema 2 mit Kompetenz-IDs
      expect(skill.content).toContain('"schemaVersion": 2');
      expect(skill.content).toMatch(/selectedCompetencyIds/);
    }
  });

  it.each(LOCALES)('JSON-Beispiele der Skills %s bestehen die Laufzeitvalidierung', async (locale) => {
    const { skills } = await loadAll(locale);
    for (const skill of skills) {
      const parsed: unknown = JSON.parse(extractJsonBlock(skill.content));
      const result = validateProjectData(parsed);
      expect(result.ok, `${skill.id} [${locale}]: ${result.ok ? '' : result.error}`).toBe(true);
    }
  });

  it('deutsche Skills bleiben synchroner Kanon', async () => {
    const skills = await loadSkills('de');
    expect(skills).toHaveLength(2);
    for (const skill of skills) {
      expect(skill.fileName).toBe(`${skill.id}-SKILL.md`);
    }
  });
});
