import { describe, expect, it } from 'vitest';
import {
  SCHOOL_FORMS,
  SUBJECTS,
  competencyId,
  getCompetenciesForSelection,
  getSubjectsForSchoolForm,
  type SchoolFormId,
  type SubjectId,
} from '../data/curriculaNds';
import { deCatalog } from '../data/catalog';
import { EXAM_FORMATS, formatStudentTask } from '../data/formatsCatalog';
import { buildFeedbackbogenConfigV5, buildFbgFilename } from './fbgExport';
import {
  countSetFilters,
  createDefaultFilters,
  createDefaultRemixDraft,
  describeActiveConditions,
  evaluateCouplingCheck,
  scoreFormats,
} from './plannerEngine';
import { buildLocalRemix } from './remixEngine';
import { buildFormatElaborationPrompt, buildRemixPrompt } from './promptGenerator';

describe('curriculaNds & plannerEngine', () => {
  it('ensures every subject competency across all school forms has at least one tag', () => {
    const schoolFormIds = Object.keys(SCHOOL_FORMS) as SchoolFormId[];
    for (const formId of schoolFormIds) {
      const form = SCHOOL_FORMS[formId];
      const [minGrade, maxGrade] = form.gradeRange;
      for (const grade of [minGrade, maxGrade]) {
        const subjects = getSubjectsForSchoolForm(formId, grade);
        expect(subjects.length).toBeGreaterThan(0);
        for (const subject of subjects) {
          const { competencies } = getCompetenciesForSelection(formId, subject.id, grade);
          expect(competencies.length).toBeGreaterThan(0);
          for (const comp of competencies) {
            expect(comp.tags.length).toBeGreaterThan(0);
          }
        }
      }
    }
  });

  it('provides VORIS-accurate legal guidance for Gym/IGS/KGS vs. ObS and Sport', () => {
    expect(deCatalog.legal('gym', 'de').requiresOralPresentationForReplacement).toBe(true);
    expect(deCatalog.legal('igs', 'en').requiresOralPresentationForReplacement).toBe(true);
    expect(deCatalog.legal('kgs', 'gesch').requiresOralPresentationForReplacement).toBe(true);
    expect(deCatalog.legal('obs', 'de').requiresOralPresentationForReplacement).toBe(false);

    const sportGuidance = deCatalog.legal('gym', 'sp');
    expect(sportGuidance.badge).toContain('Sport');
  });

  it('warns on K01 coupling with AI-mandatory formats', () => {
    const kip = EXAM_FORMATS.find((f) => f.id === 'kip');
    expect(kip).toBeDefined();
    if (!kip) return;

    const k01Check = evaluateCouplingCheck(kip, 'K01', 'gym', 'de');
    expect(k01Check.level).toBe('warn');
    expect(k01Check.message).toContain('KI');

    const k03Check = evaluateCouplingCheck(kip, 'K03', 'gym', 'de');
    expect(k03Check.level).toBe('ok');
  });

  it('scores all 37 formats into bounded percentages', () => {
    const filters = createDefaultFilters();
    filters.topic = 'Demokratie in der Schule';
    filters.selectedCompetencyIds = [competencyId('de', 'sek1', 0)];

    const scored = scoreFormats(filters);
    expect(scored).toHaveLength(37);
    for (const item of scored) {
      expect(item.fitPercent).toBeGreaterThanOrEqual(8);
      expect(item.fitPercent).toBeLessThanOrEqual(100);
    }
    expect(scored[0]!.score).toBeGreaterThanOrEqual(scored[scored.length - 1]!.score);
  });

  it('formats student tasks with du or Sie address', () => {
    const podcast = EXAM_FORMATS.find((f) => f.id === 'pod');
    expect(podcast).toBeDefined();
    if (!podcast) return;

    const duTask = formatStudentTask(podcast, 'Klimawandel', 'du');
    const sieTask = formatStudentTask(podcast, 'Klimawandel', 'sie');
    expect(duTask).toContain('Klimawandel');
    expect(sieTask).toContain('Klimawandel');
    expect(duTask).not.toBe(sieTask);
  });

  it('builds a local 5x4 remix and vendor-neutral AI prompts', () => {
    const filters = createDefaultFilters();
    filters.studentAddress = 'sie';
    const remix = createDefaultRemixDraft();
    remix.originalTask = 'Analysiere das Gedicht.';
    remix.coreMoveCode = 'D 02';
    remix.evidenceMoveCode = 'E 01';

    const local = buildLocalRemix(remix, filters);
    expect(local.remixedStudentTask).toContain('Analysiere das Gedicht');
    expect(local.coreMove.code).toBe('D 02');
    expect(local.evidenceMove.code).toBe('E 01');
    expect(local.couplingPassed).toBe(true);

    const prompt = buildRemixPrompt(remix, filters);
    expect(prompt).toContain('Analysiere das Gedicht');
    expect(prompt).toContain('Sie');

    const format = EXAM_FORMATS[0]!;
    const elabPrompt = buildFormatElaborationPrompt(format, filters);
    expect(elabPrompt).toContain(format.title);
  });

  it('exports valid Feedbackbogen-Generator v5 configs for all 37 formats', () => {
    const filters = createDefaultFilters();
    filters.topic = 'Nachhaltigkeit';
    const subjectIds = Object.keys(SUBJECTS) as SubjectId[];
    expect(subjectIds.length).toBe(25);

    for (const format of EXAM_FORMATS) {
      const config = buildFeedbackbogenConfigV5(format, filters);
      expect(config.format).toBe('feedbackbogen-generator');
      expect(config.schemaVersion).toBe(5);
      expect(config.documentTitle.mode).toBe('bewertungsbogen');
      expect(config.header.fields.some((f) => f.value.includes(format.title))).toBe(true);
      expect(config.header.fields.some((f) => f.value.includes('Oberschule'))).toBe(true);
      expect(config.selectedItems.length).toBeGreaterThan(0);
      if (format.fbgCriteriaIds.length > 0) {
        expect(config.selectedProductFormats).toContain(format.fbgId);
      } else {
        expect(config.customCategories?.length ?? 0).toBeGreaterThan(0);
      }
      expect(buildFbgFilename(format, filters.topic)).toMatch(/\.json$/);
    }
  });

  it('unterstuetzt die ueberregionale Rahmenoption ohne NDS-Paragrafenpflicht (#18)', () => {
    expect(SCHOOL_FORMS.allgemein.gradeRange).toEqual([1, 13]);
    expect(SCHOOL_FORMS.allgemein.subjects).toHaveLength(25);

    const legal = deCatalog.legal('allgemein', 'de');
    expect(legal.requiresOralPresentationForReplacement).toBe(false);
    expect(legal.badge).toContain('Bundesland');
    expect(legal.summary).toContain('überregional');

    const filters = createDefaultFilters();
    filters.schoolForm = 'allgemein';
    filters.grade = 13;
    const subjects = getSubjectsForSchoolForm('allgemein', 13);
    expect(subjects.length).toBe(25);
    expect(scoreFormats(filters).length).toBe(37);

    const { competencies } = getCompetenciesForSelection('allgemein', 'de', 8);
    expect(competencies.length).toBeGreaterThan(0);
  });

  it('zaehlt sieben gesetzte Angaben und jede zusaetzliche Eingabe', () => {
    const filters = createDefaultFilters();
    expect(countSetFilters(filters)).toBe(7);

    filters.topic = 'Klimawandel';
    expect(countSetFilters(filters)).toBe(8);
    filters.selectedCompetencyIds = [competencyId('de', 'sek1', 0)];
    expect(countSetFilters(filters)).toBe(9);
    filters.selectedK4 = ['k'];
    expect(countSetFilters(filters)).toBe(10);
    filters.agileMethods = ['kan'];
    expect(countSetFilters(filters)).toBe(11);
    filters.sliders = [3, ...filters.sliders.slice(1)];
    expect(countSetFilters(filters)).toBe(12);
    filters.categoryFilter = 'tx';
    expect(countSetFilters(filters)).toBe(13);
    filters.studentAddress = 'sie';
    expect(countSetFilters(filters)).toBe(14);
  });

  it('beschreibt die vier immer gesetzten Bedingungen', () => {
    const conditions = describeActiveConditions(createDefaultFilters(), deCatalog);
    expect(conditions).toEqual([
      'Zeitrahmen: bis 2 Wochen',
      'Sozialform: Offen',
      'Technik: Tablets / Smartphones',
      'KI-Rolle: KI als Tutor',
    ]);
  });

  it('laedt alte Projektdateien mit bestehenden Schulformen weiter (#18-Kompatibilitaet)', () => {
    // Bestehende Schulformen bleiben valide; 'allgemein' ist rein additiv.
    for (const id of Object.keys(SCHOOL_FORMS) as SchoolFormId[]) {
      const filters = createDefaultFilters();
      filters.schoolForm = id;
      filters.grade = SCHOOL_FORMS[id].gradeRange[0];
      expect(() => scoreFormats(filters)).not.toThrow();
    }
  });
});

describe('plannerEngine Grenzfaelle', () => {
  it('senkt die Passung nicht für Reglerpole ohne Bewertungsregel', () => {
    const filters = createDefaultFilters();
    const neutral = scoreFormats(filters);
    for (const [index, value] of [[1, 0], [1, 4], [6, 0], [8, 0], [9, 0]] as const) {
      const sliders = [...filters.sliders];
      sliders[index] = value;
      expect(scoreFormats({ ...filters, sliders })).toEqual(neutral);
    }
  });

  it('scoreFormats ist deterministisch (Gleichstand bricht stabil)', () => {
    const filters = createDefaultFilters();
    const first = scoreFormats(filters);
    const second = scoreFormats(filters);
    expect(second.map((s) => s.format.id)).toEqual(
      first.map((s) => s.format.id),
    );
    expect(second).toEqual(first);
  });

  it('buildLocalRemix stuft leere Aufgaben als hoch anfaellig ein', () => {
    const remix = createDefaultRemixDraft();
    const result = buildLocalRemix(remix, createDefaultFilters());
    expect(result.susceptibility).toBe('hoch');
    expect(result.susceptibilityLabel).toBe(
      deCatalog.texts.remix.susceptibilityHigh,
    );
  });

  it('K01 mit KI-Kernzug und Eigenleistungszug verstoesst gegen die Kopplung', () => {
    const filters = createDefaultFilters();
    filters.aiRole = 'K01';
    const remix = createDefaultRemixDraft();
    remix.coreMoveCode = 'D 02';
    remix.evidenceMoveCode = 'E 02';
    const result = buildLocalRemix(remix, filters);
    expect(result.couplingPassed).toBe(false);
    expect(result.couplingNote).toBe(
      deCatalog.texts.remix.couplingNoteForbidden,
    );
  });

  it('unbekannte Zuege fallen auf den KI-Rollen-Default zurueck', () => {
    const filters = createDefaultFilters();
    filters.aiRole = 'K01';
    const remix = createDefaultRemixDraft();
    remix.coreMoveCode = 'existiert-nicht';
    remix.evidenceMoveCode = 'existiert-auch-nicht';
    const result = buildLocalRemix(remix, filters);
    expect(result.coreMove.code).toBe('S 01');
    expect(result.evidenceMove.code).toBe('E 01');
  });
});
