import type { TextsOverlay } from '../overlayTypes';

/**
 * Niederlaendische Domänen-Textbausteine (#31/#37, M5).
 * Vollständiges Overlay der deutschen Kanon-Instanz; Fachterminologie
 * gemaess docs/terminology-nl.md (eigen bijdrage van de leerling,
 * koppelingscheck, beoordelingsbouwpakket, AI-instelling (WAARMEE?),
 * opdrachtremix 5×4-zetten). Alle Platzhalter sind identisch erhalten.
 */
export const textsOverlay: TextsOverlay = {
  codec: {
    importTooLarge:
      'Import afgebroken: het bestand is groter dan 2 MB. Kies een geldig PruefungsideenCreator-projectbestand.',
    invalidJson:
      'Import mislukt: het bestand bevat geen geldige JSON. Je huidige concept blijft ongewijzigd.',
    expectedObject: 'Projectbestand ongeldig: er werd een JSON-object verwacht.',
    unknownFormat:
      'Import afgebroken: onbekend bestandsformaat. Open een bestand uit PruefungsideenCreator (.pruefungsideen).',
    schemaMissing: 'Projectbestand ongeldig: schemaversie ontbreekt.',
    schemaTooNew:
      'Import afgebroken: het bestand gebruikt een nieuwere schemaversie ({version}) die deze app-versie nog niet ondersteunt.',
    schemaUnknown: 'Projectbestand ongeldig: onbekende schemaversie.',
    filtersMissing: 'Projectbestand ongeldig: het onderdeel ‘filters’ ontbreekt.',
    invalidEnum: 'Projectbestand ongeldig: ongeldige waarde voor ‘{label}’.',
    gradeRange: 'Projectbestand ongeldig: de jaargang moet tussen 1 en 13 liggen.',
    fieldMissing:
      'Projectbestand ongeldig: veld ‘{label}’ ontbreekt of is geen tekst.',
    fieldTooLong:
      'Projectbestand ongeldig: veld ‘{label}’ overschrijdt de limiet van {limit} tekens.',
    competenciesInvalid: 'Projectbestand ongeldig: de competentiegebieden zijn foutief.',
    k4Invalid: 'Projectbestand ongeldig: de 4C-selectie is foutief.',
    agileInvalid: 'Projectbestand ongeldig: de agile methoden zijn foutief.',
    slidersInvalid: 'Projectbestand ongeldig: de schuifregelaarwaarden zijn foutief.',
    bookmarksTooMany:
      'Projectbestand ongeldig: de favorietenlijst overschrijdt {limit} items.',
    bookmarkNotObject: 'Projectbestand ongeldig: favorietenitem is geen object.',
    bookmarkDuplicateId: 'Projectbestand ongeldig: meerdere favorietenitems hebben dezelfde ID.',
    labelSchoolForm: 'Schooltype',
    labelSubject: 'Vak',
    labelGrade: 'Jaargang',
    labelTopic: 'Thema',
    labelTime: 'Tijdsbestek',
    labelSocial: 'Sociale vorm',
    labelTech: 'Techniek',
    labelAiRole: 'AI-rol',
    labelCategory: 'Categoriefilters',
    labelAddress: 'Aanspreekvorm',
    labelRemixTask: 'Opdrachtremix',
    labelCorePerformance: 'Kernprestatie',
    labelCoreMove: 'Kernzet',
    labelEvidenceMove: 'Evidentiezet',
    labelBookmarkId: 'Favorieten-ID',
    labelBookmarkKind: 'Favorieten-type',
    labelBookmarkTitle: 'Favorieten-titel',
    labelBookmarkContext: 'Favorieten-context',
    labelBookmarkText: 'Favorieten-tekst',
  },
  score: {
    fitHigh: 'Past volgens de catalogus zeer goed bij {subject}',
    fitMedium: 'Goed overdraagbaar op {subject}',
    fitLow: 'Voor {subject} eerder ongebruikelijk (vakoverstijgend toetsen)',
    fitNone: 'Nauwelijks directe relatie met {subject}',
    minGrade: 'Aanbevolen vanaf ongeveer jaargang {grade}',
    timeProject: 'Vereist een langere projectfase',
    timeHours: 'Vereist meer dan 1–2 lessen',
    techLaptop: 'Vereist laptops of pc’s',
    techTablet: 'Vereist tablets of smartphones',
    aiActive: 'Vereist actief AI-gebruik (sparringpartner of onderzoeksobject)',
    aiSupport: 'Werkt met AI-ondersteuning',
    roleFit: 'Past bij de instelling ‘{role}’',
    couplingSharpen: 'Eigen bijdrage aanscherpen bij deze AI-instelling',
    socialGroup: 'Primair als groepsvorm opgezet',
    socialSingle: 'Primair als individuele vorm opgezet',
    k4Promotes: 'Stimuleert {labels}',
    competenciesCover: 'Dekt af: {labels}',
    competenciesEdge: 'De gekozen KC-competentiegebieden worden slechts zijdelings geraakt',
    slidersFit: 'Past bij jouw schuifregelaars: {labels}',
    sliderLabels: [
      'Tijdstructuur',
      'Werkomgeving',
      'Hulpmiddelen',
      'Productformaten',
      'Werkwijze',
      'Sturing',
      'Zelforganisatie',
      'Mede-ontwerp',
      'Methoden',
      'Leerpaden',
      'Feedbacksystemen',
    ],
  },
  coupling: {
    warnAiMandatory:
      'Dit formaat werkt gericht met AI – stel links minimaal ‘AI als tutor’ of ‘AI als sparringpartner’ in of kies een vorm zonder AI.',
    okSupervised:
      'De instelling ‘Zonder AI’ is draagkrachtig: de kernprestatie ontstaat onder toezicht in aanwezigheid of met realtime-evidentie. Beargumenteer de beperking tegenover de leergroep.',
    hintNoPresence:
      'Bij huiswerk- of projectfasen blijft ‘Zonder AI’ zonder aanwezigheidskern moeilijk controleerbaar: leg centrale ontwerpstappen in de les of voeg een kort vakgesprek toe.',
    warnNoPresence:
      '‘Zonder AI’ is bij onbegeleide bewerking buiten de les slechts een verzoek: verplaats de kern naar de les of waarborg realtime-evidentie (E 01).',
    okBoth: 'De AI-openstelling is met realtime- en procesevidentie zeer goed afgedekt.',
    okSingle: 'De AI-openstelling is gedekt door {evidence}.',
    hintContext:
      'De eigen bijdrage hangt sterk samen met eigen gegevens of praktisch handelen – voeg bij een open AI-rol tussentijdse standen of een kort evaluatiegesprek toe.',
    warnOpen:
      'Bij een open AI-rol is het eindproduct alleen niet voldoende: voeg verplicht een kort colloquium (E 01) of gedocumenteerde ontwerpfases (E 02) toe.',
    decreeOral:
      ' Beschikkingsnotitie voor dit schooltype: voor het vervangen van een schriftelijke toets is daarnaast een mondelinge presentatie of een vakgesprek nodig.',
    evidenceOnlyProduct: 'alleen E 00 {label}',
  },
  toolkit: {
    constantsHeading: 'Constanten (opdrachtremix 5×4)',
    generalHeading: 'Algemeen',
    generalItems: [
      'Tijdige inlevering',
      'Naleving van afgesproken regels, formaten en bestandsnamen',
      'Volledigheid van de gevraagde stukken',
      'Navolgbare bronvermelding',
    ],
    productHeading: 'Productniveau',
    subjectHeading: 'Vakinhoudelijk niveau',
    subjectItems: [
      'Diepgang en omvang van de vakinhoudelijke verwerking',
      'Zelfstandige transfer en gebruik van passende vakbegrippen',
      'Verband met het kerncurriculum: {labels}',
    ],
    languageHeading: 'Taalgebruik',
    languageItems: [
      'Taalcorrectheid en begrijpelijkheid',
      'Uitdrukkingswijze passend bij doelpubliek en situatie',
      'Logische, samenhangende opbouw van de gedachten (coherentie)',
    ],
    presentationHeading: 'Presentatie / uitvoering / reflectie',
    presentationOral:
      'Presentatie: vrij sprekend, oogcontact en zelfverzekerd reageren op vragen',
    presentationVisual:
      'Uitvoering: overzichtelijke vormgeving passend bij de vakinhoud',
    reflection:
      'Reflectie: eerlijke analyse van hindernissen en beargumenteerde oplossingswegen',
    processHeading: 'Procesdocumentatie',
    processItems: ['Navolgbare planningsstukken en tussentijdse standen'],
    processAiItems: [
      'AI-gebruik: gebruikte tools en belangrijke prompts transparant benoemd',
      'AI-reflectie: overgenomen en verworpen AI-suggesties kritisch beargumenteerd',
    ],
    peerHeading: 'Optioneel: peerfeedback & teamproces',
    peerItems: [
      'Betrouwbare inzet en eerlijke taakverdeling in het team',
      'Constructieve, criteriagestuurde terugkoppeling aan medeleerlingen',
    ],
  },
  summary: {
    frame: 'Kader',
    settings: 'Instellingen',
    socialFormLabel: 'Sociale vorm',
    techLabel: 'Techniek',
    aiSettingLabel: 'AI-instelling',
    taskLabel: 'Opdrachtimpuls ({address}):',
    variantsLabel: 'Uitvoering & varianten: {variants}',
    slidersLabel: 'Schuifregelaaraccenten: {notes}',
    agileLabel: 'Agile werkwijze',
    flowLabel: 'Verloop (hoe werkt het?):',
    exampleLabel: 'Praktijkvoorbeeld: {example}',
    subjectUseLabel: 'Inzet in {subject}: {hint}',
    toolsLabel: 'Tooltypes: {tools}',
    hintLabel: 'Hint: {warning}',
    couplingLabel: 'Eigen bijdrage & koppelingscheck: {evidence} – {message}',
    toolkitLabel: 'Beoordelingsbouwpakket:',
    legalLabel:
      'Juridisch kader ({schoolForm}): {description} ({badge})',
    addressInformal: 'je/jullie-aanspreekvorm',
    addressFormal: 'u-aanspreekvorm',
    sliderPosition: '{title}: eerder ‘{pole}’ ({n}/4)',
  },
  context: {
    gradeShort: 'jg. {n}',
    topicSuffix: ' – {topic}',
    taskTopicInformal: 'het huidige lesthema',
    taskTopicFormal: 'het huidige lesthema',
  },
  remix: {
    susceptibilityHigh: 'hoog',
    susceptibilityMedium: 'gemiddeld',
    susceptibilityLow: 'laag',
    stressReasonHigh:
      'De huidige opdracht richt zich vooral op een af eindproduct zonder lokale contextbinding, gedocumenteerde tussentijdse standen of mondelinge verdediging – actuele taalmodellen lossen zulke opdrachten meestal volledig op zonder zichtbare eigen bijdrage.',
    stressReasonMedium:
      'Enkele proces- of presentatiekenmerken zijn herkenbaar, maar de koppeling tussen toegestane AI-rol en controleerbare eigen bijdrage moet verbindend worden afgedekt.',
    stressReasonLow:
      'De opdracht bevat al proces- en realtime-onderdelen. De remix scherpt vooral de expliciete AI-instelling en de criteriatransparantie aan.',
    stressKeywordsOral: [
      'gesprek',
      'mondeling',
      'present',
      'debat',
      'voordracht',
      'experiment',
      'les',
      'toezicht',
      'tableau',
    ],
    stressKeywordsProcess: [
      'ontwerp',
      'herzien',
      'tussenstand',
      'protocol',
      'meetwaarde',
      'schoolplein',
      'enquête',
      'eigen gegevens',
    ],
    defaultCorePerformance:
      'Zelfstandig vakinhoudelijk onderbouwd oordelen over {subject}, beslissingen nemen en de eigen oplossingsweg verdedigen.',
    couplingNoteForbidden:
      'Let op bij K 01 (‘Zonder AI’): zonder begeleide aanwezigheidssetting (S 01) of realtime-evidentie (E 01) blijft het AI-verbod buiten het klaslokaal niet controleerbaar.',
    couplingNoteOral:
      'Notitie voor {schoolForm}: voor het vervangen van een schriftelijke toets vereist de beschikking daarnaast een mondelinge presentatie (voeg E 01 realtime-evidentie / kort colloquium toe).',
    couplingNoteOk:
      'De instelling ({settingCode} {settingName}) en de evidentiezet ({evidenceCode} {evidenceName}) grijpen draagkrachtig in elkaar.',
    taskInformal:
      'Startopdracht: {originalTask}\n\nHerziene opdracht ({coreMoveCode} · {settingCode} · {evidenceMoveCode}):\n1. Doel & criteria: Vóór je begint ken je het beoordelingsraster voor de kernprestatie (‘{corePerformance}’).\n2. Uitvoering & AI-regel ({settingName}): {settingDescription} Werk volgens de focus ‘{coreMoveName}’ ({coreMoveDescription}).\n3. Tussentijdse feedback & herziening: Vraag feedback op je tussentijdse stand en houd bij wat je daarna hebt verbeterd.\n4. Aantonen van je eigen bijdrage ({evidenceMoveName}): {evidenceMoveDescription} Sluit af met een korte reflectie op je werkwijze.',
    taskFormal:
      'Startopdracht: {originalTask}\n\nHerziene opdracht ({coreMoveCode} · {settingCode} · {evidenceMoveCode}):\n1. Doel & criteria: Vóór de start ontvangt u het beoordelingsraster voor de kernprestatie (‘{corePerformance}’).\n2. Uitvoering & AI-regel ({settingName}): {settingDescription} Vormgeef uw werktraject volgens de focus ‘{coreMoveName}’ ({coreMoveDescription}).\n3. Tussentijdse feedback & herziening: Vraag een criteriagestuurde terugkoppeling op uw tussentijdse stand en documenteer uw herziening.\n4. Aantonen van de eigen bijdrage ({evidenceMoveName}): {evidenceMoveDescription} Sluit af met een korte reflectie op uw werkwijze.',
    titlePrefix: 'Opdrachtremix: {task}',
    summaryStress: '1. Stresstest (AI-gevoeligheid: {value}): {reason}',
    summaryCore: '2. Kernprestatie: {core}',
    summaryMovesHeading: '3. Gekozen zetten (opdrachtremix 5×4):',
    summarySettingMove:
      '- AI-instelling (WAARMEE): {code} {name} – {description}',
    summaryCoreMoveHeading: '- Zet in de kern: {code} {name} – {description}',
    summaryEvidenceMoveHeading:
      '- Zet in WAARDOOR: {code} {name} – {description}',
    summaryCouplingMove: '- Koppelingscheck: {result} – {note}',
    couplingPassedLabel: 'Geslaagd',
    couplingSharpenLabel: 'Aanscherping aanbevolen',
    summaryRebuiltHeading:
      '4. Herziene opdracht (incl. de 3 constanten):',
    summaryFormats: 'Passende formaten uit de werkplaats: {formats}',
  },
  export: {
    sectionFrame: 'Kadervoorwaarden',
    sectionDecree: 'Beschikkingsnotitie',
    sectionFormats: 'Formaten en favorieten',
    formatsEmpty: 'Er zijn nog geen formaten bewaard of aanbevolen.',
    sectionTasks: 'Opdrachtimpulsen (je-vorm en u-vorm)',
    tasksEmpty: 'Bewaar een formaat om opdrachtimpulsen te exporteren.',
    sectionAssessment: 'Beoordelingsbouwpakket',
    constantsLine: 'Constanten van de opdrachtremix 5×4: {constants}',
    sectionBookmarks: 'Overige favorieten',
    bookmarksEmpty: 'De favorietenlijst bevat geen remix- of AI-concepten.',
    sectionPdca: 'Verankeren op school (PDCA)',
    labelSchoolForm: 'Schooltype',
    labelGrade: 'Jaargang',
    labelSubject: 'Vak',
    labelTopic: 'Thema',
    topicOpen: 'open',
    labelTime: 'Tijdsbestek',
    labelSocial: 'Sociale vorm',
    labelTech: 'Techniek',
    labelAi: 'AI-instelling',
    labelAddress: 'Aanspreekvorm',
    labelSliders: 'Schuifregelaars',
    labelAgile: 'Agile methoden',
    contextUpdated: 'Context bijgewerkt op {date}',
    addressInformal: 'je-vorm',
    addressFormal: 'u-vorm',
    labelContext: 'Kader',
    labelDate: 'Datum',
    labelDecree: 'Beschikkingsnotitie',
    titleFallback: 'Examenideeën {subject}',
  },
  prompt: {
    topicOpen:
      'nog open – kies een typerend thema voor deze jaargang volgens het kerncurriculum en benoem het uitdrukkelijk',
    contextBlock:
      'Context ({region}):\n- Schooltype: {schoolForm}\n- Jaargang: {grade}\n- Vak: {subject}\n- Thema: {topic}\n- Te toetsen KC-competentiegebieden: {competencies}\n- Toekomstcompetenties (4C): {k4}\n- Randvoorwaarden: {conditions}\n- Rol van AI (instelling volgens opdrachtremix 5×4): {aiRole}\n- Juridisch kader (kort): {legalSummary} {legalDetails}\n- Uitvoering volgens het schuifregelaarmodel: {sliders}\n- Agile werkwijze: {agile}\n\nRegels:\n- {rules}\n- {addressRule}\n- Noem tools uitsluitend als tooltypes (bijv. ‘audiobewerkingsprogramma’), geen commerciële merknamen.\n- Verzin geen beschikkingsnummers of webadressen.\n- Voer geen persoonsgegevens van leerlingen in (let op privacy).',
    rules:
      'Antwoord in het Nederlands, concreet, collegiaal en direct bruikbaar in de les.',
    addressRuleInformal:
      'Formuleer de opdracht direct aan de leerlingen in de je-vorm.',
    addressRuleFormal:
      'Formuleer de opdracht direct aan de leerlingen in de u-vorm.',
    regionNational: 'Nedersaksen',
    regionOpen: 'bovenregionaal – deelstaat open',
    regionScopeNational: 'in Nedersaksen',
    regionScopeOpen:
      'in de betreffende regio van jouw deelstaat (NDS alleen als referentie)',
    competenciesOpen:
      'niet voorgeschreven – kies er passende uit: {labels}',
    k4Open: 'geen voorschrift',
    slidersBalancedFallback: 'gebalanceerd',
    agileOpen: 'geen voorschrift',
    formatElaborationTemplate:
      'Je bent een ervaren vakdidacticus voor toekomstgerichte examenvormen {roleScope}.\nWerk het examenvormaat ‘{formatTitle}’ uit als alternatief prestatiebewijs – onderverdeeld in:\n1. Wat is het? (2–3 zinnen)\n2. Hoe werkt het? (concreet lesverloop met fasen en tijdsbeslag)\n3. Opdracht voor de leergroep (80–150 woorden, leeftijdsgericht, met duidelijke product- en procesopdracht)\n4. Differentiatie & ondersteuning\n5. Waar wordt de eigen bijdrage zichtbaar? (passend bij de AI-instelling)\n6. Beoordelen met het beoordelingsbouwpakket (algemeen, productniveau, vakinhoudelijk niveau, evt. taalgebruik, presentatie/uitvoering/reflectie, procesdocumentatie, optioneel peerfeedback)\n7. Korte notitie bij het juridisch kader\n\nBasisgegevens van het formaat:\n- Beschrijving: {description}\n- Verloopkader: {steps}\n- Praktijkvoorbeeld: {example}\n- Productspecifieke criteria: {criteria}\n- Evidentie & koppelingscheck: {couplingEvidence} ({couplingMessage})\n\n{contextBlock}',
    remixTemplate:
      'Werk volgens het model ‘Opdrachtremix 5×4’ (Hauke Pölert, v2.2, CC BY-SA 4.0, naar Manuel Flick).\nNiveau 1 (didactische kern): WAARTOE, WAT, HOE.\nNiveau 2 (AI-laag): WAARMEE als verplichte instelling van de AI-rol en WAARDOOR als evidentie van de eigen bijdrage.\nConstanten: criteriatransparantie vooraf, bron-/AI-transparantie in het proces, gewaarborgde eigen bijdrage met passende evidentie.\nPlanregel: één instelling (WAARMEE), één zet in de kern, één zet in WAARDOOR plus een koppelingscheck (hoe opener de AI, hoe verbindender de evidentie; K 01 zonder begeleide setting is slechts een verzoek).\n\nBouwstenen:\n{overview}\n\nBestaande opdracht, letterlijk:\n{originalTask}\n\nKernprestatie (wat leerlingen zelf moeten kunnen): {corePerformance}\nVoorgeschreven instelling (WAARMEE): {settingMove}\nGekozen zet in de kern: {coreMoveCode}\nGekozen zet in WAARDOOR: {evidenceMoveCode}\nFormaatcatalogus voor de indeling (noem 1–3 passende formaten uit deze lijst): {catalogNames}\n\n{contextBlock}\n\nBouw je antwoord op in:\n1. Stresstest (AI-gevoeligheid hoog/gemiddeld/laag + hoe een taalmodel de bestaande opdracht zou oplossen)\n2. Kernprestatie in één zin\n3. Opdrachtremix (instelling, zet in de kern, zet in WAARDOOR + koppelingscheck)\n4. Herziene opdracht voor de leergroep (incl. de drie constanten)\n5. Passende formaten en beoordelingscriteria',
    newIdeasTemplate:
      'Ontwikkel drie verschillende, praktijkgerichte alternatieve examenvormen die in deze context een schriftelijke toets kunnen vervangen of als vakspecifieke prestatie kunnen dienen.\nMinstens één idee moet verder gaan dan klassieke vormen zoals een referaat of een poster.\nGebruik de systematiek: doeldenken -> productdimensie (tekst, foto, audio, video, project, presentatie) -> uitvoering -> opdrachtformulering -> beoordelen met het beoordelingsbouwpakket -> evidentie van de eigen bijdrage.\n\nStel geen van de formaten voor die al in de catalogus staan: {knownFormats}.\n\n{contextBlock}\n\nGeef per idee: titel, productdimensie, korte beschrijving, concrete opdrachtimpuls, relatie met het kerncurriculum, centrale beoordelingscriteria en waarin de eigen bijdrage zichtbaar wordt.',
    taskPlaceholder: '[Plaats hier je bestaande opdracht]',
    coreOpen: 'nog niet benoemd – stel een heldere zin voor',
    roleOpen: 'vrij',
    coreAuto: 'kies zelf de meest passende zet uit WAARTOE, WAT of HOE',
    evidenceAuto: 'kies zelf de meest passende evidentiezet',
  },
  fbg: {
    headerName: 'Naam',
    headerCourse: 'Vak / jaargang',
    headerCourseValue: '{subject} ({schoolForm}, jg. {grade})',
    headerFormat: 'Examenvormaat',
    headerTopic: 'Thema',
    customCategoryExtra: 'Aanvullende productcriteria: {title}',
    customCategoryProduct: 'Productniveau: {title}',
    customCategoryKc: 'Kerncurriculum {subject}',
  },
  legal: {
    generalNote:
      'Alternatieve vormen kunnen worden gebruikt als vakspecifieke prestatie (inzetcijfer) of – in het kader van de geldende beschikking – als vervanging van schriftelijke toetsen. Bepalend zijn de geldende beschikking, het kerncurriculum en de besluiten van de schoolconferentie (§ 34 lid 2 nr. 5 NSchG) en de vakvergadering (§ 35 lid 1 NSchG).',
    allgemein: {
      badge: '{subject}: kader volgens het recht van jouw deelstaat',
      summary:
        'Deze instelling is bovenregionaal: controleer de opleidings- en examenregeling respectievelijk de geldende beschikking van jouw deelstaat. De NDS-gegevens in deze app dienen als geciteerd voorbeeld.',
      details:
        'Kies indien nodig een Nedersaksisch schooltype om de hier opgenomen beschikkingshints (RdErl. des MK) direct te zien. Toets vervangingsregels en hulpmiddelen- en AI-vereisten altijd af aan de versie die voor jouw school geldt.',
    },
    hsrs: {
      summary:
        'Grondslagbeschikkingen voor Hauptschule, Realschule en Oberschule (RdErl. d. MK v. 18.08.2026, SVBl. S. 487/498/509, in werking sinds 01.08.2026, Nr. 6.6): verplichte schriftelijke prestatiebewijzen kunnen bij besluit van de vakvergadering worden vervangen door alternatieve prestatiebewijzen – ofwel schriftelijk/vakpraktisch gedocumenteerd en mondeling gepresenteerd, ofwel als prestatiebewijs met expliciet toegestane hulpmiddelen (bijv. internetonderzoek of AI-tools).',
      details:
        'Besluit van de vakvergadering (Nr. 6.6); deze regelt ook de toegestane hulpmiddelen en AI-tools. Hint: in de ‘overige vakken’ (buiten muziek, kunst, informatica en WPK) is bij slechts één lesuur of halfjarig onderwijs geen vervanging mogelijk. Het nieuwe totaal aantal schriftelijke bewijzen (Nr. 6.5) geldt vanaf 01.08.2027.',
      detailsForeignLanguage:
        ' Daarnaast vervangt een spreektoets een schriftelijk prestatiebewijs per dubbelschooljaar (bij besluit van de vakvergadering per schooljaar).',
      detailsGerman:
        ' Vanaf 01.08.2027 vervangt ook in het vak Duits een spreektoets een schriftelijk prestatiebewijs per dubbelschooljaar (optioneel per schooljaar).',
      badgeSport: 'Sport: geen schriftelijke prestatiebewijzen (Nr. 6.5)',
      badgeCreative:
        '{subject}: alle schriftelijke prestatiebewijzen vervangbaar',
      badgeCoreHalf:
        '{subject}: tot de helft vervangbaar (in de WPK buiten 2. FS: alle)',
      badgeOtherHalf: '{subject}: tot de helft vervangbaar (in de WPK: alle)',
    },
    gym: {
      summary:
        'RdErl. „Die Arbeit in den Schuljahrgängen 5 bis 10 des Gymnasiums“ v. 01.08.2025 (SVBl. S. 492, Nr. 6.4, 6.6, 6.7): op besluit van de vakvergadering (in het kader van de besluiten van de schoolconferentie) kan tot de helft van de schriftelijke toetsen worden vervangen door een gedocumenteerde en mondeling gepresenteerde toets.',
      details:
        'Belangrijk voor het Gymnasium (Nr. 6.6): een vervangende toets moet verplicht schriftelijk of vakpraktisch gedocumenteerd EN mondeling gepresenteerd worden (een clausule voor puur schriftelijke AI-/open-book-vervangtoetsen zonder presentatie ontbreekt in de gymnasiumbeschikking). Bij vakken met slechts één lesuur of halfjaaronderwijs is geen vervanging mogelijk (Nr. 6.7).',
      detailsForeignLanguage:
        ' In de moderne vreemde talen vervangt bovendien een spreektoets een schriftelijke toets per dubbelschooljaar (Nr. 6.7).',
      badgeSport: 'Sport: geen schriftelijke toetsen (Nr. 6.4)',
      badgeDefault:
        '{subject}: tot de helft van de schriftelijke toetsen vervangbaar',
    },
    igs: {
      summary:
        'RdErl. „Die Arbeit in den Schuljahrgängen 5 bis 10 der Integrierten Gesamtschule (IGS)“ v. 01.08.2026 (SVBl. S. 369, Nr. 7.4, 7.5): op besluit van de vakvergadering kunnen verplichte schriftelijke prestatiebewijzen worden vervangen door gedocumenteerde en mondeling gepresenteerde alternatieven.',
      details:
        'Volgens Nr. 7.5 van de IGS-beschikking moet het alternatieve prestatiebewijs schriftelijk of vakpraktisch gedocumenteerd EN mondeling gepresenteerd worden. Bij vakken met slechts één lesuur of halfjaaronderwijs (buiten muziek, kunst, informatica, 2-urige WPK) is geen vervanging mogelijk.',
      detailsForeignLanguage:
        ' In de moderne vreemde talen vervangt daarnaast een spreektoets een schriftelijk prestatiebewijs per dubbelschooljaar.',
      badgeSport: 'Sport: geen schriftelijke prestatiebewijzen (Nr. 7.4)',
      badgeCreative:
        '{subject}: alle schriftelijke prestatiebewijzen vervangbaar',
      badgeDefault: '{subject}: tot de helft vervangbaar (in de 2-urige WPK: alle)',
    },
    kgs: {
      summary:
        'RdErl. „Die Arbeit in den Schuljahrgängen 5 bis 10 der Kooperativen Gesamtschule (KGS)“ v. 01.06.2023 (SVBl. S. 304, 375, Nr. 7.4, 7.6; eventuele vervolgwijzigingen ter plaatse controleren): vervanging door gedocumenteerde en mondeling gepresenteerde toetsen naar het weeklesaantal.',
      details:
        'Volgens Nr. 7.6 van de KGS-beschikking kan op besluit van de vakvergadering bij vakken met 1 tot 2 lesuren en bij halfjaarvakken (mits twee toetsen verplicht zijn) één toets worden vervangen en bij vakken met minstens 3 lesuren tot twee toetsen per schooljaar, telkens door een schriftelijk/vakpraktisch gedocumenteerde en mondeling gepresenteerde vorm.',
      detailsArt:
        ' In het vak kunst kunnen daarnaast twee vakpraktische werken met werkplaatsdocumentatie in de plaats treden van twee schriftelijke toetsen (Nr. 7.4).',
      detailsForeignLanguage:
        ' In de moderne vreemde talen telt de spreektoets per dubbelschooljaar al als één alternatieve toets (Nr. 7.6).',
      badgeNoWritten: '{subject}: geen schriftelijke toetsen (Nr. 7.4)',
      badgeDefault:
        '{subject}: 1 tot 2 toetsen per schooljaar vervangbaar (Nr. 7.6)',
    },
    gsGerman: {
      badge:
        'Duits in de basisschool: andere vakspecifieke prestaties vanaf jg. 3 beoordeelbaar',
      summary:
        'RdErl. „Die Arbeit in der Grundschule“ v. 01.07.2024 (SVBl. S. 372) & KC Duits basisschool (2025): naast observaties in het leerproces dienen mondelinge, schriftelijke en andere vakspecifieke toetsen voor de prestatievaststelling.',
      details:
        'Volgens KC Duits (2025) worden in jg. 3 en 4 vier tot zes schriftelijke toetsen gemaakt (vier daarvan bij ‘orthografisch schrijven’). Daarnaast tellen andere vakspecifieke prestaties zoals boekpresentatie, leesvoordracht, leerdagboek, luisterboek of podcast. Aantal, formaten en criteria stelt de vakvergadering vast.',
    },
    gsOther: {
      badge:
        'Basisschool: vakspecifieke toetsen bij besluit van de vakvergadering',
      summary:
        'RdErl. „Die Arbeit in der Grundschule“ v. 01.07.2024 (SVBl. S. 372): in jg. 1 en 2 staat de directe observatie centraal; in jg. 3 en 4 vullen mondelinge, schriftelijke en andere vakspecifieke toetsen de prestatiebeoordeling aan.',
      details:
        'De vakvergadering maakt afspraken over vormen, omvang en beoordeling van de toetsen op basis van de kerncurricula.',
    },
    go: {
      badge:
        'Gymnasiale Oberstufe: proefwerken volgens VO-GO / EB-VO-GO & inzetprestaties',
      summary:
        'In de introductie- en kwalificatiefase zijn proefwerken verbindend geregeld via VO-GO en EB-VO-GO. Alternatieve examenvormen zijn vooral geschikt als overige inzet in de les, voor het seminarfach (vakwerk/presentatie) en als voorbereiding op het presentatie-examen en de bijzondere leerprestatie (BLL).',
      details:
        'Controleer voor eventuele proefwerkvervangende vormen (bijv. spreektoetsen in moderne vreemde talen of actuele verdere ontwikkelingen van de Oberstufenverordnung) altijd de geldende versie van VO-GO / EB-VO-GO.',
    },
    fl: {
      badge:
        'Förderschwerpunkt Lernen: handelingsgerichte toetsen bij besluit van de vakvergadering',
      summary:
        'Het onderwijs in het Förderschwerpunkt Lernen sluit aan bij de kerncurricula van de basisschool en de Hauptschule, met inachtneming van de individuele leeruitgangssituaties en ondersteuningsplannen.',
      details:
        'De vakvergadering stemt vormen en criteria van de toetsen af; vakpraktische, mondelinge en multimediale vormen sluiten bijzonder goed aan. Hint: bij ondersteuning met gelijk leerdoel (zielgleich) gelden de beschikkingen van de betreffende opleidingsweg; beroepsopleidende scholen (BBS, § 35a NSchG) zijn in dit overzicht niet opgenomen.',
    },
  },
};
