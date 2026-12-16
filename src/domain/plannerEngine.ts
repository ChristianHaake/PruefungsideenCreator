import {
  getCompetenciesForSelection,
  getLegalGuidance,
  SCHOOL_FORMS,
  SUBJECTS,
  type SchoolFormId,
  type SubjectId,
} from '../data/curriculaNds';
import {
  EXAM_FORMATS,
  formatStudentTask,
  type ExamFormat,
} from '../data/formatsCatalog';
import {
  AGILE_METHODS,
  AI_ROLE_OPTIONS,
  EVIDENCE_LABELS,
  FORMAT_CATEGORIES,
  K4_LABELS,
  LEGAL_CATEGORY_DESCRIPTIONS,
  REMIX_CONSTANTS,
  REMIX_DIMENSIONS,
  SLIDER_DIMENSIONS,
  SOCIAL_OPTIONS,
  TECH_OPTIONS,
  TIME_OPTIONS,
  type AgileMethodId,
  type AiRoleId,
  type FormatCategoryId,
  type K4Id,
  type SocialFormFilterId,
  type StudentAddress,
  type TechLevelId,
  type TimeFrameId,
} from '../data/remixAndGlossary';

export interface PlannerFilters {
  schoolForm: SchoolFormId;
  subject: SubjectId;
  grade: number;
  topic: string;
  selectedCompetencies: string[];
  selectedK4: K4Id[];
  timeFrame: TimeFrameId;
  socialForm: SocialFormFilterId;
  techLevel: TechLevelId;
  aiRole: AiRoleId;
  sliders: number[]; // length 10, values 0..4
  agileMethods: AgileMethodId[];
  categoryFilter: 'all' | FormatCategoryId;
  showAllFormats: boolean;
  studentAddress: StudentAddress;
}

export interface RemixDraftInput {
  originalTask: string;
  corePerformance: string;
  coreMoveCode: string; // e.g. 'D 01' or '' for automatic choice
  evidenceMoveCode: string; // e.g. 'E 01' or '' for automatic choice
}

export function createDefaultFilters(): PlannerFilters {
  return {
    schoolForm: 'obs',
    subject: 'de',
    grade: 8,
    topic: '',
    selectedCompetencies: [],
    selectedK4: [],
    timeFrame: '2',
    socialForm: 'x',
    techLevel: '1',
    aiRole: 'K02',
    sliders: SLIDER_DIMENSIONS.map(() => 2),
    agileMethods: [],
    categoryFilter: 'all',
    showAllFormats: false,
    studentAddress: 'du',
  };
}

/**
 * Zaehlt die Filter, die vom Ausgangszustand abweichen.
 * Die Zahl dient als kurzer Status in der mobilen Filterleiste.
 */
export function countActiveFilters(filters: PlannerFilters): number {
  const defaults = createDefaultFilters();
  const active: boolean[] = [
    filters.schoolForm !== defaults.schoolForm,
    filters.subject !== defaults.subject,
    filters.grade !== defaults.grade,
    filters.topic.trim().length > 0,
    filters.selectedCompetencies.length > 0,
    filters.selectedK4.length > 0,
    filters.timeFrame !== defaults.timeFrame,
    filters.socialForm !== defaults.socialForm,
    filters.techLevel !== defaults.techLevel,
    filters.aiRole !== defaults.aiRole,
    filters.categoryFilter !== defaults.categoryFilter,
    filters.studentAddress !== defaults.studentAddress,
    filters.agileMethods.length > 0,
    filters.sliders.some((value, index) => value !== defaults.sliders[index]),
  ];
  return active.filter(Boolean).length;
}

export function createDefaultRemixDraft(): RemixDraftInput {
  return {
    originalTask: '',
    corePerformance: '',
    coreMoveCode: '',
    evidenceMoveCode: '',
  };
}

export function aiRoleLevel(aiRole: AiRoleId): 0 | 1 | 2 {
  switch (aiRole) {
    case 'K01':
      return 0;
    case 'K02':
      return 1;
    case 'K03':
    case 'K04':
      return 2;
  }
}

export interface CouplingEvaluation {
  level: 'ok' | 'hint' | 'warn';
  evidenceSummary: string;
  message: string;
}

export function formatEvidenceSummary(format: ExamFormat): string {
  if (format.evidenceCodes.length === 0) {
    return `nur E 00 ${EVIDENCE_LABELS.E00}`;
  }
  return format.evidenceCodes
    .map((code) => `${code[0]} ${code.slice(1)} ${EVIDENCE_LABELS[code]}`)
    .join(', ');
}

export function evaluateCouplingCheck(
  format: ExamFormat,
  aiRole: AiRoleId,
  schoolForm: SchoolFormId,
  subject: SubjectId,
): CouplingEvaluation {
  const ev = format.evidenceCodes;
  const has = (code: (typeof ev)[number]) => ev.includes(code);
  const evidenceSummary = formatEvidenceSummary(format);
  const legal = getLegalGuidance(schoolForm, subject);
  const supervisedInSitu =
    (format.legalCategory === 'sc' || format.legalCategory === 'hm') &&
    format.timeNeeded === 1;

  // Fix B-02: AI-mandatory formats cannot satisfy K01 ("Ohne KI")
  if (aiRole === 'K01' && format.aiLevelNeeded > 0) {
    return {
      level: 'warn',
      evidenceSummary,
      message:
        'Dieses Format arbeitet gezielt mit KI – stelle links mindestens „KI als Tutor“ oder „KI als Sparringspartner“ ein oder wähle ein KI-freies Format.',
    };
  }

  let baseLevel: 'ok' | 'hint' | 'warn';
  let baseMsg: string;

  if (aiRole === 'K01') {
    if (supervisedInSitu || has('E01')) {
      baseLevel = 'ok';
      baseMsg =
        'Setzung „Ohne KI“ ist tragfähig: Der Leistungskern entsteht beaufsichtigt in Präsenz bzw. mit Echtzeit-Evidenz. Begründe die Begrenzung gegenüber der Lerngruppe.';
    } else if (has('E02') && has('E04')) {
      baseLevel = 'hint';
      baseMsg =
        'Bei Haus- oder Projektphasen bleibt „Ohne KI“ ohne Präsenzkern schwer überprüfbar: Lege zentrale Entwurfsschritte in den Unterricht oder ergänze ein kurzes Fachgespräch.';
    } else {
      baseLevel = 'warn';
      baseMsg =
        '„Ohne KI“ wäre bei unbegleiteter Bearbeitung außerhalb des Unterrichts nur eine Bitte: Verlege den Kern in die Präsenz oder sichere Echtzeit-Evidenz (Kolloquium).';
    }
  } else if (has('E01') && has('E02')) {
    baseLevel = 'ok';
    baseMsg =
      'Die KI-Öffnung ist durch Echtzeit- und Prozess-Evidenz sehr gut abgesichert.';
  } else if (has('E01') || has('E02')) {
    baseLevel = 'ok';
    baseMsg = `Die KI-Öffnung ist durch ${has('E01') ? 'Echtzeit-Evidenz' : 'Prozess-Evidenz'} gedeckt.`;
  } else if (has('E03') || has('E04')) {
    baseLevel = 'hint';
    baseMsg =
      'Eigenleistung hängt stark an eigenen Daten bzw. praktischem Handeln – ergänze bei offener KI-Rolle Zwischenstände oder ein kurzes Auswertungsgespräch.';
  } else {
    baseLevel = 'warn';
    baseMsg =
      'Bei geöffneter KI reicht das Endprodukt allein nicht aus: Ergänze zwingend ein kurzes Kolloquium (E 01) oder dokumentierte Entwurfsstände (E 02).';
  }

  // Fix R-02: School-form oral presentation requirement for 'hm' formats
  if (
    legal.requiresOralPresentationForReplacement &&
    format.legalCategory === 'hm'
  ) {
    baseMsg +=
      ' Erlass-Hinweis für diese Schulform: Für den Ersatz einer schriftlichen Lernkontrolle muss zusätzlich eine mündliche Präsentation bzw. ein Fachgespräch erfolgen.';
    if (baseLevel === 'ok' && !has('E01')) {
      baseLevel = 'hint';
    }
  }

  return {
    level: baseLevel,
    evidenceSummary,
    message: baseMsg,
  };
}

export function getSubjectHintForFormat(
  format: ExamFormat,
  subjectId: SubjectId,
): string {
  const hints = format.subjectHints;
  if (hints[subjectId]) return hints[subjectId]!;
  const sub = SUBJECTS[subjectId];
  const isForeignLang = ['en', 'fs2', 'la'].includes(subjectId);
  if (isForeignLang && hints.fs) return hints.fs;
  for (const group of sub.groups) {
    if (hints[group]) return hints[group]!;
  }
  return hints.all ?? '';
}

export interface ToolkitSection {
  heading: string;
  items: readonly string[];
}

export function buildEvaluationToolkit(
  format: ExamFormat,
  filters: PlannerFilters,
): ToolkitSection[] {
  const sub = SUBJECTS[filters.subject];
  const usesAi = format.aiLevelNeeded > 0 || aiRoleLevel(filters.aiRole) > 0;
  const sections: ToolkitSection[] = [
    {
      heading: 'Konstanten (Aufgaben-Remix 5×4)',
      items: REMIX_CONSTANTS,
    },
    {
      heading: 'Allgemein',
      items: [
        'Rechtzeitige Abgabe',
        'Einhaltung vereinbarter Regeln, Formate und Dateinamen',
        'Vollständigkeit der geforderten Unterlagen',
        'Nachvollziehbare Quellenangaben',
      ],
    },
    {
      heading: 'Produktebene',
      items: format.productCriteria,
    },
    {
      heading: 'Sachebene',
      items: [
        'Tiefe und Umfang der fachlichen Auseinandersetzung',
        'Eigenständiger Transfer und Einbezug passender Fachbegriffe',
        ...(filters.selectedCompetencies.length > 0
          ? [`Bezug zum Kerncurriculum: ${filters.selectedCompetencies.join(', ')}`]
          : []),
      ],
    },
  ];

  if (
    sub.groups.includes('spr') ||
    format.category === 'tx' ||
    format.category === 'au'
  ) {
    sections.push({
      heading: 'Sprachgebrauch',
      items: [
        'Sprachliche Richtigkeit bzw. Verständlichkeit',
        'Adressaten- und situationsangemessener Ausdruck',
        'Schlüssiger gedanklicher Aufbau (Kohärenz)',
      ],
    });
  }

  const presItems: string[] = [];
  if (format.legalCategory === 'dp' || format.legalCategory === 'mu') {
    presItems.push(
      'Präsentation: Freier Vortrag, Blickkontakt und souveränes Reagieren auf Rückfragen',
    );
  }
  if (['fo', 'vi', 'pr'].includes(format.category)) {
    presItems.push(
      'Darstellung: Übersichtliche, zum Fachinhalt passende Gestaltung',
    );
  }
  presItems.push(
    'Reflexion: Ehrliche Analyse von Hürden und begründete Lösungswege',
  );
  sections.push({
    heading: 'Präsentation / Darstellung / Reflexion',
    items: presItems,
  });

  sections.push({
    heading: 'Prozessdokumentation',
    items: [
      'Nachvollziehbare Planungsunterlagen und Zwischenstände',
      ...(usesAi
        ? [
            'KI-Einsatz: Genutzte Werkzeuge und wichtige Prompts transparent benannt',
            'KI-Reflexion: Übernommene und verworfene KI-Vorschläge kritisch begründet',
          ]
        : []),
    ],
  });

  if (format.socialForms.includes('G') || (filters.sliders[9] ?? 2) >= 3) {
    sections.push({
      heading: 'Optional: Peer-Feedback & Teamprozess',
      items: [
        'Verlässliche Mitarbeit und faire Aufgabenteilung im Team',
        'Konstruktive, kriteriengeleitete Rückmeldung an Mitlernende',
      ],
    });
  }

  return sections;
}

export interface ScoredFormat {
  format: ExamFormat;
  score: number;
  fitPercent: number;
  subjectFit: 0 | 1 | 2 | 3;
  isRecommended: boolean;
  reasons: string[];
  warnings: string[];
  coupling: CouplingEvaluation;
  subjectHint: string;
}

export function scoreFormats(filters: PlannerFilters): ScoredFormat[] {
  const sub = SUBJECTS[filters.subject];
  const { competencies } = getCompetenciesForSelection(
    filters.schoolForm,
    filters.subject,
    filters.grade,
  );
  const competencyTagMap = new Map(
    competencies.map((item) => [item.label, item.tags]),
  );

  // Dynamic normalization ceiling so active filters don't saturate multiple cards at 100%
  const activeSliderCount = filters.sliders.filter((v) => v <= 1 || v >= 3).length;
  const maxPossibleScore =
    30 + // subjectFit 3 * 10
    3 + // AI affinity
    2 + // Coupling ok
    Math.min(9, filters.selectedK4.length * 3) +
    Math.min(12, filters.selectedCompetencies.length * 4) +
    activeSliderCount * 2.5;

  const scored = EXAM_FORMATS.map((format): ScoredFormat => {
    const subjectFit = Math.max(
      ...sub.groups.map((g) => format.subjectGroupFit[g]),
    ) as 0 | 1 | 2 | 3;
    let score = subjectFit * 10;
    const reasons: string[] = [];
    const warnings: string[] = [];

    if (subjectFit === 3) {
      reasons.push(`Sehr bewährt im Fach ${sub.name}`);
    } else if (subjectFit === 2) {
      reasons.push(`Gut auf ${sub.name} übertragbar`);
    } else if (subjectFit === 1) {
      warnings.push(`Für ${sub.name} eher ungewöhnlich (fächerverbindend prüfen)`);
    } else {
      warnings.push(`Kaum direkter Bezug zu ${sub.name}`);
    }

    if (filters.grade < format.minGrade) {
      score -= Math.min(18, (format.minGrade - filters.grade) * 5);
      warnings.push(`Empfohlen eher ab Jahrgang ${format.minGrade}`);
    }

    const timeVal = Number(filters.timeFrame);
    if (format.timeNeeded > timeVal) {
      score -= 8 * (format.timeNeeded - timeVal);
      warnings.push(
        format.timeNeeded === 3
          ? 'Benötigt eine längere Projektphase'
          : 'Benötigt mehr als 1–2 Unterrichtsstunden',
      );
    } else if (format.timeNeeded < timeVal) {
      score -= 1;
    }

    const techVal = Number(filters.techLevel);
    if (format.techNeeded > techVal) {
      score -= 12;
      warnings.push(
        format.techNeeded === 2
          ? 'Setzt Laptops oder PCs voraus'
          : 'Setzt Tablets oder Smartphones voraus',
      );
    }

    const currentAiLvl = aiRoleLevel(filters.aiRole);
    if (format.aiLevelNeeded > currentAiLvl) {
      score -= 16;
      warnings.push(
        format.aiLevelNeeded === 2
          ? 'Setzt aktiven KI-Einsatz (Sparring oder Gegenstand) voraus'
          : 'Arbeitet mit KI-Unterstützung',
      );
    }

    if (format.aiAffinity.includes(filters.aiRole)) {
      const roleLabel =
        AI_ROLE_OPTIONS.find((opt) => opt.id === filters.aiRole)?.label ??
        filters.aiRole;
      score += 3;
      reasons.push(`Passt zur Setzung „${roleLabel}“`);
    }

    const coupling = evaluateCouplingCheck(
      format,
      filters.aiRole,
      filters.schoolForm,
      filters.subject,
    );
    if (coupling.level === 'warn') {
      score -= 6;
      warnings.push('Eigenleistung bei dieser KI-Setzung nachschärfen');
    } else if (coupling.level === 'ok') {
      score += 2;
    }

    if (
      filters.socialForm !== 'x' &&
      !format.socialForms.includes(filters.socialForm)
    ) {
      score -= 5;
      warnings.push(
        format.socialForms === 'G'
          ? 'Primär als Gruppenformat angelegt'
          : 'Primär als Einzelformat angelegt',
      );
    }

    const matchedK4 = filters.selectedK4.filter((k) => format.k4.includes(k));
    if (matchedK4.length > 0) {
      score += matchedK4.length * 3;
      reasons.push(`Fördert ${matchedK4.map((k) => K4_LABELS[k]).join(', ')}`);
    }

    const matchedCompetencies = filters.selectedCompetencies.filter((label) => {
      const tags = competencyTagMap.get(label) ?? [];
      return tags.some((tag) => format.competencyTags.includes(tag));
    });

    if (matchedCompetencies.length > 0) {
      score += Math.min(12, matchedCompetencies.length * 4);
      reasons.push(`Deckt ab: ${matchedCompetencies.join(', ')}`);
    } else if (filters.selectedCompetencies.length > 0) {
      score -= 4;
      warnings.push('Gewählte KC-Kompetenzbereiche werden nur am Rand berührt');
    }

    const L = filters.sliders;
    const matchedSliders: string[] = [];
    if ((L[0] ?? 2) >= 3 && format.timeNeeded >= 2) {
      score += 2;
      matchedSliders.push('Zeitstruktur');
    }
    if ((L[0] ?? 2) <= 1 && format.timeNeeded === 1) {
      score += 2;
      matchedSliders.push('Zeitstruktur');
    }
    if ((L[2] ?? 2) >= 3 && (format.aiLevelNeeded > 0 || format.techNeeded > 0)) {
      score += 2;
      matchedSliders.push('Hilfsmittel');
    }
    if ((L[2] ?? 2) <= 1 && format.techNeeded === 0 && format.aiLevelNeeded === 0) {
      score += 3;
      matchedSliders.push('Hilfsmittel');
    }
    if ((L[3] ?? 2) >= 3 && ['fo', 'au', 'vi'].includes(format.category)) {
      score += 3;
      matchedSliders.push('Produktformate');
    }
    if ((L[3] ?? 2) <= 1 && format.category === 'tx') {
      score += 3;
      matchedSliders.push('Produktformate');
    }
    if ((L[4] ?? 2) >= 3 && format.socialForms.includes('G')) {
      score += 3;
      matchedSliders.push('Arbeitsweise');
    }
    if ((L[4] ?? 2) <= 1 && format.socialForms.includes('E')) {
      score += 2;
      matchedSliders.push('Arbeitsweise');
    }
    if ((L[5] ?? 2) <= 1) {
      if (['sc', 'hm', 'mu'].includes(format.legalCategory)) {
        score += 3;
        matchedSliders.push('Steuerung');
      }
      if (format.timeNeeded === 3) score -= 4;
    }
    if ((L[5] ?? 2) >= 3 && format.timeNeeded >= 2) {
      score += 2;
      matchedSliders.push('Selbstorganisation');
    }
    if (
      (L[6] ?? 2) >= 3 &&
      ['diy', 'fors', 'chal', 'samm', 'upc', 'alc'].includes(format.id)
    ) {
      score += 3;
      matchedSliders.push('Mitgestaltung');
    }
    if ((L[7] ?? 2) <= 1 && format.techNeeded === 0) {
      score += 3;
      matchedSliders.push('Methoden');
    }
    if ((L[7] ?? 2) >= 3 && format.techNeeded > 0) {
      score += 2;
      matchedSliders.push('Methoden');
    }
    if (
      (L[8] ?? 2) >= 3 &&
      ['alc', 'port', 'blog', 'diy', 'chal'].includes(format.id)
    ) {
      score += 3;
      matchedSliders.push('Lernpfade');
    }
    if (
      (L[9] ?? 2) >= 3 &&
      ['blog', 'port', 'wiki', 'diy', 'post', 'erkl', 'kis', 'deb'].includes(
        format.id,
      )
    ) {
      score += 2;
      matchedSliders.push('Feedbacksysteme');
    }
    if (matchedSliders.length > 0) {
      reasons.push(
        `Passt zu deinen Reglern: ${[...new Set(matchedSliders)].join(', ')}`,
      );
    }

    const subjectHint = getSubjectHintForFormat(format, filters.subject);
    const fitPercent = Math.max(
      8,
      Math.min(100, Math.round((Math.max(0, score) / maxPossibleScore) * 100)),
    );

    return {
      format,
      score,
      fitPercent,
      subjectFit,
      isRecommended: subjectFit >= 2 && score >= 16,
      reasons,
      warnings,
      coupling,
      subjectHint,
    };
  });

  return scored
    .filter(
      (item) =>
        filters.categoryFilter === 'all' ||
        item.format.category === filters.categoryFilter,
    )
    .sort((a, b) => b.score - a.score);
}

export function buildContextLabel(filters: PlannerFilters): string {
  const sf = SCHOOL_FORMS[filters.schoolForm].name;
  const sub = SUBJECTS[filters.subject].name;
  const cleanTopic = filters.topic.trim();
  return `${sf}, Jg. ${filters.grade}, ${sub}${cleanTopic ? ` – ${cleanTopic}` : ''}`;
}

export function describeActiveSliders(sliders: readonly number[]): string[] {
  return SLIDER_DIMENSIONS.map((dim, index) => {
    const val = sliders[index] ?? 2;
    if (val <= 1) return `${dim.title}: eher „${dim.leftPole}“ (${val}/4)`;
    if (val >= 3) return `${dim.title}: eher „${dim.rightPole}“ (${val}/4)`;
    return '';
  }).filter(Boolean);
}

export function buildFormatSummaryText(
  scored: ScoredFormat,
  filters: PlannerFilters,
): string {
  const { format, coupling, subjectHint } = scored;
  const context = buildContextLabel(filters);
  const task = formatStudentTask(format, filters.topic, filters.studentAddress);
  const sliderNotes = describeActiveSliders(filters.sliders);
  const agileNotes = filters.agileMethods.map(
    (id) => `${AGILE_METHODS[id].label}: ${AGILE_METHODS[id].description}`,
  );
  const toolkit = buildEvaluationToolkit(format, filters);
  const legal = getLegalGuidance(filters.schoolForm, filters.subject);

  const lines: string[] = [
    `${format.title} (${FORMAT_CATEGORIES[format.category]})`,
    `Rahmen: ${context}`,
    `Einstellungen: ${TIME_OPTIONS.find((t) => t.id === filters.timeFrame)?.label ?? ''} · Sozialform: ${SOCIAL_OPTIONS.find((s) => s.id === filters.socialForm)?.label ?? ''} · Technik: ${TECH_OPTIONS.find((t) => t.id === filters.techLevel)?.label ?? ''} · KI-Setzung: ${AI_ROLE_OPTIONS.find((k) => k.id === filters.aiRole)?.label ?? ''}`,
    '',
    format.shortDescription,
    '',
    `Aufgabenimpuls (${filters.studentAddress === 'sie' ? 'Sie-Ansprache' : 'du/ihr-Ansprache'}):`,
    task,
    '',
    `Ausprägung & Varianten: ${format.variants}`,
  ];

  if (sliderNotes.length > 0) {
    lines.push(`Schieberegler-Schwerpunkte: ${sliderNotes.join('; ')}`);
  }
  if (agileNotes.length > 0 && format.timeNeeded >= 2) {
    lines.push('Agile Arbeitsweise:', ...agileNotes.map((n) => `- ${n}`));
  }

  lines.push(
    '',
    'Ablauf (Wie funktioniert es?):',
    ...format.steps.map((step, i) => `${i + 1}. ${step}`),
    '',
    `Praxisbeispiel: ${format.example}`,
  );

  if (subjectHint) {
    lines.push(`Einsatz in ${SUBJECTS[filters.subject].name}: ${subjectHint}`);
  }
  lines.push(`Werkzeugtypen: ${format.tools.join(', ')}`);
  if (format.didacticWarning) {
    lines.push(`Hinweis: ${format.didacticWarning}`);
  }

  lines.push(
    '',
    `Eigenleistung & Kopplungs-Check: ${coupling.evidenceSummary} – ${coupling.message}`,
    '',
    'Bewertungsbaukasten:',
    ...toolkit.map((sec) => `- ${sec.heading}: ${sec.items.join('; ')}`),
    '',
    `Rechtlicher Rahmen (${SCHOOL_FORMS[filters.schoolForm].name}): ${LEGAL_CATEGORY_DESCRIPTIONS[format.legalCategory]} (${legal.badge})`,
  );

  return lines.join('\n');
}

export interface LocalRemixOutput {
  title: string;
  susceptibility: 'hoch' | 'mittel' | 'gering';
  susceptibilityReason: string;
  corePerformance: string;
  settingMove: { code: string; name: string; description: string };
  coreMove: { code: string; name: string; description: string };
  evidenceMove: { code: string; name: string; description: string };
  couplingPassed: boolean;
  couplingNote: string;
  remixedStudentTask: string;
  recommendedFormats: readonly string[];
  summaryText: string;
}

export function buildLocalRemix(
  input: RemixDraftInput,
  filters: PlannerFilters,
): LocalRemixOutput {
  const rawTask = input.originalTask.trim();
  const lower = rawTask.toLowerCase();

  // Heuristic stress-test analysis for unguarded take-home text tasks
  const hasOralOrLive =
    /gespräch|kolloquium|präsent|debatte|vortrag|experiment|unterricht|aufsicht|standbild/.test(
      lower,
    );
  const hasProcessOrLocal =
    /entwurf|überarbeit|zwischenstand|protokoll|messwert|schulhof|umfrage|eigenen daten/.test(
      lower,
    );

  let susceptibility: 'hoch' | 'mittel' | 'gering';
  let susceptibilityReason: string;
  if (!hasOralOrLive && !hasProcessOrLocal) {
    susceptibility = 'hoch';
    susceptibilityReason =
      'Die bisherige Aufgabe zielt überwiegend auf ein fertiges Endprodukt ohne lokale Kontextbindung, dokumentierte Zwischenstände oder mündliche Verteidigung – aktuelle Sprachmodelle lösen solche Aufgaben meist vollständig ohne sichtbare Eigenleistung.';
  } else if (hasOralOrLive && hasProcessOrLocal) {
    susceptibility = 'gering';
    susceptibilityReason =
      'Die Aufgabe enthält bereits Prozess- und Echtzeit-Anteile. Der Remix schärft vor allem die explizite KI-Setzung und die Kriterientransparenz.';
  } else {
    susceptibility = 'mittel';
    susceptibilityReason =
      'Einzelne Prozess- oder Präsentationsanklänge sind erkennbar, die Kopplung zwischen erlaubter KI-Rolle und überprüfbarer Eigenleistung sollte jedoch verbindlich abgesichert werden.';
  }

  const settingOption =
    AI_ROLE_OPTIONS.find((opt) => opt.id === filters.aiRole) ??
    AI_ROLE_OPTIONS[1]!;
  const settingMove = {
    code: settingOption.code,
    name: settingOption.label,
    description: settingOption.description,
  };

  const allCoreMoves = REMIX_DIMENSIONS.filter((d) =>
    ['Z', 'D', 'S'].includes(d.key),
  ).flatMap((d) => d.moves);
  const defaultCoreCode =
    filters.aiRole === 'K01'
      ? 'S 01'
      : filters.aiRole === 'K04'
        ? 'D 01'
        : 'D 02';
  const coreMove =
    allCoreMoves.find((m) => m.code === input.coreMoveCode) ??
    allCoreMoves.find((m) => m.code === defaultCoreCode) ??
    allCoreMoves[0]!;

  const allEvidenceMoves =
    REMIX_DIMENSIONS.find((d) => d.key === 'E')?.moves ?? [];
  const defaultEvCode =
    filters.aiRole === 'K01'
      ? 'E 01'
      : filters.aiRole === 'K03' || filters.aiRole === 'K04'
        ? 'E 02'
        : 'E 01';
  const evidenceMove =
    allEvidenceMoves.find((m) => m.code === input.evidenceMoveCode) ??
    allEvidenceMoves.find((m) => m.code === defaultEvCode) ??
    allEvidenceMoves[0]!;

  const legal = getLegalGuidance(filters.schoolForm, filters.subject);
  const needsOral =
    legal.requiresOralPresentationForReplacement &&
    evidenceMove.code !== 'E 01';
  const couplingPassed =
    !(
      filters.aiRole === 'K01' &&
      coreMove.code !== 'S 01' &&
      evidenceMove.code !== 'E 01'
    ) && !needsOral;

  let couplingNote: string;
  if (
    filters.aiRole === 'K01' &&
    coreMove.code !== 'S 01' &&
    evidenceMove.code !== 'E 01'
  ) {
    couplingNote =
      'Achtung bei K 01 („Ohne KI“): Ohne beaufsichtigtes Präsenz-Setting (S 01) oder Echtzeit-Evidenz (E 01) bleibt das KI-Verbot außerhalb des Klassenraums nicht überprüfbar.';
  } else if (needsOral) {
    couplingNote = `Hinweis für ${SCHOOL_FORMS[filters.schoolForm].name}: Für den Ersatz einer schriftlichen Lernkontrolle verlangt der Erlass zusätzlich eine mündliche Präsentation (ergänze E 01 Echtzeit-Evidenz / Kurzkolloquium).`;
  } else {
    couplingNote = `Setzung (${settingMove.code} ${settingMove.name}) und Evidenzzug (${evidenceMove.code} ${evidenceMove.name}) greifen tragfähig ineinander.`;
  }

  const corePerformance =
    input.corePerformance.trim() ||
    `Eigenständig zu ${filters.topic.trim() || SUBJECTS[filters.subject].name} fachlich begründet urteilen, Entscheidungen treffen und den eigenen Lösungsweg vertreten.`;

  const topFormats = scoreFormats(filters)
    .slice(0, 3)
    .map((s) => s.format.title);

  const isSie = filters.studentAddress === 'sie';
  const remixedStudentTask = isSie
    ? `Ausgangsauftrag: ${rawTask}\n\nWeiterentwickelte Aufgabenstellung (${coreMove.code} · ${settingMove.code} · ${evidenceMove.code}):\n1. Ziel & Kriterien: Vor Arbeitsbeginn erhalten Sie das Bewertungsraster zur Kernleistung („${corePerformance}“).\n2. Bearbeitung & KI-Regel (${settingMove.name}): ${settingMove.description} Gestalten Sie Ihren Arbeitsweg nach dem Schwerpunkt „${coreMove.name}“ (${coreMove.description}).\n3. Zwischenfeedback & Überarbeitung: Holen Sie zu Ihrem Zwischenstand eine kriteriengeleitete Rückmeldung ein und dokumentieren Sie Ihre Überarbeitung.\n4. Nachweis der Eigenleistung (${evidenceMove.name}): ${evidenceMove.description} Schließen Sie mit einer kurzen Reflexion Ihres Vorgehens ab.`
    : `Ausgangsauftrag: ${rawTask}\n\nWeiterentwickelte Aufgabenstellung (${coreMove.code} · ${settingMove.code} · ${evidenceMove.code}):\n1. Ziel & Kriterien: Vor Arbeitsbeginn kennst du das Bewertungsraster zur Kernleistung („${corePerformance}“).\n2. Bearbeitung & KI-Regel (${settingMove.name}): ${settingMove.description} Arbeite nach dem Schwerpunkt „${coreMove.name}“ (${coreMove.description}).\n3. Zwischenfeedback & Überarbeitung: Hole zu deinem Zwischenstand eine Rückmeldung ein und halte fest, was du daraufhin verbessert hast.\n4. Nachweis deiner Eigenleistung (${evidenceMove.name}): ${evidenceMove.description} Schließe mit einer kurzen Reflexion deines Vorgehens ab.`;

  const title = `Aufgaben-Remix: ${rawTask.slice(0, 52)}${rawTask.length > 52 ? ' …' : ''}`;
  const summaryText = [
    title,
    `Rahmen: ${buildContextLabel(filters)}`,
    '',
    `1. Stresstest (KI-Anfälligkeit: ${susceptibility}): ${susceptibilityReason}`,
    `2. Kernleistung: ${corePerformance}`,
    `3. Gewählte Züge (Aufgaben-Remix 5×4):`,
    `- Setzung (WOMIT): ${settingMove.code} ${settingMove.name} – ${settingMove.description}`,
    `- Zug im Kern: ${coreMove.code} ${coreMove.name} – ${coreMove.description}`,
    `- Zug in WORAN: ${evidenceMove.code} ${evidenceMove.name} – ${evidenceMove.description}`,
    `- Kopplungs-Check: ${couplingPassed ? 'Bestanden' : 'Nachschärfen empfohlen'} – ${couplingNote}`,
    '',
    '4. Umgebaute Aufgabenstellung (inkl. der 3 Konstanten):',
    remixedStudentTask,
    '',
    `Passende Formate aus der Werkstatt: ${topFormats.join(' · ')}`,
  ].join('\n');

  return {
    title,
    susceptibility,
    susceptibilityReason,
    corePerformance,
    settingMove,
    coreMove,
    evidenceMove,
    couplingPassed,
    couplingNote,
    remixedStudentTask,
    recommendedFormats: topFormats,
    summaryText,
  };
}
