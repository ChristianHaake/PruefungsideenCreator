import { describe, expect, it } from 'vitest';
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
    withCompetency.filters.selectedCompetencies = ['Argumentieren'];
    expect(isProjectNonEmpty(withCompetency)).toBe(true);

    const withRemix = createEmptyProject();
    withRemix.remix.originalTask = 'Schreibe einen Aufsatz.';
    expect(isProjectNonEmpty(withRemix)).toBe(true);
  });

  it('serializes and parses a valid project round-trip', () => {
    const project = createEmptyProject();
    project.filters.schoolForm = 'gym';
    project.filters.subject = 'en';
    project.filters.grade = 11;
    project.filters.topic = 'Climate Action';
    project.filters.studentAddress = 'sie';
    project.filters.aiRole = 'K03';
    project.filters.selectedCompetencies = ['Speaking', 'Mediation'];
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
        context: 'Gym · EN · Jg. 11',
        text: 'Aufgabe und Kriterien',
        savedAt: '2026-04-01T10:00:00.000Z',
      },
    ];

    const json = serializeProject(project);
    const parsed = parseProjectJson(json);

    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.project.filters.schoolForm).toBe('gym');
    expect(parsed.project.filters.studentAddress).toBe('sie');
    expect(parsed.project.filters.selectedCompetencies).toEqual(['Speaking', 'Mediation']);
    expect(parsed.project.remix.coreMoveCode).toBe('D 02');
    expect(parsed.project.remix.evidenceMoveCode).toBe('E 01');
    expect(parsed.project.bookmarks).toHaveLength(1);
    expect(parsed.project.bookmarks[0]?.formatId).toBe('pod');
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
    project.filters.selectedCompetencies = Array.from(
      { length: FIELD_LIMITS.maxCompetencies + 10 },
      (_, idx) => `Kompetenz ${idx}`,
    );

    const result = validateProjectData(project);
    expect(result.ok).toBe(false);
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
