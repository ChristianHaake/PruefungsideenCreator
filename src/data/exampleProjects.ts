import type { ExamIdeaProject } from '../domain/projectCodec';
import { competencyId } from './curriculaNds';

/**
 * Kuratierte Beispielprojekte fuer die Beispielbibliothek.
 * Die Daten sind lokal, statisch und ohne Netzzugriff.
 * Kompetenzbezuege sind sprachneutrale IDs (Schema 2, #31);
 * die sprachtragenden Texte (Label, Beschreibung, Thema) liegen
 * im Overlay src/data/locales/<locale>/examples.ts.
 */
export interface ExampleProject {
  id: string;
  label: string;
  description: string;
  project: ExamIdeaProject;
}

const EXAMPLE_UPDATED_AT = '2026-12-16T12:00:00.000Z';

/**
 * Literal statt Import: exampleProjects liegt bewusst unterhalb des
 * projectCodec/plannerEngine-Katalogverbunds, um einen Zirkelbezug zu
 * vermeiden. Der Wert muss PROJECT_SCHEMA_VERSION (2) entsprechen; der
 * Laufzeitvalidierungstest der Beispielbibliothek stellt das sicher.
 */
const EXAMPLE_SCHEMA_VERSION = 2 as const;

function buildExample(
  id: string,
  label: string,
  description: string,
  filters: ExamIdeaProject['filters'],
): ExampleProject {
  return {
    id,
    label,
    description,
    project: {
      format: 'haak3.pruefungsideen',
      schemaVersion: EXAMPLE_SCHEMA_VERSION,
      updatedAt: EXAMPLE_UPDATED_AT,
      filters,
      remix: {
        originalTask: '',
        corePerformance: '',
        coreMoveCode: '',
        evidenceMoveCode: '',
      },
      bookmarks: [],
    },
  };
}

const NEUTRAL_SLIDERS = [2, 2, 2, 2, 2, 2, 2, 2, 2, 2];

export const EXAMPLE_PROJECTS: readonly ExampleProject[] = [
  buildExample(
    'obs-de-8',
    'Oberschule, Jg. 8, Deutsch (Kurzgeschichten)',
    'Liest Kurzgeschichten, traegt eine eigene Position vor und prueft die Aussage am Text. KI dient als Sparringspartner.',
    {
      schoolForm: 'obs',
      subject: 'de',
      grade: 8,
      topic: 'Kurzgeschichten',
      selectedCompetencyIds: [competencyId('de', 'sek1', 0), competencyId('de', 'sek1', 2)],
      selectedK4: ['k', 'r'],
      timeFrame: '2',
      socialForm: 'x',
      techLevel: '1',
      aiRole: 'K03',
      sliders: NEUTRAL_SLIDERS,
      agileMethods: [],
      categoryFilter: 'all',
      showAllFormats: false,
      studentAddress: 'du',
    },
  ),
  buildExample(
    'gs-de-3',
    'Grundschule, Jg. 3, Deutsch (Vorgangsbeschreibung)',
    'Beschreibt einen Vorgang mit Reihenfolge, prueft die eigene Erklaerung im Gespraech und arbeitet ohne KI.',
    {
      schoolForm: 'gs',
      subject: 'de',
      grade: 3,
      topic: 'Vorgangsbeschreibung',
      selectedCompetencyIds: [competencyId('de', 'gs', 0), competencyId('de', 'gs', 4)],
      selectedK4: ['r'],
      timeFrame: '1',
      socialForm: 'G',
      techLevel: '0',
      aiRole: 'K01',
      sliders: [2, 2, 2, 1, 2, 2, 3, 3, 2, 2],
      agileMethods: [],
      categoryFilter: 'all',
      showAllFormats: false,
      studentAddress: 'du',
    },
  ),
  buildExample(
    'gym-ma-10',
    'Gymnasium, Jg. 10, Mathematik (Quadratische Funktionen)',
    'Untersucht den funktionalen Zusammenhang, rechnet nachvollziehbar und dokumentiert den Rechenweg.',
    {
      schoolForm: 'gym',
      subject: 'ma',
      grade: 10,
      topic: 'Quadratische Funktionen',
      selectedCompetencyIds: [competencyId('ma', 'sek1', 9)],
      selectedK4: ['k', 'r'],
      timeFrame: '2',
      socialForm: 'E',
      techLevel: '2',
      aiRole: 'K02',
      sliders: [2, 2, 2, 2, 3, 3, 2, 2, 2, 2],
      agileMethods: [],
      categoryFilter: 'all',
      showAllFormats: false,
      studentAddress: 'du',
    },
  ),
  buildExample(
    'igs-en-9',
    'Integrierte Gesamtschule, Jg. 9, Englisch (Short stories)',
    'Liest eine Short Story, verfasst eine eigene Erzählung und traegt sie im Gespraech vor.',
    {
      schoolForm: 'igs',
      subject: 'en',
      grade: 9,
      topic: 'Short stories',
      selectedCompetencyIds: [competencyId('en', 'sek1', 1), competencyId('en', 'sek1', 3)],
      selectedK4: ['o', 'k'],
      timeFrame: '2',
      socialForm: 'G',
      techLevel: '1',
      aiRole: 'K02',
      sliders: [2, 2, 2, 2, 2, 3, 2, 3, 2, 2],
      agileMethods: [],
      categoryFilter: 'all',
      showAllFormats: false,
      studentAddress: 'du',
    },
  ),
  buildExample(
    'go-gesch-11',
    'Oberstufe, Jg. 11, Geschichte (Industrialisierung)',
    'Wertet Quellen zur Industrialisierung aus, urteilt ueber Folgen und stellt die Ergebnisse formal vor.',
    {
      schoolForm: 'go',
      subject: 'gesch',
      grade: 11,
      topic: 'Industrialisierung in Europa',
      selectedCompetencyIds: [competencyId('gesch', 'sek1', 1), competencyId('gesch', 'sek1', 3)],
      selectedK4: ['k', 'r'],
      timeFrame: '3',
      socialForm: 'G',
      techLevel: '1',
      aiRole: 'K03',
      sliders: [3, 2, 3, 2, 3, 2, 2, 3, 2, 2],
      agileMethods: ['scr'],
      categoryFilter: 'all',
      showAllFormats: false,
      studentAddress: 'sie',
    },
  ),
];
