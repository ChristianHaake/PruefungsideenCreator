import { describe, expect, it } from 'vitest';
import { EXAM_FORMATS, formatStudentTask } from '../data/formatsCatalog';
import { deCatalog, loadCatalog, resetCatalogCache } from '../data/catalog';
import type { Catalog } from '../data/catalog';
import { buildExportDocument } from './exportDocument';
import { renderMarkdown } from './markdownExport';
import { renderDocx } from './docxExport';
import { renderOdt } from './odtExport';
import { buildFeedbackbogenConfigV5 } from './fbgExport';
import {
  buildFormatElaborationPrompt,
  buildNewIdeasPrompt,
  buildRemixPrompt,
} from './promptGenerator';
import {
  buildContextLabel,
  buildEvaluationToolkit,
  buildFormatSummaryText,
  createDefaultFilters,
  createDefaultRemixDraft,
  scoreFormats,
} from './plannerEngine';
import { buildLocalRemix } from './remixEngine';
import { competencyId } from '../data/curriculaNds';
import { createEmptyProject } from './projectCodec';

const LOCALES = ['en', 'fr', 'es', 'nl'] as const;

async function loadLocale(locale: (typeof LOCALES)[number]): Promise<Catalog> {
  resetCatalogCache();
  return loadCatalog(locale);
}

describe('Domänen-Sprache folgt dem Katalog (#37)', () => {
  it.each(LOCALES)('leeres Thema wird in %s für beide Ansprachen lokalisiert', async (locale) => {
    const catalog = await loadLocale(locale);
    const format = catalog.formats[0]!;
    const expected = catalog.texts.context;
    expect(formatStudentTask(format, '', 'du', expected)).toContain(expected.taskTopicInformal);
    expect(formatStudentTask(format, '  ', 'sie', expected)).toContain(expected.taskTopicFormal);
    const filters = createDefaultFilters();
    const scored = scoreFormats(filters, catalog).find((entry) => entry.format.id === format.id)!;
    expect(buildFormatSummaryText(scored, filters, catalog)).toContain(expected.taskTopicInformal);
    const project = createEmptyProject();
    project.bookmarks = [{
      id: 'format-rede', kind: 'format', formatId: format.id, title: format.title,
      context: '', text: '', savedAt: '2026-12-17T10:00:00.000Z', locale, contextLocale: locale,
    }];
    const exportedTasks = buildExportDocument(project, catalog).abschnitte.find((section) => section.typ === 'aufgaben');
    expect(exportedTasks?.eintraege?.[0]?.bullets[0]).toContain(expected.taskTopicInformal);
    expect(exportedTasks?.eintraege?.[0]?.bullets[1]).toContain(expected.taskTopicFormal);
    expect(formatStudentTask(format, '', 'du', expected)).not.toContain('Unterrichtsthema');
  });

  it.each(LOCALES)('FBG-Payload %s traegt die aktive Sprache', async (locale) => {
    const catalog = await loadLocale(locale);
    const format = EXAM_FORMATS[0]!;
    const config = buildFeedbackbogenConfigV5(format, createDefaultFilters(), catalog);
    expect(config.language).toBe(locale);
    // Kategorie-/Item-IDs bleiben identisch zum deutschen Payload.
    const deConfig = buildFeedbackbogenConfigV5(format, createDefaultFilters());
    expect(config.selectedItems).toEqual(deConfig.selectedItems);
    expect(config.categoryOrder).toEqual(deConfig.categoryOrder);
    // Header-Labels sind uebersetzt.
    expect(config.header.fields[0]?.label).not.toBe(deConfig.header.fields[0]?.label);
  });

  it.each(LOCALES)('Kompetenz-IDs bleiben im FBG-Payload %s stabil', async (locale) => {
    const catalog = await loadLocale(locale);
    const filters = createDefaultFilters();
    filters.selectedCompetencyIds = [competencyId('de', 'sek1', 0)];
    const format = EXAM_FORMATS[0]!;
    const config = buildFeedbackbogenConfigV5(format, filters, catalog);
    const kcItems = config.customItems?.filter((item) =>
      item.id.startsWith('kc_'),
    );
    expect(kcItems?.length).toBe(1);
    expect(kcItems?.[0]?.id).toContain('de_sek1_0');
    expect(kcItems?.[0]?.label).toBe(
      catalog.competencyIndex.get(competencyId('de', 'sek1', 0))?.label,
    );
  });

  it.each(LOCALES)('Export-Dokument %s nutzt lokalisierte Abschnittstitel', async (locale) => {
    const catalog = await loadLocale(locale);
    const project = createEmptyProject();
    const doc = buildExportDocument(project, catalog, {
      datum: '2026-12-17T10:00:00.000Z',
    });
    const deDoc = buildExportDocument(createEmptyProject(), deCatalog, {
      datum: '2026-12-17T10:00:00.000Z',
    });
    expect(doc.abschnitte.map((a) => a.typ)).toEqual(
      deDoc.abschnitte.map((a) => a.typ),
    );
    expect(doc.abschnitte[0]?.titel).not.toBe(deDoc.abschnitte[0]?.titel);
    expect(doc.labels.context).not.toBe(deDoc.labels.context);

    const md = renderMarkdown(doc);
    expect(md).not.toContain('**Rahmen:**');
    const docx = await renderDocx(doc);
    expect(docx.length).toBeGreaterThan(1000);
    const odt = await renderOdt(doc);
    expect(odt.length).toBeGreaterThan(1000);
  });

  it.each(LOCALES)('Merklisten-Texte %s bleiben im Export unveraendert', async (locale) => {
    const catalog = await loadLocale(locale);
    const project = createEmptyProject();
    project.bookmarks = [
      {
        id: 'bm-x',
        kind: 'remix',
        title: 'Altes deutsches Remix-Ergebnis',
        locale: 'de',
        contextLocale: 'de',
        context: 'Oberschule, Jg. 8, Deutsch – Thema',
        text: 'Gespeicherter deutscher Merklistentext',
        savedAt: '2026-12-17T10:00:00.000Z',
      },
    ];
    const doc = buildExportDocument(project, catalog);
    const merkliste = doc.abschnitte.find((a) => a.typ === 'merkliste');
    expect(merkliste?.eintraege?.[0]?.absaetze[0]).toBe(
      'Gespeicherter deutscher Merklistentext',
    );
  });

  it.each(LOCALES)('Prompts %s sind vollstaendig lokalisiert', async (locale) => {
    const catalog = await loadLocale(locale);
    const filters = createDefaultFilters();
    const remix = createDefaultRemixDraft();
    remix.originalTask = 'Beispielaufgabe';

    const localizedFormat = catalog.formatById.get(EXAM_FORMATS[0]!.id)!;
    const elaboration = buildFormatElaborationPrompt(localizedFormat, filters, catalog);
    const remixPrompt = buildRemixPrompt(remix, filters, catalog);
    const newIdeas = buildNewIdeasPrompt(filters, catalog);

    // Keine deutschen Kernwoerter der Vorlage mehr enthalten.
    for (const prompt of [elaboration, remixPrompt, newIdeas]) {
      expect(prompt).not.toContain('Antworte auf Deutsch');
      expect(prompt).not.toContain('Formuliere die Aufgabenstellung');
      expect(prompt).not.toContain('Kontext (');
      // Bedingungen duerfen nicht als deutsche Literalwoerter bleiben.
      expect(prompt).not.toContain('Zeitrahmen');
      expect(prompt).not.toContain('Sozialform');
      // Alle Platzhalter ersetzt.
      expect(prompt).not.toMatch(/\{(\w+)\}/);
    }
    // Nur der Remix-Prompt enthaelt die eingefuegte Aufgabe.
    expect(remixPrompt).toContain('Beispielaufgabe');
    // 5x4-Systematik mit den terminologischen Festlegungen sichtbar.
    const dimensionTitle = catalog.remixDimensions[0]!.title;
    expect(remixPrompt).toContain(dimensionTitle.split('?')[0]!.trim());
  });

  it.each(LOCALES)('Werkstatt-Logik %s erzeugt lokalisierte Texte', async (locale) => {
    const catalog = await loadLocale(locale);
    const filters = createDefaultFilters();
    filters.selectedCompetencyIds = [competencyId('de', 'sek1', 0)];

    const scored = scoreFormats(filters, catalog);
    expect(scored).toHaveLength(37);
    const deScored = scoreFormats(createDefaultFilters());
    expect(scored[0]?.reasons[0]).not.toBe(deScored[0]?.reasons[0]);

    const context = buildContextLabel(filters, catalog);
    expect(context).not.toBe(buildContextLabel(createDefaultFilters()));

    const summary = buildFormatSummaryText(scored[0]!, filters, catalog);
    expect(summary.split('\n').length).toBeGreaterThan(10);
    expect(summary).not.toContain('Rahmen:');

    const toolkit = buildEvaluationToolkit(catalog.formats[0]!, filters, catalog);
    expect(toolkit.map((s) => s.heading)).not.toEqual(
      buildEvaluationToolkit(EXAM_FORMATS[0]!, createDefaultFilters()).map(
        (s) => s.heading,
      ),
    );

    const remixInput = createDefaultRemixDraft();
    remixInput.originalTask = 'Beispielaufgabe ohne Kontext';
    const remix = buildLocalRemix(remixInput, filters, catalog);
    expect(remix.susceptibilityLabel.trim().length).toBeGreaterThan(0);
    expect(remix.remixedStudentTask).toContain('Beispielaufgabe');
    expect(remix.susceptibilityReason).not.toBe(
      buildLocalRemix(remixInput, createDefaultFilters()).susceptibilityReason,
    );
  });

  it.each(LOCALES)('Skills %s laden mit lokalisiertem Dateinamen', async (locale) => {
    const catalog = await loadLocale(locale);
    expect(catalog.skills).toHaveLength(2);
    for (const skill of catalog.skills) {
      expect(skill.fileName).toBe(`${skill.id}-${locale}-SKILL.md`);
      expect(skill.title.trim().length).toBeGreaterThan(0);
      expect(skill.content.trim().length).toBeGreaterThan(200);
    }
  });
});
