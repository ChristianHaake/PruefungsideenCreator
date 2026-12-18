/**
 * Sprachtragende Textbausteine der Domänenlogik (#31, M5).
 *
 * Alle Vorlagen nutzen benannte Platzhalter in geschweiften Klammern
 * ({subject}, {grade}, ...). Die deutsche Instanz in catalogTexts.de.ts
 * ist die kanonische Fassung; die Overlay-Dateien unter
 * src/data/locales/<locale>/texts.ts uebersetzen die Vorlagen und muessen
 * dieselben Platzhalter erhalten.
 *
 * Detailgrade: Es handelt sich um kurze, feste Label und Hinweise der
 * Werkstatt-Logik (Passungsgruende, Kopplungs-Check, Bewertungsbaukasten,
 * Exportrahmen, Prompt-Rahmen). Die langen Fachinhalte liegen in den
 * Datenmodulen bzw. deren Overlays, nicht hier.
 */
export interface ScoreTexts {
  /** {subject} */
  fitHigh: string;
  /** {subject} */
  fitMedium: string;
  /** {subject} */
  fitLow: string;
  /** {subject} */
  fitNone: string;
  /** {grade} */
  minGrade: string;
  timeProject: string;
  timeHours: string;
  techLaptop: string;
  techTablet: string;
  aiActive: string;
  aiSupport: string;
  /** {role} */
  roleFit: string;
  couplingSharpen: string;
  socialGroup: string;
  socialSingle: string;
  /** {labels} */
  k4Promotes: string;
  /** {labels} */
  competenciesCover: string;
  competenciesEdge: string;
  /** {labels} */
  slidersFit: string;
  /**
   * Kurznamen der Regler fuer Passungshinweise. Feste Reihenfolge:
   * 0 Zeitstruktur, 1 Arbeitsumgebung, 2 Hilfsmittel, 3 Produktformate,
   * 4 Arbeitsweise, 5 Steuerung, 6 Selbstorganisation, 7 Mitgestaltung,
   * 8 Methoden, 9 Lernpfade, 10 Feedbacksysteme.
   */
  sliderLabels: readonly [
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
  ];
}

export interface CouplingTexts {
  warnAiMandatory: string;
  okSupervised: string;
  hintNoPresence: string;
  warnNoPresence: string;
  okBoth: string;
  /** {evidence} */
  okSingle: string;
  hintContext: string;
  warnOpen: string;
  decreeOral: string;
  /** {label} */
  evidenceOnlyProduct: string;
}

export interface ToolkitTexts {
  constantsHeading: string;
  generalHeading: string;
  generalItems: readonly string[];
  productHeading: string;
  subjectHeading: string;
  /** Enthaelt den Eintrag mit {labels} fuer gewaehlte Kompetenzen. */
  subjectItems: readonly string[];
  languageHeading: string;
  languageItems: readonly string[];
  presentationHeading: string;
  presentationOral: string;
  presentationVisual: string;
  reflection: string;
  processHeading: string;
  processItems: readonly string[];
  processAiItems: readonly string[];
  peerHeading: string;
  peerItems: readonly string[];
}

export interface SummaryTexts {
  frame: string;
  settings: string;
  socialFormLabel: string;
  techLabel: string;
  aiSettingLabel: string;
  /** {address} */
  taskLabel: string;
  variantsLabel: string;
  /** {notes} */
  slidersLabel: string;
  agileLabel: string;
  flowLabel: string;
  /** {example} */
  exampleLabel: string;
  /** {subject} {hint} */
  subjectUseLabel: string;
  /** {tools} */
  toolsLabel: string;
  /** {warning} */
  hintLabel: string;
  /** {evidence} {message} */
  couplingLabel: string;
  toolkitLabel: string;
  /** {schoolForm} {description} {badge} */
  legalLabel: string;
  addressInformal: string;
  addressFormal: string;
  /** {title} {pole} {n} */
  sliderPosition: string;
}

export interface ContextTexts {
  /** {n} */
  gradeShort: string;
  /** {topic} */
  topicSuffix: string;
  taskTopicInformal: string;
  taskTopicFormal: string;
}

export interface RemixTexts {
  susceptibilityHigh: string;
  susceptibilityMedium: string;
  susceptibilityLow: string;
  stressReasonHigh: string;
  stressReasonMedium: string;
  stressReasonLow: string;
  /** Schluesselwoerter fuer muedliche/Echtzeit-Anteile (Kleinbuchstaben). */
  stressKeywordsOral: readonly string[];
  /** Schluesselwoerter fuer Prozess-/Kontext-Anteile (Kleinbuchstaben). */
  stressKeywordsProcess: readonly string[];
  /** {subject} */
  defaultCorePerformance: string;
  couplingNoteForbidden: string;
  /** {schoolForm} */
  couplingNoteOral: string;
  /** {settingCode} {settingName} {evidenceCode} {evidenceName} */
  couplingNoteOk: string;
  /**
   * Mehrzeilige Vorlage der umgebauten Aufgabe in informeller Ansprache.
   * Platzhalter: {originalTask} {coreMoveCode} {settingCode} {evidenceMoveCode}
   * {corePerformance} {settingName} {settingDescription} {coreMoveName}
   * {coreMoveDescription} {evidenceMoveName} {evidenceMoveDescription}
   */
  taskInformal: string;
  /** Siehe taskInformal; formelle Ansprache. */
  taskFormal: string;
  /** {task} */
  titlePrefix: string;
  /** {value} {reason} */
  summaryStress: string;
  /** {core} */
  summaryCore: string;
  summaryMovesHeading: string;
  /** {code} {name} {description} */
  summarySettingMove: string;
  summaryCoreMoveHeading: string;
  summaryEvidenceMoveHeading: string;
  /** {result} {note} */
  summaryCouplingMove: string;
  couplingPassedLabel: string;
  couplingSharpenLabel: string;
  summaryRebuiltHeading: string;
  /** {formats} */
  summaryFormats: string;
}

export interface ExportTexts {
  sectionFrame: string;
  sectionDecree: string;
  sectionFormats: string;
  formatsEmpty: string;
  sectionTasks: string;
  tasksEmpty: string;
  sectionAssessment: string;
  /** {constants} */
  constantsLine: string;
  sectionBookmarks: string;
  bookmarksEmpty: string;
  sectionPdca: string;
  labelSchoolForm: string;
  labelGrade: string;
  labelSubject: string;
  labelTopic: string;
  topicOpen: string;
  labelTime: string;
  labelSocial: string;
  labelTech: string;
  labelAi: string;
  labelAddress: string;
  labelSliders: string;
  labelAgile: string;
  /** {date} */
  contextUpdated: string;
  addressInformal: string;
  addressFormal: string;
  labelContext: string;
  labelDate: string;
  labelDecree: string;
  /** {subject} */
  titleFallback: string;
}

export interface PromptTexts {
  /** Standard-Thema, wenn kein Thema gesetzt ist. */
  topicOpen: string;
  /**
   * Gemeinsamer Kontextblock. Platzhalter: {region} {schoolForm} {grade}
   * {subject} {topic} {competencies} {k4} {conditions} {aiRole}
   * {legalSummary} {legalDetails} {sliders} {agile} {addressRule} {rules}
   */
  contextBlock: string;
  /** Regelblock mit den festen Regeln (Antwortsprache, Datenschutz usw.). */
  rules: string;
  /** {addressRule} */
  addressRuleInformal: string;
  addressRuleFormal: string;
  regionNational: string;
  regionOpen: string;
  regionScopeNational: string;
  regionScopeOpen: string;
  /** {competencies} */
  competenciesOpen: string;
  k4Open: string;
  /** {notes} */
  slidersBalancedFallback: string;
  agileOpen: string;
  /** {formatTitle} {roleScope} */
  formatElaborationTemplate: string;
  /** {overview} {originalTask} {corePerformance} {settingMove} {coreMoveCode} {evidenceMoveCode} {catalogNames} */
  remixTemplate: string;
  /** {knownFormats} */
  newIdeasTemplate: string;
  taskPlaceholder: string;
  coreOpen: string;
  roleOpen: string;
  coreAuto: string;
  evidenceAuto: string;
}

export interface FbgTexts {
  headerName: string;
  headerCourse: string;
  /** {subject} {schoolForm} {grade} */
  headerCourseValue: string;
  headerFormat: string;
  headerTopic: string;
  /** {title} */
  customCategoryExtra: string;
  /** {title} */
  customCategoryProduct: string;
  /** {subject} */
  customCategoryKc: string;
}

export interface LegalGuidanceTexts {
  generalNote: string;
  allgemein: {
    /** {subject} */
    badge: string;
    summary: string;
    details: string;
  };
  hsrs: {
    summary: string;
    details: string;
    detailsForeignLanguage: string;
    detailsGerman: string;
    badgeSport: string;
    badgeCreative: string;
    /** {subject} */
    badgeCoreHalf: string;
    /** {subject} */
    badgeOtherHalf: string;
  };
  gym: {
    summary: string;
    details: string;
    detailsForeignLanguage: string;
    badgeSport: string;
    /** {subject} */
    badgeDefault: string;
  };
  igs: {
    summary: string;
    details: string;
    detailsForeignLanguage: string;
    badgeSport: string;
    badgeCreative: string;
    /** {subject} */
    badgeDefault: string;
  };
  kgs: {
    summary: string;
    details: string;
    detailsArt: string;
    detailsForeignLanguage: string;
    /** {subject} */
    badgeNoWritten: string;
    /** {subject} */
    badgeDefault: string;
  };
  gsGerman: { badge: string; summary: string; details: string };
  gsOther: { badge: string; summary: string; details: string };
  go: { badge: string; summary: string; details: string };
  fl: { badge: string; summary: string; details: string };
}

/** Fehler- und Feldtexte der Projektdatei-Validierung (#37). */
export interface CodecTexts {
  importTooLarge: string;
  invalidJson: string;
  expectedObject: string;
  unknownFormat: string;
  schemaMissing: string;
  /** {version} */
  schemaTooNew: string;
  schemaUnknown: string;
  filtersMissing: string;
  /** {label} */
  invalidEnum: string;
  gradeRange: string;
  /** {label} */
  fieldMissing: string;
  /** {label} {limit} */
  fieldTooLong: string;
  competenciesInvalid: string;
  k4Invalid: string;
  agileInvalid: string;
  slidersInvalid: string;
  /** {limit} */
  bookmarksTooMany: string;
  bookmarkNotObject: string;
  labelSchoolForm: string;
  labelSubject: string;
  labelGrade: string;
  labelTopic: string;
  labelTime: string;
  labelSocial: string;
  labelTech: string;
  labelAiRole: string;
  labelCategory: string;
  labelAddress: string;
  labelRemixTask: string;
  labelCorePerformance: string;
  labelCoreMove: string;
  labelEvidenceMove: string;
  labelBookmarkId: string;
  labelBookmarkKind: string;
  labelBookmarkTitle: string;
  labelBookmarkContext: string;
  labelBookmarkText: string;
}

export interface CatalogTexts {
  codec: CodecTexts;
  score: ScoreTexts;
  coupling: CouplingTexts;
  toolkit: ToolkitTexts;
  summary: SummaryTexts;
  context: ContextTexts;
  remix: RemixTexts;
  export: ExportTexts;
  prompt: PromptTexts;
  fbg: FbgTexts;
  legal: LegalGuidanceTexts;
}

/** Liest verschachtelte Platzhalterwerte; unbekannte Namen bleiben stehen. */
export function fill(
  template: string,
  vars: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
}

