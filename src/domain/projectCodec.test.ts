import { describe, expect, it } from 'vitest';
import { competencyId } from '../data/curriculaNds';
import {
  FIELD_LIMITS,
  MAX_IMPORT_BYTES,
  PROJECT_FORMAT,
  PROJECT_SCHEMA_VERSION,
  buildProjectFilename,
  createEmptyProject,
  isProjectNonEmpty,
  parseProjectJson,
  serializeProject,
  validateProjectData,
} from './projectCodec';

describe('projectCodec', () => {
  it('creates an empty project with default filters and remix state', () => {
    const project = createEmptyProject();
    expect(project.format).toBe(PROJECT_FORMAT);
    expect(project.schemaVersion).toBe(PROJECT_SCHEMA_VERSION);
    expect(project.filters.schoolForm).toBe('obs');
    expect(project.filters.subject).toBe('de');
    expect(project.filters.studentAddress).toBe('du');
    expect(project.bookmarks).toEqual([]);
    expect(isProjectNonEmpty(project)).toBe(false);
  });

  it('detects non-empty projects when topic, competencies, remix, or bookmarks change', () => {
    const withTopic = createEmptyProject();
    withTopic.filters.topic = 'Medienkritik';
    expect(isProjectNonEmpty(withTopic)).toBe(true);

    const withCompetency = createEmptyProject();
    withCompetency.filters.selectedCompetencyIds = [competencyId('de', 'sek1', 0)];
    expect(isProjectNonEmpty(withCompetency)).toBe(true);

    const withRemix = createEmptyProject();
    withRemix.remix.originalTask = 'Schreibe einen Aufsatz.';
    expect(isProjectNonEmpty(withRemix)).toBe(true);
  });

  it('counts every changed filter and remix move as content', () => {
    const withAiRole = createEmptyProject();
    withAiRole.filters.aiRole = 'K03';
    expect(isProjectNonEmpty(withAiRole)).toBe(true);

    const withTimeFrame = createEmptyProject();
    withTimeFrame.filters.timeFrame = '3';
    expect(isProjectNonEmpty(withTimeFrame)).toBe(true);

    const withMove = createEmptyProject();
    withMove.remix.coreMoveCode = 'D 01';
    expect(isProjectNonEmpty(withMove)).toBe(true);
  });

  it('removes duplicate competency ids and keeps showAllFormats strict', () => {
    const raw = JSON.parse(serializeProject(createEmptyProject()));
    raw.filters.selectedCompetencyIds = ['de:sek1:0', 'de:sek1:0'];
    raw.filters.showAllFormats = 'false';

    const result = parseProjectJson(JSON.stringify(raw));
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.project.filters.selectedCompetencyIds).toEqual(['de:sek1:0']);
    expect(result.project.filters.showAllFormats).toBe(false);
  });

  it('schneidet Dateinamen ohne abschliessenden Bindestrich', () => {
    expect(buildProjectFilename('a'.repeat(47) + ' b', 'Deutsch')).toBe(
      `${'a'.repeat(47)}.pruefungsideen`,
    );
  });

  it('serializes and parses a valid project round-trip', () => {
    const project = createEmptyProject();
    project.filters.schoolForm = 'gym';
    project.filters.subject = 'en';
    // Note 10 ist die Obergrenze des Gymnasiums (Jg. 5-10).
    project.filters.grade = 10;
    project.filters.topic = 'Climate Action';
    project.filters.studentAddress = 'sie';
    project.filters.aiRole = 'K03';
    project.filters.selectedCompetencyIds = [
      competencyId('en', 'go', 1),
      competencyId('en', 'go', 3),
    ];
    project.remix.originalTask = 'Write an essay about renewable energy.';
    project.remix.corePerformance = 'Analytisch-kritisches Urteilen';
    project.remix.coreMoveCode = 'D 02';
    project.remix.evidenceMoveCode = 'E 01';
    project.bookmarks = [
      {
        id: 'bm-1',
        kind: 'format',
        formatId: 'pod',
        title: 'Podcast-Produktion',
        context: 'Gym · EN · Jg. 10',
        text: 'Aufgabe und Kriterien',
        savedAt: '2026-04-01T10:00:00.000Z',
        locale: 'de',
        contextLocale: 'de',
      },
    ];

    const json = serializeProject(project);
    const parsed = parseProjectJson(json);

    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.project.filters.schoolForm).toBe('gym');
    expect(parsed.project.filters.studentAddress).toBe('sie');
    expect(parsed.project.filters.selectedCompetencyIds).toEqual([
      competencyId('en', 'go', 1),
      competencyId('en', 'go', 3),
    ]);
    expect(parsed.project.remix.coreMoveCode).toBe('D 02');
    expect(parsed.project.remix.evidenceMoveCode).toBe('E 01');
    expect(parsed.project.bookmarks).toHaveLength(1);
    expect(parsed.project.bookmarks[0]?.formatId).toBe('pod');
  });

  it('keeps bookmarks valid without updatedAt and preserves a valid value', () => {
    const project = createEmptyProject();
    project.bookmarks = [
      {
        id: 'bm-alt',
        kind: 'format',
        formatId: 'pod',
        title: 'Podcast-Produktion',
        context: 'Alter Kontext',
        text: 'Text',
        savedAt: '2026-04-01T10:00:00.000Z',
        locale: 'de',
        contextLocale: 'de',
      },
    ];

    const parsed = parseProjectJson(serializeProject(project));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.project.bookmarks[0]?.updatedAt).toBeUndefined();

    project.bookmarks[0]!.updatedAt = '2026-12-17T10:00:00.000Z';
    const parsedWithDate = parseProjectJson(serializeProject(project));
    expect(parsedWithDate.ok).toBe(true);
    if (!parsedWithDate.ok) return;
    expect(parsedWithDate.project.bookmarks[0]?.updatedAt).toBe(
      '2026-12-17T10:00:00.000Z',
    );
  });

  it('discards invalid updatedAt values instead of rejecting the import', () => {
    const base = {
      format: PROJECT_FORMAT,
      schemaVersion: PROJECT_SCHEMA_VERSION,
      updatedAt: '2026-12-17T10:00:00.000Z',
      filters: createEmptyProject().filters,
      remix: createEmptyProject().remix,
      bookmarks: [
        {
          id: 'bm-1',
          kind: 'format',
          formatId: 'pod',
          title: 'Titel',
          context: 'Kontext',
          text: 'Text',
          savedAt: '2026-04-01T10:00:00.000Z',
          locale: 'de',
          contextLocale: 'de',
        },
      ],
    };

    const tooLong = JSON.parse(JSON.stringify(base));
    tooLong.bookmarks[0].updatedAt = 'x'.repeat(65);
    const parsedLong = validateProjectData(tooLong);
    expect(parsedLong.ok).toBe(true);
    if (parsedLong.ok) {
      expect(parsedLong.project.bookmarks[0]?.updatedAt).toBeUndefined();
    }

    const wrongType = JSON.parse(JSON.stringify(base));
    wrongType.bookmarks[0].updatedAt = 42;
    const parsedType = validateProjectData(wrongType);
    expect(parsedType.ok).toBe(true);
    if (parsedType.ok) {
      expect(parsedType.project.bookmarks[0]?.updatedAt).toBeUndefined();
    }
  });

  it('rejects malformed JSON and oversized imports', () => {
    const malformed = parseProjectJson('{not-valid-json');
    expect(malformed.ok).toBe(false);

    const oversized = parseProjectJson('{}', MAX_IMPORT_BYTES + 1);
    expect(oversized.ok).toBe(false);
    if (!oversized.ok) {
      expect(oversized.error).toContain('2 MB');
    }
  });

  it('rejects unknown formats and future schema versions', () => {
    const wrongFormat = validateProjectData({ format: 'other.app', schemaVersion: 1 });
    expect(wrongFormat.ok).toBe(false);

    const futureVersion = validateProjectData({
      ...createEmptyProject(),
      schemaVersion: PROJECT_SCHEMA_VERSION + 1,
    });
    expect(futureVersion.ok).toBe(false);
  });

  it('rejects oversized fields according to FIELD_LIMITS', () => {
    const project = createEmptyProject();
    project.filters.topic = 'A'.repeat(FIELD_LIMITS.topic + 50);
    project.remix.originalTask = 'B'.repeat(FIELD_LIMITS.originalTask + 50);
    project.filters.selectedCompetencyIds = Array.from(
      { length: FIELD_LIMITS.maxCompetencies + 10 },
      (_, idx) => `de:sek1:${idx}`,
    );

    const result = validateProjectData(project);
    expect(result.ok).toBe(false);
  });

  it('rejects bookmark files with duplicate ids instead of deduplicating', () => {
    const project = createEmptyProject();
    project.bookmarks = [
      {
        id: 'bm-dup',
        kind: 'format',
        formatId: 'pod',
        title: 'Erster Eintrag',
        context: '',
        text: 'A',
        savedAt: '2026-04-01T10:00:00.000Z',
        locale: 'de',
        contextLocale: 'de',
      },
      {
        id: 'bm-dup',
        kind: 'format',
        formatId: 'pod',
        title: 'Zweiter Eintrag',
        context: '',
        text: 'B',
        savedAt: '2026-04-01T10:00:00.000Z',
        locale: 'de',
        contextLocale: 'de',
      },
    ];
    const raw = JSON.parse(serializeProject(project)) as Record<string, unknown>;
    const result = parseProjectJson(JSON.stringify(raw));
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toContain('dieselbe ID');
    }
  });

  it('weist einen Jahrgang ausserhalb der GradeRange der Schulform ab', () => {
    const project = createEmptyProject();
    project.filters.schoolForm = 'gs';
    project.filters.grade = 13;
    const rejected = parseProjectJson(serializeProject(project));
    expect(rejected.ok).toBe(false);

    // Grenzfall: Note 4 ist die Obergrenze der Grundschule.
    project.filters.grade = 4;
    const boundary = parseProjectJson(serializeProject(project));
    expect(boundary.ok).toBe(true);
  });

  it('builds sanitized .pruefungsideen filenames', () => {
    expect(buildProjectFilename('Fake News & Medien!', 'Deutsch')).toBe(
      'fake-news-medien.pruefungsideen',
    );
    expect(buildProjectFilename('', 'Mathematik')).toBe(
      'mathematik.pruefungsideen',
    );
  });
});
