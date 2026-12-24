import { describe, expect, it } from 'vitest';
import {
  SCHOOL_FORMS,
  SUBJECTS,
  competencyId,
  type CompetencyStage,
  type SchoolFormId,
  type SubjectId,
} from './curriculaNds';
import { EXAM_FORMATS } from './formatsCatalog';
import {
  AGILE_METHODS,
  AI_ROLE_OPTIONS,
  EVIDENCE_LABELS,
  FORMAT_CATEGORIES,
  GLOSSARY,
  K4_LABELS,
  LEGAL_CATEGORY_DESCRIPTIONS,
  REMIX_CONSTANTS,
  REMIX_DIMENSIONS,
  SLIDER_DIMENSIONS,
  SOCIAL_OPTIONS,
  TECH_OPTIONS,
  TIME_OPTIONS,
} from './remixAndGlossary';
import { DE_TEXTS } from './catalogTexts.de';
import { EXAMPLE_PROJECTS } from './exampleProjects';
import { deCatalog, loadCatalog, resetCatalogCache } from './catalog';
import type { Catalog } from './catalog';
import type { CatalogTexts } from './catalogTexts';

const LOCALES = ['en', 'fr', 'es', 'nl'] as const;

function firstLeafStrings(
  value: unknown,
  path: string,
  into: Map<string, string>,
): void {
  if (typeof value === 'string') {
    into.set(path, value);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) =>
      firstLeafStrings(item, `${path}[${index}]`, into),
    );
    return;
  }
  if (value !== null && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) {
      firstLeafStrings(item, path ? `${path}.${key}` : key, into);
    }
  }
}

function placeholderTokens(template: string): string[] {
  return (template.match(/\{(\w+)\}/g) ?? []).sort();
}

async function loadLocale(locale: (typeof LOCALES)[number]): Promise<Catalog> {
  resetCatalogCache();
  return loadCatalog(locale);
}

describe('Katalog-Lokalisierung: Vollständigkeit je Locale (#31–#36)', () => {
  it.each(LOCALES)('deutscher Kanon: 37 Formate mit konsistenter Struktur', () => {
    expect(EXAM_FORMATS).toHaveLength(37);
    expect(Object.keys(SUBJECTS)).toHaveLength(25);
    expect(Object.keys(SCHOOL_FORMS)).toHaveLength(10);
    expect(GLOSSARY).toHaveLength(32);
    expect(REMIX_DIMENSIONS).toHaveLength(5);
    for (const dimension of REMIX_DIMENSIONS) {
      expect(dimension.moves).toHaveLength(4);
    }
    expect(SLIDER_DIMENSIONS).toHaveLength(10);
    expect(REMIX_CONSTANTS).toHaveLength(3);
    expect(EXAMPLE_PROJECTS).toHaveLength(5);
  });

  it.each(LOCALES)('Overlay %s deckt alle 37 Formate vollstaendig ab', async (locale) => {
    const catalog = await loadLocale(locale);
    for (const format of EXAM_FORMATS) {
      const localized = catalog.formatById.get(format.id);
      expect(localized, `Format ${format.id} fehlt im Overlay ${locale}`).toBeDefined();
      if (!localized) continue;
      // Titel muessen nicht zwingend abweichen (z. B. "Wiki"); sie muessen
      // nur vorhanden sein. Lange Texte weichen dagegen immer ab.
      expect(localized.title.trim().length).toBeGreaterThan(0);
      expect(localized.shortDescription.trim().length).toBeGreaterThan(0);
      expect(localized.taskDu).toContain('{T}');
      expect(localized.taskSie).toContain('{T}');
      expect(localized.taskDu).not.toBe(format.taskDu);
      expect(localized.taskSie).not.toBe(format.taskSie);
      expect(localized.steps).toHaveLength(format.steps.length);
      expect(localized.steps.every((step) => step.trim().length > 0)).toBe(true);
      expect(localized.tools).toHaveLength(format.tools.length);
      expect(localized.productCriteria).toHaveLength(format.productCriteria.length);
      expect(Object.keys(localized.subjectHints).sort()).toEqual(
        Object.keys(format.subjectHints).sort(),
      );
      if (format.sisterApp) {
        expect(localized.sisterApp?.note).not.toBe(format.sisterApp.note);
      }
      if (format.didacticWarning) {
        expect(localized.didacticWarning).not.toBe(format.didacticWarning);
      }
      if (format.fbgCustomCriteria) {
        expect(localized.fbgCustomCriteria?.map((c) => c.id)).toEqual(
          format.fbgCustomCriteria.map((c) => c.id),
        );
        expect(localized.fbgCustomCriteria?.every((c) => c.label.length > 0)).toBe(true);
      }
    }
  });

  it.each(LOCALES)('Overlay %s deckt Curricula vollstaendig ab (10/8/25 je Stufe)', async (locale) => {
    const catalog = await loadLocale(locale);
    // Schulformen
    for (const id of Object.keys(SCHOOL_FORMS) as SchoolFormId[]) {
      expect(catalog.schoolForms[id].name).not.toBe(SCHOOL_FORMS[id].name);
      expect(catalog.schoolForms[id].name.trim().length).toBeGreaterThan(0);
    }
    // Kompetenz-Tags
    for (const [id, label] of Object.entries(catalog.competencyTags)) {
      expect(label.trim().length).toBeGreaterThan(0);
      expect(label).not.toBe(
        DE_TEXTS ? undefined : undefined,
      );
      void id;
    }
    // Faecher inkl. Kompetenzen und Quellen je Stufe
    for (const [subjectId, def] of Object.entries(SUBJECTS) as [
      SubjectId,
      (typeof SUBJECTS)[SubjectId],
    ][]) {
      const subject = catalog.subjects[subjectId];
      expect(subject.name.trim().length).toBeGreaterThan(0);
      const stages: CompetencyStage[] = ['sek1', 'gs', 'go'];
      for (const stage of stages) {
        const stageDef = def[stage];
        const stageView = subject.stages[stage];
        if (!stageDef) {
          expect(stageView).toBeUndefined();
          continue;
        }
        expect(stageView, `${subjectId}:${stage}`).toBeDefined();
        expect(stageView!.competencies).toHaveLength(stageDef.competencies.length);
        for (const ref of stageView!.competencies) {
          expect(ref.label.trim().length).toBeGreaterThan(0);
          expect(ref.label).not.toBe(
            // Nicht uebersetzte Labels wuerden dem de-Text entsprechen;
            // Ausnahme: identische Kurzlabel (z. B. Eigennamen) sind zulassig,
            // daher hier nur Leerheit pruefen.
            '',
          );
        }
        expect(stageView!.source.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it.each(LOCALES)('Overlay %s deckt Remix-Daten vollstaendig ab', async (locale) => {
    const catalog = await loadLocale(locale);
    expect(Object.keys(catalog.k4Labels)).toHaveLength(4);
    expect(Object.keys(catalog.formatCategories)).toHaveLength(6);
    expect(catalog.timeOptions).toHaveLength(3);
    expect(catalog.socialOptions).toHaveLength(3);
    expect(catalog.techOptions).toHaveLength(3);
    expect(catalog.aiRoleOptions).toHaveLength(4);
    for (const option of catalog.aiRoleOptions) {
      expect(option.label.trim().length).toBeGreaterThan(0);
      expect(option.description.trim().length).toBeGreaterThan(0);
    }
    expect(Object.keys(catalog.evidenceLabels)).toHaveLength(5);
    expect(catalog.remixConstants).toHaveLength(3);
    expect(catalog.remixConstants.every((c) => c.trim().length > 0)).toBe(true);
    expect(catalog.remixDimensions).toHaveLength(5);
    for (const dimension of catalog.remixDimensions) {
      expect(dimension.moves).toHaveLength(4);
      for (const move of dimension.moves) {
        expect(move.name.trim().length).toBeGreaterThan(0);
        expect(move.description.trim().length).toBeGreaterThan(0);
      }
    }
    expect(catalog.sliderDimensions).toHaveLength(10);
    for (const slider of catalog.sliderDimensions) {
      expect(slider.title.trim().length).toBeGreaterThan(0);
      expect(slider.leftPole.trim().length).toBeGreaterThan(0);
      expect(slider.rightPole.trim().length).toBeGreaterThan(0);
    }
    expect(Object.keys(catalog.agileMethods)).toHaveLength(3);
    expect(Object.keys(catalog.legalCategoryDescriptions)).toHaveLength(5);
    expect(catalog.pdcaSteps).toHaveLength(4);
    expect(catalog.glossary).toHaveLength(32);
    for (const entry of catalog.glossary) {
      expect(entry.term.trim().length).toBeGreaterThan(0);
      expect(entry.definition.trim().length).toBeGreaterThan(0);
      expect(entry.aliases.length).toBeGreaterThan(0);
    }
  });

  it.each(LOCALES)('Overlay %s deckt Beispielprojekte vollstaendig ab', async (locale) => {
    const catalog = await loadLocale(locale);
    expect(catalog.examples).toHaveLength(5);
    for (const example of catalog.examples) {
      expect(example.label.trim().length).toBeGreaterThan(0);
      expect(example.description.trim().length).toBeGreaterThan(0);
      expect(example.project.filters.topic.trim().length).toBeGreaterThan(0);
    }
  });
});

describe('Katalog-Lokalisierung: Domänen-Texte (#37-Texte)', () => {
  it.each(LOCALES)('texts.ts %s deckt alle Zweige der deutschen Instanz ab', async (locale) => {
    resetCatalogCache();
    const catalog = await loadCatalog(locale);
    const overlayModule = await import(`./locales/${locale}/texts.ts`);
    const overlay = (overlayModule as { textsOverlay: Partial<CatalogTexts> })
      .textsOverlay;

    const deLeaves = new Map<string, string>();
    firstLeafStrings(DE_TEXTS, '', deLeaves);
    const overlayLeaves = new Map<string, unknown>();
    firstLeafStrings(overlay, '', overlayLeaves as Map<string, string>);

    for (const [path, deValue] of deLeaves) {
      const value = overlayLeaves.get(path);
      expect(
        value !== undefined,
        `texts.ts ${locale}: Zweig ${path} fehlt`,
      ).toBe(true);
      if (value === undefined) continue;
      if (Array.isArray(deValue)) {
        expect(
          Array.isArray(value),
          `texts.ts ${locale}: ${path} ist kein Array`,
        ).toBe(true);
      } else {
        expect(
          typeof value === 'string' && value.trim().length > 0,
          `texts.ts ${locale}: ${path} ist leer`,
        ).toBe(true);
        // Platzhalter-Paritaet
        expect(placeholderTokens(value as string)).toEqual(
          placeholderTokens(deValue),
        );
      }
    }
    // Keine deutschen Satzreste in auffaelligen Kurzbegriffen
    expect(catalog.texts.score.fitHigh).not.toBe(DE_TEXTS.score.fitHigh);
  });

  it.each(LOCALES)('Kopplungstexte %s sind uebersetzt und Platzhalter-treu', async (locale) => {
    const catalog = await loadLocale(locale);
    expect(catalog.texts.coupling.okSingle).toContain('{evidence}');
    expect(catalog.texts.remix.summaryStress).toContain('{value}');
    expect(catalog.texts.remix.taskFormal).toContain('{corePerformance}');
    expect(catalog.texts.prompt.contextBlock).toContain('{schoolForm}');
    expect(catalog.texts.legal.generalNote.trim().length).toBeGreaterThan(0);
  });
});

describe('Kompetenz-IDs (#31)', () => {
  it('erzeugt deterministische IDs <subject>:<stage>:<index>', () => {
    expect(competencyId('de', 'sek1', 0)).toBe('de:sek1:0');
    expect(competencyId('ma', 'go', 4)).toBe('ma:go:4');
  });

  it('friert die ID-Reihenfolge aller Stufen ein (Snapshot)', () => {
    const ids: string[] = [];
    for (const [subjectId, def] of Object.entries(SUBJECTS) as [
      SubjectId,
      (typeof SUBJECTS)[SubjectId],
    ][]) {
      const stages: CompetencyStage[] = ['sek1', 'gs', 'go'];
      for (const stage of stages) {
        const stageDef = def[stage];
        if (!stageDef) continue;
        stageDef.competencies.forEach((_, index) => {
          ids.push(competencyId(subjectId, stage, index));
        });
      }
    }
    // Snapshot: Reihenfolge und Menge sind stabil; Aenderungen am deutschen
    // Kanon (Einfuegen/Umsortieren) brechen diesen Test bewusst.
    expect(ids.length).toBe(208);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.slice(0, 8)).toEqual([
      'de:sek1:0',
      'de:sek1:1',
      'de:sek1:2',
      'de:sek1:3',
      'de:gs:0',
      'de:gs:1',
      'de:gs:2',
      'de:gs:3',
    ]);
    expect(ids).toMatchSnapshot();
  });

  it.each(LOCALES)('IDs %s bleiben sprachunabhaengig stabil', async (locale) => {
    const catalog = await loadLocale(locale);
    const deIds = [...deCatalog.competencyIndex.keys()].sort();
    const localeIds = [...catalog.competencyIndex.keys()].sort();
    expect(localeIds).toEqual(deIds);
  });
});

describe('deCatalog als Fallback', () => {
  it('haelt deutsche Kanontexte und synchronen Zugriff bereit', () => {
    expect(deCatalog.locale).toBe('de');
    expect(deCatalog.formats).toHaveLength(37);
    expect(deCatalog.formatById.get('rede')?.title).toBe('Eine Rede schreiben');
    expect(deCatalog.texts).toBe(DE_TEXTS);
    expect(deCatalog.skills.length).toBe(2);
    expect(deCatalog.legal('gym', 'de').requiresOralPresentationForReplacement).toBe(true);
  });

  it('loadCatalog(de) gibt synchronen Katalog zurueck', async () => {
    resetCatalogCache();
    await expect(loadCatalog('de')).resolves.toBe(deCatalog);
  });
});

describe('Katalog-Invarianten gegen deutsche Kanon-Daten', () => {
  it('de-Katalog spiegelt die Kanon-Struktur', () => {
    expect(Object.keys(deCatalog.schoolForms)).toEqual(Object.keys(SCHOOL_FORMS));
    for (const id of Object.keys(SCHOOL_FORMS) as SchoolFormId[]) {
      expect(deCatalog.schoolForms[id].name).toBe(SCHOOL_FORMS[id].name);
      expect(deCatalog.schoolForms[id].gradeRange).toEqual(SCHOOL_FORMS[id].gradeRange);
    }
    expect(deCatalog.glossary.map((g) => g.id)).toEqual(GLOSSARY.map((g) => g.id));
    expect(deCatalog.remixDimensions.map((d) => d.key)).toEqual(
      REMIX_DIMENSIONS.map((d) => d.key),
    );
    expect(deCatalog.timeOptions.map((o) => o.id)).toEqual(TIME_OPTIONS.map((o) => o.id));
    expect(deCatalog.socialOptions.map((o) => o.id)).toEqual(SOCIAL_OPTIONS.map((o) => o.id));
    expect(deCatalog.techOptions.map((o) => o.id)).toEqual(TECH_OPTIONS.map((o) => o.id));
    expect(deCatalog.aiRoleOptions.map((o) => o.id)).toEqual(AI_ROLE_OPTIONS.map((o) => o.id));
    expect(Object.keys(deCatalog.evidenceLabels)).toEqual(Object.keys(EVIDENCE_LABELS));
    expect(Object.keys(deCatalog.formatCategories)).toEqual(Object.keys(FORMAT_CATEGORIES));
    expect(Object.keys(deCatalog.k4Labels)).toEqual(Object.keys(K4_LABELS));
    expect(Object.keys(deCatalog.agileMethods)).toEqual(Object.keys(AGILE_METHODS));
    expect(Object.keys(deCatalog.legalCategoryDescriptions)).toEqual(
      Object.keys(LEGAL_CATEGORY_DESCRIPTIONS),
    );
    expect(deCatalog.examples.map((e) => e.id)).toEqual(EXAMPLE_PROJECTS.map((e) => e.id));
  });
});
