import type { CatalogTexts } from './catalogTexts';

/**
 * Deutsche Kanon-Instanz der Domänen-Textbausteine (#31).
 * Die Texte stammen wortgleich aus der bisherigen Domänenlogik;
 * Uebersetzungen liegen in src/data/locales/<locale>/texts.ts.
 */
export const DE_TEXTS: CatalogTexts = {
  codec: {
    importTooLarge:
      'Import abgebrochen: Die Datei ist größer als 2 MB. Bitte wähle eine gültige PruefungsideenCreator-Projektdatei.',
    invalidJson:
      'Import fehlgeschlagen: Die Datei enthält kein gültiges JSON. Dein aktueller Entwurf bleibt unverändert.',
    expectedObject: 'Projektdatei ungültig: Erwartet wurde ein JSON-Objekt.',
    unknownFormat:
      'Import abgebrochen: Unbekanntes Dateiformat. Bitte öffne eine Datei aus PruefungsideenCreator (.pruefungsideen).',
    schemaMissing: 'Projektdatei ungültig: Schema-Version fehlt.',
    schemaTooNew:
      'Import abgebrochen: Die Datei nutzt eine neuere Schema-Version ({version}), die diese App-Version noch nicht unterstützt.',
    schemaUnknown: 'Projektdatei ungültig: Unbekannte Schema-Version.',
    filtersMissing: 'Projektdatei ungültig: Der Bereich „filters“ fehlt.',
    invalidEnum: 'Projektdatei ungültig: Ungültiger Wert für „{label}“.',
    gradeRange: 'Projektdatei ungültig: Jahrgang muss zwischen 1 und 13 liegen.',
    fieldMissing:
      'Projektdatei ungültig: Feld „{label}“ fehlt oder ist kein Text.',
    fieldTooLong:
      'Projektdatei ungültig: Feld „{label}“ überschreitet das Limit von {limit} Zeichen.',
    competenciesInvalid: 'Projektdatei ungültig: Kompetenzbereiche sind fehlerhaft.',
    k4Invalid: 'Projektdatei ungültig: 4K-Auswahl ist fehlerhaft.',
    agileInvalid: 'Projektdatei ungültig: Agile Methoden sind fehlerhaft.',
    slidersInvalid: 'Projektdatei ungültig: Schieberegler-Werte sind fehlerhaft.',
    bookmarksTooMany:
      'Projektdatei ungültig: Merkliste überschreitet {limit} Einträge.',
    bookmarkNotObject: 'Projektdatei ungültig: Merklisteneintrag ist kein Objekt.',
    bookmarkDuplicateId: 'Projektdatei ungültig: Mehrere Merklisteneinträge haben dieselbe ID.',
    labelSchoolForm: 'Schulform',
    labelSubject: 'Fach',
    labelGrade: 'Jahrgang',
    labelTopic: 'Thema',
    labelTime: 'Zeitrahmen',
    labelSocial: 'Sozialform',
    labelTech: 'Technik',
    labelAiRole: 'KI-Rolle',
    labelCategory: 'Kategoriefilter',
    labelAddress: 'Ansprache',
    labelRemixTask: 'Remix-Aufgabe',
    labelCorePerformance: 'Kernleistung',
    labelCoreMove: 'Kernzug',
    labelEvidenceMove: 'Evidenzzug',
    labelBookmarkId: 'Merklisten-ID',
    labelBookmarkKind: 'Merklisten-Typ',
    labelBookmarkTitle: 'Merklisten-Titel',
    labelBookmarkContext: 'Merklisten-Kontext',
    labelBookmarkText: 'Merklisten-Text',
  },
  score: {
    fitHigh: 'Passt laut Katalog sehr gut zu {subject}',
    fitMedium: 'Gut auf {subject} übertragbar',
    fitLow: 'Für {subject} eher ungewöhnlich (fächerverbindend prüfen)',
    fitNone: 'Kaum direkter Bezug zu {subject}',
    minGrade: 'Empfohlen eher ab Jahrgang {grade}',
    timeProject: 'Benötigt eine längere Projektphase',
    timeHours: 'Benötigt mehr als 1–2 Unterrichtsstunden',
    techLaptop: 'Setzt Laptops oder PCs voraus',
    techTablet: 'Setzt Tablets oder Smartphones voraus',
    aiActive: 'Setzt aktiven KI-Einsatz (Sparring oder Gegenstand) voraus',
    aiSupport: 'Arbeitet mit KI-Unterstützung',
    roleFit: 'Passt zur Setzung „{role}“',
    couplingSharpen: 'Eigenleistung bei dieser KI-Setzung nachschärfen',
    socialGroup: 'Primär als Gruppenformat angelegt',
    socialSingle: 'Primär als Einzelformat angelegt',
    k4Promotes: 'Fördert {labels}',
    competenciesCover: 'Deckt ab: {labels}',
    competenciesEdge: 'Gewählte KC-Kompetenzbereiche werden nur am Rand berührt',
    slidersFit: 'Passt zu deinen Reglern: {labels}',
    sliderLabels: [
      'Zeitstruktur',
      'Arbeitsumgebung',
      'Hilfsmittel',
      'Produktformate',
      'Arbeitsweise',
      'Steuerung',
      'Selbstorganisation',
      'Mitgestaltung',
      'Methoden',
      'Lernpfade',
      'Feedbacksysteme',
    ],
  },
  coupling: {
    warnAiMandatory:
      'Dieses Format arbeitet gezielt mit KI – stelle links mindestens „KI als Tutor“ oder „KI als Sparringspartner“ ein oder wähle ein KI-freies Format.',
    okSupervised:
      'Setzung „Ohne KI“ ist tragfähig: Der Leistungskern entsteht beaufsichtigt in Präsenz bzw. mit Echtzeit-Evidenz. Begründe die Begrenzung gegenüber der Lerngruppe.',
    hintNoPresence:
      'Bei Haus- oder Projektphasen bleibt „Ohne KI“ ohne Präsenzkern schwer überprüfbar: Lege zentrale Entwurfsschritte in den Unterricht oder ergänze ein kurzes Fachgespräch.',
    warnNoPresence:
      '„Ohne KI“ wäre bei unbegleiteter Bearbeitung außerhalb des Unterrichts nur eine Bitte: Verlege den Kern in die Präsenz oder sichere Echtzeit-Evidenz (Kolloquium).',
    okBoth:
      'Die KI-Öffnung ist durch Echtzeit- und Prozess-Evidenz sehr gut abgesichert.',
    okSingle: 'Die KI-Öffnung ist durch {evidence} gedeckt.',
    hintContext:
      'Eigenleistung hängt stark an eigenen Daten bzw. praktischem Handeln – ergänze bei offener KI-Rolle Zwischenstände oder ein kurzes Auswertungsgespräch.',
    warnOpen:
      'Bei geöffneter KI reicht das Endprodukt allein nicht aus: Ergänze zwingend ein kurzes Kolloquium (E 01) oder dokumentierte Entwurfsstände (E 02).',
    decreeOral:
      ' Erlass-Hinweis für diese Schulform: Für den Ersatz einer schriftlichen Lernkontrolle muss zusätzlich eine mündliche Präsentation bzw. ein Fachgespräch erfolgen.',
    evidenceOnlyProduct: 'nur E 00 {label}',
  },
  toolkit: {
    constantsHeading: 'Konstanten (Aufgaben-Remix 5×4)',
    generalHeading: 'Allgemein',
    generalItems: [
      'Rechtzeitige Abgabe',
      'Einhaltung vereinbarter Regeln, Formate und Dateinamen',
      'Vollständigkeit der geforderten Unterlagen',
      'Nachvollziehbare Quellenangaben',
    ],
    productHeading: 'Produktebene',
    subjectHeading: 'Sachebene',
    subjectItems: [
      'Tiefe und Umfang der fachlichen Auseinandersetzung',
      'Eigenständiger Transfer und Einbezug passender Fachbegriffe',
      'Bezug zum Kerncurriculum: {labels}',
    ],
    languageHeading: 'Sprachgebrauch',
    languageItems: [
      'Sprachliche Richtigkeit bzw. Verständlichkeit',
      'Adressaten- und situationsangemessener Ausdruck',
      'Schlüssiger gedanklicher Aufbau (Kohärenz)',
    ],
    presentationHeading: 'Präsentation / Darstellung / Reflexion',
    presentationOral:
      'Präsentation: Freier Vortrag, Blickkontakt und souveränes Reagieren auf Rückfragen',
    presentationVisual:
      'Darstellung: Übersichtliche, zum Fachinhalt passende Gestaltung',
    reflection:
      'Reflexion: Ehrliche Analyse von Hürden und begründete Lösungswege',
    processHeading: 'Prozessdokumentation',
    processItems: ['Nachvollziehbare Planungsunterlagen und Zwischenstände'],
    processAiItems: [
      'KI-Einsatz: Genutzte Werkzeuge und wichtige Prompts transparent benannt',
      'KI-Reflexion: Übernommene und verworfene KI-Vorschläge kritisch begründet',
    ],
    peerHeading: 'Optional: Peer-Feedback & Teamprozess',
    peerItems: [
      'Verlässliche Mitarbeit und faire Aufgabenteilung im Team',
      'Konstruktive, kriteriengeleitete Rückmeldung an Mitlernende',
    ],
  },
  summary: {
    frame: 'Rahmen',
    settings: 'Einstellungen',
    socialFormLabel: 'Sozialform',
    techLabel: 'Technik',
    aiSettingLabel: 'KI-Setzung',
    taskLabel: 'Aufgabenimpuls ({address}):',
    variantsLabel: 'Ausprägung & Varianten: {variants}',
    slidersLabel: 'Schieberegler-Schwerpunkte: {notes}',
    agileLabel: 'Agile Arbeitsweise',
    flowLabel: 'Ablauf (Wie funktioniert es?):',
    exampleLabel: 'Praxisbeispiel: {example}',
    subjectUseLabel: 'Einsatz in {subject}: {hint}',
    toolsLabel: 'Werkzeugtypen: {tools}',
    hintLabel: 'Hinweis: {warning}',
    couplingLabel: 'Eigenleistung & Kopplungs-Check: {evidence} – {message}',
    toolkitLabel: 'Bewertungsbaukasten:',
    legalLabel:
      'Rechtlicher Rahmen ({schoolForm}): {description} ({badge})',
    addressInformal: 'du/ihr-Ansprache',
    addressFormal: 'Sie-Ansprache',
    sliderPosition: '{title}: eher „{pole}“ ({n}/4)',
  },
  context: {
    gradeShort: 'Jg. {n}',
    topicSuffix: ' – {topic}',
    taskTopicInformal: 'eurem aktuellen Unterrichtsthema',
    taskTopicFormal: 'Ihrem aktuellen Unterrichtsthema',
  },
  remix: {
    susceptibilityHigh: 'hoch',
    susceptibilityMedium: 'mittel',
    susceptibilityLow: 'gering',
    stressReasonHigh:
      'Die bisherige Aufgabe zielt überwiegend auf ein fertiges Endprodukt ohne lokale Kontextbindung, dokumentierte Zwischenstände oder mündliche Verteidigung – aktuelle Sprachmodelle lösen solche Aufgaben meist vollständig ohne sichtbare Eigenleistung.',
    stressReasonMedium:
      'Einzelne Prozess- oder Präsentationsanklänge sind erkennbar, die Kopplung zwischen erlaubter KI-Rolle und überprüfbarer Eigenleistung sollte jedoch verbindlich abgesichert werden.',
    stressReasonLow:
      'Die Aufgabe enthält bereits Prozess- und Echtzeit-Anteile. Der Remix schärft vor allem die explizite KI-Setzung und die Kriterientransparenz.',
    stressKeywordsOral: [
      'gespräch',
      'kolloquium',
      'präsent',
      'debatte',
      'vortrag',
      'experiment',
      'unterricht',
      'aufsicht',
      'standbild',
    ],
    stressKeywordsProcess: [
      'entwurf',
      'überarbeit',
      'zwischenstand',
      'protokoll',
      'messwert',
      'schulhof',
      'umfrage',
      'eigenen daten',
    ],
    defaultCorePerformance:
      'Eigenständig zu {subject} fachlich begründet urteilen, Entscheidungen treffen und den eigenen Lösungsweg vertreten.',
    couplingNoteForbidden:
      'Achtung bei K 01 („Ohne KI“): Ohne beaufsichtigtes Präsenz-Setting (S 01) oder Echtzeit-Evidenz (E 01) bleibt das KI-Verbot außerhalb des Klassenraums nicht überprüfbar.',
    couplingNoteOral:
      'Hinweis für {schoolForm}: Für den Ersatz einer schriftlichen Lernkontrolle verlangt der Erlass zusätzlich eine mündliche Präsentation (ergänze E 01 Echtzeit-Evidenz / Kurzkolloquium).',
    couplingNoteOk:
      'Setzung ({settingCode} {settingName}) und Evidenzzug ({evidenceCode} {evidenceName}) greifen tragfähig ineinander.',
    taskInformal:
      'Ausgangsauftrag: {originalTask}\n\nWeiterentwickelte Aufgabenstellung ({coreMoveCode} · {settingCode} · {evidenceMoveCode}):\n1. Ziel & Kriterien: Vor Arbeitsbeginn kennst du das Bewertungsraster zur Kernleistung („{corePerformance}“).\n2. Bearbeitung & KI-Regel ({settingName}): {settingDescription} Arbeite nach dem Schwerpunkt „{coreMoveName}“ ({coreMoveDescription}).\n3. Zwischenfeedback & Überarbeitung: Hole zu deinem Zwischenstand eine Rückmeldung ein und halte fest, was du daraufhin verbessert hast.\n4. Nachweis deiner Eigenleistung ({evidenceMoveName}): {evidenceMoveDescription} Schließe mit einer kurzen Reflexion deines Vorgehens ab.',
    taskFormal:
      'Ausgangsauftrag: {originalTask}\n\nWeiterentwickelte Aufgabenstellung ({coreMoveCode} · {settingCode} · {evidenceMoveCode}):\n1. Ziel & Kriterien: Vor Arbeitsbeginn erhalten Sie das Bewertungsraster zur Kernleistung („{corePerformance}“).\n2. Bearbeitung & KI-Regel ({settingName}): {settingDescription} Gestalten Sie Ihren Arbeitsweg nach dem Schwerpunkt „{coreMoveName}“ ({coreMoveDescription}).\n3. Zwischenfeedback & Überarbeitung: Holen Sie zu Ihrem Zwischenstand eine kriteriengeleitete Rückmeldung ein und dokumentieren Sie Ihre Überarbeitung.\n4. Nachweis der Eigenleistung ({evidenceMoveName}): {evidenceMoveDescription} Schließen Sie mit einer kurzen Reflexion Ihres Vorgehens ab.',
    titlePrefix: 'Aufgaben-Remix: {task}',
    summaryStress: '1. Stresstest (KI-Anfälligkeit: {value}): {reason}',
    summaryCore: '2. Kernleistung: {core}',
    summaryMovesHeading: '3. Gewählte Züge (Aufgaben-Remix 5×4):',
    summarySettingMove:
      '- Setzung (WOMIT): {code} {name} – {description}',
    summaryCoreMoveHeading: '- Zug im Kern: {code} {name} – {description}',
    summaryEvidenceMoveHeading:
      '- Zug in WORAN: {code} {name} – {description}',
    summaryCouplingMove: '- Kopplungs-Check: {result} – {note}',
    couplingPassedLabel: 'Bestanden',
    couplingSharpenLabel: 'Nachschärfen empfohlen',
    summaryRebuiltHeading:
      '4. Umgebaute Aufgabenstellung (inkl. der 3 Konstanten):',
    summaryFormats: 'Passende Formate aus der Werkstatt: {formats}',
  },
  export: {
    sectionFrame: 'Rahmenbedingungen',
    sectionDecree: 'Erlasshinweis',
    sectionFormats: 'Formate und Merkliste',
    formatsEmpty: 'Es sind noch keine Formate gemerkt oder empfohlen.',
    sectionTasks: 'Aufgabenimpulse (du/ihr und Sie)',
    tasksEmpty: 'Merke ein Format, um Aufgabenimpulse zu exportieren.',
    sectionAssessment: 'Bewertungsbaukasten',
    constantsLine: 'Konstanten des Aufgaben-Remix 5×4: {constants}',
    sectionBookmarks: 'Weitere Merklisteneinträge',
    bookmarksEmpty: 'Die Merkliste enthält keine Remix- oder KI-Entwürfe.',
    sectionPdca: 'An der Schule verankern (PDCA)',
    labelSchoolForm: 'Schulform',
    labelGrade: 'Jahrgang',
    labelSubject: 'Fach',
    labelTopic: 'Thema',
    topicOpen: 'offen',
    labelTime: 'Zeitrahmen',
    labelSocial: 'Sozialform',
    labelTech: 'Technik',
    labelAi: 'KI-Setzung',
    labelAddress: 'Ansprache',
    labelSliders: 'Schieberegler',
    labelAgile: 'Agile Methoden',
    contextUpdated: 'Kontext aktualisiert am {date}',
    addressInformal: 'du/ihr',
    addressFormal: 'Sie',
    labelContext: 'Rahmen',
    labelDate: 'Datum',
    labelDecree: 'Erlasshinweis',
    titleFallback: 'Prüfungsideen {subject}',
  },
  prompt: {
    topicOpen:
      'noch offen – wähle ein typisches Thema dieses Jahrgangs laut Kerncurriculum und benenne es ausdrücklich',
    contextBlock:
      'Kontext ({region}):\n- Schulform: {schoolForm}\n- Jahrgang: {grade}\n- Fach: {subject}\n- Thema: {topic}\n- Zu prüfende KC-Kompetenzbereiche: {competencies}\n- Zukunftskompetenzen (4K): {k4}\n- Bedingungen: {conditions}\n- Rolle der KI (Setzung nach Aufgaben-Remix 5×4): {aiRole}\n- Rechtsrahmen (Kurzfassung): {legalSummary} {legalDetails}\n- Ausprägung laut Schieberegler-Modell: {sliders}\n- Agile Arbeitsweise: {agile}\n\nRegeln:\n- {rules}\n- {addressRule}\n- Nenne Werkzeuge ausschließlich als Werkzeugtypen (z. B. „Audioschnitt-Programm“), keine kommerziellen Markennamen.\n- Erfinde keine Erlassnummern oder Webadressen.\n- Gib keine personenbezogenen Schülerdaten ein (Datenschutzhinweis).',
    rules:
      'Antworte auf Deutsch, konkret, kollegial und unmittelbar unterrichtstauglich.',
    addressRuleInformal:
      'Formuliere die Aufgabenstellung direkt an die Lernenden in der du/ihr-Form.',
    addressRuleFormal:
      'Formuliere die Aufgabenstellung direkt an die Lernenden in der Sie-Form.',
    regionNational: 'Niedersachsen',
    regionOpen: 'überregional – Bundesland offen',
    regionScopeNational: 'in Niedersachsen',
    regionScopeOpen:
      'in der jeweiligen Region deines Bundeslandes (NDS nur als Referenz)',
    competenciesOpen:
      'nicht vorgegeben – wähle passende aus: {labels}',
    k4Open: 'keine Vorgabe',
    slidersBalancedFallback: 'ausgewogen',
    agileOpen: 'keine Vorgabe',
    formatElaborationTemplate:
      'Du bist erfahrene Fachdidaktikerin bzw. Fachdidaktiker für zukunftsorientierte Prüfungsformate {roleScope}.\nArbeite das Prüfungsformat „{formatTitle}“ als alternativen Leistungsnachweis aus – gegliedert in:\n1. Was ist es? (2–3 Sätze)\n2. Wie funktioniert es? (konkreter Unterrichtsablauf mit Phasen und Zeitbedarf)\n3. Aufgabenstellung für die Lerngruppe (80–150 Wörter, altersgerecht, mit klarem Produkt- und Prozessauftrag)\n4. Differenzierung & Unterstützung\n5. Woran wird die Eigenleistung sichtbar? (passend zur KI-Setzung)\n6. Bewertung nach dem Bewertungsbaukasten (Allgemein, Produktebene, Sachebene, ggf. Sprachgebrauch, Präsentation/Darstellung/Reflexion, Prozessdokumentation, optional Peer-Feedback)\n7. Kurzer Hinweis zum rechtlichen Rahmen\n\nBasisdaten des Formats:\n- Beschreibung: {description}\n- Ablauf-Grundgerüst: {steps}\n- Praxisbeispiel: {example}\n- Produktspezifische Kriterien: {criteria}\n- Evidenz & Kopplungs-Check: {couplingEvidence} ({couplingMessage})\n\n{contextBlock}',
    remixTemplate:
      'Arbeite nach dem Modell „Aufgaben-Remix 5×4“ (Hauke Pölert, v2.2, CC BY-SA 4.0, nach Manuel Flick).\nEbene 1 (didaktischer Kern): WOZU, WAS, WIE.\nEbene 2 (KI-Schicht): WOMIT als verpflichtende Setzung der KI-Rolle und WORAN als Evidenz der Eigenleistung.\nKonstanten: Kriterientransparenz vorab, Quellen-/KI-Transparenz im Prozess, gesicherte Eigenleistung mit passender Evidenz.\nPlanungsregel: Eine Setzung (WOMIT), ein Zug im Kern, ein Zug in WORAN sowie ein Kopplungs-Check (je offener KI, desto verbindlicher die Evidenz; K 01 ohne beaufsichtigtes Setting ist nur eine Bitte).\n\nBausteine:\n{overview}\n\nBisherige Aufgabe im Wortlaut:\n{originalTask}\n\nKernleistung (was Lernende selbst können müssen): {corePerformance}\nVorgegebene Setzung (WOMIT): {settingMove}\nGewählter Zug im Kern: {coreMoveCode}\nGewählter Zug in WORAN: {evidenceMoveCode}\nFormatkatalog zur Einordnung (nenne 1–3 passende Formate aus dieser Liste): {catalogNames}\n\n{contextBlock}\n\nGliedere deine Antwort in:\n1. Stresstest (KI-Anfälligkeit hoch/mittel/gering + wie ein Sprachmodell die bisherige Aufgabe lösen würde)\n2. Kernleistung in einem Satz\n3. Aufgaben-Remix (Setzung, Zug im Kern, Zug in WORAN + Kopplungs-Check)\n4. Neu formulierte Aufgabenstellung für die Lerngruppe (inkl. der drei Konstanten)\n5. Passende Formate und Bewertungskriterien',
    newIdeasTemplate:
      'Entwickle drei unterschiedliche, praxisnahe alternative Prüfungsformate, die in diesem Kontext eine Klassenarbeit ersetzen oder als fachspezifische Leistung dienen könnten.\nMindestens eine Idee soll über klassische Formate wie Referat oder Plakat hinausgehen.\nNutze die Systematik: Zielüberlegung -> Produktdimension (Text, Foto, Audio, Video, Projekt, Präsentation) -> Ausprägung -> Aufgabenformulierung -> Bewertung nach Bewertungsbaukasten -> Evidenz der Eigenleistung.\n\nSchlage keine der bereits im Katalog enthaltenen Formate vor: {knownFormats}.\n\n{contextBlock}\n\nGib je Idee an: Titel, Produktdimension, kurze Beschreibung, konkreter Aufgabenimpuls, Bezug zum Kerncurriculum, zentrale Bewertungskriterien sowie woran die Eigenleistung sichtbar wird.',
    taskPlaceholder: '[Bitte hier deine bisherige Aufgabenstellung einfügen]',
    coreOpen: 'noch nicht benannt – schlage einen klaren Satz vor',
    roleOpen: 'frei',
    coreAuto: 'wähle selbst den passendsten Zug aus WOZU, WAS oder WIE',
    evidenceAuto: 'wähle selbst den passendsten Evidenzzug',
  },
  fbg: {
    headerName: 'Name',
    headerCourse: 'Fach / Jahrgang',
    headerCourseValue: '{subject} ({schoolForm}, Jg. {grade})',
    headerFormat: 'Prüfungsformat',
    headerTopic: 'Thema',
    customCategoryExtra: 'Ergänzende Produktkriterien: {title}',
    customCategoryProduct: 'Produktebene: {title}',
    customCategoryKc: 'Kerncurriculum {subject}',
  },
  legal: {
    generalNote:
      'Alternative Formate lassen sich als fachspezifische Leistung (Mitarbeitsnote) oder – im Rahmen des jeweiligen Erlasses – als Ersatz schriftlicher Lernkontrollen nutzen. Maßgeblich sind der geltende Erlass, das Kerncurriculum und die Beschlüsse von Gesamtkonferenz (§ 34 Abs. 2 Nr. 5 NSchG) und Fachkonferenz (§ 35 Abs. 1 NSchG).',
    allgemein: {
      badge: '{subject}: Rahmen nach dem Recht deines Bundeslandes',
      summary:
        'Diese Einstellung ist überregional: Prüfe die Ausbildungs- und Prüfungsordnung bzw. den geltenden Erlass deines Bundeslandes. Die NDS-Angaben in dieser App dienen als referenziertes Beispiel.',
      details:
        'Wähle bei Bedarf eine niedersächsische Schulform, um die hier hinterlegten Erlasshinweise (RdErl. des MK) direkt zu sehen. Kläre Ersatzregeln, Hilfsmittel- und KI-Vorgaben immer gegen die für deine Schule geltende Fassung.',
    },
    hsrs: {
      summary:
        'Grundsatzerlasse für Haupt-, Real- und Oberschule (RdErl. d. MK v. 18.08.2026, SVBl. S. 487/498/509, in Kraft seit 01.08.2026, Nr. 6.6): Verbindliche schriftliche Leistungsnachweise können auf Beschluss der Fachkonferenz durch alternative Leistungsnachweise ersetzt werden – entweder schriftlich/fachpraktisch dokumentiert und mündlich präsentiert oder als Leistungsnachweis mit explizit zugelassenen Hilfsmitteln (z. B. Internetrecherche oder KI-Tools).',
      details:
        'Entscheidung durch Beschluss der Fachkonferenz (Nr. 6.6); sie regelt auch zugelassene Hilfsmittel und KI-Tools. Hinweis: In den „übrigen Fächern“ (außer Musik, Kunst, Informatik und WPK) ist bei nur einstündigem oder halbjährigem Unterricht kein Ersatz möglich. Die neue Gesamtzahl schriftlicher Nachweise (Nr. 6.5) gilt ab 01.08.2027.',
      detailsForeignLanguage:
        ' Zusätzlich ersetzt eine Sprechprüfung einen schriftlichen Leistungsnachweis je Doppelschuljahrgang (auf Fachkonferenzbeschluss je Schuljahrgang).',
      detailsGerman:
        ' Ab 01.08.2027 ersetzt auch im Fach Deutsch eine Sprechprüfung einen schriftlichen Leistungsnachweis je Doppelschuljahrgang (optional je Schuljahrgang).',
      badgeSport: 'Sport: keine schriftlichen Leistungsnachweise (Nr. 6.5)',
      badgeCreative:
        '{subject}: alle schriftlichen Leistungsnachweise ersetzbar',
      badgeCoreHalf:
        '{subject}: bis zur Hälfte ersetzbar (im WPK außer 2. FS: alle)',
      badgeOtherHalf: '{subject}: bis zur Hälfte ersetzbar (im WPK: alle)',
    },
    gym: {
      summary:
        'RdErl. „Die Arbeit in den Schuljahrgängen 5 bis 10 des Gymnasiums“ v. 01.08.2025 (SVBl. S. 492, Nr. 6.4, 6.6, 6.7): Auf Beschluss der Fachkonferenz (im Rahmen der Beschlüsse der Gesamtkonferenz) kann bis zur Hälfte der schriftlichen Lernkontrollen durch eine dokumentierte und mündlich präsentierte Lernkontrolle ersetzt werden.',
      details:
        'Wichtig für das Gymnasium (Nr. 6.6): Eine ersetzende Lernkontrolle muss zwingend schriftlich oder fachpraktisch dokumentiert UND mündlich präsentiert werden (eine Klausel für rein schriftliche KI-/Open-Book-Ersatzarbeiten ohne Präsentation enthält der Gymnasialerlass nicht). Bei nur einstündig oder halbjährig unterrichteten übrigen Fächern ist kein Ersatz möglich (Nr. 6.7).',
      detailsForeignLanguage:
        ' In den modernen Fremdsprachen ersetzt zudem eine Sprechprüfung eine schriftliche Lernkontrolle je Doppelschuljahrgang (Nr. 6.7).',
      badgeSport: 'Sport: keine schriftlichen Lernkontrollen (Nr. 6.4)',
      badgeDefault:
        '{subject}: bis zur Hälfte der schriftlichen Lernkontrollen ersetzbar',
    },
    igs: {
      summary:
        'RdErl. „Die Arbeit in den Schuljahrgängen 5 bis 10 der Integrierten Gesamtschule (IGS)“ v. 01.08.2026 (SVBl. S. 369, Nr. 7.4, 7.5): Auf Beschluss der Fachkonferenz können verbindliche schriftliche Leistungsnachweise durch dokumentierte und mündlich präsentierte Alternativen ersetzt werden.',
      details:
        'Nach Nr. 7.5 IGS-Erlass ist der alternative Leistungsnachweis schriftlich oder fachpraktisch zu dokumentieren UND mündlich zu präsentieren. Bei nur einstündig oder halbjährig unterrichteten übrigen Fächern (außer Musik, Kunst, Informatik, 2-std. WPK) ist kein Ersatz möglich.',
      detailsForeignLanguage:
        ' In den modernen Fremdsprachen ersetzt darüber hinaus eine Sprechprüfung einen schriftlichen Leistungsnachweis je Doppelschuljahrgang.',
      badgeSport: 'Sport: keine schriftlichen Leistungsnachweise (Nr. 7.4)',
      badgeCreative:
        '{subject}: alle schriftlichen Leistungsnachweise ersetzbar',
      badgeDefault: '{subject}: bis zur Hälfte ersetzbar (in 2-std. WPK: alle)',
    },
    kgs: {
      summary:
        'RdErl. „Die Arbeit in den Schuljahrgängen 5 bis 10 der Kooperativen Gesamtschule (KGS)“ v. 01.06.2023 (SVBl. S. 304, 375, Nr. 7.4, 7.6; etwaige Folgeänderungen vor Ort gegenprüfen): Ersatz durch dokumentierte und mündlich präsentierte Lernkontrollen nach Wochenstundenzahl.',
      details:
        'Nach Nr. 7.6 KGS-Erlass kann auf Beschluss der Fachkonferenz bei 1- bis 2-stündigen sowie halbjährigen Fächern (sofern zwei Arbeiten verbindlich sind) eine Lernkontrolle, bei mindestens 3-stündigen Fächern bis zu zwei Lernkontrollen pro Schuljahr durch eine schriftlich/fachpraktisch dokumentierte und mündlich präsentierte Form ersetzt werden.',
      detailsArt:
        ' Im Fach Kunst können zudem zwei fachpraktische Arbeiten mit Werkstattdokumentation anstelle zweier schriftlicher Lernkontrollen treten (Nr. 7.4).',
      detailsForeignLanguage:
        ' In den modernen Fremdsprachen zählt die Sprechprüfung je Doppelschuljahrgang bereits als eine alternative Lernkontrolle (Nr. 7.6).',
      badgeNoWritten:
        '{subject}: keine schriftlichen Lernkontrollen (Nr. 7.4)',
      badgeDefault:
        '{subject}: 1 bis 2 Lernkontrollen je Schuljahr ersetzbar (Nr. 7.6)',
    },
    gsGerman: {
      badge:
        'Deutsch Grundschule: andere fachspezifische Leistungen ab Jg. 3 bewertbar',
      summary:
        'RdErl. „Die Arbeit in der Grundschule“ v. 01.07.2024 (SVBl. S. 372) & KC Deutsch Grundschule (2025): Neben Beobachtungen im Lernprozess dienen mündliche, schriftliche und andere fachspezifische Lernkontrollen der Leistungsfeststellung.',
      details:
        'Laut KC Deutsch (2025) werden in Jg. 3 und 4 vier bis sechs schriftliche Lernkontrollen geschrieben (vier davon mit „Orthografisch schreiben“). Daneben zählen andere fachspezifische Leistungen wie Buchvorstellung, Lesevortrag, Lerntagebuch, Hörbuch oder Podcast. Anzahl, Formate und Kriterien legt die Fachkonferenz fest.',
    },
    gsOther: {
      badge:
        'Grundschule: fachspezifische Lernkontrollen nach Fachkonferenz-Beschluss',
      summary:
        'RdErl. „Die Arbeit in der Grundschule“ v. 01.07.2024 (SVBl. S. 372): In Jg. 1 und 2 steht die unmittelbare Beobachtung im Mittelpunkt; in Jg. 3 und 4 ergänzen mündliche, schriftliche und andere fachspezifische Lernkontrollen die Leistungsbewertung.',
      details:
        'Die Fachkonferenz trifft Absprachen über Formen, Umfang und Bewertung der Lernkontrollen auf Grundlage der Kerncurricula.',
    },
    go: {
      badge:
        'Gymnasiale Oberstufe: Klausuren nach VO-GO / EB-VO-GO & Mitarbeitsleistungen',
      summary:
        'In der Einführungs- und Qualifikationsphase sind Klausuren durch VO-GO und EB-VO-GO verbindlich geregelt. Alternative Prüfungsformate eignen sich vor allem als sonstige Mitarbeit im Unterricht, für das Seminarfach (Facharbeit/Präsentation) sowie zur Vorbereitung auf Präsentationsprüfung und Besondere Lernleistung (BLL).',
      details:
        'Prüfe für eventuelle Klausurersatzformate (z. B. Sprechprüfungen in modernen Fremdsprachen oder aktuelle Weiterentwicklungen der Oberstufenverordnung) stets die geltende Fassung der VO-GO / EB-VO-GO.',
    },
    fl: {
      badge:
        'Förderschwerpunkt Lernen: handlungsorientierte Lernkontrollen nach FK-Beschluss',
      summary:
        'Der Unterricht im Förderschwerpunkt Lernen orientiert sich an den Kerncurricula der Grundschule und der Hauptschule unter Berücksichtigung der individuellen Lernvoraussetzungen und Förderpläne.',
      details:
        'Die Fachkonferenz stimmt Formen und Kriterien der Lernkontrollen ab; fachpraktische, mündliche und multimediale Formate sind besonders anschlussfähig. Hinweis: Bei zielgleicher sonderpädagogischer Unterstützung gelten die Erlasse des jeweiligen Bildungsgangs; berufsbildende Schulen (BBS, § 35a NSchG) sind in dieser Übersicht nicht abgebildet.',
    },
  },
};
