import { describe, expect, it } from 'vitest';
import { EXAM_FORMATS } from '../data/formatsCatalog';
import {
  buildFeedbackbogenConfigV5,
  buildFbgFilename,
} from './fbgExport';
import { createDefaultFilters } from './plannerEngine';

describe('fbgExport (FBG Schema v5)', () => {
  it('erzeugt fuer alle 33 Formate eine valide Schema-v5-Struktur', () => {
    expect(EXAM_FORMATS).toHaveLength(33);

    for (const format of EXAM_FORMATS) {
      const config = buildFeedbackbogenConfigV5(format, createDefaultFilters());

      expect(config.format, `format ${format.id}`).toBe(
        'feedbackbogen-generator',
      );
      expect(config.schemaVersion, `format ${format.id}`).toBe(5);
      expect(config.language, `format ${format.id}`).toBe('de');
      expect(config.categoryOrder.length, `format ${format.id}`).toBeGreaterThan(0);
      expect(config.selectedItems.length, `format ${format.id}`).toBeGreaterThan(0);
      expect(config.header.fields, `format ${format.id}`).toHaveLength(4);
      expect(config.footerFields, `format ${format.id}`).toEqual({
        date: true,
        signature: true,
        grade: true,
      });

      // Je selektiertes Item muss ein Ordnungseintrag existieren.
      for (const item of config.selectedItems) {
        expect(
          config.itemOrderByCategory[item.categoryId]?.includes(item.itemId),
          `format ${format.id}: ${item.categoryId}/${item.itemId}`,
        ).toBe(true);
      }
    }
  });

  it('nimmt FBG-Kriterien und eigene Kriterien je Format auf', () => {
    for (const format of EXAM_FORMATS) {
      const config = buildFeedbackbogenConfigV5(format, createDefaultFilters());
      const productIds = config.selectedItems
        .filter((item) => item.categoryId === format.fbgId)
        .map((item) => item.itemId);
      expect(productIds, `format ${format.id}`).toEqual([
        ...format.fbgCriteriaIds,
      ]);

      if (format.fbgCustomCriteria?.length) {
        const customIds = config.selectedItems
          .filter((item) => item.itemId.startsWith('pic_'))
          .map((item) => item.itemId);
        for (const extra of format.fbgCustomCriteria) {
          expect(customIds, `format ${format.id}`).toContain(extra.id);
        }
      }
    }
  });

  it('ergaenzt KI-Transparenz-Kriterien bei aktiver KI-Rolle', () => {
    const filters = createDefaultFilters();
    filters.aiRole = 'K03';
    const format = EXAM_FORMATS[0]!;
    const config = buildFeedbackbogenConfigV5(format, filters);
    const prozessItems = config.selectedItems
      .filter((item) => item.categoryId === 'prozess')
      .map((item) => item.itemId);

    expect(prozessItems).toContain('ki_angaben');
    expect(prozessItems).toContain('ki_reflexion');
  });

  it('vergibt eindeutige IDs bei Sanitize-Kollisionen der Kompetenz-IDs', () => {
    const filters = createDefaultFilters();
    filters.selectedCompetencyIds = ['a b', 'a_b', 'a-b'];
    const format = EXAM_FORMATS[0]!;
    const config = buildFeedbackbogenConfigV5(format, filters);
    const kcIds = (config.customItems ?? [])
      .filter((item) => item.id.startsWith('kc_'))
      .map((item) => item.id);
    expect(kcIds).toHaveLength(3);
    expect(new Set(kcIds).size).toBe(3);
  });

  it('builds slugged feedbackbogen filenames', () => {
    const format = EXAM_FORMATS.find((f) => f.id === 'pod')!;
    expect(buildFbgFilename(format, 'Podcast & Klima')).toMatch(
      /^feedbackbogen-[a-z0-9-]+\.json$/,
    );
  });
});
