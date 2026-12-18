export type SchoolFormId =
  | 'gs'
  | 'hs'
  | 'rs'
  | 'obs'
  | 'gym'
  | 'igs'
  | 'kgs'
  | 'go'
  | 'fl'
  | 'allgemein';

export type SubjectGroupId =
  | 'spr'
  | 'ma'
  | 'nw'
  | 'gw'
  | 'we'
  | 'ae'
  | 'sp'
  | 'it';

export type SubjectId =
  | 'de'
  | 'ma'
  | 'en'
  | 'fs2'
  | 'la'
  | 'bio'
  | 'ch'
  | 'ph'
  | 'nw'
  | 'ek'
  | 'gesch'
  | 'pol'
  | 'pw'
  | 'wi'
  | 'gl'
  | 'su'
  | 're'
  | 'wun'
  | 'ku'
  | 'mu'
  | 'ds'
  | 'sp'
  | 'inf'
  | 'tec'
  | 'sem';

export type CompetencyTagId =
  | 'ko'
  | 'sc'
  | 're'
  | 'ur'
  | 'ek'
  | 'ge'
  | 'ha'
  | 'fw';

export const COMPETENCY_TAG_LABELS: Record<CompetencyTagId, string> = {
  ko: 'Sprechen & Kommunizieren',
  sc: 'Schreiben',
  re: 'Texte & Medien erschließen',
  ur: 'Urteilen & Reflektieren',
  ek: 'Erkenntnisgewinnung & Problemlösen',
  ge: 'Gestalten',
  ha: 'Handeln & Bewegen',
  fw: 'Fachwissen anwenden',
};

export interface CompetencyItem {
  label: string;
  tags: readonly CompetencyTagId[];
}

/** Stufe eines Fachs im Kerncurriculum-Ausschnitt der App. */
export type CompetencyStage = 'sek1' | 'gs' | 'go';

/**
 * Sprachneutrale, deterministische Kompetenz-ID (#31):
 * "<subjectId>:<stage>:<index>" (Index innerhalb der Stufen-Liste).
 * Die IDs sind von der Sprache unabhaengig und frieren die Reihenfolge
 * des deutschen Kanon-Moduls ein (Snapshot-Test).
 */
export function competencyId(
  subjectId: SubjectId,
  stage: CompetencyStage,
  index: number,
): string {
  return `${subjectId}:${stage}:${index}`;
}

/** Kompetenz mit aufgeloester ID fuer Auswahl und Migration. */
export interface CompetencyRef extends CompetencyItem {
  id: string;
  stage: CompetencyStage;
  index: number;
}

export interface SchoolFormDef {
  id: SchoolFormId;
  name: string;
  gradeRange: readonly [number, number];
  subjects: readonly SubjectId[];
}

export interface SubjectDef {
  id: SubjectId;
  name: string;
  groups: readonly SubjectGroupId[];
  minGradeByForm?: Partial<Record<SchoolFormId, number>>;
  sek1: {
    competencies: readonly CompetencyItem[];
    source: string;
  };
  gs?: {
    competencies: readonly CompetencyItem[];
    source: string;
  };
  go?: {
    competencies: readonly CompetencyItem[];
    source: string;
  };
}

export const SUBJECT_GROUP_ORDER: readonly SubjectGroupId[] = [
  'spr',
  'ma',
  'nw',
  'gw',
  'we',
  'ae',
  'sp',
  'it',
] as const;

export const SCHOOL_FORMS: Record<SchoolFormId, SchoolFormDef> = {
  gs: {
    id: 'gs',
    name: 'Grundschule',
    gradeRange: [1, 4],
    subjects: ['de', 'ma', 'su', 'en', 'ku', 'mu', 'sp', 're', 'wun', 'tec'],
  },
  hs: {
    id: 'hs',
    name: 'Hauptschule',
    gradeRange: [5, 10],
    subjects: [
      'de',
      'ma',
      'en',
      'fs2',
      'bio',
      'ch',
      'ph',
      'ek',
      'gesch',
      'pol',
      'wi',
      're',
      'wun',
      'ku',
      'mu',
      'sp',
      'inf',
      'tec',
    ],
  },
  rs: {
    id: 'rs',
    name: 'Realschule',
    gradeRange: [5, 10],
    subjects: [
      'de',
      'ma',
      'en',
      'fs2',
      'bio',
      'ch',
      'ph',
      'ek',
      'gesch',
      'pol',
      'wi',
      're',
      'wun',
      'ku',
      'mu',
      'sp',
      'inf',
      'tec',
    ],
  },
  obs: {
    id: 'obs',
    name: 'Oberschule',
    gradeRange: [5, 10],
    subjects: [
      'de',
      'ma',
      'en',
      'fs2',
      'bio',
      'ch',
      'ph',
      'nw',
      'ek',
      'gesch',
      'pol',
      'wi',
      'gl',
      're',
      'wun',
      'ku',
      'mu',
      'sp',
      'inf',
      'tec',
    ],
  },
  gym: {
    id: 'gym',
    name: 'Gymnasium (Jg. 5–10)',
    gradeRange: [5, 10],
    subjects: [
      'de',
      'ma',
      'en',
      'fs2',
      'la',
      'bio',
      'ch',
      'ph',
      'ek',
      'gesch',
      'pw',
      're',
      'wun',
      'ku',
      'mu',
      'ds',
      'sp',
      'inf',
    ],
  },
  igs: {
    id: 'igs',
    name: 'Integrierte Gesamtschule (IGS, Jg. 5–10)',
    gradeRange: [5, 10],
    subjects: [
      'de',
      'ma',
      'en',
      'fs2',
      'la',
      'nw',
      'bio',
      'ch',
      'ph',
      'gl',
      're',
      'wun',
      'ku',
      'mu',
      'ds',
      'sp',
      'inf',
      'tec',
    ],
  },
  kgs: {
    id: 'kgs',
    name: 'Kooperative Gesamtschule (KGS, Jg. 5–10)',
    gradeRange: [5, 10],
    subjects: [
      'de',
      'ma',
      'en',
      'fs2',
      'la',
      'bio',
      'ch',
      'ph',
      'ek',
      'gesch',
      'pol',
      'pw',
      'wi',
      're',
      'wun',
      'ku',
      'mu',
      'ds',
      'sp',
      'inf',
      'tec',
    ],
  },
  go: {
    id: 'go',
    name: 'Gymnasiale Oberstufe (Jg. 11–13)',
    gradeRange: [11, 13],
    subjects: [
      'de',
      'ma',
      'en',
      'fs2',
      'la',
      'bio',
      'ch',
      'ph',
      'ek',
      'gesch',
      'pw',
      're',
      'wun',
      'ku',
      'mu',
      'ds',
      'sp',
      'inf',
      'sem',
    ],
  },
  allgemein: {
    id: 'allgemein',
    name: 'Überregional (ohne NDS-Erlass)',
    gradeRange: [1, 13],
    subjects: [
      'de', 'ma', 'en', 'fs2', 'la', 'bio', 'ch', 'ph', 'nw', 'ek',
      'gesch', 'pol', 'pw', 'wi', 'gl', 'su', 're', 'wun', 'ku', 'mu',
      'ds', 'sp', 'inf', 'tec', 'sem',
    ],
  },
  fl: {
    id: 'fl',
    name: 'Förderschule (Schwerpunkt Lernen)',
    gradeRange: [1, 9],
    subjects: [
      'de',
      'ma',
      'su',
      'en',
      'bio',
      'ek',
      'gesch',
      'pol',
      'wi',
      'ku',
      'mu',
      'sp',
      're',
      'wun',
      'tec',
    ],
  },
};

const NW_SEK1: readonly CompetencyItem[] = [
  { label: 'Fachwissen (inhaltsbezogen)', tags: ['fw'] },
  { label: 'Erkenntnisgewinnung', tags: ['ek'] },
  { label: 'Kommunikation', tags: ['ko', 're'] },
  { label: 'Bewertung', tags: ['ur'] },
];

const NW_GO: readonly CompetencyItem[] = [
  { label: 'Sachkompetenz', tags: ['fw'] },
  { label: 'Erkenntnisgewinnungskompetenz', tags: ['ek'] },
  { label: 'Kommunikationskompetenz', tags: ['ko', 're'] },
  { label: 'Bewertungskompetenz', tags: ['ur'] },
];

const MATH_PROCESS: readonly CompetencyItem[] = [
  { label: 'Mathematisch argumentieren', tags: ['ur', 'ko'] },
  { label: 'Probleme mathematisch lösen', tags: ['ek'] },
  { label: 'Mathematisch modellieren', tags: ['ek', 'fw'] },
  { label: 'Mathematische Darstellungen verwenden', tags: ['ek', 'ge'] },
  {
    label:
      'Mit symbolischen, formalen und technischen Elementen der Mathematik umgehen',
    tags: ['fw', 'ek', 'ha'],
  },
  { label: 'Kommunizieren', tags: ['ko'] },
];

const MODERN_FL_SEK1: readonly CompetencyItem[] = [
  { label: 'Hörverstehen und audiovisuelles Verstehen', tags: ['re'] },
  { label: 'Leseverstehen', tags: ['re'] },
  { label: 'Sprechen', tags: ['ko'] },
  { label: 'Schreiben', tags: ['sc'] },
  { label: 'Sprachmittlung / Mediation', tags: ['ko', 're'] },
  { label: 'Sprachliche Mittel', tags: ['fw'] },
  { label: 'Interkulturelle und plurilinguale Kompetenz', tags: ['ko', 're', 'ur'] },
  { label: 'Text- und Medienkompetenz', tags: ['re', 'ge', 'ur'] },
  { label: 'Sprachbewusstheit', tags: ['re', 'ur'] },
  { label: 'Sprachlernkompetenz', tags: ['ur', 'ek'] },
  { label: 'Fremdsprachenspezifische digitale Kompetenz', tags: ['ge', 're', 'ha'] },
];

const MODERN_FL_GO: readonly CompetencyItem[] = [
  { label: 'Hör-/Hörsehverstehen', tags: ['re'] },
  { label: 'Leseverstehen', tags: ['re'] },
  { label: 'Sprechen', tags: ['ko'] },
  { label: 'Schreiben', tags: ['sc'] },
  { label: 'Sprachmittlung', tags: ['ko', 're'] },
  { label: 'Interkulturelle kommunikative Kompetenz', tags: ['ko', 're', 'ur'] },
  { label: 'Text- und Medienkompetenz', tags: ['re', 'ur', 'ge'] },
  { label: 'Sprachbewusstheit', tags: ['re', 'ur'] },
  { label: 'Sprachlernkompetenz', tags: ['ur', 'ek'] },
];

const POLITICS_COMPETENCIES: readonly CompetencyItem[] = [
  { label: 'Analysekompetenz', tags: ['ek', 'fw', 're'] },
  { label: 'Urteilskompetenz', tags: ['ur'] },
  { label: 'Handlungskompetenz', tags: ['ha', 'ko', 'ge'] },
  { label: 'Methodenkompetenz', tags: ['ek', 're'] },
];

export const SUBJECTS: Record<SubjectId, SubjectDef> = {
  de: {
    id: 'de',
    name: 'Deutsch',
    groups: ['spr'],
    sek1: {
      competencies: [
        { label: 'Sprechen und Zuhören', tags: ['ko'] },
        { label: 'Schreiben', tags: ['sc', 'ge'] },
        { label: 'Lesen – mit Texten und Medien umgehen', tags: ['re', 'ur'] },
        { label: 'Sprache und Sprachgebrauch untersuchen', tags: ['fw', 're', 'ur', 'ek'] },
      ],
      source: 'Kerncurriculum Deutsch Sekundarstufe I der jeweiligen Schulform (cuvo.nibis.de)',
    },
    gs: {
      competencies: [
        { label: 'Sprechen und Zuhören', tags: ['ko'] },
        { label: 'Schreiben – Schreibfertigkeiten', tags: ['sc', 'ha'] },
        { label: 'Schreiben – Orthografisch schreiben', tags: ['sc', 'fw'] },
        { label: 'Schreiben – Texte verfassen', tags: ['sc', 'ge'] },
        { label: 'Lesen', tags: ['re'] },
        { label: 'Sich mit Texten und anderen Medien auseinandersetzen', tags: ['re', 'ur', 'ge'] },
        { label: 'Sprache und Sprachgebrauch untersuchen', tags: ['fw', 're', 'ek'] },
      ],
      source: 'KC Deutsch Grundschule (2025, cuvo.nibis.de)',
    },
    go: {
      competencies: [
        { label: 'Sprechen und Zuhören', tags: ['ko'] },
        { label: 'Schreiben', tags: ['sc', 'ge'] },
        { label: 'Lesen', tags: ['re'] },
        { label: 'Sich mit Texten und Medien auseinandersetzen', tags: ['re', 'ur'] },
        { label: 'Sprache und Sprachgebrauch reflektieren', tags: ['ur', 're', 'fw'] },
      ],
      source: 'KC Deutsch – gymnasiale Oberstufe (cuvo.nibis.de)',
    },
  },
  ma: {
    id: 'ma',
    name: 'Mathematik',
    groups: ['ma'],
    sek1: {
      competencies: [
        ...MATH_PROCESS,
        { label: 'Zahlen und Operationen', tags: ['fw'] },
        { label: 'Größen und Messen', tags: ['fw', 'ek'] },
        { label: 'Raum und Form', tags: ['fw', 'ge'] },
        { label: 'Funktionaler Zusammenhang', tags: ['fw', 'ek'] },
        { label: 'Daten und Zufall', tags: ['fw', 'ek', 'ur'] },
      ],
      source: 'Kerncurriculum Mathematik Sekundarstufe I der jeweiligen Schulform (cuvo.nibis.de)',
    },
    gs: {
      competencies: [
        { label: 'Mathematisch argumentieren', tags: ['ur', 'ko'] },
        { label: 'Mathematisch kommunizieren', tags: ['ko'] },
        { label: 'Probleme mathematisch lösen', tags: ['ek'] },
        { label: 'Mathematisch modellieren', tags: ['ek', 'fw'] },
        { label: 'Mathematisch darstellen', tags: ['ek', 'ge'] },
        { label: 'Mit mathematischen Objekten und Werkzeugen arbeiten', tags: ['fw', 'ha'] },
        { label: 'Zahl und Operation', tags: ['fw'] },
        { label: 'Größen und Messen', tags: ['fw', 'ha'] },
        { label: 'Muster, Strukturen und funktionaler Zusammenhang', tags: ['fw', 'ek'] },
        { label: 'Raum und Form', tags: ['fw', 'ge'] },
        { label: 'Daten und Zufall', tags: ['fw', 'ek'] },
      ],
      source: 'KC Mathematik Grundschule (2025, cuvo.nibis.de)',
    },
    go: {
      competencies: [
        ...MATH_PROCESS,
        { label: 'Algorithmus und Zahl', tags: ['fw', 'ek'] },
        { label: 'Messen', tags: ['fw', 'ek'] },
        { label: 'Raum und Form', tags: ['fw', 'ge'] },
        { label: 'Funktionaler Zusammenhang', tags: ['fw', 'ek'] },
        { label: 'Daten und Zufall', tags: ['fw', 'ek', 'ur'] },
      ],
      source: 'KC Mathematik – gymnasiale Oberstufe (cuvo.nibis.de)',
    },
  },
  en: {
    id: 'en',
    name: 'Englisch',
    groups: ['spr'],
    minGradeByForm: { gs: 3, fl: 3 },
    sek1: {
      competencies: MODERN_FL_SEK1,
      source: 'KC Englisch Sekundarstufe I, schulformübergreifend (2026, cuvo.nibis.de)',
    },
    gs: {
      competencies: [
        { label: 'Hör- und Hör-/Sehverstehen', tags: ['re'] },
        { label: 'Sprechen: zusammenhängendes Sprechen', tags: ['ko'] },
        { label: 'Sprechen: an Gesprächen teilnehmen', tags: ['ko'] },
        { label: 'Leseverstehen', tags: ['re'] },
        { label: 'Schreiben', tags: ['sc'] },
        { label: 'Sprachmittlung', tags: ['ko', 're'] },
        { label: 'Sprachliche Mittel', tags: ['fw'] },
        { label: 'Interkulturelle kommunikative Kompetenzen', tags: ['ko', 're'] },
        { label: 'Methodenkompetenzen', tags: ['ek', 're'] },
      ],
      source: 'KC Englisch Grundschule (ab Jg. 3, cuvo.nibis.de)',
    },
    go: {
      competencies: MODERN_FL_GO,
      source: 'KC Englisch – gymnasiale Oberstufe (cuvo.nibis.de)',
    },
  },
  fs2: {
    id: 'fs2',
    name: '2. Fremdsprache (Frz./Span. u. a.)',
    groups: ['spr'],
    minGradeByForm: { hs: 6, rs: 6, obs: 6, gym: 6, igs: 6, kgs: 6 },
    sek1: {
      competencies: MODERN_FL_SEK1,
      source: 'Schulformübergreifende KCs moderne Fremdsprachen Sek I (Französisch/Spanisch, cuvo.nibis.de)',
    },
    go: {
      competencies: MODERN_FL_GO,
      source: 'KCs moderne Fremdsprachen – gymnasiale Oberstufe (Französisch/Spanisch, cuvo.nibis.de)',
    },
  },
  la: {
    id: 'la',
    name: 'Latein',
    groups: ['spr', 'gw'],
    minGradeByForm: { gym: 6, igs: 6, kgs: 6 },
    sek1: {
      competencies: [
        { label: 'Sprachkompetenz', tags: ['fw', 're'] },
        { label: 'Textkompetenz', tags: ['re', 'sc', 'ur'] },
        { label: 'Kulturkompetenz', tags: ['fw', 'ur', 're'] },
      ],
      source: 'KC Latein Sekundarstufe I / Oberstufe (cuvo.nibis.de)',
    },
    go: {
      competencies: [
        { label: 'Sprachkompetenz', tags: ['fw', 're'] },
        { label: 'Text- und Literaturkompetenz', tags: ['re', 'ur', 'sc'] },
        { label: 'Kulturkompetenz', tags: ['fw', 'ur', 're'] },
      ],
      source: 'KC Latein – gymnasiale Oberstufe (cuvo.nibis.de)',
    },
  },
  bio: {
    id: 'bio',
    name: 'Biologie',
    groups: ['nw'],
    sek1: {
      competencies: NW_SEK1,
      source: 'KC Naturwissenschaften / Biologie Sekundarstufe I (cuvo.nibis.de)',
    },
    go: {
      competencies: NW_GO,
      source: 'KC Biologie – gymnasiale Oberstufe (2022, cuvo.nibis.de)',
    },
  },
  ch: {
    id: 'ch',
    name: 'Chemie',
    groups: ['nw'],
    sek1: {
      competencies: NW_SEK1,
      source: 'KC Naturwissenschaften / Chemie Sekundarstufe I (cuvo.nibis.de)',
    },
    go: {
      competencies: NW_GO,
      source: 'KC Chemie – gymnasiale Oberstufe (2022, cuvo.nibis.de)',
    },
  },
  ph: {
    id: 'ph',
    name: 'Physik',
    groups: ['nw'],
    sek1: {
      competencies: NW_SEK1,
      source: 'KC Naturwissenschaften / Physik Sekundarstufe I (cuvo.nibis.de)',
    },
    go: {
      competencies: NW_GO,
      source: 'KC Physik – gymnasiale Oberstufe (2022, cuvo.nibis.de)',
    },
  },
  nw: {
    id: 'nw',
    name: 'Naturwissenschaften',
    groups: ['nw'],
    sek1: {
      competencies: NW_SEK1,
      source: 'KC Naturwissenschaften Sekundarstufe I (IGS/Oberschule, cuvo.nibis.de)',
    },
  },
  ek: {
    id: 'ek',
    name: 'Erdkunde',
    groups: ['gw'],
    sek1: {
      competencies: [
        { label: 'Fachwissen', tags: ['fw'] },
        { label: 'Räumliche Orientierung', tags: ['fw', 'ek', 're'] },
        { label: 'Erkenntnisgewinnung durch Methoden', tags: ['ek', 're'] },
        { label: 'Kommunikation', tags: ['ko', 'sc'] },
        { label: 'Beurteilung und Bewertung', tags: ['ur'] },
        { label: 'Handlung', tags: ['ha', 'ge'] },
      ],
      source: 'KC Erdkunde Sekundarstufe I / Oberstufe (cuvo.nibis.de)',
    },
  },
  gesch: {
    id: 'gesch',
    name: 'Geschichte',
    groups: ['gw'],
    sek1: {
      competencies: [
        { label: 'Sachkompetenz', tags: ['fw'] },
        { label: 'Methodenkompetenz (Quellen- und Darstellungsarbeit)', tags: ['ek', 're'] },
        { label: 'Deutungs- und Reflexionskompetenz', tags: ['ur', 're'] },
        { label: 'Urteilskompetenz', tags: ['ur', 'ko', 'sc'] },
      ],
      source: 'KC Geschichte Sekundarstufe I (cuvo.nibis.de)',
    },
    // Deutung und Reflexion konkretisieren die Methoden- und Urteilskompetenz.
    go: {
      competencies: [
        { label: 'Sachkompetenz', tags: ['fw'] },
        { label: 'Methodenkompetenz (Quellen- und Darstellungsarbeit)', tags: ['ek', 're'] },
        { label: 'Deutungs- und Reflexionskompetenz', tags: ['ur', 're'] },
        { label: 'Urteilskompetenz', tags: ['ur', 'ko', 'sc'] },
      ],
      source: 'KC Geschichte – gymnasiale Oberstufe, Einführungs- und Qualifikationsphase (cuvo.nibis.de)',
    },
  },
  pol: {
    id: 'pol',
    name: 'Politik',
    groups: ['gw'],
    sek1: {
      competencies: POLITICS_COMPETENCIES,
      source: 'KC Politik Sekundarstufe I (cuvo.nibis.de)',
    },
  },
  pw: {
    id: 'pw',
    name: 'Politik-Wirtschaft',
    groups: ['gw'],
    minGradeByForm: { gym: 8, kgs: 8 },
    sek1: {
      competencies: POLITICS_COMPETENCIES,
      source: 'KC Politik-Wirtschaft ab Jg. 8 / Oberstufe (cuvo.nibis.de)',
    },
  },
  wi: {
    id: 'wi',
    name: 'Wirtschaft',
    groups: ['gw'],
    minGradeByForm: { hs: 7, rs: 7, obs: 7, kgs: 7, fl: 7 },
    sek1: {
      competencies: POLITICS_COMPETENCIES,
      source: 'KC Wirtschaft Sekundarstufe I (cuvo.nibis.de)',
    },
  },
  gl: {
    id: 'gl',
    name: 'Gesellschaftslehre',
    groups: ['gw'],
    sek1: {
      competencies: [
        { label: 'Fachwissen (Erdkunde, Geschichte, Politik)', tags: ['fw'] },
        { label: 'Erkenntnisgewinnung durch Methoden', tags: ['ek', 're'] },
        { label: 'Kommunikation', tags: ['ko', 'sc'] },
        { label: 'Beurteilung und Bewertung', tags: ['ur'] },
        { label: 'Handlung', tags: ['ha', 'ge'] },
      ],
      source: 'KC Gesellschaftslehre (IGS/Oberschule, cuvo.nibis.de)',
    },
  },
  su: {
    id: 'su',
    name: 'Sachunterricht',
    groups: ['gw', 'nw'],
    minGradeByForm: { fl: 1 },
    sek1: {
      competencies: [
        { label: 'Perspektive Gesellschaft, Politik, Wirtschaft', tags: ['fw', 'ur'] },
        { label: 'Perspektive Natur', tags: ['fw', 'ek'] },
        { label: 'Perspektive Raum', tags: ['fw', 'ek'] },
        { label: 'Perspektive Technik', tags: ['fw', 'ha', 'ge'] },
        { label: 'Perspektive Zeit und Geschichte', tags: ['fw', 're'] },
        { label: 'Erkennen und Untersuchen', tags: ['ek'] },
        { label: 'Kommunizieren', tags: ['ko'] },
        { label: 'Bewerten und Handeln', tags: ['ur', 'ha'] },
      ],
      source: 'KC Sachunterricht Grundschule (cuvo.nibis.de)',
    },
  },
  re: {
    id: 're',
    name: 'Religion',
    groups: ['we'],
    sek1: {
      competencies: [
        { label: 'Wahrnehmungs- und Darstellungskompetenz', tags: ['re', 'ge'] },
        { label: 'Deutungskompetenz', tags: ['re', 'ur'] },
        { label: 'Urteilskompetenz', tags: ['ur'] },
        { label: 'Dialogkompetenz', tags: ['ko'] },
        { label: 'Gestaltungskompetenz', tags: ['ge', 'ha'] },
      ],
      source: 'KC Evangelische / Katholische / Islamische Religion (cuvo.nibis.de)',
    },
  },
  wun: {
    id: 'wun',
    name: 'Werte und Normen',
    groups: ['we'],
    sek1: {
      competencies: [
        { label: 'Wahrnehmen und Beschreiben', tags: ['re', 'fw'] },
        { label: 'Verstehen und Reflektieren', tags: ['re', 'ur'] },
        { label: 'Argumentieren und Urteilen', tags: ['ur', 'ko', 'sc'] },
        { label: 'Handeln und Gestalten', tags: ['ha', 'ge'] },
      ],
      source: 'KC Werte und Normen (cuvo.nibis.de)',
    },
  },
  ku: {
    id: 'ku',
    name: 'Kunst',
    groups: ['ae'],
    sek1: {
      competencies: [
        { label: 'Produktion – Gestalten', tags: ['ge', 'ha'] },
        { label: 'Rezeption – Wahrnehmen, Beschreiben, Deuten', tags: ['re', 'ur'] },
        { label: 'Reflexion gestalterischer Prozesse', tags: ['ur', 'ko'] },
      ],
      source: 'KC Kunst (cuvo.nibis.de)',
    },
  },
  mu: {
    id: 'mu',
    name: 'Musik',
    groups: ['ae'],
    sek1: {
      competencies: [
        { label: 'Musik gestalten', tags: ['ge', 'ha', 'ko'] },
        { label: 'Musik hören und beschreiben', tags: ['re', 'fw'] },
        { label: 'Musik reflektieren und einordnen', tags: ['ur', 'fw'] },
      ],
      source: 'KC Musik (cuvo.nibis.de)',
    },
  },
  ds: {
    id: 'ds',
    name: 'Darstellendes Spiel',
    groups: ['ae', 'spr'],
    sek1: {
      competencies: [
        { label: 'Theatrales Gestalten', tags: ['ge', 'ha'] },
        { label: 'Präsentieren und Interagieren', tags: ['ko', 'ge'] },
        { label: 'Reflektieren und Deuten', tags: ['ur', 're'] },
      ],
      source: 'KC Darstellendes Spiel (cuvo.nibis.de)',
    },
  },
  sp: {
    id: 'sp',
    name: 'Sport',
    groups: ['sp'],
    sek1: {
      competencies: [
        { label: 'Bewegen und Handeln', tags: ['ha'] },
        { label: 'Reflektieren und Urteilen', tags: ['ur', 'ek'] },
        { label: 'Interagieren und Kooperieren', tags: ['ko', 'ha'] },
      ],
      source: 'KC Sport (cuvo.nibis.de)',
    },
  },
  inf: {
    id: 'inf',
    name: 'Informatik',
    groups: ['it', 'ma'],
    sek1: {
      competencies: [
        { label: 'Daten und Information', tags: ['fw', 'ek'] },
        { label: 'Algorithmen', tags: ['ek', 'fw'] },
        { label: 'Informatiksysteme', tags: ['fw', 'ha'] },
        { label: 'Informatik, Mensch und Gesellschaft', tags: ['ur', 'fw', 're'] },
        { label: 'Modellieren und Implementieren', tags: ['ek', 'ge', 'ha'] },
        { label: 'Begründen und Bewerten', tags: ['ur'] },
        { label: 'Kommunizieren und Kooperieren', tags: ['ko', 'sc'] },
      ],
      source: 'KC Informatik (cuvo.nibis.de)',
    },
  },
  tec: {
    id: 'tec',
    name: 'Technik / Werken',
    groups: ['it'],
    sek1: {
      competencies: [
        { label: 'Technik verstehen', tags: ['fw', 'ek'] },
        { label: 'Technik konstruieren und herstellen', tags: ['ge', 'ha', 'ek'] },
        { label: 'Technik nutzen', tags: ['ha'] },
        { label: 'Technik bewerten', tags: ['ur'] },
      ],
      source: 'KC Technik / Gestaltendes Werken (cuvo.nibis.de)',
    },
  },
  sem: {
    id: 'sem',
    name: 'Seminarfach',
    groups: ['spr', 'gw', 'nw'],
    sek1: {
      competencies: [
        { label: 'Wissenschaftspropädeutisches Arbeiten', tags: ['ek', 'fw'] },
        { label: 'Recherche und Quellenarbeit', tags: ['re', 'ek'] },
        { label: 'Präsentieren und Diskutieren', tags: ['ko', 'ge'] },
        { label: 'Facharbeit / Wissenschaftliches Schreiben', tags: ['sc', 'ur'] },
        { label: 'Reflexion des Arbeitsprozesses', tags: ['ur'] },
      ],
      source: 'VO-GO / EB-VO-GO – Seminarfach gymnasiale Oberstufe',
    },
  },
};

export function getSubjectsForSchoolForm(
  schoolFormId: SchoolFormId,
  grade: number,
): SubjectDef[] {
  const sf = SCHOOL_FORMS[schoolFormId];
  return sf.subjects
    .map((id) => SUBJECTS[id])
    .filter((sub) => {
      // Sachunterricht only up to Jg. 4 in Förderschule Lernen
      if (schoolFormId === 'fl' && sub.id === 'su' && grade > 4) return false;
      if (
        schoolFormId === 'fl' &&
        ['bio', 'ek', 'gesch', 'pol', 'wi'].includes(sub.id) &&
        grade <= 4
      ) {
        return false;
      }
      const minGrade = sub.minGradeByForm?.[schoolFormId];
      return minGrade === undefined || grade >= minGrade;
    });
}

export function getCompetenciesForSelection(
  schoolFormId: SchoolFormId,
  subjectId: SubjectId,
  grade: number,
): { competencies: readonly CompetencyRef[]; source: string } {
  const stage = resolveCompetencyStage(schoolFormId, subjectId, grade);
  const stageInfo = SUBJECTS[subjectId][stage] ?? SUBJECTS[subjectId].sek1;
  return {
    competencies: stageInfo.competencies.map((item, index) => ({
      ...item,
      id: competencyId(subjectId, stage, index),
      stage,
      index,
    })),
    source: stageInfo.source,
  };
}

/** Stufe, die die Auswahl fuer Schulform und Jahrgang nutzt. */
export function resolveCompetencyStage(
  schoolFormId: SchoolFormId,
  subjectId: SubjectId,
  grade: number,
): CompetencyStage {
  const sub = SUBJECTS[subjectId];
  const isPrimary = schoolFormId === 'gs' || (schoolFormId === 'fl' && grade <= 4);
  if (isPrimary && sub.gs) return 'gs';
  if (schoolFormId === 'go' && sub.go) return 'go';
  return 'sek1';
}

export interface LegalGuidance {
  badge: string;
  summary: string;
  details: string;
  generalNote: string;
  /**
   * True when the school-form decree strictly requires an oral presentation
   * component for replacing a written exam (Gymnasium Nr. 6.6, IGS Nr. 7.5, KGS Nr. 7.6).
   */
  requiresOralPresentationForReplacement: boolean;
}
