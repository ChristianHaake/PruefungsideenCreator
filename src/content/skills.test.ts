import { describe, expect, it } from 'vitest';
import {
  K4_LABELS,
  REMIX_CONSTANTS,
  REMIX_DIMENSIONS,
} from '../data/remixAndGlossary';
import { validateProjectData } from '../domain/projectCodec';
import { getSkillById, SKILLS } from './skills';

function normalize(text: string) {
  return text.replace(/[`*]/g, '').replace(/\s+/g, ' ').trim();
}

function extractJsonBlock(markdown: string) {
  const match = markdown.match(/```json\s*\n([\s\S]*?)\n```/);
  expect(match, 'JSON-Block vorhanden').not.toBeNull();
  return match![1]!;
}

function frontmatter(markdown: string) {
  const match = markdown.match(/^---\n([\s\S]*?)\n---/);
  expect(match, 'Frontmatter vorhanden').not.toBeNull();
  return match![1]!;
}

describe('KI-Skills', () => {
  it('bündelt beide Skills mit Frontmatter und Dateinamen', () => {
    expect(SKILLS).toHaveLength(2);
    for (const skill of SKILLS) {
      expect(skill.content.trim().length).toBeGreaterThan(200);
      expect(skill.fileName).toBe(`${skill.id}-SKILL.md`);
      const fm = frontmatter(skill.content);
      expect(fm).toContain(`name: ${skill.id}`);
      expect(fm).toMatch(/^description: .{20,}/m);
      expect(getSkillById(skill.id)).toBe(skill);
    }
  });

  it('nennt Datenschutz, Ansprache und Anbieterneutralität in beiden Skills', () => {
    for (const skill of SKILLS) {
      expect(skill.content).toMatch(/Datenschutz/);
      expect(skill.content).toMatch(/personenbezogenen Schülerdaten/);
      expect(skill.content).toMatch(/du`\/`ihr/);
      expect(skill.content).toMatch(/\bSie\b/);
      expect(skill.content).toMatch(/anbieterneutral/i);
    }
  });

  it('enthält alle Dimensionen, Züge, Konstanten, Kopplungsregeln und Output-Vorlage', () => {
    const skill = getSkillById('pruefungsideen-ausarbeitung');
    expect(skill).toBeDefined();
    const text = normalize(skill!.content);
    for (const dimension of REMIX_DIMENSIONS) {
      expect(text).toContain(dimension.title);
      for (const move of dimension.moves) {
        expect(text).toContain(`${move.code} ${move.name}: ${move.description}`);
      }
    }
    for (const constant of REMIX_CONSTANTS) {
      expect(text).toContain(constant);
    }
    for (const label of Object.values(K4_LABELS)) {
      expect(text).toContain(label);
    }
    expect(text).toContain('K 01 (Ohne KI) ohne S 01 oder E 01 ist nicht überprüfbar');
    expect(text).toContain(
      'Offene KI (K 02, K 03, K 04) verlangt E 01 (Echtzeit-Evidenz) oder E 02 (Prozess-Evidenz)',
    );
    expect(text).toContain('Reine Produkt-Evidenz (E 00) ist mit KI unzulässig');
    expect(text).toContain('mündliche Präsentation, braucht es E 01 (Echtzeit-Evidenz)');
    expect(text).toContain('Stresstest und Kernleistung');
    expect(text).toContain('Bausteine mit Kopplungs-Check');
    expect(text).toContain('Bewertungsraster:');
    expect(text).toContain('Reflexionsimpuls:');
  });

  it('lässt beide JSON-Beispiele durch die Laufzeitvalidierung', () => {
    for (const skill of SKILLS) {
      const parsed: unknown = JSON.parse(extractJsonBlock(skill.content));
      const result = validateProjectData(parsed);
      expect(result.ok, `${skill.id}: ${result.ok ? '' : result.error}`).toBe(true);
    }
    const ausarbeitung = getSkillById('pruefungsideen-ausarbeitung')!;
    const parsed = JSON.parse(extractJsonBlock(ausarbeitung.content)) as {
      remix: Record<string, string>;
    };
    expect(parsed.remix.originalTask.trim().length).toBeGreaterThan(0);
    expect(parsed.remix.corePerformance.trim().length).toBeGreaterThan(0);
    expect(parsed.remix.coreMoveCode).toBe('D 01');
    expect(parsed.remix.evidenceMoveCode).toBe('E 01');
  });
});
