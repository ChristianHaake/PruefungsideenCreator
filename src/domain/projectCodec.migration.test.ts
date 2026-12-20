import { describe, expect, it } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { competencyId } from '../data/curriculaNds';
import { STORAGE_KEY, useProjectState } from '../state/useProjectState';
import { DE_TEXTS } from '../data/catalogTexts.de';
import { buildContextLabel } from './plannerEngine';
import {
  FIELD_LIMITS,
  PROJECT_FORMAT,
  PROJECT_SCHEMA_VERSION,
  createEmptyProject,
  migrateCompetencyLabels,
  parseProjectJson,
  serializeProject,
  validateProjectData,
  type BookmarkEntry,
  type ExamIdeaProject,
} from './projectCodec';

/** Erzeugt eine Schema-1-Datei mit deutschen Kompetenz-Labels. */
function v1Project(overrides?: {
  schoolForm?: string;
  subject?: string;
  grade?: number;
  labels?: string[];
  bookmarks?: unknown[];
}): Record<string, unknown> {
  const base = createEmptyProject();
  return {
    format: PROJECT_FORMAT,
    schemaVersion: 1,
    updatedAt: base.updatedAt,
    filters: {
      ...base.filters,
      schoolForm: overrides?.schoolForm ?? 'obs',
      subject: overrides?.subject ?? 'de',
      grade: overrides?.grade ?? 8,
      selectedCompetencies: overrides?.labels ?? [
        'Sprechen und Zuhören',
        'Lesen – mit Texten und Medien umgehen',
      ],
    },
    remix: base.remix,
    bookmarks: overrides?.bookmarks ?? [
      {
        id: 'bm-1',
        kind: 'format',
        formatId: 'rede',
        title: 'Eine Rede schreiben',
        context: 'Oberschule, Jg. 8, Deutsch – Rede',
        text: 'Zusammenfassung',
        savedAt: '2026-12-01T10:00:00.000Z',
      },
    ],
  };
}

describe('Migration v1 -> v2 (#31)', () => {
  it('zählt doppelte Kompetenz-Labels beim ersten Import nur einmal', () => {
    const labels = ['Sprechen und Zuhören', 'Sprechen und Zuhören'];
    const result = validateProjectData(v1Project({ labels }));
    expect(result.ok && result.project.filters.selectedCompetencyIds).toEqual(['de:sek1:0']);
  });

  it('erhält den IGS-Kontext mit maximalem Thema und weist überlange Kontexte ab', () => {
    const result = validateProjectData(v1Project({ schoolForm: 'igs' }));
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const { project } = result;
    project.filters.topic = 'a'.repeat(FIELD_LIMITS.topic);
    const bookmark = project.bookmarks[0]!;
    bookmark.context = buildContextLabel(project.filters);
    const parsed = parseProjectJson(serializeProject(project));
    expect(parsed.ok && parsed.project.bookmarks[0]?.context).toBe(bookmark.context);
    bookmark.context = 'a'.repeat(FIELD_LIMITS.bookmarkContext + 1);
    expect(parseProjectJson(serializeProject(project)).ok).toBe(false);
  });

  it('weist einen fehlerhaften Remix-Block ab und erlaubt fehlende Altdaten', () => {
    const project = v1Project();
    expect(validateProjectData({ ...project, remix: 'Aufgabe' }).ok).toBe(false);
    expect(validateProjectData({ ...project, remix: undefined }).ok).toBe(true);
  });

  it('erhaelt alle bisherigen Geschichts-Labels der Oberstufe', () => {
    const labels = ['Sachkompetenz', 'Methodenkompetenz (Quellen- und Darstellungsarbeit)', 'Deutungs- und Reflexionskompetenz', 'Urteilskompetenz'];
    const result = validateProjectData(v1Project({ schoolForm: 'go', subject: 'gesch', grade: 11, labels }));
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.project.filters.selectedCompetencyIds).toEqual(labels.map((_, index) => `gesch:go:${index}`));
    expect(result.migration?.droppedCompetencyLabels).toEqual([]);
  });

  it('migriert v2-Geschichts-IDs nur fuer die Oberstufe und erhaelt unbekannte IDs', () => {
    const project = createEmptyProject();
    project.filters = { ...project.filters, schoolForm: 'go', subject: 'gesch', grade: 11,
      selectedCompetencyIds: ['gesch:sek1:0', 'gesch:sek1:1', 'gesch:sek1:2', 'gesch:sek1:3', 'gesch:sek1:9'] };
    const parsed = parseProjectJson(serializeProject(project));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.project.filters.selectedCompetencyIds).toEqual(['gesch:go:0', 'gesch:go:1', 'gesch:go:2', 'gesch:go:3', 'gesch:sek1:9']);
    const again = parseProjectJson(serializeProject(parsed.project));
    expect(again.ok && again.project.filters.selectedCompetencyIds).toEqual(parsed.project.filters.selectedCompetencyIds);
    project.filters.schoolForm = 'gym';
    project.filters.grade = 10;
    const other = parseProjectJson(serializeProject(project));
    expect(other.ok && other.project.filters.selectedCompetencyIds).toEqual(project.filters.selectedCompetencyIds);
  });

  it('erhaelt alte Oberstufen-IDs beim Laden und erneuten Speichern', async () => {
    const project = createEmptyProject();
    project.filters = { ...project.filters, schoolForm: 'go', subject: 'gesch', grade: 11,
      selectedCompetencyIds: ['gesch:sek1:1', 'gesch:sek1:2', 'gesch:sek1:3'] };
    window.localStorage.setItem(STORAGE_KEY, serializeProject(project));
    const { unmount } = renderHook(() => useProjectState());
    await waitFor(() => {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}');
      expect(saved.filters.selectedCompetencyIds).toEqual(['gesch:go:1', 'gesch:go:2', 'gesch:go:3']);
    });
    unmount();
    window.localStorage.removeItem(STORAGE_KEY);
  });

  it('loest deutsche Labels gegen den Kanon-Schnitt auf', () => {
    const result = validateProjectData(v1Project());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.project.schemaVersion).toBe(PROJECT_SCHEMA_VERSION);
    expect(result.project.filters.selectedCompetencyIds).toEqual([
      competencyId('de', 'sek1', 0),
      competencyId('de', 'sek1', 2),
    ]);
    expect(result.migration).toEqual({
      fromVersion: 1,
      droppedCompetencyLabels: [],
    });
  });

  it('loest Grundschulen-Labels gegen die gs-Stufe auf', () => {
    const result = validateProjectData(
      v1Project({ schoolForm: 'gs', grade: 3, labels: ['Sprechen und Zuhören', 'Lesen'] }),
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.project.filters.selectedCompetencyIds).toEqual([
      competencyId('de', 'gs', 0),
      competencyId('de', 'gs', 4),
    ]);
  });

  it('verwirft nicht auflösbare Labels und zählt sie in der Meldung', () => {
    const result = validateProjectData(
      v1Project({
        labels: ['Sprechen und Zuhören', 'Unbekanntes Label XYZ'],
      }),
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.project.filters.selectedCompetencyIds).toEqual([
      competencyId('de', 'sek1', 0),
    ]);
    expect(result.migration?.droppedCompetencyLabels).toEqual([
      'Unbekanntes Label XYZ',
    ]);
  });

  it('verwirft Labels, die nicht zur Schulform-Fach-Jahrgangs-Kombi passen', () => {
    // Oberstufen-Kombi: de nutzt die go-Stufe; das sek1-Label
    // "Sprache und Sprachgebrauch untersuchen" existiert dort nicht.
    const result = validateProjectData(
      v1Project({
        schoolForm: 'go',
        subject: 'de',
        grade: 11,
        labels: [
          'Sprechen und Zuhören',
          'Sprache und Sprachgebrauch untersuchen',
        ],
      }),
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.project.filters.selectedCompetencyIds).toEqual([
      competencyId('de', 'go', 0),
    ]);
    expect(result.migration?.droppedCompetencyLabels).toEqual([
      'Sprache und Sprachgebrauch untersuchen',
    ]);
  });

  it('stempelt v1-Merklisteneinträge mit de-Sprachmarkierungen', () => {
    const result = validateProjectData(v1Project());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const bookmark = result.project.bookmarks[0] as BookmarkEntry;
    expect(bookmark.locale).toBe('de');
    expect(bookmark.contextLocale).toBe('de');
  });

  it('rundet v2-Projekte verlustfrei und ohne Migrationshinweis', () => {
    const project: ExamIdeaProject = createEmptyProject();
    project.filters.selectedCompetencyIds = [competencyId('de', 'sek1', 1)];
    project.bookmarks = [
      {
        id: 'bm-2',
        kind: 'remix',
        title: 'Remix',
        locale: 'en',
        contextLocale: 'fr',
        context: 'Context',
        text: 'Text',
        savedAt: '2026-12-17T10:00:00.000Z',
      },
    ];
    const parsed = parseProjectJson(serializeProject(project));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.project.schemaVersion).toBe(2);
    expect(parsed.migration).toBeUndefined();
    expect(parsed.project.bookmarks[0]?.locale).toBe('en');
    expect(parsed.project.bookmarks[0]?.contextLocale).toBe('fr');
  });

  it('lehnt Schema-Version 0 und 3 ab (deutsche Fehlertexte)', () => {
    const v0 = validateProjectData({ ...v1Project(), schemaVersion: 0 });
    expect(v0.ok).toBe(false);
    if (!v0.ok) {
      expect(v0.error).toBe(DE_TEXTS.codec.schemaUnknown);
    }

    const v3 = validateProjectData({ ...v1Project(), schemaVersion: 3 });
    expect(v3.ok).toBe(false);
    if (!v3.ok) {
      expect(v3.error).toBe(
        DE_TEXTS.codec.schemaTooNew.replace('{version}', '3'),
      );
    }
  });

  it('meldet Fehlertexte in der uebergebenen Sprache (#37)', () => {
    const enCodec = {
      ...DE_TEXTS.codec,
      schemaUnknown: 'Invalid project file: Unknown schema version.',
    };
    const v0 = validateProjectData({ ...v1Project(), schemaVersion: 0 }, enCodec);
    expect(v0.ok).toBe(false);
    if (!v0.ok) {
      expect(v0.error).toBe('Invalid project file: Unknown schema version.');
    }
  });

  it('migrateCompetencyLabels arbeitet direkt gegen den Kanon', () => {
    const resolved = migrateCompetencyLabels('obs', 'de', 8, [
      'Sprechen und Zuhören',
      'Nirgends vorhanden',
    ]);
    expect(resolved.ids).toEqual([competencyId('de', 'sek1', 0)]);
    expect(resolved.dropped).toEqual(['Nirgends vorhanden']);
  });

  it('parst gespeicherte v1-Zustaende aus localStorage mit Migrationsbericht', () => {
    const parsed = parseProjectJson(JSON.stringify(v1Project()));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.project.schemaVersion).toBe(2);
    expect(parsed.migration?.droppedCompetencyLabels ?? []).toHaveLength(0);
  });
});
