import type { CatalogTexts } from '../catalogTexts';
import type {
  AgileMethodId,
  AiRoleId,
  EvidenceCode,
  FormatCategoryId,
  K4Id,
  LegalCategoryId,
  SocialFormFilterId,
  TechLevelId,
  TimeFrameId,
} from '../remixAndGlossary';
import type {
  CompetencyStage,
  CompetencyTagId,
  SchoolFormId,
  SubjectGroupId,
  SubjectId,
} from '../curriculaNds';
import type { ExamFormat } from '../formatsCatalog';
import type { GlossaryEntry, RemixDimension } from '../catalog';

/**
 * Text-Overlays der Katalog-Lokalisierung (M5, Stories #32-#36).
 *
 * Alle Overlays sind absichtlich partiell: Fehlende Eintraege fallen auf die
 * deutschen Kanon-Texte zurueck. Die Vollstaendigkeit je Locale wird nicht vom
 * Typsystem, sondern von Tests erzwungen (siehe
 * src/data/catalog.test.ts, Beschreibung "Katalogvollstaendigkeit").
 *
 * Struktur- und Codefelder (id, fbgId, fbgCriteriaIds, category, k4,
 * competencyTags, evidenceCodes, legalCategory, Codes, Stufen, Stufenreihen-
 * folge) sind NICHT ueberschreibbar; sie bleiben im deutschen Kanon-Modul.
 */

/** Textform eines Pruefungsformats, abgeleitet aus dem Kanon-Typ. */
export type FormatOverlayEntry = Pick<
  ExamFormat,
  | 'title'
  | 'shortDescription'
  | 'mediaCompetence'
  | 'taskDu'
  | 'taskSie'
  | 'variants'
> & {
  steps: string[];
  example: string;
  subjectHints: Partial<
    Record<SubjectId | SubjectGroupId | 'fs' | 'all', string>
  >;
  tools: string[];
  productCriteria: string[];
  sisterAppNote?: string;
  didacticWarning?: string;
  fbgCustomCriteria?: readonly { id: string; label: string }[];
};

/** Schluessel ist die Format-ID (z. B. "rede"). */
export type FormatsOverlay = Partial<Record<string, FormatOverlayEntry>>;

export interface SubjectOverlay {
  name?: string;
  /** Schluessel ist die stabile Kompetenz-ID ("de:sek1:0"). */
  competencies?: Partial<Record<string, string>>;
  /** Erlass-/Grundlagenhinweis je Stufe. */
  sources?: Partial<Record<CompetencyStage, string>>;
}

export interface CurriculaOverlay {
  schoolForms?: Partial<Record<SchoolFormId, string>>;
  competencyTags?: Partial<Record<CompetencyTagId, string>>;
  subjects?: Partial<Record<SubjectId, SubjectOverlay>>;
}

export interface RemixOverlay {
  k4Labels?: Partial<Record<K4Id, string>>;
  formatCategories?: Partial<Record<FormatCategoryId, string>>;
  timeOptions?: Partial<Record<TimeFrameId, string>>;
  socialOptions?: Partial<Record<SocialFormFilterId, string>>;
  techOptions?: Partial<Record<TechLevelId, string>>;
  aiRoles?: Partial<Record<AiRoleId, { label?: string; description?: string }>>;
  evidenceLabels?: Partial<Record<'E00' | EvidenceCode, string>>;
  remixConstants?: string[];
  remixDimensions?: Partial<
    Record<
      RemixDimension['key'],
      {
        title?: string;
        moves?: Partial<
          Record<string, { name?: string; description?: string }>
        >;
      }
    >
  >;
  sliderDimensions?: Partial<
    Record<number, { title?: string; leftPole?: string; rightPole?: string }>
  >;
  agileMethods?: Partial<
    Record<AgileMethodId, { label?: string; description?: string }>
  >;
  legalCategoryDescriptions?: Partial<Record<LegalCategoryId, string>>;
  /** Vier Eintraege in fester Reihenfolge Plan/Do/Check/Act. */
  pdcaSteps?: { phase: string; text: string }[];
  glossary?: Partial<
    Record<string, Partial<Pick<GlossaryEntry, 'term' | 'definition'>> & { aliases?: string[] }>
  >;
}

export interface ExamplesOverlayEntry {
  label: string;
  description: string;
  topic?: string;
}

/** Schluessel ist die Beispielprojekt-ID (z. B. "obs-de-8"). */
export type ExamplesOverlay = Partial<Record<string, ExamplesOverlayEntry>>;

/**
 * Uebersetzte Domänen-Textbausteine; alle Zweige sind optional und fallen
 * auf die deutsche Instanz zurueck. Felder werden einzeln gemerged,
 * Text-Arrays (z. B. Aufzaehlungen) werden als Ganzes ersetzt.
 */
export type TextsOverlay = DeepPartialTexts<CatalogTexts>;

type DeepPartialTexts<T> = T extends readonly string[]
  ? T
  : T extends object
    ? { [K in keyof T]?: DeepPartialTexts<T[K]> }
    : T;
/** Alias, damit die Sichtbarkeitsregeln der UI-Einträge stimmen. */

export interface LocaleOverlayModule {
  formats: FormatsOverlay;
  curricula: CurriculaOverlay;
  remix: RemixOverlay;
  examples: ExamplesOverlay;
  texts: TextsOverlay;
}

