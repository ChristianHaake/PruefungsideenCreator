import { deCatalog, fill, type Catalog } from '../data/catalog';
import type { ExamFormat } from '../data/formatsCatalog';
import { aiRoleLevel, type PlannerFilters } from './plannerEngine';

/**
 * Schema-v5 compliant Feedbackbogen-Generator configuration payload.
 * Matches https://fbg.haak3.de/content/config/schema-v5.json strictly
 * (additionalProperties: false). Sprache und Labels folgen dem Katalog (#37);
 * die Kategorie- und Item-IDs bleiben sprachunabhaengig und identisch zu de.
 */
interface FeedbackbogenConfigV5 {
  format: 'feedbackbogen-generator';
  schemaVersion: 5;
  language: 'de' | 'en' | 'fr' | 'es' | 'nl';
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
  catalog: Catalog = deCatalog,
): FeedbackbogenConfigV5 {
  const { texts } = catalog;
  const fbg = texts.fbg;
  const sub = catalog.subjects[filters.subject];
  const sf = catalog.schoolForms[filters.schoolForm];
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
      title: fill(
        format.fbgCriteriaIds.length > 0
          ? fbg.customCategoryExtra
          : fbg.customCategoryProduct,
        { title: format.title },
      ),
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
  if (filters.selectedCompetencyIds.length > 0) {
    const kcCatId = 'kc_bezug';
    customCategories.push({
      id: kcCatId,
      title: fill(fbg.customCategoryKc, { subject: sub.name }),
    });
    const kcSeen = new Set<string>();
    const kcIds = filters.selectedCompetencyIds.map((compId) => {
      const base = `kc_${sanitizeFbgId(compId)}`.slice(0, 80);
      // Sanitize-Kollisionen ('a b' vs. 'a_b') und Dubletten in der Quelle
      // bekommen eindeutige Suffixe; das FBG-Schema verlangt unique ids.
      let id = base;
      let suffix = 2;
      while (kcSeen.has(id)) {
        // Stem je nach Suffix-Laenge kuerzen, damit die ID immer <= 80 bleibt.
        const tail = `-${suffix}`;
        id = `${base.slice(0, 80 - tail.length)}${tail}`;
        suffix += 1;
      }
      kcSeen.add(id);
      const label =
        catalog.competencyIndex.get(compId)?.label ?? compId;
      customItems.push({ id, label, categoryId: kcCatId, custom: true });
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
    language: catalog.locale,
    selectedItems,
    selectedProductFormats,
    defaultScaleId: filters.schoolForm === 'go' ? 'notenpunkte_15' : 'verbal_5',
    documentTitle: {
      mode: 'bewertungsbogen',
    },
    header: {
      fields: [
        { id: 'student_name', label: fbg.headerName, value: '' },
        {
          id: 'course_context',
          label: fbg.headerCourse,
          value: fill(fbg.headerCourseValue, {
            subject: sub.name,
            schoolForm: sf.name,
            grade: filters.grade,
          }),
        },
        {
          id: 'exam_format',
          label: fbg.headerFormat,
          value: format.title,
        },
        {
          id: 'topic',
          label: fbg.headerTopic,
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
    .slice(0, 64)
    .replace(/-+$/, '');
  return `${slug || 'feedbackbogen-config'}.json`;
}
