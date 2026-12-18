import type { TextsOverlay } from '../overlayTypes';

/**
 * Domänen-Textbausteine en (#31/#37). Vollständiges Overlay: Alle Zweige
 * und Platzhalter der deutschen Kanon-Instanz (catalogTexts.de.ts) sind
 * abgedeckt; Erlass-Zitate und Schulformcodes bleiben unangetastet.
 */
export const textsOverlay: TextsOverlay = {
  codec: {
    importTooLarge:
      'Import cancelled: The file is larger than 2 MB. Please choose a valid PruefungsideenCreator project file.',
    invalidJson:
      'Import failed: The file does not contain valid JSON. Your current draft remains unchanged.',
    expectedObject: 'Invalid project file: Expected a JSON object.',
    unknownFormat:
      'Import cancelled: Unknown file format. Please open a file from PruefungsideenCreator (.pruefungsideen).',
    schemaMissing: 'Invalid project file: Schema version is missing.',
    schemaTooNew:
      'Import cancelled: The file uses a newer schema version ({version}) that this app version does not support yet.',
    schemaUnknown: 'Invalid project file: Unknown schema version.',
    filtersMissing: 'Invalid project file: The “filters” section is missing.',
    invalidEnum: 'Invalid project file: Invalid value for “{label}”.',
    gradeRange: 'Invalid project file: Grade must be between 1 and 13.',
    fieldMissing:
      'Invalid project file: Field “{label}” is missing or is not text.',
    fieldTooLong:
      'Invalid project file: Field “{label}” exceeds the limit of {limit} characters.',
    competenciesInvalid: 'Invalid project file: Competency areas are malformed.',
    k4Invalid: 'Invalid project file: 4K selection is malformed.',
    agileInvalid: 'Invalid project file: Agile methods are malformed.',
    slidersInvalid: 'Invalid project file: Slider values are malformed.',
    bookmarksTooMany:
      'Invalid project file: Bookmarks exceed {limit} entries.',
    bookmarkNotObject: 'Invalid project file: Bookmark entry is not an object.',
    bookmarkDuplicateId: 'Invalid project file: Multiple bookmark entries share the same ID.',
    labelSchoolForm: 'School type',
    labelSubject: 'Subject',
    labelGrade: 'Grade',
    labelTopic: 'Topic',
    labelTime: 'Time frame',
    labelSocial: 'Grouping',
    labelTech: 'Technology',
    labelAiRole: 'AI role',
    labelCategory: 'Category filter',
    labelAddress: 'Form of address',
    labelRemixTask: 'Remix task',
    labelCorePerformance: 'Core performance',
    labelCoreMove: 'Core move',
    labelEvidenceMove: 'Evidence move',
    labelBookmarkId: 'Bookmark ID',
    labelBookmarkKind: 'Bookmark type',
    labelBookmarkTitle: 'Bookmark title',
    labelBookmarkContext: 'Bookmark context',
    labelBookmarkText: 'Bookmark text',
  },
  score: {
    fitHigh: 'Fits {subject} very well according to the catalogue',
    fitMedium: 'Transfers well to {subject}',
    fitLow: 'Rather unusual for {subject} (check cross-subject use)',
    fitNone: 'Little direct connection to {subject}',
    minGrade: 'Recommended rather from grade {grade}',
    timeProject: 'Requires a longer project phase',
    timeHours: 'Requires more than 1–2 lessons',
    techLaptop: 'Requires laptops or PCs',
    techTablet: 'Requires tablets or smartphones',
    aiActive: 'Requires active AI use (sparring partner or object of study)',
    aiSupport: 'Works with AI support',
    roleFit: 'Fits the AI setting “{role}”',
    couplingSharpen: 'Sharpen the learner’s own contribution for this AI setting',
    socialGroup: 'Primarily designed as a group format',
    socialSingle: 'Primarily designed as an individual format',
    k4Promotes: 'Promotes {labels}',
    competenciesCover: 'Covers: {labels}',
    competenciesEdge:
      'Selected core curriculum competency areas are only touched at the margin',
    slidersFit: 'Matches your sliders: {labels}',
    sliderLabels: [
      'Time structure',
      'Work environment',
      'Tools',
      'Product formats',
      'Way of working',
      'Control',
      'Self-organisation',
      'Co-design',
      'Methods',
      'Learning paths',
      'Feedback systems',
    ],
  },
  coupling: {
    warnAiMandatory:
      'This format works deliberately with AI – select at least “AI as tutor” or “AI as sparring partner” on the left or choose an AI-free format.',
    okSupervised:
      'The “Without AI” setting is viable: the core performance is produced supervised in person or with real-time evidence. Explain this limitation to the learning group.',
    hintNoPresence:
      'For homework or project phases, “Without AI” without an in-person core remains hard to verify: place central drafting steps in the lesson or add a short subject discussion.',
    warnNoPresence:
      'Without supervision outside the lesson, “Without AI” would only be a request: move the core into in-person time or secure real-time evidence (colloquium).',
    okBoth:
      'The AI opening is very well secured by real-time and process evidence.',
    okSingle: 'The AI opening is covered by {evidence}.',
    hintContext:
      'The learner’s own contribution depends strongly on own data or hands-on action – with an open AI role, add interim results or a short evaluation discussion.',
    warnOpen:
      'With AI open, the final product alone is not enough: be sure to add a short colloquium (E 01) or documented draft versions (E 02).',
    decreeOral:
      ' Decree note for this school type: replacing a written learning check additionally requires an oral presentation or a subject discussion.',
    evidenceOnlyProduct: 'only E 00 {label}',
  },
  toolkit: {
    constantsHeading: 'Constants (task remix 5×4)',
    generalHeading: 'General',
    generalItems: [
      'Timely submission',
      'Compliance with agreed rules, formats and file names',
      'Completeness of the required documents',
      'Traceable source references',
    ],
    productHeading: 'Product level',
    subjectHeading: 'Subject level',
    subjectItems: [
      'Depth and extent of the engagement with the subject matter',
      'Independent transfer and use of appropriate technical terms',
      'Reference to the core curriculum: {labels}',
    ],
    languageHeading: 'Language use',
    languageItems: [
      'Linguistic correctness and clarity',
      'Expression suited to audience and situation',
      'Coherent structure of thought (coherence)',
    ],
    presentationHeading: 'Presentation / performance / reflection',
    presentationOral:
      'Presentation: free talk, eye contact and confident responses to follow-up questions',
    presentationVisual:
      'Performance: clear design that matches the subject content',
    reflection:
      'Reflection: honest analysis of hurdles and reasoned solutions',
    processHeading: 'Process documentation',
    processItems: ['Traceable planning documents and interim results'],
    processAiItems: [
      'AI use: tools used and key prompts named transparently',
      'AI reflection: adopted and rejected AI suggestions justified critically',
    ],
    peerHeading: 'Optional: peer feedback & team process',
    peerItems: [
      'Reliable participation and fair division of tasks in the team',
      'Constructive, criteria-based feedback to fellow learners',
    ],
  },
  summary: {
    frame: 'Framework',
    settings: 'Settings',
    socialFormLabel: 'Grouping',
    techLabel: 'Technology',
    aiSettingLabel: 'AI setting',
    taskLabel: 'Task prompt ({address}):',
    variantsLabel: 'Profile & variants: {variants}',
    slidersLabel: 'Slider emphases: {notes}',
    agileLabel: 'Agile way of working',
    flowLabel: 'Process (How does it work?):',
    exampleLabel: 'Practical example: {example}',
    subjectUseLabel: 'Use in {subject}: {hint}',
    toolsLabel: 'Tool types: {tools}',
    hintLabel: 'Note: {warning}',
    couplingLabel:
      'Learner’s own contribution & coupling check: {evidence} – {message}',
    toolkitLabel: 'Assessment toolkit:',
    legalLabel: 'Legal framework ({schoolForm}): {description} ({badge})',
    addressInformal: 'informal (you)',
    addressFormal: 'formal (Sie)',
    sliderPosition: '{title}: rather “{pole}” ({n}/4)',
  },
  context: {
    gradeShort: 'Gr. {n}',
    topicSuffix: ' – {topic}',
    taskTopicInformal: 'your current lesson topic',
    taskTopicFormal: 'your current lesson topic',
  },
  remix: {
    susceptibilityHigh: 'high',
    susceptibilityMedium: 'medium',
    susceptibilityLow: 'low',
    stressReasonHigh:
      'The existing task mostly targets a finished final product without local context anchoring, documented interim results or oral defence – current language models usually solve such tasks completely without any visible learner’s own contribution.',
    stressReasonMedium:
      'Individual process or presentation elements are recognisable, but the coupling between the permitted AI role and the verifiable learner’s own contribution should be secured in a binding way.',
    stressReasonLow:
      'The task already contains process and real-time elements. The remix mainly sharpens the explicit AI setting and the transparency of the criteria.',
    stressKeywordsOral: [
      'discussion',
      'colloquium',
      'present',
      'debate',
      'lecture',
      'experiment',
      'classroom',
      'supervis',
      'tableau',
    ],
    stressKeywordsProcess: [
      'draft',
      'revis',
      'interim',
      'protocol',
      'measurement',
      'schoolyard',
      'survey',
      'own data',
    ],
    defaultCorePerformance:
      'Form a subject-based judgement on {subject} independently, make decisions and defend your own solution path.',
    couplingNoteForbidden:
      'Caution with K 01 (“Without AI”): without a supervised in-person setting (S 01) or real-time evidence (E 01), the AI ban cannot be verified outside the classroom.',
    couplingNoteOral:
      'Note for {schoolForm}: to replace a written learning check, the decree additionally requires an oral presentation (add E 01 real-time evidence / short colloquium).',
    couplingNoteOk:
      'The AI setting ({settingCode} {settingName}) and the evidence move ({evidenceCode} {evidenceName}) interlock in a viable way.',
    taskInformal:
      'Original task: {originalTask}\n\nDeveloped task prompt ({coreMoveCode} · {settingCode} · {evidenceMoveCode}):\n1. Goal & criteria: Before you start working, you know the assessment criteria for the core performance (“{corePerformance}”).\n2. Working & AI rule ({settingName}): {settingDescription} Work according to the focus “{coreMoveName}” ({coreMoveDescription}).\n3. Interim feedback & revision: Get feedback on your interim result and record what you improved as a result.\n4. Proof of your learner’s own contribution ({evidenceMoveName}): {evidenceMoveDescription} Close with a short reflection on your approach.',
    taskFormal:
      'Original task: {originalTask}\n\nDeveloped task prompt ({coreMoveCode} · {settingCode} · {evidenceMoveCode}):\n1. Goal & criteria: Before work begins, you receive the assessment criteria for the core performance (“{corePerformance}”).\n2. Working & AI rule ({settingName}): {settingDescription} Please shape your working path according to the focus “{coreMoveName}” ({coreMoveDescription}).\n3. Interim feedback & revision: Please obtain criteria-based feedback on your interim result and document your revision.\n4. Proof of the learner’s own contribution ({evidenceMoveName}): {evidenceMoveDescription} Please close with a short reflection on your approach.',
    titlePrefix: 'Task remix: {task}',
    summaryStress: '1. Stress test (AI susceptibility: {value}): {reason}',
    summaryCore: '2. Core performance: {core}',
    summaryMovesHeading: '3. Selected moves (task remix 5×4):',
    summarySettingMove:
      '- AI setting (WITH WHAT): {code} {name} – {description}',
    summaryCoreMoveHeading: '- Move in the core: {code} {name} – {description}',
    summaryEvidenceMoveHeading:
      '- Move in HOW TO PROVE: {code} {name} – {description}',
    summaryCouplingMove: '- Coupling check: {result} – {note}',
    couplingPassedLabel: 'Passed',
    couplingSharpenLabel: 'Sharpening recommended',
    summaryRebuiltHeading:
      '4. Rebuilt task prompt (incl. the 3 constants):',
    summaryFormats: 'Matching formats from the workshop: {formats}',
  },
  export: {
    sectionFrame: 'Framework conditions',
    sectionDecree: 'Decree note',
    sectionFormats: 'Formats and bookmarks',
    formatsEmpty: 'No formats have been bookmarked or recommended yet.',
    sectionTasks: 'Task prompts (informal you and formal Sie)',
    tasksEmpty: 'Bookmark a format to export task prompts.',
    sectionAssessment: 'Assessment toolkit',
    constantsLine: 'Constants of the task remix 5×4: {constants}',
    sectionBookmarks: 'Further bookmark entries',
    bookmarksEmpty: 'The bookmark list contains no remix or AI drafts.',
    sectionPdca: 'Anchoring at school (PDCA)',
    labelSchoolForm: 'School type',
    labelGrade: 'Grade',
    labelSubject: 'Subject',
    labelTopic: 'Topic',
    topicOpen: 'open',
    labelTime: 'Time frame',
    labelSocial: 'Grouping',
    labelTech: 'Technology',
    labelAi: 'AI setting',
    labelAddress: 'Form of address',
    labelSliders: 'Sliders',
    labelAgile: 'Agile methods',
    contextUpdated: 'Context updated on {date}',
    addressInformal: 'informal (you)',
    addressFormal: 'formal (Sie)',
    labelContext: 'Framework',
    labelDate: 'Date',
    labelDecree: 'Decree note',
    titleFallback: 'Exam ideas {subject}',
  },
  prompt: {
    topicOpen:
      'still open – choose a typical topic for this grade according to the core curriculum and name it explicitly',
    contextBlock:
      'Context ({region}):\n- School type: {schoolForm}\n- Grade: {grade}\n- Subject: {subject}\n- Topic: {topic}\n- Core curriculum competency areas to be assessed: {competencies}\n- Future skills (4K): {k4}\n- Conditions: {conditions}\n- Role of AI (setting according to task remix 5×4): {aiRole}\n- Legal framework (short version): {legalSummary} {legalDetails}\n- Profile according to the slider model: {sliders}\n- Agile way of working: {agile}\n\nRules:\n- {rules}\n- {addressRule}\n- Name tools only as tool types (e.g. “audio editing program”), no commercial brand names.\n- Do not invent decree numbers or web addresses.\n- Do not enter any personal student data (data privacy note).',
    rules:
      'Reply in English, concrete, collegial and directly usable in the classroom.',
    addressRuleInformal:
      'Phrase the task prompt addressing the learners directly in the informal you-form.',
    addressRuleFormal:
      'Phrase the task prompt addressing the learners directly in the formal Sie-form.',
    regionNational: 'Lower Saxony',
    regionOpen: 'supraregional – federal state open',
    regionScopeNational: 'in Lower Saxony',
    regionScopeOpen:
      'in the respective region of your federal state (NDS only as a reference)',
    competenciesOpen: 'not specified – choose suitable ones: {labels}',
    k4Open: 'no specification',
    slidersBalancedFallback: 'balanced',
    agileOpen: 'no specification',
    formatElaborationTemplate:
      'You are an experienced subject didactics expert for future-oriented assessment formats {roleScope}.\nWork out the assessment format “{formatTitle}” as an alternative performance assessment – structured into:\n1. What is it? (2–3 sentences)\n2. How does it work? (concrete lesson procedure with phases and time requirements)\n3. Task prompt for the learning group (80–150 words, age-appropriate, with a clear product and process brief)\n4. Differentiation & support\n5. Where does the learner’s own contribution become visible? (matching the AI setting)\n6. Assessment according to the assessment toolkit (general, product level, subject level, language use where applicable, presentation/performance/reflection, process documentation, optional peer feedback)\n7. Short note on the legal framework\n\nBase data of the format:\n- Description: {description}\n- Process skeleton: {steps}\n- Practical example: {example}\n- Product-specific criteria: {criteria}\n- Evidence & coupling check: {couplingEvidence} ({couplingMessage})\n\n{contextBlock}',
    remixTemplate:
      'Work according to the model “task remix 5×4” (Hauke Pölert, v2.2, CC BY-SA 4.0, after Manuel Flick).\nLevel 1 (didactic core): WHY, WHAT, HOW.\nLevel 2 (AI layer): WITH WHAT as the mandatory AI setting and HOW TO PROVE as evidence of the learner’s own contribution.\nConstants: criteria transparency in advance, source/AI transparency during the process, secured learner’s own contribution with suitable evidence.\nPlanning rule: one AI setting (WITH WHAT), one move in the core, one move in HOW TO PROVE plus a coupling check (the more open the AI, the more binding the evidence; K 01 without a supervised setting is only a request).\n\nComponents:\n{overview}\n\nPrevious task verbatim:\n{originalTask}\n\nCore performance (what learners must be able to do themselves): {corePerformance}\nPreset AI setting (WITH WHAT): {settingMove}\nSelected move in the core: {coreMoveCode}\nSelected move in HOW TO PROVE: {evidenceMoveCode}\nFormat catalogue for classification (name 1–3 suitable formats from this list): {catalogNames}\n\n{contextBlock}\n\nStructure your answer into:\n1. Stress test (AI susceptibility high/medium/low + how a language model would solve the previous task)\n2. Core performance in one sentence\n3. Task remix (AI setting, move in the core, move in HOW TO PROVE + coupling check)\n4. Newly phrased task prompt for the learning group (incl. the three constants)\n5. Suitable formats and assessment criteria',
    newIdeasTemplate:
      'Develop three different, practical alternative assessment formats that could replace a written class test in this context or serve as a subject-specific performance.\nAt least one idea should go beyond classic formats such as a presentation or a poster.\nUse the systematics: goal consideration -> product dimension (text, photo, audio, video, project, presentation) -> profile -> task wording -> assessment according to the assessment toolkit -> evidence of the learner’s own contribution.\n\nDo not suggest any of the formats already contained in the catalogue: {knownFormats}.\n\n{contextBlock}\n\nFor each idea, state: title, product dimension, short description, concrete task prompt, reference to the core curriculum, key assessment criteria and where the learner’s own contribution becomes visible.',
    taskPlaceholder: '[Please insert your previous task prompt here]',
    coreOpen: 'not yet named – suggest one clear sentence',
    roleOpen: 'free',
    coreAuto: 'choose the most suitable move from WHY, WHAT or HOW yourself',
    evidenceAuto: 'choose the most suitable evidence move yourself',
  },
  fbg: {
    headerName: 'Full name',
    headerCourse: 'Subject / grade',
    headerCourseValue: '{subject} ({schoolForm}, Gr. {grade})',
    headerFormat: 'Assessment format',
    headerTopic: 'Topic',
    customCategoryExtra: 'Additional product criteria: {title}',
    customCategoryProduct: 'Product level: {title}',
    customCategoryKc: 'Core curriculum {subject}',
  },
  legal: {
    generalNote:
      'Alternative formats can be used as a subject-specific performance (participation grade) or – within the framework of the respective decree – as a replacement for written learning checks. The applicable decree, the core curriculum and the resolutions of the school conference (§ 34 Abs. 2 Nr. 5 NSchG) and the subject conference (§ 35 Abs. 1 NSchG) are decisive.',
    allgemein: {
      badge: '{subject}: framework according to the law of your federal state',
      summary:
        'This setting is supraregional: check the education and examination regulations or the applicable decree of your federal state. The NDS information in this app serves as a referenced example.',
      details:
        'If needed, choose a Lower Saxony school type to see the decree notes stored here (RdErl. des MK) directly. Always verify replacement rules, permitted aids and AI specifications against the version applicable to your school.',
    },
    hsrs: {
      summary:
        'Framework decrees for Hauptschule, Realschule and Oberschule (RdErl. d. MK v. 18.08.2026, SVBl. S. 487/498/509, in force since 01.08.2026, Nr. 6.6): binding written performance assessments can be replaced by alternative performance assessments by resolution of the subject conference – either documented in writing or subject-practically and presented orally, or as a performance assessment with explicitly permitted aids (e.g. internet research or AI tools).',
      details:
        'Decision by resolution of the subject conference (Nr. 6.6); it also regulates permitted aids and AI tools. Note: in the “remaining subjects” (other than music, art, computer science and WPK), no replacement is possible for subjects taught only one hour per week or for half a year. The new total number of written assessments (Nr. 6.5) applies from 01.08.2027.',
      detailsForeignLanguage:
        ' Additionally, an oral exam replaces one written performance assessment per double school year (by subject conference resolution per school year).',
      detailsGerman:
        ' From 01.08.2027, in the subject German an oral exam also replaces one written performance assessment per double school year (optional per school year).',
      badgeSport: 'Sport: no written performance assessments (Nr. 6.5)',
      badgeCreative:
        '{subject}: all written performance assessments can be replaced',
      badgeCoreHalf:
        '{subject}: replaceable up to half (in WPK except 2nd foreign language: all)',
      badgeOtherHalf: '{subject}: replaceable up to half (in WPK: all)',
    },
    gym: {
      summary:
        'RdErl. “The work in school years 5 to 10 of the Gymnasium” v. 01.08.2025 (SVBl. S. 492, Nr. 6.4, 6.6, 6.7): by resolution of the subject conference (within the framework of the resolutions of the school conference), up to half of the written learning checks can be replaced by a documented and orally presented learning check.',
      details:
        'Important for the Gymnasium (Nr. 6.6): a replacing learning check must be documented in writing or subject-practically AND presented orally (the Gymnasium decree contains no clause for purely written AI/open-book replacement tests without a presentation). For remaining subjects taught only one hour per week or for half a year, no replacement is possible (Nr. 6.7).',
      detailsForeignLanguage:
        ' In the modern foreign languages, an oral exam also replaces one written learning check per double school year (Nr. 6.7).',
      badgeSport: 'Sport: no written learning checks (Nr. 6.4)',
      badgeDefault:
        '{subject}: up to half of the written learning checks replaceable',
    },
    igs: {
      summary:
        'RdErl. “The work in school years 5 to 10 of the Integrierte Gesamtschule (IGS)” v. 01.08.2026 (SVBl. S. 369, Nr. 7.4, 7.5): by resolution of the subject conference, binding written performance assessments can be replaced by documented and orally presented alternatives.',
      details:
        'According to Nr. 7.5 of the IGS decree, the alternative performance assessment must be documented in writing or subject-practically AND presented orally. For remaining subjects taught only one hour per week or for half a year (other than music, art, computer science, 2-hour WPK), no replacement is possible.',
      detailsForeignLanguage:
        ' In the modern foreign languages, an oral exam moreover replaces one written performance assessment per double school year.',
      badgeSport: 'Sport: no written performance assessments (Nr. 7.4)',
      badgeCreative:
        '{subject}: all written performance assessments can be replaced',
      badgeDefault: '{subject}: replaceable up to half (in 2-hour WPK: all)',
    },
    kgs: {
      summary:
        'RdErl. “The work in school years 5 to 10 of the Kooperative Gesamtschule (KGS)” v. 01.06.2023 (SVBl. S. 304, 375, Nr. 7.4, 7.6; check any subsequent amendments locally): replacement by documented and orally presented learning checks according to the number of weekly lessons.',
      details:
        'According to Nr. 7.6 of the KGS decree, by resolution of the subject conference, one learning check can be replaced for subjects with 1–2 weekly lessons and for half-year subjects (if two written checks are binding), and up to two learning checks per school year for subjects with at least 3 weekly lessons, by a form documented in writing or subject-practically and presented orally.',
      detailsArt:
        ' In art, two subject-practical works with workshop documentation can additionally take the place of two written learning checks (Nr. 7.4).',
      detailsForeignLanguage:
        ' In the modern foreign languages, the oral exam already counts as one alternative learning check per double school year (Nr. 7.6).',
      badgeNoWritten: '{subject}: no written learning checks (Nr. 7.4)',
      badgeDefault:
        '{subject}: 1 to 2 learning checks per school year replaceable (Nr. 7.6)',
    },
    gsGerman: {
      badge:
        'German primary school: other subject-specific performances assessable from grade 3',
      summary:
        'RdErl. “The work in the primary school” v. 01.07.2024 (SVBl. S. 372) & core curriculum German primary school (2025): alongside observations in the learning process, oral, written and other subject-specific learning checks serve the assessment of performance.',
      details:
        'According to the core curriculum German (2025), four to six written learning checks are sat in years 3 and 4 (four of them on “writing orthographically”). In addition, other subject-specific performances count, such as a book presentation, a reading recital, a learning diary, an audiobook or a podcast. Number, formats and criteria are determined by the subject conference.',
    },
    gsOther: {
      badge:
        'Primary school: subject-specific learning checks by subject conference resolution',
      summary:
        'RdErl. “The work in the primary school” v. 01.07.2024 (SVBl. S. 372): in years 1 and 2, direct observation is central; in years 3 and 4, oral, written and other subject-specific learning checks supplement the assessment of performance.',
      details:
        'The subject conference makes agreements on the forms, scope and assessment of the learning checks on the basis of the core curricula.',
    },
    go: {
      badge:
        'Gymnasiale Oberstufe: written exams according to VO-GO / EB-VO-GO & participation performances',
      summary:
        'In the introductory and qualification phase, written exams are mandatorily regulated by VO-GO and EB-VO-GO. Alternative assessment formats are suitable above all as other participation in lessons, for the seminar subject (subject paper/presentation) and to prepare for the presentation exam and the special learning achievement (BLL).',
      details:
        'For possible written exam replacement formats (e.g. oral exams in modern foreign languages or current further developments of the upper secondary regulations), always check the applicable version of VO-GO / EB-VO-GO.',
    },
    fl: {
      badge:
        'Förderschwerpunkt Lernen: action-oriented learning checks by subject conference resolution',
      summary:
        'Teaching in the Förderschwerpunkt Lernen is oriented towards the core curricula of the primary school and the Hauptschule, taking into account the individual learning prerequisites and support plans.',
      details:
        'The subject conference coordinates the forms and criteria of the learning checks; subject-practical, oral and multimedia formats connect particularly well. Note: with goal-equal special education support, the decrees of the respective educational pathway apply; vocational schools (BBS, § 35a NSchG) are not represented in this overview.',
    },
  },
};
