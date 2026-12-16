import { describe, expect, it } from 'vitest';
import { validateProjectData } from '../domain/projectCodec';
import { EXAMPLE_PROJECTS } from './exampleProjects';

describe('Beispielbibliothek', () => {
  it('liefert mindestens vier kuratierte Beispiele', () => {
    expect(EXAMPLE_PROJECTS.length).toBeGreaterThanOrEqual(4);
  });

  it.each(EXAMPLE_PROJECTS.map((example) => [example.id, example] as const))(
    'Beispiel %s besteht die Laufzeitvalidierung',
    (_id, example) => {
      const result = validateProjectData(
        JSON.parse(JSON.stringify(example.project)),
      );
      expect(result.ok).toBe(true);
    },
  );

  it('nennt fuer jedes Beispiel Schulform, Fach, Jahrgang und Thema', () => {
    for (const example of EXAMPLE_PROJECTS) {
      expect(example.project.filters.schoolForm.length).toBeGreaterThan(0);
      expect(example.project.filters.subject.length).toBeGreaterThan(0);
      expect(example.project.filters.grade).toBeGreaterThan(0);
      expect(example.project.filters.topic.trim().length).toBeGreaterThan(0);
      expect(example.description.trim().length).toBeGreaterThan(0);
    }
  });

  it('lehnt fehlerhafte Projektdaten ab', () => {
    const base = JSON.parse(JSON.stringify(EXAMPLE_PROJECTS[0].project));

    expect(
      validateProjectData({
        ...base,
        filters: { ...base.filters, schoolForm: 'unbekannt' },
      }).ok,
    ).toBe(false);

    expect(
      validateProjectData({
        ...base,
        filters: { ...base.filters, sliders: [1, 2, 3] },
      }).ok,
    ).toBe(false);

    expect(
      validateProjectData({
        ...base,
        filters: { ...base.filters, studentAddress: 'ihr' },
      }).ok,
    ).toBe(false);

    expect(validateProjectData({ ...base, format: 'unbekannt' }).ok).toBe(false);
  });
});
