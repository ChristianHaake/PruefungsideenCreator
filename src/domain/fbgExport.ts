import { SCHOOL_FORMS, SUBJECTS } from '../data/curriculaNds';
import type { ExamFormat } from '../data/formatsCatalog';
import { aiRoleLevel, type PlannerFilters } from './plannerEngine';

/**
 * Schema-v5 compliant Feedbackbogen-Generator configuration payload.
 * Matches https://fbg.haak3.de/content/config/schema-v5.json strictly
 * (additionalProperties: false).
 */
export interface FeedbackbogenConfigV5 {
  format: 'feedbackbogen-generator';
  schemaVersion: 5;
  language: 'de';
  selectedItems: { categoryId: string; itemId: string }[];
  selectedProductFormats: string[];
  defaultScaleId: string;
  documentTitle: {
    mode: 'bewertungsbogen';
    custom?: string;
  };
  header: {
    fields: { id: string; label: string; value: string }[];
  };
  footerFields: {
    date: boolean;
    signature: boolean;
    grade: boolean;
  };
  customCategories?: { id: string; title: string }[];
  customItems?: {
    id: string;
    label: string;
    description?: string;
    categoryId: string;
    custom: true;
  }[];
  categoryOrder: string[];
  itemOrderByCategory: Record<string, string[]>;
}

function sanitizeFbgId(raw: string): string {
  const clean = raw
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 64);
  return clean || 'item';
}

export function buildFeedbackbogenConfigV5(
  format: ExamFormat,
  filters: PlannerFilters,
): FeedbackbogenConfigV5 {
  const sub = SUBJECTS[filters.subject];
  const sf = SCHOOL_FORMS[filters.schoolForm];
  const usesAi = format.aiLevelNeeded > 0 || aiRoleLevel(filters.aiRole) > 0;
  const includeLanguageCategory =
    sub.groups.includes('spr') ||
    format.category === 'tx' ||
    format.category === 'au';
  const includePresentation =
    format.legalCategory === 'dp' || format.legalCategory === 'mu';
  const includeVisualDesign = ['fo', 'vi', 'pr'].includes(format.category);
  const includePeer =
    format.socialForms.includes('G') || (filters.sliders[9] ?? 2) >= 3;

  const selectedItems: { categoryId: string; itemId: string }[] = [];
  const itemOrderByCategory: Record<string, string[]> = {};
  const categoryOrder: string[] = [];
  const customCategories: { id: string; title: string }[] = [];
  const customItems: NonNullable<FeedbackbogenConfigV5['customItems']> = [];

  const addCategoryItems = (categoryId: string, itemIds: readonly string[]) => {
    if (itemIds.length === 0) return;
    if (!categoryOrder.includes(categoryId)) {
      categoryOrder.push(categoryId);
      itemOrderByCategory[categoryId] = [];
    }
    for (const itemId of itemIds) {
      if (!itemOrderByCategory[categoryId]!.includes(itemId)) {
        itemOrderByCategory[categoryId]!.push(itemId);
        selectedItems.push({ categoryId, itemId });
      }
    }
  };

  // 1. Allgemein (exact IDs from FBG content/de/categories.json)
  addCategoryItems('allgemeine', [
    'abgabe',
    'regeln',
    'vollstaendigkeit',
    'quellenangaben',
  ]);

  // 2. Produktebene (validated FBG product-format IDs + optional custom product items)
  const selectedProductFormats: string[] = [];
  if (format.fbgCriteriaIds.length > 0) {
    selectedProductFormats.push(format.fbgId);
    addCategoryItems(format.fbgId, format.fbgCriteriaIds);
  }
  if (format.fbgCustomCriteria && format.fbgCustomCriteria.length > 0) {
    const customCatId = `produkt_${sanitizeFbgId(format.id)}`;
    customCategories.push({
      id: customCatId,
      title:
        format.fbgCriteriaIds.length > 0
          ? `Ergänzende Produktkriterien: ${format.title}`
          : `Produktebene: ${format.title}`,
    });
    for (const extra of format.fbgCustomCriteria) {
      customItems.push({
        id: extra.id,
        label: extra.label,
        categoryId: customCatId,
        custom: true,
      });
    }
    addCategoryItems(
      customCatId,
      format.fbgCustomCriteria.map((c) => c.id),
    );
  }

  // 3. Sachebene + selected Kerncurriculum competencies in a custom category
  addCategoryItems('sachebene', [
    'tiefe',
    'komplexitaet',
    'eigeninitiative',
    'selbststaendigkeit',
  ]);
  if (filters.selectedCompetencies.length > 0) {
    const kcCatId = 'kc_bezug';
    customCategories.push({
      id: kcCatId,
      title: `Kerncurriculum ${sub.name}`,
    });
    const kcIds = filters.selectedCompetencies.map((comp, idx) => {
      const id = `kc_${idx + 1}_${sanitizeFbgId(comp)}`.slice(0, 80);
      customItems.push({ id, label: comp, categoryId: kcCatId, custom: true });
      return id;
    });
    addCategoryItems(kcCatId, kcIds);
  }

  // 4. Sprachgebrauch (optional 8th FBG category)
  if (includeLanguageCategory) {
    addCategoryItems('sprachgebrauch', [
      'sprachliche-richtigkeit',
      'ausdrucksfaehigkeit',
      'stilistische-angemessenheit',
      'kohaerenz-und-kohaesion',
    ]);
  }

  // 5. Präsentation & Darstellung
  if (includePresentation) {
    addCategoryItems('praesentation', [
      'koerpersprache',
      'sprachlicher_ausdruck',
      'adressatenaufbereitung',
    ]);
  }
  if (includeVisualDesign) {
    addCategoryItems('darstellung', [
      'gestaltung',
      'optische_konsistenz',
      'thematisches_design',
    ]);
  }

  // 6. Prozessdokumentation (with AI items when AI is active)
  const prozessIds = ['planungsunterlagen', 'nachvollziehbarkeit'];
  if (usesAi) {
    prozessIds.push('ki_angaben', 'ki_nachvollziehbar', 'ki_reflexion');
  }
  addCategoryItems('prozess', prozessIds);

  // 7. Reflexion
  addCategoryItems('reflexion', [
    'tiefe_reflexion',
    'analyse_schwierigkeiten',
    'loesungsvorschlaege',
  ]);

  // 8. Optional Peer-Feedback
  if (includePeer) {
    addCategoryItems('peer', ['mitarbeit_gruppe', 'erfolg_arbeitsphase']);
  }

  const config: FeedbackbogenConfigV5 = {
    format: 'feedbackbogen-generator',
    schemaVersion: 5,
    language: 'de',
    selectedItems,
    selectedProductFormats,
    defaultScaleId: filters.schoolForm === 'go' ? 'notenpunkte_15' : 'verbal_5',
    documentTitle: {
      mode: 'bewertungsbogen',
    },
    header: {
      fields: [
        { id: 'student_name', label: 'Name', value: '' },
        {
          id: 'course_context',
          label: 'Fach / Jahrgang',
          value: `${sub.name} (${sf.name}, Jg. ${filters.grade})`,
        },
        {
          id: 'exam_format',
          label: 'Prüfungsformat',
          value: format.title,
        },
        {
          id: 'topic',
          label: 'Thema',
          value: filters.topic.trim(),
        },
      ],
    },
    footerFields: {
      date: true,
      signature: true,
      grade: true,
    },
    categoryOrder,
    itemOrderByCategory,
  };

  if (customCategories.length > 0) {
    config.customCategories = customCategories;
  }
  if (customItems.length > 0) {
    config.customItems = customItems;
  }

  return config;
}

export function buildFbgFilename(format: ExamFormat, topic: string): string {
  const raw = `feedbackbogen-${format.fbgId}${topic.trim() ? '-' + topic.trim() : ''}`;
  const slug = raw
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return `${slug || 'feedbackbogen-config'}.json`;
}
