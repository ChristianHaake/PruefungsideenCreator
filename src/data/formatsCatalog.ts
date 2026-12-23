import type { ContextTexts } from './catalogTexts';
import { DE_TEXTS } from './catalogTexts.de';
import type {
  CompetencyTagId,
  SubjectGroupId,
  SubjectId,
} from './curriculaNds';
import type {
  AiRoleId,
  EvidenceCode,
  FormatCategoryId,
  K4Id,
  LegalCategoryId,
} from './remixAndGlossary';

interface SisterAppHint {
  name: string;
  url: string;
  note: string;
}

export interface ExamFormat {
  id: string;
  fbgId: string;
  /** Validated student-facing criterion IDs from Feedbackbogen-Generator product-formats.json */
  fbgCriteriaIds: readonly string[];
  /** Custom criteria exported to FBG v5 when FBG's default list contains meta-notes or lacks items */
  fbgCustomCriteria?: readonly { id: string; label: string }[];
  title: string;
  category: FormatCategoryId;
  shortDescription: string;
  /** Fit 0..3 per subject group: spr, ma, nw, gw, we, ae, sp, it */
  subjectGroupFit: Record<SubjectGroupId, 0 | 1 | 2 | 3>;
  minGrade: number;
  /** 1 = 1–2 Stunden, 2 = bis 2 Wochen, 3 = Projekt */
  timeNeeded: 1 | 2 | 3;
  /** 0 = analog, 1 = Tablets/Smartphones, 2 = Laptops/PC */
  techNeeded: 0 | 1 | 2;
  /** 0 = ohne KI möglich, 1 = KI optional/Tutor, 2 = KI integraler Bestandteil */
  aiLevelNeeded: 0 | 1 | 2;
  /** 'E' = Einzelarbeit, 'G' = Gruppenarbeit, 'EG' = beides */
  socialForms: 'E' | 'G' | 'EG';
  k4: readonly K4Id[];
  competencyTags: readonly CompetencyTagId[];
  mediaCompetence: string;
  /** Student prompt in informal address (du / ihr), using {T} for topic */
  taskDu: string;
  /** Student prompt in formal address (Sie), using {T} for topic */
  taskSie: string;
  variants: string;
  steps: readonly string[];
  example: string;
  subjectHints: Partial<
    Record<SubjectId | SubjectGroupId | 'fs' | 'all', string>
  >;
  tools: readonly string[];
  sisterApp?: SisterAppHint;
  didacticWarning?: string;
  productCriteria: readonly string[];
  evidenceCodes: readonly EvidenceCode[];
  aiAffinity: readonly AiRoleId[];
  legalCategory: LegalCategoryId;
}

function fit(
  spr: 0 | 1 | 2 | 3,
  ma: 0 | 1 | 2 | 3,
  nw: 0 | 1 | 2 | 3,
  gw: 0 | 1 | 2 | 3,
  we: 0 | 1 | 2 | 3,
  ae: 0 | 1 | 2 | 3,
  sp: 0 | 1 | 2 | 3,
  it: 0 | 1 | 2 | 3,
): Record<SubjectGroupId, 0 | 1 | 2 | 3> {
  return { spr, ma, nw, gw, we, ae, sp, it };
}

export const EXAM_FORMATS: readonly ExamFormat[] = [
  // =========================================================================
  // 1. TEXTPRODUKTE (9)
  // =========================================================================
  {
    id: 'rede',
    fbgId: 'eine-rede-schreiben',
    fbgCriteriaIds: [
      'thematisch-klare-und-uberzeugende-rede',
      'nutzung-typischer-merkmale-einer-rede',
    ],
    fbgCustomCriteria: [
      {
        id: 'pic_rede_adressatenbezug',
        label: 'klarer Adressaten- und Situationsbezug',
      },
      {
        id: 'pic_rede_argumente',
        label: 'fachlich belastbare Argumente und Belege',
      },
      {
        id: 'pic_rede_vortrag',
        label: 'stimmiger, freier Vortrag anhand von Stichwortkarten',
      },
    ],
    title: 'Eine Rede schreiben',
    category: 'tx',
    shortDescription:
      'Lernende verfassen eine situations- und adressatenbezogene Rede (z. B. Parlaments-, Gerichts-, Fest- oder Impulsrede), stützen sie auf fachliche Argumente und tragen sie frei vor.',
    subjectGroupFit: fit(3, 1, 2, 3, 3, 1, 0, 1),
    minGrade: 6,
    timeNeeded: 2,
    techNeeded: 0,
    aiLevelNeeded: 0,
    socialForms: 'E',
    k4: ['o', 'r', 'k'],
    competencyTags: ['sc', 'ko', 'ur'],
    mediaCompetence: 'Produzieren & Präsentieren',
    taskDu:
      'Verfasse eine Rede zu {T} für ein konkretes Publikum (z. B. Schulversammlung, Stadtrat oder Jugendparlament). Stütze deine Position auf mindestens drei fachlich belegte Argumente, arbeite rhetorische Mittel gezielt ein und trage die Rede anhand von Stichwortkarten frei vor.',
    taskSie:
      'Verfassen Sie eine Rede zu {T} für ein konkretes Publikum (z. B. Stadtrat, Fachtagung oder Parlamentsdebatte). Stützen Sie Ihre Position auf mindestens drei fachlich belegte Argumente, setzen Sie rhetorische Mittel gezielt ein und tragen Sie die Rede anhand von Stichwortkarten frei vor.',
    variants:
      'Pro- und Contra-Redepaare; historische Rollenrede aus einer Quellenperspektive; optional Videoaufzeichnung statt Live-Vortrag; KI höchstens für kriteriengeleitetes Feedback auf den eigenen Entwurf.',
    steps: [
      'Redeanlass, Rolle, Zielpublikum und Bewertungskriterien gemeinsam klären.',
      'Sachargumente und Belege recherchieren sowie mögliche Gegenargumente sammeln.',
      'Redemanuskript mit Einstieg, Argumentationsaufbau, rhetorischen Mitteln und Schlussappell entwerfen.',
      'Peer-Feedback in Kleingruppen einholen und das Manuskript auf Stichwortkarten verdichten.',
      'Rede live vortragen (oder aufzeichnen) und im Kurzgespräch eine Rückfrage aus dem Publikum beantworten.',
    ],
    example:
      'Politik-Wirtschaft / Deutsch Jg. 9: Drei-Minuten-Rede vor dem fiktiven Kommunalparlament zur Umgestaltung der Innenstadt – eingereicht werden Redeskizze, Quellenliste und Überarbeitungsnotiz, bewertet werden Manuskript und freier Vortrag.',
    subjectHints: {
      de: 'Deutsch: Politische oder literarische Rede gestalten und rhetorische Strategien reflektieren.',
      fs: 'Fremdsprachen: Persuasive Speech (z. B. Debate Club / UN Youth Assembly) in der Zielsprache.',
      gesch: 'Geschichte: Historische Entscheidungsrede auf Quellenbasis (mit kritischer Einordnung).',
      pol: 'Politik: Antragsrede im Kommunal- oder Jugendparlament.',
      pw: 'Politik-Wirtschaft: Stellungnahme in einer öffentlichen Anhörung.',
      we: 'Religion / Werte und Normen: Ethische Impulsrede zu einem gesellschaftlichen Dilemma.',
    },
    tools: [
      'Karteikarten (analog)',
      'Textverarbeitung',
      'optional Audio-/Videoaufnahme zur Selbstkontrolle',
    ],
    productCriteria: [
      'Fachliche Richtigkeit und Tragfähigkeit der Argumente',
      'Klarer Adressaten- und Situationsbezug',
      'Schlüssiger Aufbau und wirksamer Einsatz rhetorischer Mittel',
      'Freier, zugewandter Vortrag mit passender Stimmführung',
      'Souveränes Reagieren auf eine Anschlussfrage',
    ],
    evidenceCodes: ['E01', 'E02'],
    aiAffinity: ['K01', 'K02', 'K03'],
    legalCategory: 'dp',
  },
  {
    id: 'kip',
    fbgId: 'fiktive-dialoge-mit-ki-persona',
    fbgCriteriaIds: [
      'prazision-und-klarheit-der-prompts',
      'eigenstandige-entwicklung-von-fragen-und-prompts',
      'kritische-prufung-der-ki-antworten',
      'einbindung-relevanter-und-zusatzlicher-inhalte-uber-die-ki-antworten-hin',
      'nachvollziehbare-dokumentation-der-verwendeten-prompts-und-deren-wirkung',
      'kritische-reflexion-der-starken-und-schwachen-der-ki',
    ],
    title: 'Fiktive Dialoge mit KI-Persona',
    category: 'tx',
    shortDescription:
      'Lernende führen ein vorbereitetes Fachinterview mit einer KI-Persona (historische Position, literarische Figur oder Fachexpertise) und überprüfen die KI-Antworten quellenkritisch.',
    subjectGroupFit: fit(3, 1, 2, 3, 3, 2, 0, 2),
    minGrade: 7,
    timeNeeded: 1,
    techNeeded: 2,
    aiLevelNeeded: 2,
    socialForms: 'E',
    k4: ['o', 'k'],
    competencyTags: ['ko', 'ur', 're', 'fw'],
    mediaCompetence: 'Analysieren & Reflektieren',
    taskDu:
      'Bereite mindestens fünf vertiefende Leitfragen zu {T} vor und führe ein Interview mit einer definierten KI-Persona. Prüfe anschließend jede KI-Antwort anhand verlässlicher Fachquellen, markiere mindestens zwei Verkürzungen, Anachronismen oder Fehler und korrigiere sie begründet.',
    taskSie:
      'Bereiten Sie mindestens fünf vertiefende Leitfragen zu {T} vor und führen Sie ein Interview mit einer definierten KI-Persona. Prüfen Sie anschließend jede KI-Antwort anhand verlässlicher Fachquellen, markieren Sie mindestens zwei Verkürzungen, Anachronismen oder Fehler und korrigieren Sie diese begründet.',
    variants:
      'Systemprompt der Persona durch die Lehrkraft vorgegeben oder von den Lernenden aus Quellen selbst konstruiert; abschließendes dreiminütiges Auswertungsgespräch.',
    steps: [
      'Fachlichen Hintergrund erarbeiten und Kriterien für gute Leitfragen sowie Quellenkritik klären.',
      'Rollenprompt sichten (oder aus Fachquellen entwerfen) und fünf gezielte Interviewfragen formulieren.',
      'Dialog mit dem datenschutzkonformen Schul-KI-System führen und gezielt nachhaken.',
      'Chatprotokoll exportieren und Aussagen Satz für Satz gegen Schulbuch, Quellen oder Fachliteratur prüfen.',
      'Faktencheck-Kommentar sowie Reflexion zu blinden Flecken und Verzerrungen des Sprachmodells verfassen.',
    ],
    example:
      'Geschichte Jg. 9 (Industrialisierung): Interview mit einem KI-simulierten Fabrikbesitzer um 1870 – die Lernenden decken anhand echter Quellentexte auf, wo das Sprachmodell heutige Arbeitsrechtsbegriffe anachronistisch verwendet.',
    subjectHints: {
      de: 'Deutsch: Literarische Nebenfigur zu Motiven und Leerstellen eines Romans befragen und am Text belegen.',
      fs: 'Fremdsprachen: Interview in der Zielsprache führen und kulturelle Stereotype der KI analysieren.',
      gesch: 'Geschichte: Zeitgenössische Perspektiven simulieren und Anachronismen quellenkritisch nachweisen.',
      nw: 'Naturwissenschaften: Historische Forschende (z. B. Bohr, Curie) zu Modellvorstellungen und ihren Grenzen befragen.',
      we: 'Religion / Werte und Normen: Philosophische Positionen (z. B. Kant vs. Utilitarismus) an einem Fallbeispiel testen.',
    },
    tools: [
      'datenschutzkonformer Schul-KI-Zugang (ohne Schüler-Klarnamen)',
      'Textverarbeitung mit Kommentarfunktion',
      'Quellen- und Fachliteratur',
    ],
    sisterApp: {
      name: 'TalkCreator',
      url: 'https://talkcreator.haak3.de',
      note: 'Hilft bei der strukturierten Vorbereitung von Gesprächsleitfäden.',
    },
    didacticWarning:
      'Keine personenbezogenen Daten eingeben. KI-Personas liefern Wahrscheinlichkeitsaussagen, keine historischen Originalquellen – der Faktencheck ist der eigentliche Leistungsnachweis.',
    productCriteria: [
      'Fachliche Tiefe und Präzision der Leitfragen',
      'Gründlicher Quellenabgleich und Treffsicherheit beim Aufdecken von KI-Ungenauigkeiten',
      'Nachvollziehbare Dokumentation von Prompts und Chatverlauf',
      'Reflektierte Einordnung von Möglichkeiten und Grenzen der KI-Simulation',
    ],
    evidenceCodes: ['E02', 'E01'],
    aiAffinity: ['K03', 'K04'],
    legalCategory: 'hm',
  },
  {
    id: 'fig',
    fbgId: 'literarische-figuren-und-fingierte-zeitzeugen-mit-ki-generieren',
    fbgCriteriaIds: [
      'treffende-darstellung-der-hauptfigur-aussehen-haltung-und-kleidung-entsp',
      'monologische-darstellung-mit-bezug-zur-buchvorlage',
      'vertieftes-verstandnis-der-figur-gedanken-gefuhle-motive',
      'berucksichtigte-details-zeit-ort-epoche',
      'begrundete-wahl-der-bildeingaben',
    ],
    title: 'Literarische Figuren und fingierte Zeitzeugen mit KI generieren',
    category: 'tx',
    shortDescription:
      'Auf Basis analysierter Primärtexte oder Quellen rekonstruieren Lernende eine literarische Figur oder typisierte historische Sozialfigur, setzen sie medial um und belegen jede Gestaltungsentscheidung.',
    subjectGroupFit: fit(3, 0, 1, 3, 2, 2, 0, 1),
    minGrade: 8,
    timeNeeded: 2,
    techNeeded: 2,
    aiLevelNeeded: 2,
    socialForms: 'EG',
    k4: ['r', 'k'],
    competencyTags: ['sc', 're', 'ur', 'ge'],
    mediaCompetence: 'Produzieren & Präsentieren',
    taskDu:
      'Erarbeitet aus den Texten und Quellen zu {T} ein präzises Figurenprofil. Verfasst einen inneren Monolog oder Perspektivtext, generiert ein passendes Figurenbild (optional mit eingesprochenem Monolog) und belegt jedes inhaltliche wie visuelle Detail in einem Quellenkommentar.',
    taskSie:
      'Erarbeiten Sie aus den Texten und Quellen zu {T} ein präzises Figurenprofil. Verfassen Sie einen inneren Monolog oder Perspektivtext, generieren Sie ein passendes Figurenbild (optional mit eingesprochenem Monolog) und belegen Sie jedes inhaltliche wie visuelle Detail in einem Quellenkommentar.',
    variants:
      'Auch ohne Videoanimation umsetzbar: KI-generiertes Porträt mit selbst eingesprochener Audiospur und kritischem Bild-Quellen-Vergleich (Was hat der Bildgenerator falsch oder klischeehaft dargestellt?).',
    steps: [
      'Primärtext bzw. historische Quellen auswerten und Merkmale (Sprache, Kleidung, Raum, Konflikt, Haltung) mit Belegstellen sichern.',
      'Monologtext eigenständig verfassen und im Peer-Review auf Text- bzw. Quellentreue prüfen.',
      'Bildprompt begründet entwickeln, Figurenbild generieren und KI-Bildfehler (Anachronismen, Klischees) protokollieren.',
      'Monolog selbst einsprechen oder medial zusammenführen und das Ergebnis klar als synthetische Rekonstruktion kennzeichnen.',
      'Produkt samt Belegapparat und quellenethischer Reflexion präsentieren.',
    ],
    example:
      'Deutsch Jg. 10 (Bürgerliches Trauerspiel): Monolog einer Nebenfigur aus einer Schlüsselstelle – Bildprompt, Verwurf fehlerhafter KI-Bilder und Textzitate werden im Begleitdossier gegenübergestellt.',
    subjectHints: {
      de: 'Deutsch: Literarische Figurencharakteristik in Bildprompt, Monolog und Textbelege übersetzen.',
      fs: 'Fremdsprachen: Character Monologue zu einer Lektüre mit Begründungskommentar in der Zielsprache.',
      gesch: 'Geschichte: Typisierte Sozialfigur (z. B. Handwerksgeselle 1848) rekonstruieren und KI-Geschichtsbilder dekonstruieren.',
      ku: 'Kunst: Epochentypische Bildmerkmale in Prompts übersetzen und Abweichungen der Bild-KI analysieren.',
    },
    tools: [
      'Textverarbeitung',
      'datenschutzkonformer Bildgenerator',
      'Audioaufnahme (eigene Stimme bevorzugt)',
    ],
    didacticWarning:
      'Quellenethik beachten: Keine realen Opfer des Nationalsozialismus oder real existierende Verfolgungsopfer als KI-Deepfakes animieren. Synthetische Medien müssen sichtbar als KI-Rekonstruktion gekennzeichnet werden.',
    productCriteria: [
      'Text- und Quellentreue sämtlicher Figurendetails (Belegapparat)',
      'Tiefe der Perspektivübernahme im selbst verfassten Monolog',
      'Begründete Prompt-Entwicklung und kritische Analyse von KI-Darstellungsfehlern',
      'Transparente Kennzeichnung als synthetisches Lernprodukt',
    ],
    evidenceCodes: ['E02', 'E04'],
    aiAffinity: ['K03', 'K04'],
    legalCategory: 'hm',
  },
  {
    id: 'kis',
    fbgId: 'ki-unterstuetzte-stellungnahme-zu-einem-thema',
    fbgCriteriaIds: [
      'transparente-dokumentation-der-ki-nutzung-prompts-und-tools',
      'nachvollziehbarer-einsatz-der-ki-im-arbeitsprozess',
      'differenzierte-reflexion-uber-die-leistungen-der-ki',
      'kennzeichnung-eigenstandiger-arbeitsanteile',
      'kreative-kombination-von-ki-inhalten-mit-eigenem-transfer-z-b-lokale-fal',
    ],
    title: 'KI-unterstützte Stellungnahme zu einem Thema',
    category: 'tx',
    shortDescription:
      'Lernende erarbeiten eine fundierte argumentative Stellungnahme, nutzen KI gezielt als Ideen- oder Gegenargument-Geber und weisen ihre eigenen Abwägungsentscheidungen nach.',
    subjectGroupFit: fit(3, 1, 2, 3, 3, 1, 0, 2),
    minGrade: 8,
    timeNeeded: 1,
    techNeeded: 2,
    aiLevelNeeded: 2,
    socialForms: 'E',
    k4: ['k', 'o'],
    competencyTags: ['sc', 'ur', 're'],
    mediaCompetence: 'Analysieren & Reflektieren',
    taskDu:
      'Verfasse eine begründete Stellungnahme zu einer Streitfrage aus {T}. Nutze das freigegebene KI-Werkzeug zur Sammlung von Argumenten oder Gegenpositionen, prüfe deren Stichhaltigkeit an Unterrichtsmaterialien und dokumentiere im Entscheidungsprotokoll, welche KI-Impulse du übernommen, umgebaut oder verworfen hast – und warum.',
    taskSie:
      'Verfassen Sie eine begründete Stellungnahme zu einer Streitfrage aus {T}. Nutzen Sie das freigegebene KI-Werkzeug zur Sammlung von Argumenten oder Gegenpositionen, prüfen Sie deren Stichhaltigkeit an Fachmaterialien und dokumentieren Sie im Entscheidungsprotokoll, welche KI-Impulse Sie übernommen, umgebaut oder verworfen haben – und warum.',
    variants:
      'Zweistufig in Präsenz: erst eigene Rohskizze ohne KI (15 Min.), danach KI-Sparringsphase (20 Min.) und eigenständige Ausformulierung mit lokalem Fallbeispiel.',
    steps: [
      'Streitfrage analysieren und vorab den eigenen ersten Standpunkt skizzieren.',
      'KI gezielt nach Gegenargumenten, blinden Flecken oder Gliederungsvarianten befragen.',
      'KI-Vorschläge faktisch prüfen und durch konkrete Bezüge aus dem Unterricht oder lokalen Kontext anreichern.',
      'Stellungnahme eigenständig ausformulieren (kein unkommentiertes Kopieren von KI-Absätzen).',
      'Kurzes Entscheidungsprotokoll ausfüllen: genutzte Prompts, verworfene KI-Aussagen und Begründung des eigenen Urteils.',
    ],
    example:
      'Politik-Wirtschaft Jg. 10 („Wahlalter ab 16 bei Kommunal- und Landtagswahlen?“): Nach eigener Thesenskizze lassen sich die Lernenden drei Gegenargumente generieren, widerlegen oder gewichten diese mit Daten aus dem Unterricht und dokumentieren ihre Auswahl.',
    subjectHints: {
      de: 'Deutsch: Materialgestütztes Argumentieren mit dokumentiertem KI-Gegenlese-Schritt.',
      fs: 'Fremdsprachen: Comment / Opinion Essay – KI-Vokabel- und Argumentvorschläge kritisch filtern.',
      pol: 'Politik / Politik-Wirtschaft: Kontroverse Gesetzesvorhaben abwägen und lokale Beispiele ergänzen.',
      gesch: 'Geschichte: Historisches Sach- und Werturteil gegen pauschale KI-Zusammenfassungen schärfen.',
      we: 'Religion / Werte und Normen: Ethische Urteilsbildung mit geprüftem Perspektivwechsel.',
      inf: 'Informatik: Gesellschaftliche Folgen algorithmischer Systeme beurteilen.',
    },
    tools: [
      'freigegebener Schul-KI-Assistent',
      'Textverarbeitung',
      'strukturiertes Prompt- und Entscheidungsprotokoll',
    ],
    productCriteria: [
      'Schlüssigkeit, Differenzierung und Belegdichte des eigenen Urteils',
      'Eigenständiger Transfer auf Unterrichtsmaterial oder konkrete Fallbeispiele',
      'Kritische Prüfung statt unbesehener Übernahme von KI-Vorschlägen',
      'Vollständiges und nachvollziehbares Entscheidungsprotokoll zum KI-Einsatz',
    ],
    evidenceCodes: ['E02', 'E03'],
    aiAffinity: ['K02', 'K03'],
    legalCategory: 'hm',
  },
  {
    id: 'diy',
    fbgId: 'diy-klassenarbeit',
    fbgCriteriaIds: [
      'klare-verstandliche-und-angemessen-anspruchsvolle-aufgaben',
      'berucksichtigung-verschiedener-anforderungsniveaus',
      'fachlich-korrekte-und-nachvollziehbare-losungen',
      'verstandliche-erlauterung-der-losungswege',
      'sinnvolle-begrundung-der-aufgabenwahl',
      'transparente-darstellung-der-gepruften-kompetenzen',
      'berucksichtigung-von-konstruktivem-feedback-bei-der-uberarbeitung',
      'kritische-reflexion-des-eigenen-vorgehens',
    ],
    title: 'DIY-Klassenarbeit',
    category: 'tx',
    shortDescription:
      'Lernende entwickeln in Einzel- oder Partnerarbeit eine eigene Klassenarbeit über alle drei Anforderungsbereiche inklusive Musterlösung, Erwartungshorizont und didaktischer Begründung.',
    subjectGroupFit: fit(3, 3, 3, 3, 2, 1, 1, 3),
    minGrade: 5,
    timeNeeded: 2,
    techNeeded: 0,
    aiLevelNeeded: 0,
    socialForms: 'EG',
    k4: ['k', 'l'],
    competencyTags: ['fw', 'ur', 'ek', 'sc'],
    mediaCompetence: 'Problemlösen & Handeln',
    taskDu:
      'Entwirf (oder entwerft im Tandem) eine Klassenarbeit zu {T} mit mindestens drei Teilaufgaben aus den Anforderungsbereichen I, II und III. Erstellt eine vollständige Musterlösung mit Punkteverteilung, begründet eure Aufgabenwahl und erprobt mindestens eine Aufgabe im Probelauf mit Mitlernenden.',
    taskSie:
      'Entwerfen Sie (einzeln oder im Tandem) eine Klausur bzw. Lernkontrolle zu {T} mit Teilaufgaben aus den Anforderungsbereichen I, II und III. Erstellen Sie einen vollständigen Erwartungshorizont mit Musterlösung, begründen Sie Ihre Aufgabenwahl fachlich und erproben Sie mindestens eine Aufgabe im Peer-Testlauf.',
    variants:
      'Kompakte Variante in 90 Minuten: zwei Aufgaben (AFB II & III) plus kommentierte Musterlösung entwerfen; erweiterte Variante: Tandems lösen gegenseitig eine Aufgabe und geben Feedback zur Verständlichkeit.',
    steps: [
      'Themenkorridor, Kompetenzen und Bedeutung der Anforderungsbereiche I–III gemeinsam klären.',
      'Aufgabenentwurf für alle drei Anforderungsbereiche inklusive Materialimpuls konzipieren.',
      'Vollständige Musterlösung, Punkteverteilung und kurze Begründung der Aufgabenwahl ausarbeiten.',
      'Stichproben-Probelauf mit einem anderen Tandem durchführen und Aufgabenformulierung präzisieren.',
      'Überarbeitete Arbeit samt Musterlösung und kurzer Prozessreflexion abgeben.',
    ],
    example:
      'Mathematik Jg. 8 (Lineare Funktionen): Tandems konstruieren eine Grundaufgabe, eine Modellierungsaufgabe zum Handytarif und eine Fehlerfindungs-Aufgabe (AFB III), testen die Bearbeitungszeit gegenseitig und korrigieren unklare Angaben.',
    subjectHints: {
      ma: 'Mathematik: Grundfertigkeiten, Sachkontext-Modellierung und Begründungsaufgabe kombinieren.',
      de: 'Deutsch: Textverständnis-, Sprachuntersuchungs- und Schreibaufgabe samt Bewertungsraster erstellen.',
      fs: 'Fremdsprachen: Reading-, Mediation- und Writing-Task mit Erwartungshorizont entwerfen.',
      nw: 'Naturwissenschaften: Fachwissens-, Datenauswertungs- und Bewertungsaufgabe konstruieren.',
      gesch: 'Geschichte: Quellenarbeit mit gestuften Operatoren (Beschreiben – Einordnen – Beurteilen).',
      inf: 'Informatik: Code-Nachvollzug, Algorithmenentwurf und Fehlerdiagnose-Aufgabe entwickeln.',
    },
    tools: [
      'Papier oder kollaborative Textverarbeitung',
      'Operatorenübersicht des Fachs',
      'Feedbackbogen für den Peer-Probelauf',
    ],
    productCriteria: [
      'Klare, verständliche Aufgabenstellungen mit passenden Operatoren',
      'Ausgewogene Abdeckung der Anforderungsbereiche I bis III',
      'Fachlich korrekte, nachvollziehbar erläuterte Musterlösung',
      'Begründete Zuordnung zu den geprüften Kompetenzen',
      'Sichtbare Einarbeitung der Rückmeldungen aus dem Probelauf',
    ],
    evidenceCodes: ['E02'],
    aiAffinity: ['K01', 'K02', 'K04'],
    legalCategory: 'sc',
  },
  {
    id: 'ob',
    fbgId: 'open-media-book-pruefung',
    fbgCriteriaIds: [
      'ubertragung-von-wissen-auf-neue-fragestellungen',
      'einhaltung-aller-vorgaben-zur-hilfsmittelnutzung',
    ],
    fbgCustomCriteria: [
      {
        id: 'pic_ob_quellenwahl',
        label: 'zielgerichtete Auswahl und korrekte Angabe genutzter Materialien/Quellen',
      },
      {
        id: 'pic_ob_argumentation',
        label: 'eigenständige Verknüpfung, Begründung und präzise Fachsprache',
      },
    ],
    title: 'Open Media / Book Prüfung',
    category: 'tx',
    shortDescription:
      'Beaufsichtigte Prüfung mit gezielt zugelassenen Hilfsmitteln (eigene Mappe, Fachbuch, Spickzettel oder definierte digitale Quellen) – geprüft wird Transfer und Urteilskraft statt Auswendiglernen.',
    subjectGroupFit: fit(3, 3, 3, 3, 3, 1, 0, 3),
    minGrade: 5,
    timeNeeded: 1,
    techNeeded: 0,
    aiLevelNeeded: 0,
    socialForms: 'E',
    k4: ['k'],
    competencyTags: ['fw', 'ur', 'ek', 're'],
    mediaCompetence: 'Suchen, Verarbeiten & Aufbewahren',
    taskDu:
      'Bearbeite in Präsenz eine Transfer- und Problemlöseaufgabe zu {T}. Du darfst die vereinbarten Unterlagen nutzen; belege bei deinen Lösungen nachvollziehbar, auf welche Regel, Formel oder Quelle du dich stützt, und übertrage sie auf den neuen Fall.',
    taskSie:
      'Bearbeiten Sie in Präsenz eine Transfer- und Problemlöseaufgabe zu {T}. Sie dürfen die vereinbarten Unterlagen nutzen; belegen Sie bei Ihren Lösungen nachvollziehbar, auf welche Regel, Methode oder Quelle Sie sich stützen, und übertragen Sie diese auf den neuen Fall.',
    variants:
      'Niedrigschwelliger Einstieg („Cheat-Sheet-Klassenarbeit“): eine selbst handschriftlich gestaltete DIN-A4-wissensseite ist als einziges Hilfsmittel erlaubt und wird mit abgegeben; an Gymnasium/IGS/KGS als Ersatz mit kurzem mündlichem Prüfungsgespräch kombinieren.',
    steps: [
      'Zugelassene Hilfsmittel (z. B. eigene Hefter, Formelsammlung, einseitige Wissensübersicht oder Offline-Quellenpaket) vorab verbindlich festlegen.',
      'Aufgaben konsequent auf Anforderungsbereich II und III ausrichten (Fallanalyse, Fehlerdiagnose, Vergleich, Transfer auf unbekanntes Material).',
      'Vorbereitungsstunde: Lernende strukturieren ihre Unterlagen (reines Abschreiben aus Büchern kostet in der Prüfung zu viel Zeit).',
      'Durchführung in Präsenz mit klarer Quellen-/Fundstellenpflicht für genutzte Hilfsmittel.',
      'Nachbesprechung (bzw. Kurz-Kolloquium): Welche Hilfsmittel waren nützlich, wie wurde der Transfer geleistet?',
    ],
    example:
      'Biologie Jg. 9 (Ökosystem Wald): Mit offenem Unterrichtshefter werten die Lernenden neue Messdaten eines geschädigten Bachlaufs aus, begründen Ursachenketten und bewerten zwei Sanierungsvorschläge.',
    subjectHints: {
      ma: 'Mathematik: Offene Modellierungsaufgabe mit selbst erstelltem Regelheft – Lösungsweg und Modellannahmen begründen.',
      nw: 'Naturwissenschaften: Unbekanntes Experiment- oder Datenblatt mithilfe der eigenen Unterrichtsmappe deuten.',
      gw: 'Geschichte / Politik / Erdkunde: Neue Quelle oder Statistik mithilfe bekannter Analysemodelle einordnen.',
      inf: 'Informatik: Programmier- oder Modellierungsaufgabe mit freigegebener Sprachdokumentation lösen.',
      spr: 'Sprachen: Textvergleich oder Sprachmittlung mit Wörterbuch und eigenem Stilmittel-Register.',
    },
    tools: [
      'eigene Unterrichtsmappe oder strukturierte Wissensseite (analog)',
      'optional definierter Offline-Materialpool oder digitale Fachquellen',
    ],
    productCriteria: [
      'Eigenständiger Transfer von Fachwissen auf unbekanntes Material',
      'Schlüssige Begründung und präzise Verwendung der Fachsprache',
      'Zielgerichtete Auswahl und transparente Kennzeichnung genutzter Hilfsmittel',
      'Klare Strukturierung der Argumentation bzw. des Lösungswegs',
    ],
    evidenceCodes: ['E01', 'E03'],
    aiAffinity: ['K01', 'K02'],
    legalCategory: 'hm',
  },
  {
    id: 'alc',
    fbgId: 'klassenarbeit-a-la-carte',
    fbgCriteriaIds: [
      'vollstandige-bearbeitung-aller-gewahlten-aufgaben',
      'durchdachte-logisch-aufgebaute-und-gut-begrundete-antworten',
      'personliche-note-und-eigenstandige-losungswege',
      'angemessene-rechtschreibung-grammatik-und-struktur',
      'nachvollziehbare-begrundung-der-aufgabenauswahl',
      'einhaltung-aller-vorgaben',
    ],
    title: 'Klassenarbeit à la Carte',
    category: 'tx',
    shortDescription:
      'Aus einem binnendifferenzierten Aufgabenmenü mit transparenten Punktwerten und Anforderungsstufen stellen Lernende ihre Prüfungsaufgaben regelgeleitet selbst zusammen.',
    subjectGroupFit: fit(3, 3, 3, 3, 2, 2, 1, 3),
    minGrade: 3,
    timeNeeded: 1,
    techNeeded: 0,
    aiLevelNeeded: 0,
    socialForms: 'E',
    k4: ['k'],
    competencyTags: ['fw', 'sc', 'ur', 'ek'],
    mediaCompetence: '—',
    taskDu:
      'Stelle dir aus dem Aufgabenmenü zu {T} deine Arbeit zusammen: Wähle eine Vorspeise (Grundwissen, AFB I), zwei Hauptgerichte (Anwendung, AFB II) und ein Dessert (Transfer oder Beurteilung, AFB III), sodass deine Auswahl genau den geforderten Zielpunktwert erreicht.',
    taskSie:
      'Stellen Sie sich aus dem Aufgabenmenü zu {T} Ihre Klausur zusammen: Wählen Sie einen Grundlagenbaustein (AFB I), zwei Anwendungsbausteine (AFB II) und einen Transfer- bzw. Urteilsbaustein (AFB III), sodass Ihre Auswahl den geforderten Gesamtpunktwert erreicht.',
    variants:
      'Wahl nicht nur nach Themenzugang, sondern auch nach Darstellungsform (z. B. Fließtext, kommentierte Skizze, Strukturbild oder Tabellenauswertung) bei identischer Zielkompetenz.',
    steps: [
      'Kernkompetenzen der Einheit festlegen und pro Anforderungsbereich (Vorspeise / Hauptgericht / Dessert) zwei bis drei gleichwertige Wahlaufgaben entwickeln.',
      'Menü-Regel und Punktegewicht vorab an einem Übungsblatt im Unterricht trainieren, damit in der Prüfung keine Auswahlzeit verloren geht.',
      'Prüfungsbeginn: 5 Minuten Lese- und Auswahlzeit mit Ankreuzen des gewählten Menüs.',
      'Beaufsichtigte Bearbeitung der gewählten Aufgaben in Präsenz.',
      'Kurze Selbsteinschätzung am Schluss: Warum habe ich diese Kombination gewählt und was ist mir besonders gelungen?',
    ],
    example:
      'Englisch Jg. 7: Pflichtteil Listening für alle, danach Menüwahl bei Reading/Mediation und beim Writing-Impuls (Tagebucheintrag, E-Mail-Ratgeber oder Dialogszene bei gleichem Kompetenz- und Punkterahmen).',
    subjectHints: {
      all: 'In nahezu allen Fächern ab Jahrgang 3 als binnendifferenzierte schriftliche Lernkontrolle einsetzbar.',
      ma: 'Mathematik: Pflicht-Basisaufgaben plus Wahl zwischen innermathematischer Begründung und Sachmodellierung.',
      de: 'Deutsch: Wahl zwischen verschiedenen Textzugängen oder Schreibformen bei vergleichbarem Anforderungsprofil.',
    },
    tools: [
      'strukturiertes Aufgabenmenü-Blatt mit Punktekonto (analog oder digital)',
    ],
    productCriteria: [
      'Regelkonforme Zusammenstellung der geforderten Anforderungsbereiche',
      'Fachliche Richtigkeit und Tiefe der gewählten Aufgabenlösungen',
      'Schlüssige Darstellung und Fachsprache in den gewählten Formaten',
      'Reflektierte Kurzbegründung der eigenen Aufgabenauswahl',
    ],
    evidenceCodes: ['E01'],
    aiAffinity: ['K01'],
    legalCategory: 'sc',
  },
  {
    id: 'blog',
    fbgId: 'prozessbegleitender-blog',
    fbgCriteriaIds: [
      'eigenstandige-selbstbewertung-durch-die-lernenden-als-teil-des-verfahren',
    ],
    fbgCustomCriteria: [
      {
        id: 'pic_blog_regelmaessigkeit',
        label: 'regelmäßige, strukturierte Dokumentation der Lern- und Arbeitsschritte',
      },
      {
        id: 'pic_blog_fachlichkeit',
        label: 'fachliche Tiefe, Quellenbezug und präzise Fachbegriffe in den Beiträgen',
      },
      {
        id: 'pic_blog_reflexion',
        label: 'ehrliche Analyse von Hürden, Fehlversuchen und Lösungswegen',
      },
      {
        id: 'pic_blog_peer',
        label: 'konstruktive, kriteriengeleitete Kommentierung anderer Beiträge',
      },
    ],
    title: 'Prozessbegleitender Blog',
    category: 'tx',
    shortDescription:
      'Lernende dokumentieren und reflektieren ihre Auseinandersetzung mit einem Unterrichtsthema kontinuierlich über mehrere Etappen in einem geschützten Kurs-Blog und kommentieren Beiträge.',
    subjectGroupFit: fit(3, 1, 2, 3, 3, 2, 1, 2),
    minGrade: 7,
    timeNeeded: 3,
    techNeeded: 2,
    aiLevelNeeded: 0,
    socialForms: 'E',
    k4: ['o', 'k'],
    competencyTags: ['sc', 'ur', 're', 'fw'],
    mediaCompetence: 'Kommunizieren & Kooperieren',
    taskDu:
      'Begleite deine Arbeit an {T} in mindestens vier datierten Blogbeiträgen: (1) Fragestellung & Vorwissen, (2) Recherche/Materialanalyse, (3) Hürden & Überarbeitung nach Feedback, (4) fachliches Fazit. Verfasse zudem zwei konstruktive Fachkommentare zu Beiträgen deiner Mitlernenden.',
    taskSie:
      'Begleiten Sie Ihre Arbeit an {T} in mindestens vier datierten Blogbeiträgen: (1) Fragestellung & Ausgangslage, (2) Quellen- bzw. Materialanalyse, (3) Hürden & Überarbeitung nach Feedback, (4) fachliches Fazit. Verfassen Sie zudem zwei kriteriengeleitete Fachkommentare zu Beiträgen im Kurs.',
    variants:
      'Portfolio-Auswahl am Ende: Aus fünf geschriebenen Beiträgen wählen die Lernenden ihre zwei stärksten plus den Reflexionsbeitrag für die Benotung aus und erläutern sie im kurzen Abschlussgespräch.',
    steps: [
      'Geschützten Kursraum auf der schulischen Lernplattform einrichten sowie Kommentar-Netiquette und Meilensteine vereinbaren.',
      'Einstiegsbeitrag im Unterricht verfassen (Fragestellung, Hypothese oder Ausgangsbeobachtung).',
      'Zwischenbeiträge zu Unterrichtsetappen mit Quellenbelegen, eigenen Grafiken oder Messdaten veröffentlichen.',
      'Gegenseitige Peer-Kommentarrunde anhand von Leitfragen durchführen und mindestens einen Beitrag sichtbar überarbeiten.',
      'Abschlussbeitrag mit Bilanz schreiben und die Auswahl in einer kurzen Präsentation oder Sprechstunde vorstellen.',
    ],
    example:
      'Erdkunde / Gesellschaftslehre Jg. 9 („Klimaanpassung vor unserer Haustür“): Über drei Wochen entstehen Beiträge mit eigenen Ortsfotos, Mikroklima-Beobachtungen, Peer-Kommentaren und einem begründeten Maßnahmenvorschlag.',
    subjectHints: {
      de: 'Deutsch: Lektürebegleitendes Leselogbuch mit Deutungshypothesen und Peer-Diskussion.',
      gw: 'Gesellschaftswissenschaften: Aktuelles Wochenthema oder kommunales Fallbeispiel kontinuierlich verfolgen.',
      nw: 'Naturwissenschaften: Langzeitbeobachtung (z. B. Pflanzenwachstum, Wetterdaten) fortlaufend auswerten.',
      sem: 'Seminarfach: Forschungstagebuch auf dem Weg zur Facharbeit.',
    },
    tools: [
      'datenschutzkonforme schulische Lernplattform (Blog-/Forum-Modul, kein öffentliches Web)',
      'Textverarbeitung',
    ],
    didacticWarning:
      'Ausschließlich geschützte schulische Lernplattformen nutzen – keine Veröffentlichung personenbezogener Schülerbeiträge im offenen Internet.',
    productCriteria: [
      'Kontinuierliche, fristgerechte Führung über alle Meilensteine',
      'Fachliche Substanz, Quellenarbeit und eigenständige Beispiele',
      'Nachvollziehbare Weiterentwicklung nach Schwierigkeiten und Rückmeldungen',
      'Konstruktive, sachbezogene Peer-Kommentare',
    ],
    evidenceCodes: ['E02', 'E03'],
    aiAffinity: ['K01', 'K02'],
    legalCategory: 'dp',
  },
  {
    id: 'wiki',
    fbgId: 'wiki',
    fbgCriteriaIds: [
      'eigenstandige-selbstbewertung-durch-die-lernenden-als-teil-des-bewertung',
    ],
    fbgCustomCriteria: [
      {
        id: 'pic_wiki_fachrichtigkeit',
        label: 'fachliche Richtigkeit, Verständlichkeit und lexikalischer Stil der eigenen Artikel',
      },
      {
        id: 'pic_wiki_vernetzung',
        label: 'sinnvolle interne Verlinkung, Strukturierung und korrekte Quellenbelege',
      },
      {
        id: 'pic_wiki_kollaboration',
        label: 'nachvollziehbarer Eigenbeitrag und konstruktive Überarbeitung fremder Artikel in der Versionsgeschichte',
      },
    ],
    title: 'Wiki',
    category: 'tx',
    shortDescription:
      'Die Lerngruppe baut gemeinsam ein vernetztes Fachlexikon auf; Einzelleistungen und Peer-Lektorate bleiben über die Versionsgeschichte und eine Kurzpräsentation transparent.',
    subjectGroupFit: fit(2, 2, 3, 3, 2, 1, 0, 3),
    minGrade: 6,
    timeNeeded: 3,
    techNeeded: 2,
    aiLevelNeeded: 0,
    socialForms: 'G',
    k4: ['l', 'o', 'k'],
    competencyTags: ['sc', 'fw', 're'],
    mediaCompetence: 'Suchen, Verarbeiten & Aufbewahren',
    taskDu:
      'Baut gemeinsam ein Kurs-Wiki zu {T} auf. Verantworte persönlich mindestens einen Hauptartikel mit Quellenbelegen, verlinke passende Nachbarbegriffe im Wiki und überarbeite einen Artikel einer anderen Person fachlich oder sprachlich nachvollziehbar.',
    taskSie:
      'Bauen Sie gemeinsam ein Kurs-Wiki zu {T} auf. Verantworten Sie persönlich mindestens einen Hauptartikel mit Quellenbelegen, verlinken Sie passende Nachbarbegriffe systematisch und lektorieren Sie einen fremden Artikel nachvollziehbar über die Versionsgeschichte.',
    variants:
      'Kompaktvariante: gemeinsames Fachglossar vor einer Prüfungsphase; KI-Gegenstand-Variante (K 04): KI-Rohentwurf auf Fehler prüfen und in einen belegten Wiki-Artikel umschreiben.',
    steps: [
      'Themenlandkarte und Artikelstruktur im Plenum entwerfen, Zuständigkeiten verteilen und Stilregeln vereinbaren.',
      'Quellen recherchieren und eigenen Erstentwurf mit Überschriften, Definitionen und Beispielen anlegen.',
      'Querverweise zu verwandten Wiki-Artikeln der Lerngruppe setzen und fehlende Schnittstellen klären.',
      'Peer-Lektoratsrunde: fremden Artikel auf Richtigkeit, Verständlichkeit und Belege prüfen und in der Versionsgeschichte verbessern.',
      'Eigenen Artikel und die wichtigste Vernetzungsentscheidung kurz im Plenum vorstellen.',
    ],
    example:
      'Biologie Jg. 8 („Zelle & Stoffwechsel“): Jede Person verfasst einen Organell- oder Prozessartikel, verknüpft Stoffflüsse mit den Nachbarartikeln und stellt in zwei Minuten eine Vernetzungskette vor.',
    subjectHints: {
      nw: 'Naturwissenschaften: Begriffsnetz zu Körpersystemen, Stoffklassen oder Energieformen.',
      gesch: 'Geschichte: Epochen-Wiki mit Ereignis-, Personen- und Quellenartikeln.',
      inf: 'Informatik: Nachschlagewerk zu Netzwerkprotokollen, Datenstrukturen oder Sicherheitskonzepten.',
      spr: 'Sprachen: Epochen-, Figuren- oder Landeskunde-Wiki in der Zielsprache.',
    },
    tools: [
      'Wiki-Modul der schulischen Lernplattform (mit Versionsverlauf)',
      'kollaborative Textdokumente',
    ],
    productCriteria: [
      'Fachliche Korrektheit und adressatengerechter Lexikonstil',
      'Durchdachte Strukturierung und sinnvolle interne Querverlinkung',
      'Saubere Quellen- und Abbildungsnachweise',
      'Konstruktives, im Versionsverlauf belegtes Peer-Lektorat',
    ],
    evidenceCodes: ['E02', 'E01'],
    aiAffinity: ['K01', 'K02', 'K04'],
    legalCategory: 'dp',
  },

  // =========================================================================
  // 2. FOTOPRODUKTE (4)
  // =========================================================================
  {
    id: 'foto',
    fbgId: 'fotostory',
    fbgCriteriaIds: [
      'inhaltliche-tiefe-und-fachlicher-bezug-zum-thema',
      'klarer-und-nachvollziehbarer-handlungsaufbau',
      'ansprechende-bildgestaltung',
      'praziser-und-adressatengerechter-sprachgebrauch',
      'kreative-gestaltungsideen',
      'reflektierter-umgang-mit-dem-eigenen-beitrag-oder-produkt',
    ],
    title: 'Fotostory',
    category: 'fo',
    shortDescription:
      'Ein fachlicher Ablauf, Konflikt oder Erzählstoff wird in einer geplanten Folge selbst inszenierter Fotos mit Sprechblasen oder Bildtexten visuell erzählt und erläutert.',
    subjectGroupFit: fit(3, 1, 2, 2, 3, 3, 1, 0),
    minGrade: 3,
    timeNeeded: 2,
    techNeeded: 1,
    aiLevelNeeded: 0,
    socialForms: 'G',
    k4: ['r', 'l', 'o'],
    competencyTags: ['ge', 'sc', 'ko'],
    mediaCompetence: 'Produzieren & Präsentieren',
    taskDu:
      'Erzählt {T} als Fotostory in 6 bis 10 selbst aufgenommenen Bildern. Plant vorab ein kurzes Storyboard, ergänzt treffende Sprechblasen oder Bildunterschriften und erläutert bei der Vorstellung zwei bewusste Entscheidungen zu Perspektive und Bildausschnitt.',
    taskSie:
      'Setzen Sie {T} als Fotostory in 6 bis 10 selbst aufgenommenen Bildern um. Planen Sie vorab ein Storyboard, ergänzen Sie präzise Bildtexte oder Dialoge und erläutern Sie im Rahmen der Präsentation Ihre bildsprachlichen Gestaltungsentscheidungen.',
    variants:
      'Datenschutzfreundlich mit Sachobjekten, Papierfiguren, Lego-/Knetmodellen oder Ausschnitten (Hände/Requisiten) statt erkennbarer Gesichter; analog als Plakatstrecke oder digital als E-Book/Folien.',
    steps: [
      'Fachlichen Kern oder Handlungsbogen klären und auf 6 bis 10 Schlüsselmomente verdichten.',
      'Storyboard skizzieren: Einstellungsgröße, Kameraperspektive, Requisiten und Kurztext je Bild festlegen.',
      'Fotos unter Beachtung von Bildrechten und Licht/Schärfe im Schulgebäude aufnehmen.',
      'Bildfolge montieren, Sprechblasen oder Sachtexte sprachlich präzise einfügen und im Peer-Check prüfen.',
      'Fotostory präsentieren und die Verbindung von Fachinhalt und Bildgestaltung begründen.',
    ],
    example:
      'Werte und Normen / Religion Jg. 6 („Zivilcourage im Schulalltag“): Gruppen inszenieren eine Konfliktsituation mit zwei Handlungsausgängen in 8 Standbildern (ohne Gesichter von Unbeteiligten) und begründen ihre Perspektivwahl.',
    subjectHints: {
      spr: 'Deutsch / Fremdsprachen: Schlüsselszene einer Kurzgeschichte adaptieren oder Alltagsdialog in der Zielsprache fotografisch inszenieren.',
      gesch: 'Geschichte: Historische Alltagssituation mit Requisiten/Symbolen nachstellen und Quellenbezug erläutern.',
      we: 'Religion / Werte und Normen: Moralisches Dilemma mit Handlungsalternativen visualisieren.',
      ku: 'Kunst: Einstellungsgrößen, Perspektive und Lichtführung gezielt zur Bedeutungssteuerung nutzen.',
      nw: 'Biologie / Chemie: Stationen eines Kreislaufs oder Alltagsphänomens als kommentierte Fotostrecke.',
    },
    tools: [
      'Smartphone- oder Tablet-Kamera',
      'Storyboard-Vorlage (Papier oder digital)',
      'Präsentations-, Layout- oder Comic-Anwendung',
    ],
    sisterApp: {
      name: 'StoryboardDesigner',
      url: 'https://sbd.haak3.de',
      note: 'Unterstützt die Planung von Einstellungen und Bildfolgen vor dem Fotografieren.',
    },
    didacticWarning:
      'Persönlichkeitsrechte wahren: Keine unbeteiligten Personen fotografieren; auf Wunsch mit Figuren, Modellen oder Detailaufnahmen ohne Gesichter arbeiten.',
    productCriteria: [
      'Fachliche Stimmigkeit und roter Faden der Bildfolge',
      'Bewusster Einsatz von Einstellungsgrößen und Kameraperspektiven',
      'Prägnantes Zusammenspiel von Bild und Text / Sprechblasen',
      'Nachvollziehbare Begründung der gestalterischen Entscheidungen',
    ],
    evidenceCodes: ['E04', 'E02'],
    aiAffinity: ['K01', 'K02'],
    legalCategory: 'dp',
  },
  {
    id: 'post',
    fbgId: 'social-media-post',
    fbgCriteriaIds: [
      'attraktives-und-ansprechendes-design-farben-schriftart-bilder',
      'verstandliche-und-pragnante-formulierung-der-botschaft',
      'sinnvolle-aufteilung-in-bild-und-textelemente-slides',
      'korrekte-umsetzung-der-bildformate-und-zeichenbegrenzungen',
      'passende-auswahl-relevanter-hashtags-mindestens-3-maximal-10',
    ],
    title: 'Social Media Post',
    category: 'fo',
    shortDescription:
      'Ein komplexer Fachsachverhalt wird in einer geschützten Offline-Simulation als mehrteiliger Info-Post (Karussell) zielgruppengerecht verdichtet und medienkritisch reflektiert.',
    subjectGroupFit: fit(3, 1, 2, 3, 2, 2, 1, 2),
    minGrade: 7,
    timeNeeded: 1,
    techNeeded: 1,
    aiLevelNeeded: 0,
    socialForms: 'EG',
    k4: ['o', 'r', 'k'],
    competencyTags: ['ko', 'ge', 'ur', 'fw'],
    mediaCompetence: 'Produzieren & Präsentieren',
    taskDu:
      'Gestalte in einer Offline-Vorlage einen Info-Post oder ein Slide-Karussell (3 bis 5 Kacheln) zu {T}, das Gleichaltrige fachlich korrekt informiert. Ergänze Begleittext und Quellenangaben und begründe im Kurzkommentar, was du vereinfacht hast – und wo Vereinfachung auf Plattformen problematisch wird.',
    taskSie:
      'Gestalten Sie in einer Offline-Simulationsumgebung ein Info-Karussell (3 bis 5 Slides) zu {T}, das komplexe Fachinhalte zielgruppengerecht aufbereitet. Ergänzen Sie Begleittext und Quellenbelege und reflektieren Sie schriftlich bzw. im Kurzgespräch Chancen und Grenzen medialer Verdichtung.',
    variants:
      'Faktencheck-Variante (K 04): Einen fehlerhaften (oder KI-generierten) Behauptungs-Post fachlich widerlegen und als Richtigstellungs-Karussell aufbereiten; analog auf quadratischen Papierkacheln möglich.',
    steps: [
      'Fachkern bestimmen: Welche drei bis vier Kernaussagen müssen trotz Kürze fachlich präzise bleiben?',
      'Dramaturgie der Kacheln planen (Aufhänger/Leitfrage → Erklärung/Grafik → Beispiel/Einordnung → Quellen).',
      'Post-Simulation lokal erstellen (eigene Zeichnung/Grafik, lizenzfreie oder eigene Fotos, knapper Begleittext).',
      'Galeriegang oder Kurzpräsentation in der Lerngruppe durchführen.',
      'Medienkritische Reflexion: Welche Details fielen der Kürzung zum Opfer und wie wirken Aufmerksamkeitsmechanismen?',
    ],
    example:
      'Politik / Geschichte Jg. 9: Fünfteiliges Aufklärungs-Karussell zu einer historischen Quelle oder einer Statistik zum Klimawandel – inklusive Quellen-Slide und Reflexion über populistische Verkürzungen.',
    subjectHints: {
      de: 'Deutsch: Sachtextkomprimierung, Buchtipp oder Analyse sprachlicher Framing-Strategien.',
      gesch: 'Geschichte: Quelleneinordnung oder Faktencheck zu einem Geschichtsmythos.',
      pol: 'Politik / Wirtschaft: Politisches Entscheidungsverfahren oder Verbraucherinfo verständlich visualisieren.',
      nw: 'Biologie / Chemie / Physik: Alltagsmythos naturwissenschaftlich prüfen (Mythbuster-Karussell).',
      ku: 'Kunst: Typografie, Bild-Text-Hierarchie und Farbwirkung bewusst einsetzen.',
    },
    tools: [
      'lokale Social-Media-Simulationsumgebung (ohne Konto)',
      'Präsentations- oder Grafikprogramm',
      'quadratische Kartonkacheln (analog)',
    ],
    sisterApp: {
      name: 'SocialMediaCreator',
      url: 'https://smc.haak3.de',
      note: 'Erstellt fiktive Social-Media-Posts lokal im Browser ohne echte Plattformkonten.',
    },
    didacticWarning:
      'Niemals echte soziale Netzwerke oder private Accounts der Lernenden verlangen – ausschließlich lokale Mock-ups oder Papierformate verwenden.',
    productCriteria: [
      'Fachliche Richtigkeit trotz prägnanter Verdichtung',
      'Sinnvoller dramaturgischer Aufbau der Kacheln (Bild-Text-Zusammenspiel)',
      'Nachvollziehbare Quellenangaben',
      'Kritische Reflexion der gewählten Vereinfachungen und Zielgruppenwirkung',
    ],
    evidenceCodes: ['E01', 'E02'],
    aiAffinity: ['K01', 'K02', 'K04'],
    legalCategory: 'dp',
  },
  {
    id: 'prof',
    fbgId: 'social-media-profil',
    fbgCriteriaIds: [
      'konsistente-und-ansprechende-profil-asthetik',
      'klare-und-ubersichtliche-struktur-der-inhalte',
      'authentische-und-zielgruppenrelevante-darstellung-der-inhalte',
      'kreative-und-inhaltlich-passende-bildunterschriften',
    ],
    fbgCustomCriteria: [
      {
        id: 'pic_prof_quellenbelege',
        label: 'fachliche Stimmigkeit und nachgewiesene Text-/Quellenbelege für alle Profilelemente',
      },
    ],
    title: 'Social Media Profil',
    category: 'fo',
    shortDescription:
      'Lernende entwerfen ein fiktives Profil für eine literarische Figur, historische Akteurin oder fachliche Entität (z. B. chemisches Element, Organ) mit Biografie, Beitragsverlauf und Interaktionen.',
    subjectGroupFit: fit(3, 0, 2, 3, 2, 2, 0, 1),
    minGrade: 6,
    timeNeeded: 2,
    techNeeded: 1,
    aiLevelNeeded: 0,
    socialForms: 'EG',
    k4: ['r', 'k'],
    competencyTags: ['re', 'ge', 'fw', 'ur'],
    mediaCompetence: 'Produzieren & Präsentieren',
    taskDu:
      'Erstelle in einer Offline-Vorlage ein fiktives Profil zu {T}: aussagekräftige Kurzbiografie, mindestens vier zeitlich geordnete Beiträge zu Wendepunkten sowie drei fachlich stimmige Kommentare anderer beteiligter Figuren oder Akteure. Belege jedes Element im Begleitblatt mit Text- oder Fachquellen.',
    taskSie:
      'Erstellen Sie in einer Offline-Simulationsvorlage ein fiktives Profil zu {T}: Kurzbiografie, mindestens vier chronologisch begründete Beiträge zu Schlüsselstationen sowie drei fachlich stimmige Interaktionen relevanter Akteure. Belegen Sie sämtliche Angaben in einem Quellenkommentar.',
    variants:
      'Vernetzte Klassen-Aufgabe: Verschiedene Gruppen gestalten Profile unterschiedlicher Akteure (z. B. Figuren eines Dramas oder Konfliktparteien) und verfassen auf Papier/Vorlage begründete Kommentare untereinander.',
    steps: [
      'Figur, historischen Akteur oder Fachgegenstand auswählen und Kernmerkmale mit Belegstellen zusammentragen.',
      'Steckbrief/Biografie sowie zentrale Stationen oder Eigenschaften zeitlich bzw. sachlogisch gliedern.',
      'Beiträge, Bildmotive und wechselseitige Kommentare anderer Akteure in der lokalen Vorlage ausarbeiten.',
      'Belegblatt ergänzen: Welches Detail stützt sich auf welche Textstelle, Quelle oder Fachinformation?',
      'Profil präsentieren und im Kurzgespräch Grenzen der modernen Darstellungsform reflektieren (Anachronismus-Check).',
    ],
    example:
      'Chemie Jg. 8 („Profil der Elemente“): Steckbrief eines chemischen Elements mit „Beziehungen“ (Reaktionspartnern), Alltagsauftritten und Sicherheitswarnungen – oder Deutsch Jg. 9: Figurenprofil zu „Der Besuch der alten Dame“ mit Belegstellen.',
    subjectHints: {
      de: 'Deutsch: Figurencharakteristik und Beziehungsgeflecht einer Ganzschrift sichtbar machen.',
      fs: 'Fremdsprachen: Charakter- oder Regionenprofil in der Zielsprache gestalten.',
      gesch: 'Geschichte: Historische Akteursgruppen mit expliziter Reflexion über Anachronismen darstellen.',
      nw: 'Biologie / Chemie: Organe, Tierarten oder chemische Elemente mit Eigenschaften und Wechselwirkungen porträtieren.',
    },
    tools: [
      'lokaler Social-Media-Simulator',
      'Präsentationssoftware oder Plakatvorlage (analog)',
    ],
    sisterApp: {
      name: 'SocialMediaCreator',
      url: 'https://smc.haak3.de',
      note: 'Bietet lokale Profil- und Beitragsansichten ohne Online-Veröffentlichung.',
    },
    didacticWarning:
      'Keine realen Accounts anlegen. Im Geschichtsunterricht den Unterschied zwischen historischer Quelle und heutigem Kommunikationsformat ausdrücklich reflektieren.',
    productCriteria: [
      'Fachliche Richtigkeit und Text-/Quellenbelege aller Profilelemente',
      'Stimmige Entwicklung über die zeitliche Beitragsfolge hinweg',
      'Treffsichere Darstellung von Beziehungen in den Akteurs-Kommentaren',
      'Reflektierte Einordnung von Chancen und Grenzen der Profil-Metapher',
    ],
    evidenceCodes: ['E02', 'E01'],
    aiAffinity: ['K01', 'K02'],
    legalCategory: 'dp',
  },
  {
    id: 'comic',
    fbgId: 'comic',
    fbgCriteriaIds: [],
    fbgCustomCriteria: [
      {
        id: 'pic_comic_fachlichkeit',
        label: 'fachliche Richtigkeit, Vollständigkeit und Verständlichkeit für die Zielgruppe',
      },
      {
        id: 'pic_comic_leserichtung',
        label: 'Lesbarkeit, klare Leserichtung und sinnvolles Zusammenspiel von Bild und Text',
      },
      {
        id: 'pic_comic_prozess',
        label: 'Begründung gestalterischer Entscheidungen und nachvollziehbare Prozessdokumentation (Storyboard, Entwürfe)',
      },
    ],
    title: 'Comic',
    category: 'fo',
    shortDescription:
      'Lernende ordnen Bilder, Panels, Sprechblasen und Bildunterschriften zu einer klaren Abfolge an, um fachliche Inhalte erzählerisch und visuell verdichtet zu vermitteln.',
    subjectGroupFit: fit(3, 1, 2, 3, 2, 3, 0, 1),
    minGrade: 4,
    timeNeeded: 2,
    techNeeded: 0,
    aiLevelNeeded: 0,
    socialForms: 'EG',
    k4: ['r', 'o', 'l'],
    competencyTags: ['ge', 'sc', 'ko', 're'],
    mediaCompetence: 'Produzieren & Präsentieren',
    taskDu:
      'Gestaltet bzw. gestalte einen Erklärcomic zu {T} in 8 bis 10 Panels. Entwerft vorab ein Storyboard, verbindet Bild und Text (Sprechblasen, Bildunterschriften) gezielt für eure Zielgruppe und begründet eure gestalterischen Entscheidungen.',
    taskSie:
      'Entwickeln Sie einen fachlichen Comic zu {T} in 8 bis 10 Panels. Planen Sie Szenen, Bildausschnitte und Dialoge vorab in einem Storyboard, sorgen Sie für ein stimmiges Zusammenspiel von Bild und Text und begründen Sie Ihre gestalterischen Entscheidungen.',
    variants:
      'Analog auf Papier oder Zeichenkarton oder digital im Comic-Editor; als Erklärcomic für jüngere Jahrgänge oder als kontroverse Perspektivgeschichte.',
    steps: [
      'Inhalte klären, auf Kernaussagen verdichten und Handlungs- oder Argumentationslinie festlegen.',
      'Storyboard mit Szenen, Bildausschnitten, Sprechblasen und Leserichtung entwerfen.',
      'Figuren, Schauplätze und Panels analog oder digital ausarbeiten.',
      'Bild-Text-Zusammenspiel, Kontraste, Lesbarkeit und fachliche Richtigkeit im Peer-Check prüfen.',
      'Comic präsentieren und zentrale gestalterische Entscheidungen sowie den Arbeitsprozess begründen.',
    ],
    example:
      'Biologie Jg. 8 („Der Weg eines Apfelstücks durch die Verdauung“): Lernende gestalten einen 8- bis 10-Panel-Erklärcomic für einen jüngeren Jahrgang samt Storyboard, Fachbegriffen und Begründung der Panelübergänge.',
    subjectHints: {
      de: 'Deutsch: Erzählende oder argumentative Verdichtung und Zusammenspiel von Bild und Dialog erproben.',
      fs: 'Fremdsprachen: Alltags- oder Literaturdialoge in der Zielsprache visuell erzählen.',
      gesch: 'Geschichte: Historische Zusammenhänge oder Multiperspektivität in Panel-Folgen verdichten.',
      bio: 'Biologie: Abläufe (z. B. Verdauung, Stoffwechsel) adressatengerecht als Erklärcomic darstellen.',
      ku: 'Kunst: Panelaufbau, Einstellungsgrößen, Kontraste und Leserichtung gezielt gestalten.',
    },
    tools: [
      'Papier und Stifte (analog)',
      'Storyboard-Vorlage',
      'digitales Zeichenprogramm oder Comic-/Präsentationswerkzeug',
    ],
    sisterApp: {
      name: 'StoryboardDesigner',
      url: 'https://sbd.haak3.de',
      note: 'Unterstützt das Entwerfen von Panels, Bildausschnitten und Dialogen vor der Umsetzung.',
    },
    didacticWarning:
      'Auf klare Leserichtung, ausreichende Kontraste und Lesbarkeit achten; bei Gruppenarbeiten individuelle Beiträge über Storyboard und Entwürfe sichtbar halten.',
    productCriteria: [
      'Fachliche Richtigkeit, Vollständigkeit und Verständlichkeit für die Zielgruppe',
      'Lesbarkeit und klare Leserichtung',
      'Sinnvolles Zusammenspiel von Bild und Text',
      'Begründung gestalterischer Entscheidungen und nachvollziehbarer Arbeitsprozess (Storyboard, Entwürfe)',
    ],
    evidenceCodes: ['E02', 'E04'],
    aiAffinity: ['K01', 'K02'],
    legalCategory: 'dp',
  },

  // =========================================================================
  // 3. AUDIOPRODUKTE (3)
  // =========================================================================
  {
    id: 'pod',
    fbgId: 'podcast',
    fbgCriteriaIds: [
      'wirkungsvolle-eroffnung-catching-ear-opener',
      'klar-erkennbare-sinnvolle-struktur-der-einzelnen-teile',
      'logischer-und-zusammenhangender-verlauf-fragestellung-spannungsbogen-inh',
      'ausgewogener-anteil-der-einzelnen-sprecher',
      'sauberer-schnitt',
      'aussprache',
      'freies-sprechen',
    ],
    title: 'Podcast',
    category: 'au',
    shortDescription:
      'Eine strukturierte Audiofolge (Fachgespräch, Experteninterview oder Feature), in der Lernende ein Thema aus mehreren Perspektiven frei sprechend hörbar machen.',
    subjectGroupFit: fit(3, 2, 2, 3, 3, 2, 1, 2),
    minGrade: 4,
    timeNeeded: 2,
    techNeeded: 1,
    aiLevelNeeded: 0,
    socialForms: 'EG',
    k4: ['o', 'l', 'k'],
    competencyTags: ['ko', 're', 'fw', 'ur'],
    mediaCompetence: 'Produzieren & Präsentieren',
    taskDu:
      'Produziert eine Podcast-Folge (4 bis 7 Minuten) zu {T} – z. B. als kontroverses Fachgespräch oder Experteninterview. Arbeitet mit einem Stichwort-Redaktionsplan statt abgelesenem Volltext, achtet auf ausgewogene Redeanteile und reicht euren Redaktionsplan samt Quellenliste mit ein.',
    taskSie:
      'Produzieren Sie eine Podcast-Episode (5 bis 8 Minuten) zu {T} – etwa als analytisches Fachgespräch oder Experteninterview. Sprechen Sie frei anhand eines Stichwort-Redaktionsplans, achten Sie auf ausgewogene Gesprächsanteile und reichen Sie Redaktionsplan sowie Quellenverzeichnis ein.',
    variants:
      'Grundschule: kurzes Hörrätsel oder Sach-Hörbeitrag (2 Min.); Fremdsprachen: Podcast-Episode in der Zielsprache; Einzelarbeit: Audio-Kolumne; One-Take-Aufnahme ohne Schnittsoftware möglich.',
    steps: [
      'Leitfrage, Folgenformat (Interview, Kontroverse, Erklär-Feature) und Rollen im Redaktionsteam klären.',
      'Fachrecherche durchführen und einen Stichwort-Ablaufplan (Intro/Hör-Einstieg, Hauptteile, Fazit) erstellen – kein Wort-für-Wort-Ableseskript.',
      'Kurze Probeaufnahme (30 Sek.) auf Raumhall, Mikrofonabstand und freies Sprechen testen.',
      'Hauptaufnahme einsprechen und bei Bedarf behutsam schneiden (lizenzfreie Jingles nur sparsam nutzen).',
      'Audiodatei mit Redaktionsplan und Quellen abgeben sowie im Unterricht auszugsweise vorstellen.',
    ],
    example:
      'Erdkunde Jg. 8 („Europas Meere unter Druck“): Dreierteams gestalten eine Schulradio-Folge zu Aquakulturen in Norwegen aus Sicht von Fischerei, Meeresbiologie und Verbraucherinnen – frei gesprochen anhand eines einseitigen Ablaufplans.',
    subjectHints: {
      all: 'Fächerübergreifend einsetzbar – von der Buchbesprechung bis zur Technikfolgenabschätzung.',
      fs: 'Fremdsprachen: Authentischer Sprechanlass (z. B. Teen Podcast zu Austausch, Kultur oder Lektüre).',
      ma: 'Mathematik: „Mathe im Alltag“ – wie Statistiken täuschen oder Algorithmen Entscheidungen treffen.',
      gw: 'Geschichte / Politik: Kontroverse Perspektiven auf eine Streitfrage hörbar gegenüberstellen.',
    },
    tools: [
      'Sprachmemos / Audioaufnahme auf Tablet oder Smartphone',
      'einfaches Audioschnitt-Programm (optional bei One-Take)',
      'Stichwort-Redaktionsplan',
    ],
    sisterApp: {
      name: 'TalkCreator',
      url: 'https://talkcreator.haak3.de',
      note: 'Hilft beim Strukturieren von Gesprächsphasen, Rollen und Stichwortkarten.',
    },
    productCriteria: [
      'Fachliche Tiefe, Differenzierung und korrekte Quellenbasis',
      'Klarer Spannungsbogen vom Einstieg bis zum Fazit',
      'Freies, natürliches Sprechen (kein Ablesen) und ausgewogene Redeanteile',
      'Gut verständliche Tonaufnahme und stimmiger Schnitt',
    ],
    evidenceCodes: ['E04', 'E02'],
    aiAffinity: ['K01', 'K02', 'K03'],
    legalCategory: 'dp',
  },
  {
    id: 'hoer',
    fbgId: 'hoerspiel-und-hoerbuch',
    fbgCriteriaIds: [
      'eigenstandig-entwickelte-oder-rechtlich-einwandfrei-vertonte-geschichte',
      'beachtung-des-urheberrechts-und-einholung-erforderlicher-einwilligungen',
      'selbst-hergestellte-gerausche-und-musik',
      'gute-tonqualitat-und-sauberer-schnitt-entfernung-von-nebengerauschen-und',
      'freie-und-empathische-gestaltung-der-dialoge',
    ],
    title: 'Hörspiel und Hörbuch',
    category: 'au',
    shortDescription:
      'Literarische Texte, historische Szenen oder Sachthemen werden durch Sprechgestaltung, Rollenverteilung und selbst erzeugte Geräusche akustisch inszeniert und gedeutet.',
    subjectGroupFit: fit(3, 0, 1, 2, 2, 3, 0, 1),
    minGrade: 3,
    timeNeeded: 3,
    techNeeded: 1,
    aiLevelNeeded: 0,
    socialForms: 'G',
    k4: ['r', 'l', 'o'],
    competencyTags: ['ge', 'ko', 're'],
    mediaCompetence: 'Produzieren & Präsentieren',
    taskDu:
      'Gestaltet ein kurzes Hörspiel (3 bis 6 Minuten) zu {T}. Verfasst ein Hörspielmanuskript mit Regie- und Geräuschanweisungen, erzeugt passende Klänge selbst und erläutert im Begleitkommentar, welche Deutung eure akustische Inszenierung hervorhebt.',
    taskSie:
      'Inszenieren Sie ein Hörspiel (4 bis 7 Minuten) zu {T}. Erstellen Sie ein Hörspielskript mit Sprech- und Klangregie, setzen Sie Geräusche und Stimmführung gezielt ein und begründen Sie Ihre Deutungsentscheidungen im Regiekommentar.',
    variants:
      'Grundschule & Förderschule: ausdrucksstarke Hörbuch-Lesung einer Textstelle mit Geräuschekiste live im Klassenraum; Sek I/II: Leerstellen einer Lektüre als Hörspielszene ausgestalten.',
    steps: [
      'Vorlage analysieren: Welche Stimmung, welcher Konflikt und welche Figurenzeichnung sollen hörbar werden?',
      'Hörspielskript mit Dialogen, Sprechtempo-/Betonungshinweisen und Geräuschspuren schreiben.',
      'Alltagsgeräusche (Foley-Sounds) selbst erzeugen und Rollen sprecherisch proben.',
      'Szenen aufnehmen und bei Mehrspurarbeit zusammenfügen (Urheberrecht bei Musik strikt beachten).',
      'Hörpräsentation im Kurs mit kurzer Erläuterung der Regie- und Deutungsentscheidungen.',
    ],
    example:
      'Deutsch Jg. 6 (Balladen / Erzähltexte): Kleingruppen vertonen eine Ballade mit selbst erzeugten Alltagsgeräuschen und kontrastierender Stimmführung und begründen, wie Tempo und Pausen den Wendepunkt markieren.',
    subjectHints: {
      de: 'Deutsch: Literarische Deutung durch Stimmführung, Pausen und Klangkulisse hörbar machen.',
      fs: 'Fremdsprachen: Radio Play zur Schulung von Aussprache, Intonation und Ausdruck in der Zielsprache.',
      mu: 'Musik: Klanggeschichten, Geräuschkomposition (Foley) und musikalische Leitmotivik verbinden.',
      we: 'Religion / Werte und Normen: Gleichnisse oder Dilemmageschichten perspektivisch vertonen.',
    },
    tools: [
      'Audioaufnahme auf Tablet/Smartphone',
      'Alltagsgegenstände / Instrumente für Live-Geräusche',
      'optional Audioschnitt-Anwendung',
    ],
    productCriteria: [
      'Schlüssige Deutung bzw. fachliche Stimmigkeit der Szene',
      'Ausdrucksstarke, rollenangemessene Stimm- und Sprechgestaltung',
      'Gezielter, urheberrechtskonformer Einsatz selbst erzeugter Geräusche',
      'Durchdachtes Hörspielskript und begründete Regieentscheidungen',
    ],
    evidenceCodes: ['E04', 'E02'],
    aiAffinity: ['K01', 'K02'],
    legalCategory: 'dp',
  },
  {
    id: 'mus',
    fbgId: 'musikalisches-kreativprojekt',
    fbgCriteriaIds: [
      'originalitat-der-musikalischen-interpretation',
      'technische-qualitat-der-umsetzung',
      'uberzeugende-und-adressatengerechte-prasentation',
      'reflektierter-umgang-mit-dem-eigenen-kreativen-prozess',
      'ausdrucksstarke-musikalische-gestaltung',
      'klare-und-nachvollziehbare-verbindung-zwischen-text-und-musik',
    ],
    title: 'Musikalisches Kreativprojekt',
    category: 'au',
    shortDescription:
      'Lernende vertonen, komponieren oder rappen fachliche bzw. literarische Inhalte – mit Instrumenten, Loop-Werkzeugen oder reflektiert dokumentierter Unterstützung.',
    subjectGroupFit: fit(2, 1, 1, 1, 1, 3, 1, 1),
    minGrade: 3,
    timeNeeded: 3,
    techNeeded: 1,
    aiLevelNeeded: 0,
    socialForms: 'G',
    k4: ['r', 'l', 'o'],
    competencyTags: ['ge', 'ko', 'ur'],
    mediaCompetence: 'Produzieren & Präsentieren',
    taskDu:
      'Entwickelt einen Song, Rap oder eine Klangkomposition zu {T}. Achtet darauf, dass musikalische Stimmung, Rhythmus und Text den Fachinhalt treffend tragen, führt oder spielt euer Stück vor und erläutert eure kompositorischen Entscheidungen.',
    taskSie:
      'Entwickeln Sie eine musikalische Komposition, Vertonung oder Song-Interpretation zu {T}. Verbinden Sie fachliche bzw. textliche Aussage und musikalische Parameter stimmig, präsentieren Sie das Ergebnis und begründen Sie Ihre Gestaltungsentscheidungen.',
    variants:
      'Rein akustisch mit Klasseninstrumenten/Bodypercussion, digital mit Loop-Sequenzern oder im Fach Musik als kritische Analyse & eigene Weiterbearbeitung eines KI-generierten Begleit-Playbacks.',
    steps: [
      'Inhaltlichen Kern (z. B. Gedichtstimmung, historisches Motiv oder Fachbegriffe) und musikalische Ausdrucksmittel festlegen.',
      'Text bzw. Ablaufstruktur sowie Rhythmus, Harmonik oder Klangfarben entwerfen.',
      'Arrangement mit Instrumenten, Stimme oder Loop-Software erarbeiten und nach Zwischenfeedback verfeinern.',
      'Live aufführen oder sauber aufnehmen.',
      'Gestaltungsentscheidungen (Tempo, Instrumentation, Text-Musik-Bezug, ggf. Werkzeugnutzung) im Kurzgespräch reflektieren.',
    ],
    example:
      'Musik / Deutsch Jg. 8: Vertonung eines Großstadtgedichts als Spoken-Word-Track mit selbst eingespielten Rhythmus-Loops – im Kolloquium begründet die Gruppe Tonart-, Tempo- und Strukturwechsel.',
    subjectHints: {
      mu: 'Musik: Songwriting, Filmmusik zu einer Stummfilmszene oder Stilkopie mit Parameteranalyse.',
      de: 'Deutsch: Lyrik-Vertonung oder Rap-Adaption zur Sichtbarmachung von Metrum und Stimmung.',
      fs: 'Fremdsprachen: Songtext in der Zielsprache verfassen und rhythmisch vortragen.',
    },
    tools: [
      'Klasseninstrumente / Stimme / Bodypercussion',
      'Audio- und Loop-Programme auf Tablets',
      'Notations- oder Textblatt',
    ],
    productCriteria: [
      'Stimmige Verbindung zwischen fachlicher/textlicher Aussage und Musik',
      'Musikalische Ausdruckskraft, Rhythmus- und Gestaltungssicherheit',
      'Sorgfältige Aufführung bzw. Aufnahmequalität',
      'Nachvollziehbare Reflexion der kompositorischen Entscheidungen',
    ],
    evidenceCodes: ['E04', 'E02'],
    aiAffinity: ['K01', 'K02', 'K04'],
    legalCategory: 'dp',
  },

  // =========================================================================
  // 4. VIDEOPRODUKTE (4)
  // =========================================================================
  {
    id: 'film',
    fbgId: 'kurzfilm',
    fbgCriteriaIds: [
      'sinnvoller-einsatz-filmischer-mittel-in-produktion-und-nachbearbeitung-e',
      'kreative-umsetzung',
      'angemessenes-verhaltnis-und-zusammenspiel-auf-inhaltlicher-und-filmische',
      'nachvollziehbare-erkennbare-umsetzung-der-wirkungsabsicht',
    ],
    title: 'Kurzfilm',
    category: 'vi',
    shortDescription:
      'Ein Thema, Experiment oder Text wird mit bewussten filmischen Mitteln (Storyboard, Einstellungsgrößen, Montage, Ton) als Kurz-, Dokumentar- oder Stop-Motion-Film umgesetzt.',
    subjectGroupFit: fit(3, 0, 2, 2, 2, 3, 1, 1),
    minGrade: 5,
    timeNeeded: 3,
    techNeeded: 1,
    aiLevelNeeded: 0,
    socialForms: 'G',
    k4: ['r', 'l', 'o'],
    competencyTags: ['ge', 'ko', 're'],
    mediaCompetence: 'Produzieren & Präsentieren',
    taskDu:
      'Dreht einen Kurz- oder Stop-Motion-Film (2 bis 4 Minuten) zu {T}. Plant vorab mit einem Storyboard, nutzt mindestens vier unterschiedliche Einstellungsgrößen bewusst und reicht euer Storyboard samt Aufgabenverteilung zur Filmvorführung ein.',
    taskSie:
      'Realisieren Sie einen Kurz- oder Dokumentarfilm (2 bis 4 Minuten) zu {T}. Planen Sie mit einem verbindlichen Storyboard, setzen Sie filmische Gestaltungsmittel gezielt zur Bedeutungssteuerung ein und erläutern Sie Ihre Montageentscheidungen bei der Präsentation.',
    variants:
      'Lege-Trick oder Stop-Motion (ideal für Naturwissenschaften und Datenschutz ohne Gesichter); One-Shot-Film in einer Doppelstunde als zeitsparende Variante.',
    steps: [
      'Kernaussage, Filmform (Szenisch, Dokumentation, Legetrick/Stop-Motion) und Rollen im Filmteam festlegen.',
      'Drehbuch und Storyboard mit Einstellungsgrößen, Kamerabewegung und Tonspur ausarbeiten (Zwischencheck durch Lehrkraft).',
      'Dreharbeiten unter Beachtung von Ruhe, Licht, Tonverständlichkeit und Persönlichkeitsrechten durchführen.',
      'Schnitt und Nachvertonung (nur lizenzfreie oder eigene Musik/Geräusche).',
      'Film präsentieren und Wirkungsabsicht anhand ausgewählter Einstellungen erläutern.',
    ],
    example:
      'Kunst / Deutsch Jg. 10: Zweieinhalbminütiger Kurzfilm zu einer Parabel mit mindestens fünf bewussten Einstellungswechseln – das Storyboard wird vor Drehbeginn kurz abgenommen.',
    subjectHints: {
      ku: 'Kunst: Filmsprache (Perspektive, Licht, Montage, Kadrierung) gezielt erproben.',
      de: 'Deutsch: Kurzgeschichte verfilmen oder inneren Konflikt filmisch übersetzen.',
      fs: 'Fremdsprachen: Alltagsszene, Nachrichtensendung oder Kurzreportage in der Zielsprache.',
      nw: 'Naturwissenschaften: Stop-Motion-Film zu Mitose, Enzymwirkung oder Plattenverschiebung.',
      gesch: 'Geschichte: Kritische Mini-Dokumentation zu einem lokalen Erinnerungsort.',
    },
    tools: [
      'Tablet- oder Smartphone-Kamera (ggf. einfaches Stativ)',
      'Storyboard-Vorlage',
      'Videoschnitt- oder Stop-Motion-App',
    ],
    sisterApp: {
      name: 'StoryboardDesigner',
      url: 'https://sbd.haak3.de',
      note: 'Erleichtert das Anlegen von Einstellungen, Texten und Regiehinweisen vor dem Dreh.',
    },
    didacticWarning:
      'Persönlichkeits- und Urheberrechte beachten: Nur mit Einverständnis filmen, keine unbeteiligten Personen im Hintergrund erfassen und ausschließlich lizenzfreie/eigene Musik verwenden.',
    productCriteria: [
      'Stimmiges Zusammenspiel von Fachinhalt und filmischer Gestaltung',
      'Bewusster Einsatz von Einstellungsgrößen, Perspektiven und Schnitt',
      'Verständlicher Ton und saubere technische Ausführung',
      'Nachvollziehbares Storyboard und faire Aufgabenteilung im Team',
    ],
    evidenceCodes: ['E04', 'E02'],
    aiAffinity: ['K01', 'K02'],
    legalCategory: 'dp',
  },
  {
    id: 'kam',
    fbgId: 'vorgangsanalyse-mit-der-kamera-app',
    fbgCriteriaIds: [
      'uberzeugende-qualitat-der-aufnahmen-z-b-stabilitat',
      'passgenaue-auswahl-der-zeitlupen-oder-zeitrafferfunktion-fur-den-jeweili',
      'angemessene-tiefe-der-analyse',
      'nachvollziehbarkeit-der-beschriebenen-beobachtungen',
      'adressatenangemessene-visuelle-und-didaktische-aufbereitung-z-b-diagramm',
    ],
    title: 'Vorgangsanalyse mit der Kamera-App',
    category: 'vi',
    shortDescription:
      'Reale Bewegungs- oder Prozessabläufe werden per Zeitlupe, Zeitraffer oder Serienbild selbst aufgenommen, in Phasen zerlegt und mit Fachbegriffen ausgewertet.',
    subjectGroupFit: fit(0, 2, 3, 1, 0, 1, 3, 1),
    minGrade: 5,
    timeNeeded: 1,
    techNeeded: 1,
    aiLevelNeeded: 0,
    socialForms: 'EG',
    k4: ['k', 'o'],
    competencyTags: ['ek', 'ha', 'fw', 'ur'],
    mediaCompetence: 'Analysieren & Reflektieren',
    taskDu:
      'Nehmt einen realen Vorgang zu {T} mit Zeitlupe, Zeitraffer oder Serienbild stabil auf. Zerlegt die Aufnahme in ihre entscheidenden Phasen, markiert Beobachtungsmerkmale im Standbild und erklärt den Ablauf fachsprachlich präzise.',
    taskSie:
      'Erfassen Sie einen Vorgang zu {T} per Zeitlupe, Zeitraffer oder Serienbild. Extrahieren Sie die relevanten Prozessphasen anhand markierter Standbilder und werten Sie Beobachtungen, Ursachen und Optimierungsansätze fachsprachlich aus.',
    variants:
      'Ausgabe als beschriftete Standbild-Tafel mit Kraft-/Bewegungspfeilen oder als zweiminütiger eingesprochener Analyse-Screencast; Aufnahmen nach der Auswertung datenschutzkonform löschen.',
    steps: [
      'Untersuchungsfrage und Beobachtungskriterien zum Vorgang festlegen.',
      'Kameramodus (Zeitlupe, Zeitraffer, Serienbild), festen Standort und Maßstab im Bild wählen.',
      'Vorgang durchführen und aus stabiler seitlicher Perspektive aufnehmen.',
      'Schlüsselbilder auswählen, Phasen/Winkel/Veränderungen markieren und fachlich auswerten.',
      'Ergebnisse kurz präsentieren und Mess- bzw. Beobachtungsgrenzen reflektieren.',
    ],
    example:
      'Sport Jg. 8 (Weitsprung oder Korbleger) bzw. Physik Jg. 8 (elastischer Stoß / Pendelbewegung): Tandems analysieren drei Phasen am eigenen Zeitlupenvideo und leiten begründete Korrekturhinweise bzw. Gesetzmäßigkeiten ab.',
    subjectHints: {
      sp: 'Sport: Bewegungsanalyse (Vorbereitungs-, Haupt- und Endphase) mit konkretem Technik-Coaching.',
      ph: 'Physik: Beschleunigte Bewegung, Wurfparabel oder Schwingung bildweise ausmessen.',
      ch: 'Chemie: Reaktionsverlauf, Kristallisation oder Diffusion im Zeitraffer dokumentieren.',
      bio: 'Biologie: Keimung im Zeitraffer oder tierische/menschliche Bewegungsabläufe untersuchen.',
      ma: 'Mathematik: Funktionale Zusammenhänge (z. B. Füllkurven oder Wurfparabeln) aus Videodaten modellieren.',
    },
    tools: [
      'Tablet- oder Smartphone-Kamera (Zeitlupe / Zeitraffer / Serienbild)',
      'Bildmarkierungs- oder Präsentationswerkzeug',
    ],
    didacticWarning:
      'Im Sportunterricht nur in abgestimmten Tandems filmen; Aufnahmen von Mitschülerinnen und Mitschülern verbleiben lokal auf Schulgeräten und werden nach Abschluss gelöscht.',
    productCriteria: [
      'Stabile, für die Fragestellung aussagekräftige Kameraperspektive und Moduswahl',
      'Treffsichere Auswahl und Markierung der relevanten Prozessphasen',
      'Präzise fachliche Deutung unter korrekter Verwendung von Fachbegriffen',
      'Nachvollziehbare Schlussfolgerungen bzw. Fehler-/Optimierungsanalyse',
    ],
    evidenceCodes: ['E03', 'E04'],
    aiAffinity: ['K01', 'K02'],
    legalCategory: 'pr',
  },
  {
    id: 'erkl',
    fbgId: 'erklaerfilme-erstellen-verbessern-und-remixen',
    fbgCriteriaIds: [
      'logischer-aufbau',
      'zusammenhangende-struktur',
      'sinnhafte-gestaltung',
      'angemessene-und-ubersichtliche-bearbeitung',
    ],
    fbgCustomCriteria: [
      {
        id: 'pic_erkl_fachkorrektheit',
        label: 'fachliche Richtigkeit, Verständlichkeit und begründete didaktische Verbesserungen',
      },
    ],
    title: 'Erklärfilme erstellen, verbessern und remixen',
    category: 'vi',
    shortDescription:
      'Lernende produzieren ein eigenes kompaktes Erklärvideo (z. B. Legetrick/Screencast) oder unterziehen ein vorhandenes Video einem Fachcheck und erweitern es interaktiv.',
    subjectGroupFit: fit(2, 3, 3, 2, 1, 2, 1, 3),
    minGrade: 4,
    timeNeeded: 2,
    techNeeded: 1,
    aiLevelNeeded: 0,
    socialForms: 'EG',
    k4: ['o', 'k', 'r'],
    competencyTags: ['ko', 'fw', 'ek', 'ur'],
    mediaCompetence: 'Produzieren & Präsentieren',
    taskDu:
      'Erstellt ein eigenes kurzes Erklärvideo (2 bis 3 Minuten) zu {T} mit Skizzen und eigener Stimme – oder untersucht ein vorhandenes Video kritisch auf fachliche Ungenauigkeiten und baut es mit Verständnisfragen, Korrekturhinweisen und Denkstopps zum interaktiven Lernvideo um.',
    taskSie:
      'Konzipieren Sie ein kompaktes Erklärvideo zu {T} – oder analysieren Sie ein bestehendes Erklärvideo fachdidaktisch auf Verkürzungen und reichern Sie es mit gezielten Denkstopps, Korrekturen und Überprüfungsaufgaben an. Begründen Sie Ihre didaktischen Entscheidungen.',
    variants:
      'Analognaher Papier-Legetrick unter dem Tablet-Stativ (One-Take mit eigener Stimme, E 04); H5P-Remix eines bestehenden Videos mit Fehlerprotokoll; KI-Gegenstand (K 04): KI-generiertes Erklärskript fachlich korrigieren.',
    steps: [
      'Zielgruppe (z. B. Parallelklasse) und den häufigsten Verstehensstolperstein des Themas bestimmen.',
      'Drehbuch/Storyboard entwerfen – bzw. beim Remix das Ausgangsvideo mit einer Fach-Checkliste prüfen.',
      'Visualisierungen (Legekarten, Tafelbild, Folien) klar und reduziert gestalten.',
      'Erklärspur frei einsprechen bzw. interaktive Stopppunkte, Erklärhinweise und Kontrollfragen einbauen.',
      'Video im Peer-Test erproben und didaktische Entscheidungen kurz mündlich erläutern.',
    ],
    example:
      'Mathematik Jg. 7 („Brüche erweitern und kürzen“): Tandems prüfen ein kurzes Online-Erklärvideo, benennen eine irreführende Merkregel und produzieren einen verbesserten zweiminütigen Papier-Legetrick mit Denkstopp-Aufgabe.',
    subjectHints: {
      ma: 'Mathematik: Lösungsverfahren mit Anschauungsmaterial statt bloßem Rezept erklären.',
      nw: 'Naturwissenschaften: Modellvorstellung erklären und Grenzen des Modells benennen.',
      inf: 'Informatik: Algorithmus (z. B. Sortierverfahren) Schritt für Schritt am Beispiel visualisieren.',
      spr: 'Sprachen: Grammatikphänomen oder Textsortenmerkmal anschaulich für Jüngere aufbereiten.',
    },
    tools: [
      'Papier-Legekarten + Tablet-Kamera oder Screencast-Aufnahme',
      'interaktive Lernvideo-Werkzeuge (z. B. H5P auf der Schulplattform)',
    ],
    productCriteria: [
      'Fachliche Präzision und nachvollziehbare Erklärung typischer Stolpersteine',
      'Klarer roter Faden und reduzierte, lernförderliche Visualisierung',
      'Verständliche eigene Einsprechspur bzw. durchdachte interaktive Denkstopps',
      'Begründete Reflexion der didaktischen Auswahl bzw. Korrekturen',
    ],
    evidenceCodes: ['E02', 'E04'],
    aiAffinity: ['K01', 'K02', 'K04'],
    legalCategory: 'dp',
  },
  {
    id: 'stop',
    fbgId: 'stop-motion-film',
    fbgCriteriaIds: [],
    fbgCustomCriteria: [
      {
        id: 'pic_stop_fachlichkeit',
        label: 'fachliche Richtigkeit, Vollständigkeit und Verständlichkeit der Erklärung',
      },
      {
        id: 'pic_stop_gestaltung',
        label: 'sinnvolle Verbindung von Bild und Ton sowie gezielter Einsatz von Bewegung, Perspektive und Bildfolge',
      },
      {
        id: 'pic_stop_technik',
        label: 'angemessene technische Umsetzung und nachvollziehbare Prozessdokumentation (Storyboard, Rohmaterial)',
      },
    ],
    title: 'Stop-Motion-Film',
    category: 'vi',
    shortDescription:
      'Einzelne Standbilder werden schrittweise mit Figuren, Objekten oder Knete aufgenommen und zu einem kurzen Film montiert, der fachliche Prozesse oder Erzählungen anschaulich macht.',
    subjectGroupFit: fit(3, 0, 3, 2, 1, 3, 0, 1),
    minGrade: 3,
    timeNeeded: 2,
    techNeeded: 1,
    aiLevelNeeded: 0,
    socialForms: 'EG',
    k4: ['r', 'l', 'o'],
    competencyTags: ['ge', 'ko', 'ek'],
    mediaCompetence: 'Produzieren & Präsentieren',
    taskDu:
      'Produziert bzw. produziere einen Stop-Motion-Film (ca. 60 Sekunden) zu {T}. Entwickelt vorab ein Storyboard, nehmt Einzelbilder mit ruhiger Kameraposition auf, ergänzt bei Bedarf Ton oder Untertitel und dokumentiert euren Arbeitsprozess.',
    taskSie:
      'Konzipieren und realisieren Sie einen Stop-Motion-Film (ca. 60 Sekunden) zu {T}. Erstellen Sie vorab ein Storyboard, setzen Sie Einzelbildaufnahmen, Bewegung und Ton gezielt für die fachliche Erklärung ein und dokumentieren Sie Ihren Arbeitsprozess.',
    variants:
      'Mit Knete, Papier, Figuren oder Alltagsgegenständen (datenschutzfreundlich ohne Gesichter); einzeln als kurzes Erklärstück oder im Team mit dokumentierten Einzelbeiträgen.',
    steps: [
      'Fachliche Fragestellung klären, Inhalte recherchieren und auf eine klare Erzähl- oder Erklärfolge verdichten.',
      'Konzept, Drehbuch oder Storyboard mit Szenen, Materialien und Text-/Tonebene entwickeln.',
      'Figuren und Kulissen aufbauen, Kamera fest positionieren und bei konstanter Beleuchtung Einzelbilder aufnehmen.',
      'Einzelbilder zum Film zusammensetzen und ggf. mit Sprechertext, Musik oder Untertiteln ergänzen.',
      'Film auf fachliche Richtigkeit und Verständlichkeit prüfen, präsentieren und anhand von Storyboard und Rohmaterial reflektieren.',
    ],
    example:
      'Biologie Jg. 6 („Der Wasserkreislauf“): Kleingruppen legen mit Knete, Papier und Pfeilen Verdunstung, Wolkenbildung und Niederschlag aus, nehmen mit dem Tablet ca. 60 Sekunden Stop-Motion auf und ergänzen Sprechertext.',
    subjectHints: {
      nw: 'Naturwissenschaften: Unsichtbare oder langsame Prozesse (Wasserkreislauf, Zellteilung, Aggregatzustände) schrittweise sichtbar machen.',
      gesch: 'Geschichte: Historische Entwicklungen, Wanderungsbewegungen oder Machtwechsel modellhaft animieren.',
      de: 'Deutsch / Fremdsprachen: Handlungsszenen oder Gedichte mit Figuren und Sprechertext inszenieren.',
      ku: 'Kunst: Bewegung, Perspektive, Bildfolge und Materialästhetik gezielt erproben.',
    },
    tools: [
      'Smartphone, Tablet oder Kamera mit fester Halterung',
      'Stop-Motion-/Animations-App',
      'Figuren, Papier, Knete oder Kulissenmaterial',
    ],
    sisterApp: {
      name: 'StoryboardDesigner',
      url: 'https://sbd.haak3.de',
      note: 'Hilft bei der Planung von Szenen, Einzelbildfolgen und Sprechertexten vor der Aufnahme.',
    },
    didacticWarning:
      'Feste Kamerahalterung und konstante Beleuchtung sichern; bei Werkzeugen Datenschutz, Barrierefreiheit und Exportmöglichkeiten prüfen und Alternativen für Lernende ohne eigenes Gerät bereithalten.',
    productCriteria: [
      'Fachliche Richtigkeit, Vollständigkeit und Verständlichkeit der Erklärung',
      'Sinnvolle Verbindung von Bild und Ton',
      'Gezielter Einsatz von Bewegung, Perspektive und Bildfolge',
      'Angemessene technische Umsetzung und Prozessdokumentation (Storyboard, Rohmaterial)',
    ],
    evidenceCodes: ['E02', 'E04'],
    aiAffinity: ['K01', 'K02'],
    legalCategory: 'dp',
  },

  // =========================================================================
  // 5. PROJEKTE (6)
  // =========================================================================
  {
    id: 'fors',
    fbgId: 'forschungsprojekt',
    fbgCriteriaIds: [
      'klare-und-nachvollziehbare-fragestellung',
      'wissenschaftliche-methodik',
      'sorgfaltige-und-genaue-datenerfassung',
      'fundierte-datenanalyse',
      'gewissenhafte-dateninterpretation',
    ],
    title: 'Forschungsprojekt',
    category: 'pj',
    shortDescription:
      'Lernende gehen einer eigenen untersuchbaren Fragestellung mit Experiment, Beobachtung oder Befragung nach, werten eigene Daten aus und präsentieren sie im Wissenschaftsposter-Kolloquium.',
    subjectGroupFit: fit(1, 3, 3, 3, 2, 1, 2, 2),
    minGrade: 5,
    timeNeeded: 3,
    techNeeded: 1,
    aiLevelNeeded: 0,
    socialForms: 'G',
    k4: ['k', 'l', 'o'],
    competencyTags: ['ek', 'fw', 'ur', 'ko'],
    mediaCompetence: 'Problemlösen & Handeln',
    taskDu:
      'Entwickelt eine überprüfbare Forschungsfrage zu {T}, plant eine eigene Untersuchung (Messreihe, Experiment, Kartierung oder Befragung), haltet Rohdaten und Zwischenschritte im Forschungstagebuch fest und präsentiert eure Ergebnisse samt Methodenkritik auf einem Forschungsposter.',
    taskSie:
      'Entwickeln Sie eine präzise Forschungsfrage mit Hypothese zu {T}, führen Sie eine eigene empirische oder experimentelle Untersuchung durch, dokumentieren Sie Rohdaten und Methodik im Forschungstagebuch und verteidigen Sie Ihre Ergebnisse im Poster-Kolloquium.',
    variants:
      'Mini-Forschung über zwei Doppelstunden mit vorgegebenem Messinstrument; Galerie-Kolloquium nach dem Vorbild wissenschaftlicher Poster-Sessions (je 5 Min. Vorstellung + Rückfragen).',
    steps: [
      'Beobachtung eingrenzen, überprüfbare Forschungsfrage und Hypothese formulieren (Meilenstein-Freigabe durch Lehrkraft).',
      'Untersuchungsdesign planen (Variablenkontrolle, Stichprobe, Datenschutz bei Umfragen).',
      'Eigene Daten erheben und Rohdaten sowie Abweichungen laufend im Forschungstagebuch sichern.',
      'Daten grafisch/statistisch auswerten, Hypothese prüfen und Fehlerquellen kritisch diskutieren.',
      'Wissenschaftsposter erstellen und im Kurz-Kolloquium Rückfragen zur Methodik beantworten.',
    ],
    example:
      'Erdkunde / Biologie Jg. 9: Kleingruppen kartieren Versiegelung, Oberflächentemperatur und Schattenplätze auf dem Schulgelände, werten ihre Messreihe aus und präsentieren Entsiegelungsvorschläge am Poster.',
    subjectHints: {
      nw: 'Naturwissenschaften: Hypothesengeleitete Messreihe mit Variablenkontrolle und Fehlerbetrachtung.',
      gw: 'Erdkunde / Politik / Wirtschaft: Lokale Kartierung, Verkehrszählung oder anonymisierte Kurzbefragung.',
      ma: 'Mathematik: Statistische Erhebung planen, Kennwerte berechnen und Darstellungen kritisch prüfen.',
      sem: 'Seminarfach: Propädeutisches Forschungsdesign als Vorstufe oder Alternative zur Facharbeit.',
    },
    tools: [
      'Messgeräte / Beobachtungsbögen',
      'Tabellenkalkulation',
      'Forschungstagebuch (Heft oder digital)',
      'Plakat oder digitales Posterlayout',
    ],
    didacticWarning:
      'Bei Befragungen vorab Anonymität, Freiwilligkeit und Genehmigung im schulischen Rahmen klären – keine personenbezogenen Rohdaten erheben.',
    productCriteria: [
      'Präzise, untersuchbare Forschungsfrage und begründete Hypothese',
      'Methodische Sorgfalt bei Datenerhebung und Führung des Forschungstagebuchs',
      'Nachvollziehbare Auswertung, Darstellung und Deutung der eigenen Daten',
      'Kritische Diskussion von Fehlerquellen und Aussagegrenzen im Kolloquium',
    ],
    evidenceCodes: ['E03', 'E02', 'E01'],
    aiAffinity: ['K01', 'K02'],
    legalCategory: 'dp',
  },
  {
    id: 'samm',
    fbgId: 'sammlungsprojekt',
    fbgCriteriaIds: [
      'angemessene-inhaltliche-tiefe',
      'sinnhafte-struktur-und-ordnung',
      'sorgfaltige-dokumentation',
      'ansprechende-gestaltung',
      'eigenstandigkeit-und-kreativitat-individuelle-formulierungen-themenspezi',
    ],
    title: 'Sammlungsprojekt',
    category: 'pj',
    shortDescription:
      'Lernende stellen über einen definierten Zeitraum reale Fundstücke, eigene Fotos, Alltagsbelege oder Sprachbeispiele zusammen, systematisieren sie nach Kriterien und kommentieren sie fachlich.',
    subjectGroupFit: fit(2, 2, 3, 2, 2, 3, 0, 1),
    minGrade: 2,
    timeNeeded: 3,
    techNeeded: 0,
    aiLevelNeeded: 0,
    socialForms: 'E',
    k4: ['k', 'r'],
    competencyTags: ['fw', 're', 'ek', 'ur'],
    mediaCompetence: 'Suchen, Verarbeiten & Aufbewahren',
    taskDu:
      'Lege eine kommentierte Sammlung mit 8 bis 10 eigenen Fundstücken, Fotos oder Alltagsbelegen zu {T} an. Dokumentiere Fundort und Datum, ordne die Einträge nach selbst gewählten Fachkriterien und erläutere deine Ordnung bei einer kurzen Sammlungspräsentation.',
    taskSie:
      'Erstellen Sie ein systematisch geordnetes und fachlich kommentiertes Kompendium aus 8 bis 12 authentischen Belegen zu {T}. Dokumentieren Sie Herkunft und Kontext jedes Belegs, begründen Sie Ihre Klassifikationskriterien und stellen Sie ausgewählte Stücke mündlich vor.',
    variants:
      'Foto-Herbarium statt Pflücken geschützter Pflanzen; geometrische Formen-Jagd auf dem Schulweg; Sprach- und Medienfundstücke aus dem eigenen Alltag; analoge Mappe oder digitales E-Book.',
    steps: [
      'Sammlungsgegenstand, Umfang (z. B. 8–10 Belege), Naturschutz-/Urheberregeln und Steckbriefraster vereinbaren.',
      'Belege im Umfeld selbstständig aufspüren, mit Datum/Ort fotografieren oder sichern.',
      'Zwischensichtung im Unterricht: erste 3 Fundstücke vorstellen und fachliche Bestimmung prüfen.',
      'Gesamtbestand nach fachlichen Oberkategorien ordnen und jeden Eintrag eigenständig kommentieren.',
      'Sammlung in einer Klassenausstellung oder Kurzpräsentation vorstellen.',
    ],
    example:
      'Biologie Jg. 6: Foto-Herbarium heimischer Laubbäume im Schulumfeld (Blatt, Rinde, Standort, Bestimmungsschlüssel) – geschützte Arten bleiben unversehrt am Standort.',
    subjectHints: {
      bio: 'Biologie: Foto-Herbarium, Bodenlebewesen-Protokoll oder Blütenformen im Jahreslauf.',
      ek: 'Erdkunde: Gesteins-, Wetter- oder Raumspuren-Sammlung im Wohnort.',
      ma: 'Mathematik (ab GS): Symmetrien, Körpernetze oder irreführende Alltagsdiagramme sammeln und analysieren.',
      spr: 'Sprachen: Anglizismen-, Werbesprache-, Metaphern- oder Mehrsprachigkeits-Sammlung aus dem Alltag.',
      ku: 'Kunst / Musik: Oberflächenstrukturen, Alltagsdesign oder kommentierte Klanglandschaften (Soundscape).',
    },
    tools: [
      'Sammelmappe / Karteikasten (analog)',
      'Kamera für eigene Standortfotos',
      'optional E-Book- oder Pinnwand-Anwendung',
    ],
    productCriteria: [
      'Authentizität und vollständige Herkunftsdokumentation (Ort, Zeit, Kontext)',
      'Fachlich sinnvolle Ordnungs- und Klassifikationskriterien',
      'Sachliche Richtigkeit und Eigenständigkeit der Objektkommentare',
      'Übersichtliche Aufbereitung und anschauliche Kurzpräsentation',
    ],
    evidenceCodes: ['E03', 'E04', 'E01'],
    aiAffinity: ['K01', 'K02'],
    legalCategory: 'dp',
  },
  {
    id: 'vers',
    fbgId: 'versuchsprotokoll',
    fbgCriteriaIds: [
      'sorgfaltige-dokumentation',
      'sinnhafte-struktur-ordnung-und-nachvollziehbarkeit',
      'fachliche-klarheit-und-angemessener-einsatz-von-fachbegriffen',
      'kreative-problemlosekompetenz',
      'wissenschaftliche-sprache-und-ausdrucksweise',
    ],
    title: 'Versuchsprotokoll',
    category: 'pj',
    shortDescription:
      'Ein offenes oder halb-offenes Experiment wird im Fachraum selbst geplant und durchgeführt, präzise protokolliert und hinsichtlich Messabweichungen ausgewertet.',
    subjectGroupFit: fit(0, 1, 3, 0, 0, 0, 1, 2),
    minGrade: 5,
    timeNeeded: 1,
    techNeeded: 0,
    aiLevelNeeded: 0,
    socialForms: 'EG',
    k4: ['k', 'l'],
    competencyTags: ['ek', 'fw', 'sc', 'ur'],
    mediaCompetence: '—',
    taskDu:
      'Plane zu einer Fragestellung aus {T} ein geeignetes Experiment, führe es nach Sicherheitsfreigabe durch und erstelle ein vollständiges Versuchsprotokoll: Fragestellung, Hypothese, Aufbau-Skizze, Beobachtung/Messwerte, fachliche Deutung und kritische Fehlerbetrachtung.',
    taskSie:
      'Planen Sie zu einer Problemstellung aus {T} ein Experiment mit kontrollierten Variablen, führen Sie es nach Sicherheitsfreigabe durch und verfassen Sie ein vollständiges Versuchsprotokoll inklusive Messdatenauswertung, Modellbezug und systematischer Fehlerdiskussion.',
    variants:
      'Statt Kochrezept-Versuch: Mystery-Box oder Problemfrage mit freier Materialwahl aus einem vorbereiteten Tablett; für einen Klassenarbeitsersatz mit kurzem Auswertungsgespräch am Versuchsaufbau koppeln.',
    steps: [
      'Problemfrage stellen und Sicherheitsvorgaben für Geräte bzw. Chemikalien besprechen.',
      'Versuchsplan und Vermutung (Hypothese) skizzieren; kurze Sicherheitsfreigabe durch die Lehrkraft.',
      'Experiment praktisch durchführen und echte Messwerte bzw. Beobachtungen sofort notieren (Trennung von Beobachtung und Deutung!).',
      'Auswertung, Reaktionsgleichung/Diagramm und realistische Fehlerdiskussion in Präsenz ausformulieren.',
      'Optional zweiminütiges Kurzgespräch am Arbeitsplatz zur Begründung des Versuchsaufbaus.',
    ],
    example:
      'Chemie / Naturwissenschaften Jg. 8: Drei unbekannte weiße Haushaltspulver mithilfe selbst gewählter Nachweisreaktionen eindeutig identifizieren und lückenlos protokollieren.',
    subjectHints: {
      ch: 'Chemie: Stofferkennung, Reaktionsbedingungen oder Nachweisreaktionen eigenständig planen.',
      ph: 'Physik: Kennlinien aufnehmen, Wirkungsgrad bestimmen und Messunsicherheiten diskutieren.',
      bio: 'Biologie: Enzymaktivität, Fotosynthesefaktoren oder Sinnesphysiologie experimentell prüfen.',
      tec: 'Technik: Belastungs- oder Materialtest planen und systematisch auswerten.',
    },
    tools: [
      'Experimentiermaterial im Fachraum',
      'Protokollbogen / Laborheft (analog oder Tablet mit Messfoto)',
    ],
    didacticWarning:
      'Gefährdungsbeurteilung und Fachraum-Sicherheitsregeln beachten: Eigene Versuchspläne der Lernenden vor Beginn der Durchführung freigeben.',
    productCriteria: [
      'Zielführende Versuchsplanung (Variablenkontrolle) und begründete Hypothese',
      'Sicheres, sorgfältiges praktisches Experimentieren',
      'Saubere Trennung von Beobachtung/Messwerten und fachlicher Deutung',
      'Fachsprachlich präzise Auswertung und realistische Fehlerbetrachtung',
    ],
    evidenceCodes: ['E04', 'E03', 'E01'],
    aiAffinity: ['K01'],
    legalCategory: 'pr',
  },
  {
    id: 'upc',
    fbgId: 'upcycling-mit-tutorials',
    fbgCriteriaIds: [
      'angemessene-funktionalitat',
      'kreative-problemlosekompetenz',
      'sorgfaltige-umsetzung',
      'nachvollziehbare-darstellung-des-arbeitsprozesses-z-b-fotos-videos-arbei',
      'kombination-aus-produktbewertung-gestalterische-qualitat-angemessene-ums',
    ],
    title: 'Upcycling mit Tutorials',
    category: 'pj',
    shortDescription:
      'Ein Alltagsgegenstand oder Restmaterial wird repariert bzw. funktional aufgewertet (Upcycling); genutzte Anleitungsvideos werden kritisch geprüft und der eigene Bauprozess dokumentiert.',
    subjectGroupFit: fit(1, 1, 2, 1, 1, 3, 0, 3),
    minGrade: 3,
    timeNeeded: 3,
    techNeeded: 1,
    aiLevelNeeded: 0,
    socialForms: 'EG',
    k4: ['r', 'k', 'l'],
    competencyTags: ['ge', 'ha', 'ek', 'ur'],
    mediaCompetence: 'Produzieren & Präsentieren',
    taskDu:
      'Repariert oder gestaltet aus vorhandenem Alt- bzw. Restmaterial ein funktionsfähiges Produkt passend zu {T}. Prüft genutzte Online-Tutorials kritisch auf Machbarkeit, dokumentiert eure Bauschritte (inklusive Planänderungen) mit Fotos und präsentiert Werkstück sowie Prozess.',
    taskSie:
      'Entwickeln Sie durch Reparatur oder funktionales Upcycling aus Bestandsmaterialien einen Gegenstand zu {T}. Bewerten Sie herangezogene Tutorials fachlich, dokumentieren Sie Konstruktions- und Anpassungsentscheidungen im Werkstatttagebuch und präsentieren Sie Werkstück und Nachhaltigkeitsbilanz.',
    variants:
      'Umgekehrte Variante: Zum selbst entwickelten Upcycling-Werkstück eine präzise bebilderte Schritt-für-Schritt-Anleitung für Mitschülerinnen und Mitschüler erstellen.',
    steps: [
      'Ausgangsmaterial oder defekten Gegenstand untersuchen und Funktions- bzw. Gestaltungsziel festlegen.',
      'Geeignete Techniken (ggf. mithilfe von Video-Tutorials) erschließen, Werkzeug- und Sicherheitsbedarf klären.',
      'Konstruktionsskizze anfertigen und Werkstück praktisch umsetzen; Hürden und Planänderungen mit Zwischenfotos festhalten.',
      'Funktionsprobe durchführen und genutzte Anleitungen bewerten (Was fehlte im Tutorial, was wurde verbessert?).',
      'Physisches Werkstück vorführen und Lösungsweg sowie Ressourcennutzen reflektieren.',
    ],
    example:
      'Technik / Kunst Jg. 7: Aus Elektroschrott-Gehäusen, Restholz oder Tetrapaks entsteht ein funktionaler Schreibtisch-Organizer oder Solar-Modellträger – dokumentiert mit 5 Prozessfotos und einer Kritik des genutzten Video-Tutorials.',
    subjectHints: {
      tec: 'Technik / Werken: Reparaturprojekt, Konstruktion aus Restwerkstoffen und Werkzeugkunde.',
      ku: 'Kunst: Produktdesign und Objektkunst aus Alltagsmaterialien mit Funktionsanspruch.',
      nw: 'Naturwissenschaften: Kreislaufwirtschaft, Werkstoffeigenschaften und Ressourcenschonung praktisch erproben.',
      wi: 'Wirtschaft: Obsoleszenz, Reparaturkultur und Wertschöpfung am konkreten Objekt untersuchen.',
    },
    tools: [
      'Werkzeuge im Fach-/Werkraum und Restmaterialien',
      'Kamera für Prozessfotos (Werkstatttagebuch)',
      'Auswahl geprüfter Anleitungsvideos',
    ],
    didacticWarning:
      'Werkraum- und Arbeitsschutzregeln einhalten: Nur unbedenkliche Restmaterialien und freigegebene Werkzeuge unter fachkundiger Aufsicht einsetzen.',
    productCriteria: [
      'Funktionalität, Stabilität und handwerkliche Sorgfalt des Werkstücks',
      'Eigenständige Problemlösung bei Material- und Konstruktionshürden',
      'Aussagekräftige Prozessdokumentation (Skizze, Zwischenstände, Anpassungen)',
      'Kritische Reflexion genutzter Anleitungen und des Nachhaltigkeitsaspekts',
    ],
    evidenceCodes: ['E04', 'E02'],
    aiAffinity: ['K01', 'K02'],
    legalCategory: 'dp',
  },
  {
    id: 'd3d',
    fbgId: '3d-druck',
    fbgCriteriaIds: [],
    fbgCustomCriteria: [
      {
        id: 'pic_d3d_modell',
        label: 'fachliche Richtigkeit, Aussagekraft des Modells sowie Maßstab, Maße und Passgenauigkeit',
      },
      {
        id: 'pic_d3d_fertigung',
        label: 'Druckbarkeit, Funktionalität und sorgfältige Umsetzung bzw. Nachbearbeitung',
      },
      {
        id: 'pic_d3d_reflexion',
        label: 'nachvollziehbare Planung (Skizzen, CAD-Zwischenstände, Druckprotokolle) sowie Fehleranalyse und Modellkritik',
      },
    ],
    title: '3D-Druck',
    category: 'pj',
    shortDescription:
      'Lernende entwerfen anhand einer maßstäblichen Skizze ein digitales 3D-Modell im CAD, bereiten es im Slicer für den Druck auf und reflektieren Funktion sowie Modellgrenzen.',
    subjectGroupFit: fit(0, 2, 3, 2, 0, 2, 0, 3),
    minGrade: 6,
    timeNeeded: 3,
    techNeeded: 2,
    aiLevelNeeded: 0,
    socialForms: 'EG',
    k4: ['r', 'k', 'l'],
    competencyTags: ['ge', 'ek', 'ha', 'ur'],
    mediaCompetence: 'Problem lösen & Handeln',
    taskDu:
      'Konstruiert bzw. konstruiere ein digitales 3D-Modell zu {T}, haltet Anforderungen und Maße in einer Skizze fest und bereitet den Druck im Slicer vor. Prüft das gedruckte Objekt, verbessert es bei Bedarf und formuliert eine Modellkritik.',
    taskSie:
      'Planen und konstruieren Sie ein digitales 3D-Modell zu {T} auf Basis einer maßstabsgetreuen Skizze, bereiten Sie den Druck als STL-Datei im Slicer vor und dokumentieren Sie Zwischenstände sowie Optimierungen. Führen Sie abschließend eine fachliche Fehleranalyse und Modellkritik durch.',
    variants:
      'Funktionales Bauteil (Technik/Alltag) mit Prototyp-Iteration oder fachliches Anschauungsmodell (Biologie/Erdkunde); falls kein Drucker vor Ort steht, Druck über Medienzentrum oder Bewertung des digitalen CAD-Modells.',
    steps: [
      'Fachliche Fragestellung klären sowie Anforderungen, Maßstab und Maße in einer Skizze festhalten.',
      'Bauteile in einer CAD-Anwendung konstruieren und als STL-Datei exportieren.',
      'Druckparameter in der Slicer-Software einstellen (Stützstrukturen, Fülldichte, Druckzeit) und Druckprotokoll anlegen.',
      'Objekt drucken (z. B. PLA im FDM-Verfahren), nachbearbeiten, auf Passgenauigkeit prüfen und ggf. iterativ verbessern.',
      'Modell präsentieren, Konstruktionsentscheidungen anhand von Skizzen und CAD-Zwischenständen erläutern und Modellkritik üben.',
    ],
    example:
      'Biologie Jg. 8 („Menschliche Zelle im Maßstab 1 : 10 000“): Lernende skizzieren Zellorganellen mit Maßen, konstruieren ein aufklappbares Modell im CAD, drucken es passgenau aus und reflektieren Stärken und Vereinfachungen des Modells.',
    subjectHints: {
      bio: 'Biologie / Naturwissenschaften: Sehr kleine oder schwer zugängliche Strukturen räumlich modellieren und Modellgrenzen kritisch prüfen.',
      ma: 'Mathematik: Geometrische Körper, Maßstäbe, Volumen und Passgenauigkeit praktisch berechnen und überprüfen.',
      tec: 'Technik: Funktionsfähige Prototypen entwerfen, Belastbarkeit testen und im zweiten Druckdurchgang optimieren.',
      inf: 'Informatik: Parametrische Konstruktion und digitale Fertigungskette (CAD → STL → Slicer → G-Code) verstehen.',
      ek: 'Erdkunde / Geschichte: Reliefmodelle, Siedlungsstrukturen oder historische Bauwerke maßstäblich rekonstruieren.',
    },
    tools: [
      'CAD-Anwendung (browserbasiert oder parametrisch)',
      'Slicer-Software',
      'FDM-3D-Drucker und PLA-Filament (oder Kooperationspartner/Medienzentrum)',
    ],
    didacticWarning:
      'Druckzeiten früh einplanen, Raum gut belüften und heiße Bauteile nicht berühren; bei Online-CAD-Werkzeugen Datenschutz und schulische Konten beachten sowie bei Gruppenarbeit eigene Bauteile klar zuordnen.',
    productCriteria: [
      'Fachliche Richtigkeit, Aussagekraft des Modells sowie Maßstab und Maße',
      'Passgenauigkeit, Druckbarkeit und Funktionalität für Zweck und Zielgruppe',
      'Sorgfältige Umsetzung und Nachbearbeitung',
      'Nachvollziehbare Prozessdokumentation (Skizzen, CAD-Zwischenstände, Druckprotokolle) und Modellkritik',
    ],
    evidenceCodes: ['E02', 'E04'],
    aiAffinity: ['K01', 'K02'],
    legalCategory: 'dp',
  },
  {
    id: 'prak',
    fbgId: 'digitaler-praktikumsbericht',
    fbgCriteriaIds: [],
    fbgCustomCriteria: [
      {
        id: 'pic_prak_doku',
        label: 'Vollständigkeit, Sorgfalt und klare Struktur der Dokumentation',
      },
      {
        id: 'pic_prak_inhalt',
        label: 'nachvollziehbare Beschreibung der Tätigkeiten und des Berufsfelds unter Beachtung des Datenschutzes',
      },
      {
        id: 'pic_prak_reflexion',
        label: 'Qualität der persönlichen Reflexion und Verbindung zwischen Praktikumserfahrungen und beruflicher Orientierung',
      },
    ],
    title: 'Digitaler Praktikumsbericht',
    category: 'pj',
    shortDescription:
      'Lernende dokumentieren Betriebspraktika strukturiert mit Text-, Foto- oder Audioelementen und reflektieren ihre Erfahrungen fortlaufend für die eigene berufliche Orientierung.',
    subjectGroupFit: fit(2, 0, 0, 3, 2, 0, 0, 1),
    minGrade: 8,
    timeNeeded: 3,
    techNeeded: 1,
    aiLevelNeeded: 0,
    socialForms: 'E',
    k4: ['o', 'k'],
    competencyTags: ['sc', 'ur', 'ko'],
    mediaCompetence: 'Analysieren & Reflektieren',
    taskDu:
      'Dokumentiere dein Betriebspraktikum zu {T} in einer vereinbarten digitalen Struktur: Halte vorab deine Erwartungen fest, protokolliere Tätigkeiten und Einblicke ins Berufsfeld (z. B. mit Audio oder datenschutzkonformen Fotos) und reflektiere am Ende deine berufliche Orientierung.',
    taskSie:
      'Dokumentieren Sie Ihr Praktikum zu {T} in einer strukturierten digitalen Ablage oder einem Portfolio: Formulieren Sie Erwartungen vorab, protokollieren Sie ausgeübte Tätigkeiten sowie das Berufsfeld unter Einhaltung des betrieblichen Datenschutzes und reflektieren Sie Ihre Erkenntnisse zur beruflichen Orientierung.',
    variants:
      'Als fortlaufendes jahrgangsübergreifendes Portfolio über mehrere Praktika hinweg; Verzicht auf Bewertung des gestalterischen oder technischen Aufwands zugunsten der Reflexionstiefe.',
    steps: [
      'Struktur und Bewertungsrubrik klären sowie persönliche Erwartungen und Ziele vor Praktikumsbeginn festhalten.',
      'Tätigkeiten, Arbeitsabläufe und Erfahrungen während des Praktikums fortlaufend protokollieren.',
      'Einblicke ins Berufsfeld (Aufgaben, Anforderungen, Ausbildungswege) mit Text-, Audio- oder Fotoelementen datenschutzkonform aufbereiten.',
      'Erwartungen und reale Erfahrungen abgleichen und Konsequenzen für die eigene berufliche Orientierung reflektieren.',
      'Digitalen Bericht über die schulische Lernplattform einreichen und im Beratungs- oder Auswertungsgespräch nutzen.',
    ],
    example:
      'Berufsorientierung / Politik-Wirtschaft Jg. 9: Lernende halten vor dem zweiwöchigen Betriebspraktikum Erwartungen per kurzem Audiobeitrag fest, erstellen Tagesprotokolle mit datenschutzkonformen Fotos von Arbeitsplatz/Ergebnis und schließen mit Berufsfeldseite, Reflexion und Ausblick ab.',
    subjectHints: {
      pw: 'Politik-Wirtschaft / Wirtschaft: Berufsfelder, betriebliche Abläufe und Ausbildungswege fundiert einordnen.',
      de: 'Deutsch: Sachliche Tätigkeitsberichte von reflektierenden Passagen sprachlich sauber trennen.',
      gl: 'Gesellschaftslehre / Berufsorientierung: Erfahrungen über mehrere Jahrgangsstufen hinweg vergleichen und Entwicklung dokumentieren.',
    },
    tools: [
      'Textverarbeitung oder digitales Portfolio-Tool (z. B. LibreOffice, Word, OneNote)',
      'schulische Lernplattform (z. B. Moodle) für die geschützte Abgabe',
      'optional Audio-/Kamerafunktion für datenschutzkonforme Belege',
    ],
    didacticWarning:
      'Datenschutzvorgaben des Betriebs strikt einhalten (keine Betriebsgeheimnisse, keine unbefugten Personenfotos); gestalterischen oder technischen Aufwand nicht über die fachliche Reflexion stellen.',
    productCriteria: [
      'Vollständigkeit, Sorgfalt und klare Struktur der Dokumentation',
      'Nachvollziehbare Beschreibung der Tätigkeiten und des Berufsfelds',
      'Konsequente Beachtung des Datenschutzes (Betriebsdaten, Personenfotos)',
      'Qualität der persönlichen Reflexion und Verknüpfung mit der beruflichen Orientierung',
    ],
    evidenceCodes: ['E02', 'E03'],
    aiAffinity: ['K01', 'K02'],
    legalCategory: 'dp',
  },

  // =========================================================================
  // 6. PRÄSENTATIONS- UND DARSTELLUNGSFORMEN (11)
  // =========================================================================
  {
    id: 'port',
    fbgId: 'digitales-portfolio',
    fbgCriteriaIds: [
      'kreative-gestaltung-und-einbindung-passender-visueller-elemente',
      'multimediale-umsetzung-und-korrekte-technische-einbindung-von-medien',
      'zielgruppenorientierte-gestalterische-umsetzung',
    ],
    fbgCustomCriteria: [
      {
        id: 'pic_port_belegauswahl',
        label: 'begründete Auswahl aussagekräftiger Arbeitsbelege und sichtbarer Lernfortschritt',
      },
      {
        id: 'pic_port_reflexion',
        label: 'differenzierte Prozessreflexion und souveränes Portfoliogespräch',
      },
    ],
    title: 'Digitales Portfolio',
    category: 'pr',
    shortDescription:
      'Lernende bündeln über eine Unterrichtseinheit ausgewählte Arbeitsprodukte, Zwischenentwürfe und Reflexionen und erläutern ihren Kompetenzzuwachs in einem kurzen Portfoliogespräch.',
    subjectGroupFit: fit(3, 2, 2, 3, 3, 3, 2, 2),
    minGrade: 3,
    timeNeeded: 3,
    techNeeded: 1,
    aiLevelNeeded: 0,
    socialForms: 'E',
    k4: ['k', 'r', 'o'],
    competencyTags: ['ur', 'sc', 're', 'fw'],
    mediaCompetence: 'Analysieren & Reflektieren',
    taskDu:
      'Stelle zu {T} ein Portfolio aus drei ausgewählten Arbeitsbelegen zusammen (z. B. ein überarbeiteter Entwurf, ein gelungenes Kernprodukt und eine Vertiefung). Begründe zu jedem Beleg deinen Lernfortschritt und stelle dein Portfolio in einem kurzen Lerngespräch vor.',
    taskSie:
      'Erstellen Sie zu {T} ein kuratiertes Portfolio mit drei aussagekräftigen Leistungsbelegen inklusive eines dokumentierten Überarbeitungsschritts. Reflektieren Sie Ihren Kompetenzerwerb kriteriengeleitet und erläutern Sie Ihre Auswahl im abschließenden Portfoliogespräch.',
    variants:
      'In der Grundschule auch als analoge Portfoliomappe mit Audio-QR-Codes oder Fotoeinlagen; im Sportunterricht als Trainings- und Bewegungsportfolio.',
    steps: [
      'Kompetenzziele der Einheit, Pflicht- und Wahlbelege sowie Leitfragen für die Reflexion zu Beginn offenlegen.',
      'Während der Unterrichtseinheit Arbeitsergebnisse, Skizzen und Feedbacknotizen kontinuierlich sammeln.',
      'Zwischen-Check-in mit Peer- oder Lehrkraft-Rückmeldung zu einem Entwurfsbeleg.',
      'Beste Belege kuratieren, Überarbeitung sichtbar machen (Vorher-Nachher) und Abschlussreflexion verfassen.',
      'Kurzes Portfoliogespräch (5–8 Minuten) anhand eines selbst gewählten Schwerpunktbelegs führen.',
    ],
    example:
      'Mathematik Jg. 6 („Körper und Netze – Verpackungsdesign“): Das Portfolio vereint erste Skizze, Oberflächenberechnung mit korrigiertem Messfehler, Fotos des gebauten Modells und ein fünfminütiges Abschlussgespräch.',
    subjectHints: {
      de: 'Deutsch: Schreib- oder Leseportfolio mit Rohentwurf, Peer-Feedback und Endfassung.',
      fs: 'Fremdsprachen: Dossier im Sinne des Europäischen Sprachenportfolios (Audio + Text + Reflexion).',
      ma: 'Mathematik: Problemlöse-Portfolio mit dokumentierten Irrwegen und Lösungsstrategien.',
      ku: 'Kunst: Werkprozess-Mappe von der ersten Ideenskizze bis zum fertigen Werk.',
      sp: 'Sport: Trainingsportfolio zu Ausdauer, Turnelement oder Spieltaktik.',
    },
    tools: [
      'E-Portfolio-/Notizbuch-Funktion der Schulplattform',
      'E-Book- oder Präsentationsanwendung',
      'alternativ analoge Sammelmappe',
    ],
    productCriteria: [
      'Aussagekräftige, begründete Auswahl der Arbeitsbelege',
      'Sichtbarer Überarbeitungs- und Lernfortschritt (Vorher-Nachher-Vergleich)',
      'Tiefe und Ehrlichkeit der fachlichen Prozessreflexion',
      'Übersichtliche multimediale Struktur und überzeugendes Portfoliogespräch',
    ],
    evidenceCodes: ['E02', 'E01'],
    aiAffinity: ['K01', 'K02'],
    legalCategory: 'dp',
  },
  {
    id: 'mmp',
    fbgId: 'multimediale-praesentation',
    fbgCriteriaIds: [
      'sinnhafter-und-abwechslungsreicher-einsatz-medialer-elemente',
      'adressaten-und-formatangemessene-inhaltliche-aufbereitung-des-themas',
      'sinnvolle-reduktion-der-inhalte-und-quellen',
      'kenntlichmachung-der-zustandigkeiten-bei-gruppenarbeit',
    ],
    title: 'Multimediale Präsentation',
    category: 'pr',
    shortDescription:
      'Ein problemorientierter Fachvortrag mit bewusst reduzierten visuellen Medien, Demonstration oder Datenvisualisierung – gekoppelt an ein anschließendes Fachgespräch (Kolloquium).',
    subjectGroupFit: fit(3, 2, 3, 3, 2, 2, 1, 2),
    minGrade: 4,
    timeNeeded: 2,
    techNeeded: 1,
    aiLevelNeeded: 0,
    socialForms: 'EG',
    k4: ['o', 'k'],
    competencyTags: ['ko', 'fw', 're', 'ur'],
    mediaCompetence: 'Produzieren & Präsentieren',
    taskDu:
      'Halte (oder haltet) eine leitfragenorientierte Präsentation (6 bis 10 Minuten) zu {T}. Nutze anschauliche, nicht mit Text überladene Medien zur Unterstützung deines freien Vortrags und beantworte im anschließenden Kolloquium vertiefende Rückfragen.',
    taskSie:
      'Halten Sie eine leitfragenorientierte Präsentation (8 bis 12 Minuten) zu {T} mit funktional reduzierten visuellen Medien. Nehmen Sie begründet Stellung zur Leitfrage und vertreten Sie Ihre Ergebnisse im anschließenden Fachkolloquium.',
    variants:
      'Pecha-Kucha-Format (z. B. 12 Bilder à 20 Sekunden für strikte Fokussierung statt Textfolien); in der Oberstufe als gezieltes Training für die Präsentationsprüfung im Abitur.',
    steps: [
      'Problemhaltige Leitfrage statt bloßem Überblicksthema formulieren und genehmigen lassen.',
      'Fachinhalte recherchieren, Quellen prüfen und einen klaren Argumentationsbogen entwerfen.',
      'Medien funktional gestalten (Diagramme, Skizzen, Schlüsselbilder statt abgelesener Textwände) und Handout/Quellenblatt sichern.',
      'Freien Vortrag mit Zeitnahme proben; bei Gruppenarbeit individuelle Verantwortungsbereiche klar zuordnen.',
      'Präsentation halten und ein kurzes, vorbereitetes Kolloquium mit Transferfragen anschließen.',
    ],
    example:
      'Geschichte / Politik Jg. 10: Leitfragen-Präsentation (8 Min. Vortrag + 5 Min. Kolloquium) mit maximal 6 visuellen Quellenfolien – die Eigenleistung zeigt sich besonders in den Antworten des Kolloquiums.',
    subjectHints: {
      all: 'In allen Fächern ab Jahrgang 4 einsetzbar – entscheidend ist eine echte Leitfrage plus Kolloquium statt reinem Wikipedia-Referat.',
      gw: 'Gesellschaftswissenschaften & Seminarfach: Vorbereitung auf Präsentationsprüfung und Kolloquium.',
    },
    tools: [
      'Präsentationssoftware, Dokumentenkamera oder Tafel/Flipchart',
      'Stichwortkarten und Quellenblatt',
    ],
    productCriteria: [
      'Klare Leitfrage, fachliche Durchdringung und begründetes Fazit',
      'Sinnvolle Reduktion und visuelle Aussagekraft der eingesetzten Medien',
      'Freier, adressatenbezogener Vortrag und stimmiges Zeitmanagement',
      'Fachliche Sicherheit bei Nach- und Transferfragen im Kolloquium',
    ],
    evidenceCodes: ['E01', 'E02'],
    aiAffinity: ['K01', 'K02', 'K03'],
    legalCategory: 'dp',
  },
  {
    id: 'mind',
    fbgId: 'interaktive-mindmaps',
    fbgCriteriaIds: [
      'passende-vernetzung-der-inhalte',
      'klare-strukturierung',
      'sinnvoller-einsatz-von-medien',
    ],
    fbgCustomCriteria: [
      {
        id: 'pic_mind_erlaeuterung',
        label: 'fachlich präzise Beschriftung der Beziehungen und schlüssige mündliche Erläuterung',
      },
    ],
    title: 'Interaktive Mindmaps',
    category: 'pr',
    shortDescription:
      'Komplexe Zusammenhänge werden in einer digitalen Mindmap oder Concept-Map (mit beschrifteten Wirkungsbeziehungen und Medienbelegen) strukturiert vernetzt und mündlich verteidigt.',
    subjectGroupFit: fit(2, 2, 3, 3, 2, 1, 0, 2),
    minGrade: 4,
    timeNeeded: 1,
    techNeeded: 1,
    aiLevelNeeded: 0,
    socialForms: 'EG',
    k4: ['k', 'o'],
    competencyTags: ['fw', 're', 'ek', 'ko'],
    mediaCompetence: 'Suchen, Verarbeiten & Aufbewahren',
    taskDu:
      'Erstelle zu {T} eine strukturierte Concept- oder Mindmap mit mindestens 15 zentralen Fachbegriffen, klar beschrifteten Verbindungspfeilen („führt zu“, „hemmt“, „begründet“) und ausgewählten Beispielen. Erläutere im Kurzgespräch drei zentrale Wirkungszusammenhänge.',
    taskSie:
      'Entwickeln Sie zu {T} eine multimedial angereicherte Concept-Map mit präzise benannten Relationen zwischen den Fachbegriffen. Erläutern und verteidigen Sie im anschließenden Kurzkolloquium ausgewählte Ursache-Wirkungs-Ketten und Systemgrenzen.',
    variants:
      'Vorher-Nachher-Map (Wissensnetz zu Beginn der Einheit anlegen, am Ende farbig erweitern und den Lernzuwachs reflektieren); analog mit Moderationskarten auf Packpapier.',
    steps: [
      'Unterschied klären: hierarchische Mindmap (Ober-/Unterbegriffe) vs. vernetzte Concept-Map (beschriftete Beziehungspfeile).',
      'Kernbegriffe zu {T} sammeln, gewichten und in eine übergeordnete Struktur bringen.',
      'Querverbindungen ziehen, Relationen präzise beschriften und gezielt Medienbelege (Grafik, Quelle, Kurzton) anhängen.',
      'Struktur auf Übersichtlichkeit prüfen und Datei lokal sichern/exportieren.',
      'Im Kurzgespräch (3–5 Min.) spontan ausgewählte Knoten und Querverbindungen fachlich erklären.',
    ],
    example:
      'Biologie / Erdkunde Jg. 8 („Kohlenstoffkreislauf & Klimawandel“): Lernende vernetzen Speicher, Flüsse und menschliche Eingriffe mit beschrifteten Pfeilen und erklären im Kurzgespräch, was sich bei Ausfall einer Senke verändert.',
    subjectHints: {
      nw: 'Naturwissenschaften: Stoffkreisläufe, Regelkreise oder Energieumwandlungsketten vernetzen.',
      gw: 'Geschichte / Politik / Wirtschaft: Ursachengeflechte, Verfassungsorgane oder Wirtschaftskreislauf.',
      de: 'Deutsch / Fremdsprachen: Figurenkonstellation (Soziogramm) mit Textzitaten an den Verbindungspfeilen.',
      inf: 'Informatik: Systemarchitektur oder Klassendiagramm-Vorstufe visualisieren.',
    },
    tools: [
      'Mindmapping-/Concept-Map-Anwendung (mit lokalem Export) oder digitale Pinnwand',
      'alternativ Moderationskarten auf Plakatkarton',
    ],
    productCriteria: [
      'Fachliche Richtigkeit und Vollständigkeit der ausgewählten Schlüsselbegriffe',
      'Aussagekraft und Präzision der beschrifteten Querverbindungen',
      'Übersichtliche Hierarchie und funktionaler Einsatz ergänzender Medien/Belege',
      'Souveräne mündliche Erläuterung spontan abgefragter Verknüpfungen',
    ],
    evidenceCodes: ['E01', 'E02'],
    aiAffinity: ['K01', 'K02'],
    legalCategory: 'dp',
  },
  {
    id: 'scr',
    fbgId: 'animierte-lernprodukte-mit-blockprogrammierung',
    fbgCriteriaIds: [
      'passende-vernetzung-der-inhalte',
      'nachvollziehbares-storytelling',
      'zuverlassige-funktionalitat-des-programms',
      'niveauangemessene-komplexitat-der-verwendeten-codeblocke-z-b-schleifen-b',
    ],
    title: 'Animierte Lernprodukte mit Blockprogrammierung',
    category: 'pr',
    shortDescription:
      'Mit visueller Blockprogrammierung (z. B. Scratch, Snap!) gestalten Lernende eine interaktive Simulation, ein Lernquiz oder eine animierte Szene zu einem Fachinhalt und erklären ihren Code.',
    subjectGroupFit: fit(1, 3, 2, 1, 0, 2, 0, 3),
    minGrade: 3,
    timeNeeded: 2,
    techNeeded: 2,
    aiLevelNeeded: 0,
    socialForms: 'EG',
    k4: ['r', 'k', 'l'],
    competencyTags: ['ek', 'ge', 'fw'],
    mediaCompetence: 'Problemlösen & Handeln',
    taskDu:
      'Programmiert mit einer Blocksprache eine kleine interaktive Simulation, ein Quiz oder eine animierte Szene zu {T}. Dokumentiert eure Programmidee kurz und erklärt in einer Live-Vorführung (oder einem kurzen Screencast) sowohl den Fachinhalt als auch eure Code-Struktur.',
    taskSie:
      'Entwickeln Sie in einer blockbasierten Programmierumgebung eine interaktive Simulation oder Visualisierung zu {T}. Erläutern Sie in einer Live-Demonstration die fachliche Modellierung sowie die eingesetzten algorithmischen Kontrollstrukturen.',
    variants:
      'Halboffener Remix: Die Lehrkraft stellt ein halbfertiges Starterprojekt bereit, das die Lernenden fachlich erweitern und debuggen – senkt die Einstiegshürde außerhalb des Informatikunterrichts erheblich.',
    steps: [
      'Fachlichen Ablauf oder Dialog in einzelne Zustände, Ereignisse und Bedingungen zerlegen (Papier-Ablaufplan).',
      'Figuren/Bühnenbilder gestalten oder Starterprojekt öffnen.',
      'Steuerung mit Schleifen, Verzweigungen, Variablen oder Nachrichten Schritt für Schritt implementieren.',
      'Gegenseitiger Spiel-/Funktionstest durch ein Nachbartandem (Debugging-Runde).',
      'Projektdatei abgeben und bei der Vorführung eine kleine Code-Stelle live erklären oder anpassen.',
    ],
    example:
      'Physik / Informatik Jg. 7: Interaktive Simulation eines Bremswegs bei trockener vs. nasser Fahrbahn mit Geschwindigkeits-Schieberegler – im Kurzgespräch erklären die Lernenden Variable und Formelblock.',
    subjectHints: {
      inf: 'Informatik: Ereignissteuerung, Schleifen, Bedingungen und Variablen an einem eigenen Projekt nachweisen.',
      ma: 'Mathematik: Koordinatensystem, Zufallsexperiment-Simulator oder Vielecke-Zeichner programmieren.',
      nw: 'Naturwissenschaften: Einfache Zustands-Simulation (Aggregatzustände, Räuber-Beute, Stromkreis-Quiz).',
      spr: 'Sprachen (ab Jg. 4): Interaktiver Dialog zweier Figuren mit Auswahlverzweigungen in der Zielsprache.',
    },
    tools: [
      'Blockprogrammierumgebung (z. B. Scratch / Snap! im Browser oder offline)',
      'Papier-Ablaufskizze',
    ],
    productCriteria: [
      'Fachlich korrekte Darstellung bzw. Modellierung des Themas',
      'Zuverlässige Programmfunktion und übersichtliche Blockstruktur',
      'Angemessener Einsatz algorithmischer Bausteine (Schleifen, Bedingungen, Variablen)',
      'Eigenständiges Erklären der Programmierlogik bei der Vorführung',
    ],
    evidenceCodes: ['E02', 'E01'],
    aiAffinity: ['K01', 'K02'],
    legalCategory: 'dp',
  },
  {
    id: 'vr',
    fbgId: 'virtuelle-rundgaenge',
    fbgCriteriaIds: [
      'angemessene-recherche',
      'passende-vernetzung-der-inhalte',
      'funktionaler-aufbau-des-rundgangs',
      'kreative-einbindung-eigener-multimedialer-elemente',
    ],
    title: 'Virtuelle Rundgänge',
    category: 'pr',
    shortDescription:
      'Ein realer Raum, ein historischer Schauplatz oder ein begehbares Modell wird als interaktiver Stationen-Rundgang (Klick-Ausstellung, Karte oder 360°-Ansicht) mit Infopunkten kuratiert.',
    subjectGroupFit: fit(2, 0, 2, 3, 2, 3, 0, 2),
    minGrade: 6,
    timeNeeded: 2,
    techNeeded: 2,
    aiLevelNeeded: 0,
    socialForms: 'G',
    k4: ['r', 'l', 'o'],
    competencyTags: ['fw', 're', 'ge', 'ko'],
    mediaCompetence: 'Produzieren & Präsentieren',
    taskDu:
      'Kuratier(t) einen interaktiven Rundgang zu {T} mit 5 bis 8 verknüpften Stationen (z. B. als klickbare Raum-/Kartenpräsentation oder 360°-Szene). Hinterlegt an jeder Station präzise Sachtexte, eigene Audio-Guides oder Quellenbilder und führt das Publikum live durch ausgewählte Stationen.',
    taskSie:
      'Konzipieren Sie eine virtuelle Ausstellung bzw. einen interaktiven Rundgang zu {T} mit 6 bis 8 kuratierten Stationen. Verbinden Sie räumliche Orientierung mit belegten Sachtexten, Quellen und eigenen Audio-Kommentaren und führen Sie exemplarisch durch die Ausstellung.',
    variants:
      'Technikarm und datenschutzfreundlich: Interaktive Folienpräsentation mit verlinktem Grundriss/Lageplan (ganz ohne Spezial-VR-Konto) oder reale Schulflur-Ausstellung mit lokal bereitgestellten Audio-Guides.',
    steps: [
      'Ausstellungskonzept, Leitfrage und Raum-/Stationenplan gemeinsam entwerfen und im Team aufteilen.',
      'Zu jeder Station Quellen, Bilder (eigene Fotos oder gemeinfreie Bestände) und Fachfakten recherchieren.',
      'Kurze, prägnante Ausstellungstexte schreiben und mindestens zwei eigene Audio-Erklärspuren aufnehmen.',
      'Stationen verlinken, Navigation testen und Quellenverzeichnis ergänzen.',
      'Vernissage im Unterricht: Live-Führung durch den Rundgang mit Rückfragen.',
    ],
    example:
      'Geschichte / Kunst Jg. 9: Virtuelle Ausstellung zu Bauwerken oder Erinnerungsorten der eigenen Stadt – über einen klickbaren Stadtplan öffnen sich eigene Fotos, historische Vergleichsinfos und eingesprochene zweiminütige Audio-Guides.',
    subjectHints: {
      gesch: 'Geschichte: Virtueller Erinnerungsort oder Museumsraum mit kommentierten Quellenexponaten.',
      ek: 'Erdkunde: Interaktive Exkursionskarte mit Standortfotos und Raumanalysen.',
      ku: 'Kunst: Kuratierte Werkschau zu einer Epoche oder eigenen Schülerarbeiten mit Audiokommentar.',
      bio: 'Biologie: „Reise durch die Zelle / das Herz“ als anklickbarer Funktionsrundgang.',
      fs: 'Fremdsprachen: Stadtführung / Audio-Guide durch einen Zielsprachen-Ort.',
    },
    tools: [
      'Präsentationsprogramm mit internen Folien-Links (Grundriss-Navigation)',
      'interaktive Bild-/360°-Werkzeuge (H5P Virtual Tour)',
      'Audioaufnahme für eigene Guide-Spuren',
    ],
    productCriteria: [
      'Fundierte Recherche, fachliche Tiefe und korrekte Bild-/Quellennachweise',
      'Roter Faden des Ausstellungskonzepts und intuitive Navigation',
      'Stimmige Einbindung eigener Texte, Grafiken oder Audio-Guides',
      'Kompetente Live-Führung und Beantwortung von Publikumsfragen',
    ],
    evidenceCodes: ['E01', 'E02', 'E03'],
    aiAffinity: ['K01', 'K02'],
    legalCategory: 'dp',
  },
  {
    id: 'szen',
    fbgId: 'szenische-interpretation',
    fbgCriteriaIds: [
      'klare-strukturierung-der-szenen',
      'uberzeugende-schauspielerische-leistung',
      'wirkungsvoller-einsatz-von-kostumen-requisiten-buhnenbild-licht-und-musi',
      'sinnvolle-raumnutzung',
    ],
    fbgCustomCriteria: [
      {
        id: 'pic_szen_deutung',
        label: 'nachvollziehbare Begründung der Text- bzw. Sachdeutung im Reflexionsgespräch',
      },
    ],
    title: 'Szenische Interpretation',
    category: 'pr',
    shortDescription:
      'Texte, historische Konflikte oder soziale Situationen werden über Standbilder, Rollenbiografien und szenisches Spiel körperlich gedeutet und anschließend am Text begründet.',
    subjectGroupFit: fit(3, 0, 0, 2, 3, 3, 1, 0),
    minGrade: 3,
    timeNeeded: 1,
    techNeeded: 0,
    aiLevelNeeded: 0,
    socialForms: 'G',
    k4: ['r', 'l', 'o'],
    competencyTags: ['ko', 're', 'ge', 'ur'],
    mediaCompetence: '—',
    taskDu:
      'Erarbeitet zu {T} eine szenische Deutung (z. B. Szenenfolge mit eingefrorenen Standbildern oder inneren Stimmen). Verfasst vorab eine kurze Rollenbiografie mit Textbelegen, führt eure Szene auf und begründet im Nachgespräch eure Haltungs-, Raum- und Ausdrucksentscheidungen.',
    taskSie:
      'Entwickeln Sie zu {T} eine szenische Interpretation unter gezieltem Einsatz theatraler Mittel (Raumkonstellation, Körperhaltung, Stimmführung, Requisit). Dokumentieren Sie Ihre Deutungsansätze in einer kurzen Regie-/Rollenskizze und erläutern Sie diese im anschließenden Auswertungsgespräch.',
    variants:
      'Für einen Klassenarbeitsersatz („dokumentiert und präsentiert“) unbedingt die schriftliche Rollenbiografie bzw. Regieskizze mit Textbelegen als Dokumentationsanteil einsammeln!',
    steps: [
      'Textstelle oder Konfliktsituation genau lesen und Leerstellen, Machtverhältnisse sowie Figurenziele markieren.',
      'Kurze schriftliche Rollenbiografie bzw. Regieskizze mit Raumaufstellung und Schlüsselzitaten verfassen.',
      'Körperhaltungen, Abstände, Blickrichtungen, Übergänge und reduziertes Requisit proben.',
      'Szene live vor der Lerngruppe aufführen.',
      'Auswertungsgespräch (ggf. „Befragung in der Rolle / Heißer Stuhl“): Darstellungsentscheidungen am Text belegen.',
    ],
    example:
      'Deutsch / Darstellendes Spiel Jg. 8: Gruppen spielen den Wendepunkt einer Novelle in drei kommentierten Standbildern mit gesprochenen Untertexten und reichen ihre einseitige Regie- und Zitatskizze ein.',
    subjectHints: {
      de: 'Deutsch: Innere Konflikte und Figurenbeziehungen in Drama, Epik oder Ballade sichtbar machen.',
      ds: 'Darstellendes Spiel: Raum, Körperspannung, Status und Tempo als Bedeutungsträger einsetzen.',
      fs: 'Fremdsprachen: Szenische Dialog-Adaption in der Zielsprache.',
      we: 'Religion / Werte und Normen: Ethische Konflikte und Perspektivwechsel über Standbilder und „Heißen Stuhl“ erschließen.',
    },
    tools: [
      'freier Spielraum im Klassenzimmer',
      'sparsame Requisiten',
      'schriftliche Rollen-/Regieskizze als Dokumentation',
    ],
    productCriteria: [
      'Fachliche bzw. textnahe Tiefe der herausgearbeiteten Deutung',
      'Präziser Einsatz von Körperhaltung, Mimik, Stimme und Raumabständen',
      'Klare dramaturgische Struktur der Szene',
      'Überzeugende schriftliche Regieskizze und Begründung im Nachgespräch',
    ],
    evidenceCodes: ['E01', 'E04', 'E02'],
    aiAffinity: ['K01', 'K03'],
    legalCategory: 'dp',
  },
  {
    id: 'chal',
    fbgId: 'challenges',
    fbgCriteriaIds: [],
    fbgCustomCriteria: [
      {
        id: 'pic_chal_levels',
        label: 'fachliche Angemessenheit der Lösungsansätze und nachvollziehbare Bearbeitung der gestuften Challenge-Aufgaben',
      },
      {
        id: 'pic_chal_strategie',
        label: 'nachvollziehbarer Lösungsweg und clevere Anpassung nach Fehlversuchen',
      },
      {
        id: 'pic_chal_eigene_aufgabe',
        label: 'Qualität und Lösbarkeit der selbst entwickelten Transfer-Challenge',
      },
      {
        id: 'pic_chal_kooperation',
        label: 'faires, kooperatives Zusammenwirken im Team',
      },
    ],
    title: 'Challenges',
    category: 'pr',
    shortDescription:
      'Gestufte, handlungs- und problemlöseorientierte Herausforderungsaufgaben in mehreren Levels – vom Grundkönnen über kreative Anwendung bis zum Entwurf einer eigenen Challenge.',
    subjectGroupFit: fit(1, 2, 2, 1, 1, 2, 3, 2),
    minGrade: 1,
    timeNeeded: 1,
    techNeeded: 0,
    aiLevelNeeded: 0,
    socialForms: 'EG',
    k4: ['r', 'l', 'k'],
    competencyTags: ['ha', 'ek', 'fw'],
    mediaCompetence: 'Problemlösen & Handeln',
    taskDu:
      'Meistere (oder meistert im Team) die dreistufige Challenge zu {T}: Level 1 (Grundfertigkeit sicher zeigen), Level 2 (Anwendung unter veränderter Bedingung) und Level 3 (eine eigene lösbare Challenge samt Lösungshinweis für ein anderes Team entwerfen und abnehmen lassen).',
    taskSie:
      'Bewältigen Sie die dreistufige Problemlöse-Challenge zu {T} (Basisnachweis, Transfer unter Nebenbedingungen sowie Konzeption und Erprobung einer eigenen Challenge-Aufgabe) und erläutern Sie kurz Ihre Lösungsstrategie.',
    variants:
      'Sport: Koordinations- oder Akrobatik-Challenge-Kartei; Physik/Technik: Konstruktions-Challenge (z. B. Papierbrücke mit Mindesttragkraft); Mathematik/Informatik: Knobel- oder Debugging-Staffel; Sprachen: Mikro-Sprech-Challenges.',
    steps: [
      'Gestufte Challenge-Karten (Level 1 bis 3) mit klaren Erfolgskriterien und Sicherheitsregeln bereitstellen.',
      'Lernende erproben Level 1 und 2 in Präsenz und lassen bestandene Stufen kurz abzeichnen oder per Kurzclip/Skizze belegen.',
      'In Level 3 entwerfen die Lernenden eine eigene fachlich passende Zusatz-Challenge inklusive Lösung.',
      'Teams tauschen ihre Level-3-Challenges untereinander aus und testen sie.',
      'Kurze Blitzreflexion: Welche Strategie führte zum Ziel und wo lag die größte Hürde?',
    ],
    example:
      'Physik / Technik Jg. 6 („Statik“): Mit 10 Blatt Altpapier und Klebestreifen in 45 Minuten eine Brücke über 40 cm Spannweite konstruieren (Level 1: trägt 200 g, Level 2: trägt 500 g, Level 3: Kräfteverlauf auf der Skizze fachsprachlich erklären).',
    subjectHints: {
      sp: 'Sport: Gestufte Bewegungs-, Turn- oder Team-Challenges mit klaren Ausführungsmerkmalen.',
      ma: 'Mathematik: Gestufte Knobel-, Schätz- und Begründungsstationen in Präsenz.',
      nw: 'Naturwissenschaften / Technik: Konstruktions- oder Experimentier-Challenge mit begrenztem Material.',
      inf: 'Informatik: Gestufte Code-Rätsel (Capture-the-Bug / Algorithmik-Level).',
    },
    tools: [
      'gestufte Challenge-Karten mit Stempel-/Abnahmefeld (analog)',
      'Fachraum- oder Sportmaterial',
    ],
    productCriteria: [
      'Sichere Bewältigung der fachlichen bzw. motorischen Anforderungen in den Levels',
      'Systematischer Lösungsweg und produktiver Umgang mit Fehlversuchen',
      'Fachliche Qualität und Lösbarkeit der selbst entworfenen Level-3-Challenge',
      'Kurze, treffende Erläuterung der eigenen Strategie',
    ],
    evidenceCodes: ['E01', 'E04'],
    aiAffinity: ['K01'],
    legalCategory: 'pr',
  },
  {
    id: 'deb',
    fbgId: 'debatte',
    fbgCriteriaIds: [
      'uberzeugende-sachkenntnis',
      'klares-ausdrucksvermogen',
      'angemessene-gesprachsfahigkeit',
      'hinreichende-uberzeugungskraft',
    ],
    title: 'Debatte',
    category: 'pr',
    shortDescription:
      'Strukturierter mündlicher Meinungsstreit zu einer präzisen Entscheidungsfrage mit klaren Redezeiten, Rollen (Pro / Contra) und kriteriengeleiteter Auswertung.',
    subjectGroupFit: fit(3, 0, 3, 3, 3, 0, 0, 2),
    minGrade: 6,
    timeNeeded: 1,
    techNeeded: 0,
    aiLevelNeeded: 0,
    socialForms: 'G',
    k4: ['o', 'k', 'l'],
    competencyTags: ['ko', 'ur', 'fw'],
    mediaCompetence: 'Kommunizieren & Kooperieren',
    taskDu:
      'Bereitet euch mit Argumentkarten für beide Seiten (Pro und Contra) auf eine Streitfrage zu {T} vor. Die zu vertretende Position wird kurz vor Beginn zugeteilt; bringt eure Argumente in Eröffnungsrunde, freier Aussprache und Schlussrunde ein und gebt eure Vorbereitungskarten mit ab.',
    taskSie:
      'Erarbeiten Sie für beide Positionen (Pro und Contra) einer Streitfrage zu {T} ein belegtes Argumentationsdossier. Vertreten Sie die zugeteilte Position regelgeleitet in Eröffnungsrede, Aussprache und Schlusswort und reichen Sie Ihr Dossier als Dokumentationsanteil ein.',
    variants:
      'Ablauf angelehnt an „Jugend debattiert“ (2 Pro vs. 2 Contra, 12–24 Min.); Fishbowl-Debatte mit Nachrückstuhl; Englisch: Parliamentary Debate; für Klassenarbeitsersatz das beidseitige Argumentationsblatt als schriftliche Dokumentation einsammeln.',
    steps: [
      'Präzise Maßnahmen-Streitfrage formulieren (z. B. „Soll … an unserer Schule / in unserem Bundesland eingeführt werden?“).',
      'Beide Seiten vorbereiten: Sachfakten, Beispiele, Interessenlagen und mögliche Einwände auf Pro-/Contra-Karten sichern.',
      'Optional KI als Sparringspartner (K 03) in der Vorbereitung nutzen, um Gegenargumente auf die Probe zu stellen.',
      'Positionen kurz vor Debattenbeginn zuteilen und Debatte mit festen Zeitfenstern (Eröffnung – freie Aussprache – Schluss) durchführen.',
      'Beobachtungstandems geben kriteriengeleitetes Feedback (bewertet wird die Debattenleistung, nicht die persönliche politische Meinung!).',
    ],
    example:
      'Biologie / Werte und Normen Jg. 10 („Soll der Einsatz der Genschere CRISPR/Cas in der europäischen Landwirtschaft zugelassen werden?“) – vorbereitet mit beidseitigem Faktenblatt, debattiert in Vierergruppen.',
    subjectHints: {
      de: 'Deutsch: Mündliches Argumentieren, Anknüpfen an Vorredner und präzises Schlusswort.',
      pol: 'Politik / Politik-Wirtschaft: Aktuelle Gesetzes- oder Kommunalfragen multiperspektivisch verhandeln.',
      nw: 'Biologie / Chemie / Physik: Bewertungskompetenz zu Energie-, Umwelt- oder Bioethikfragen.',
      we: 'Religion / Werte und Normen: Ethische Kontroversen fair und begründet austragen.',
      inf: 'Informatik: Streitfragen zu Datenschutz, KI-Einsatz und Plattformregulierung.',
      fs: 'Fremdsprachen: Structured Classroom Debate mit Redemittel-Scaffolding.',
    },
    tools: [
      'Pro-/Contra-Vorbereitungskarten (als schriftlicher Dokumentationsnachweis)',
      'Zeitkarte / Timer',
      'Beobachtungsbogen für Mitlernende',
    ],
    productCriteria: [
      'Überzeugende Sachkenntnis und konkrete fachliche Belege',
      'Klares, adressatenbezogenes Ausdrucksvermögen',
      'Gesprächsfähigkeit: genaues Zuhören und direktes Eingehen auf Gegenargumente',
      'Überzeugungskraft durch Gewichtung und abwägendes Schlusswort',
    ],
    evidenceCodes: ['E01', 'E02'],
    aiAffinity: ['K01', 'K03'],
    legalCategory: 'dp',
  },
  {
    id: 'mod',
    fbgId: 'moderation',
    fbgCriteriaIds: [
      'zielfuhrende-vorbereitung',
      'sinnvolle-strukturierung',
      'klare-kommunikationsfahigkeit',
      'aktivierender-einbezug-der-teilnehmenden',
      'nachvollziehbare-zusammenfassung',
      'gelungenes-zeitmanagement',
    ],
    title: 'Moderation',
    category: 'pr',
    shortDescription:
      'Lernende bereiten eine fachliche Diskussionsrunde, Podiumsgesprächs-Simulation oder Auswertungsphase mit Leitfaden vor, führen das Gespräch neutral und bündeln Ergebnisse.',
    subjectGroupFit: fit(3, 0, 1, 3, 2, 1, 0, 1),
    minGrade: 7,
    timeNeeded: 1,
    techNeeded: 0,
    aiLevelNeeded: 0,
    socialForms: 'E',
    k4: ['o', 'k'],
    competencyTags: ['ko', 'ur', 'fw'],
    mediaCompetence: 'Kommunizieren & Kooperieren',
    taskDu:
      'Bereite einen Moderationsleitfaden für ein 12- bis 15-minütiges Fachgespräch zu {T} vor (Einstiegsimpuls, offene Kernfragen, Nachhak-Impulse, Zeitplan). Leite die Gesprächsrunde im Unterricht aktivierend, halte zentrale Ergebnisse sichtbar fest und fasse Konsens sowie Streitpunkte zusammen.',
    taskSie:
      'Konzipieren Sie einen strukturierten Moderationsleitfaden für eine 15-minütige Podiums- oder Arbeitsgruppendiskussion zu {T}. Führen Sie sachkundig und überparteilich durch das Gespräch, vernetzen Sie Redebeiträge spontan und sichern Sie ein präzises Ergebnisfazit.',
    variants:
      'Kombination mit einem Rollenspiel (eine Person moderiert die Talkrunde, drei Personen vertreten Akteursrollen); Moderation einer Ergebnis- und Tafelphase im Fachunterricht.',
    steps: [
      'Themenkontroverse und beteiligte Perspektiven erarbeiten.',
      'Schriftlichen Moderationsfahrplan erstellen: Anmoderation, offene Fragen, Überleitungen, Zeitpuffer und Sicherungsform.',
      'Gesprächsrunde live leiten: Redeanteile ausbalancieren, bei Unklarheiten fachlich nachfragen, Abschweifungen freundlich begrenzen.',
      'Zwischen- und Endergebnisse an Tafel/Board bündeln und offene Streitpunkte präzise benennen.',
      'Moderationsfahrplan abgeben und Verlauf kurz selbst reflektieren.',
    ],
    example:
      'Politik-Wirtschaft Jg. 10: Eine Schülerin moderiert eine 15-minütige Podiumsrunde zur Mobilitätswende zwischen Stadtplanung, Einzelhandel, Jugendrat und Umweltverband anhand ihres eingereichten Moderationsleitfadens.',
    subjectHints: {
      de: 'Deutsch: Gespräche leiten, Redebeiträge strukturiert verknüpfen und zusammenfassen.',
      pol: 'Politik / Wirtschaft: Podiumsdiskussion oder Bürgerdialog zu Interessenkonflikten moderieren.',
      fs: 'Fremdsprachen: Panel Discussion Host mit gezielten Redemitteln zur Gesprächssteuerung.',
      sem: 'Seminarfach: Kolloquiums- und Diskussionsleitung zu wissenschaftlichen Vorträgen.',
    },
    tools: [
      'schriftlicher Moderationsleitfaden / Moderationskarten',
      'Tafel, Flipchart oder Pinnwand zur Ergebnissicherung',
    ],
    sisterApp: {
      name: 'TalkCreator',
      url: 'https://talkcreator.haak3.de',
      note: 'Unterstützt den Aufbau von Moderationsleitfäden und Zeitblöcken.',
    },
    productCriteria: [
      'Durchdachter schriftlicher Moderationsleitfaden mit offenen Leitfragen',
      'Sachkundige Anmoderation und klare Gesprächsstrukturierung',
      'Aktivierender, ausgewogener Einbezug aller Gesprächsteilnehmenden',
      'Spontanes fachliches Nachhaken und präzise Ergebniszusammenfassung',
    ],
    evidenceCodes: ['E01', 'E02'],
    aiAffinity: ['K01', 'K02', 'K03'],
    legalCategory: 'dp',
  },
  {
    id: 'modl',
    fbgId: 'modellpraesentation',
    fbgCriteriaIds: [
      'klare-themenabgrenzung-und-umsetzung',
      'nachvollziehbare-zweckerfullung',
      'stabile-und-saubere-bauweise',
      'angemessene-materialauswahl',
      'kreative-umsetzung',
      'nutzen-von-skizzen-bauplanen-zur-transparenz-der-planung',
    ],
    fbgCustomCriteria: [
      {
        id: 'pic_modl_modellkritik',
        label: 'kritische Reflexion der Aussagekraft und der Grenzen des eigenen Modells',
      },
    ],
    title: 'Modellpräsentation',
    category: 'pr',
    shortDescription:
      'Lernende entwickeln ein physisches Anschauungs-/Funktionsmodell oder ein digitales 3D-Modell zu einem Sachverhalt, präsentieren es und reflektieren explizit die Modellgrenzen.',
    subjectGroupFit: fit(1, 3, 3, 2, 1, 3, 0, 2),
    minGrade: 3,
    timeNeeded: 2,
    techNeeded: 0,
    aiLevelNeeded: 0,
    socialForms: 'EG',
    k4: ['r', 'k', 'o'],
    competencyTags: ['ek', 'fw', 'ge', 'ur'],
    mediaCompetence: 'Produzieren & Präsentieren',
    taskDu:
      'Entwirf und baue (oder baut) ein anschauliches Struktur- oder Funktionsmodell zu {T} auf Basis einer beschrifteten Bauskizze. Präsentiert das Modell in fünf Minuten und erklärt genau, welche Eigenschaften des Originals das Modell gut abbildet – und wo seine Modellgrenzen liegen.',
    taskSie:
      'Konstruieren Sie ein physisches oder digitales Modell zu {T} auf Grundlage einer dokumentierten Planungsskizze. Erläutern Sie in einer fünfminütigen Präsentation die Funktions- bzw. Strukturanalogien zum Original und beurteilen Sie systematisch die Modellgrenzen.',
    variants:
      'Einfache Alltagsmaterialien im Schuhkarton (keine teuren Bastelkästen bewerten!); digitales 3D-/CAD-Modell; in Deutsch/DS als Bühnenbildmodell zu einer Dramenszene.',
    steps: [
      'Originalgegenstand analysieren: Welche Strukturen oder Funktionen soll das Modell sichtbar machen (und welche bewusst weglassen)?',
      'Bauskizze mit Legende und Materialliste erstellen.',
      'Modell aus einfachen Alltagsmaterialien (oder im 3D-Editor) konstruieren.',
      'Modellkritik vorbereiten: Was stimmt mit der Wirklichkeit überein (z. B. Aufbau), was weicht ab (z. B. Maßstab, Material, Geschwindigkeit)?',
      'Modell vorführen, Legende/Skizze abgeben und Transferfragen zur Funktionsweise beantworten.',
    ],
    example:
      'Biologie Jg. 7 („Zwerchfell-Atmung“): Funktionsmodell aus Becher, Luftballons und Strohhalm – im Kurzgespräch erklärt der Schüler Druckverhältnisse sowie die Grenze des Modells (starrer Becher statt beweglicher Brustkorb).',
    subjectHints: {
      bio: 'Biologie: Funktionsmodell zu Gelenk, Lunge, Auge oder Zellaufbau mit expliziter Modellkritik.',
      ph: 'Physik / Chemie: Teilchen-, Stromkreis-, Planeten- oder Molekülmodell.',
      ma: 'Mathematik: Geometrische Körper, Maßstabsmodelle oder Veranschaulichung von Volumenformeln.',
      ek: 'Erdkunde: Schichtmodell eines Vulkans, Grundwasserleiters oder Stadtquartiers.',
      ku: 'Kunst / Deutsch: Architektur- oder Bühnenbildmodell zu einer Szene.',
    },
    tools: [
      'einfache Alltagsmaterialien / Karton (Chancengleichheit sichern!)',
      'beschriftete Bau- und Funktionsskizze',
      'optional 3D-Konstruktionssoftware',
    ],
    productCriteria: [
      'Fachlich korrekte Übersetzung der zentralen Struktur- bzw. Funktionsmerkmale',
      'Aussagekräftige Planungsskizze mit klarer Legende',
      'Zweckmäßige, anschauliche Umsetzung (ohne Bewertung teurer Kaufteile)',
      'Differenzierte Reflexion der Modellgrenzen in der Präsentation',
    ],
    evidenceCodes: ['E04', 'E01', 'E02'],
    aiAffinity: ['K01', 'K02'],
    legalCategory: 'dp',
  },
  {
    id: 'rol',
    fbgId: 'rollenspiele-und-simulationen',
    fbgCriteriaIds: [
      'authentische-verkorperung',
      'effektive-kommunikation',
      'nachvollziehbare-und-fundierte-entscheidungen',
      'berucksichtigung-der-reflexion-zu-erfahrungen-wahrend-der-simulation',
      'ableitung-von-erkenntnissen-aus-dem-rollenspiel-fur-die-reale-situation',
    ],
    title: 'Rollenspiele und Simulationen',
    category: 'pr',
    shortDescription:
      'In einem Planspiel, einer Verhandlung oder Alltagssimulation vertreten Lernende akteursspezifische Interessen fachlich fundiert und werten Verlauf sowie Kompromisse anschließend aus.',
    subjectGroupFit: fit(3, 0, 1, 3, 3, 1, 0, 1),
    minGrade: 3,
    timeNeeded: 2,
    techNeeded: 0,
    aiLevelNeeded: 0,
    socialForms: 'G',
    k4: ['l', 'o', 'k'],
    competencyTags: ['ko', 'ur', 'ha', 'fw'],
    mediaCompetence: 'Kommunizieren & Kooperieren',
    taskDu:
      'Bereite deine Rolle für die Simulation zu {T} auf einer schriftlichen Rollenkarte vor (Ziele, fachliche Argumente, rote Linien, mögliche Kompromisse). Vertritt deine Position aktiv in der Verhandlung und reflektiere danach schriftlich oder mündlich das erzielte Ergebnis im Vergleich zur Realität.',
    taskSie:
      'Erarbeiten Sie für Ihre Akteursrolle im Planspiel zu {T} ein Strategiepapier (Interessenlage, Sachargumente, Handlungsoptionen, Kompromisslinien). Agieren Sie rollenkonsistent in der Verhandlungsphase und analysieren Sie anschließend Verlauf, Machtverhältnisse und Realitätsbezug.',
    variants:
      'Kommunale Ratssitzung, UN-Klimakonferenz, Tarifverhandlung, historischer Krisenrat oder Gerichtsverhandlung; in Fremdsprachen: kommunikative Alltagssituationen und Konfliktlösungsgespräche.',
    steps: [
      'Ausgangsszenario, Konfliktgegenstand, Verfahrensregeln und Akteursrollen einführen.',
      'Rollenvorbereitung: Interessen, Daten/Fakten und Verhandlungsstrategie auf der Rollenkarte schriftlich ausarbeiten.',
      'Durchführung der Simulation mit klaren Phasen (Eingangsstatements – informelle Verhandlung – Abstimmung/Entscheidung).',
      'Bewusstes „Entrollen“ (aus der Rolle heraustreten!): Trennung von gespielter Position und eigener Person.',
      'Auswertung und Reflexion: Warum kam dieses Ergebnis zustande und wo unterscheidet sich die Simulation von der Realität?',
    ],
    example:
      'Politik-Wirtschaft Jg. 9: Planspiel einer Gemeinderatssitzung zur Ausweisung eines Gewerbe- vs. Naturschutzgebiets – eingereicht werden Strategieblatt und Kurzreflexion, beobachtet wird die Verhandlungsführung.',
    subjectHints: {
      pol: 'Politik / Wirtschaft: Gesetzgebungs-, Tarif- oder Kommunalplanspiel zur Sichtbarmachung von Interessenkonflikten.',
      gesch: 'Geschichte: Historische Entscheidungssituation (mit anschließendem Abgleich: Wie verlief es tatsächlich?).',
      fs: 'Fremdsprachen: Rollendialoge (Bewerbungsgespräch, Beschwerde, interkulturelle Aushandlung) in der Zielsprache.',
      we: 'Religion / Werte und Normen: Ethikrat-Simulation zu medizin- oder technikethischen Fallbeispielen.',
    },
    tools: [
      'Szenario-Material und schriftliche Rollen-/Strategiekarte',
      'Namens-/Rollenschilder zur klaren Trennung von Person und Rolle',
    ],
    productCriteria: [
      'Fundierte schriftliche Rollenvorbereitung mit zutreffenden Sachargumenten',
      'Glaubwürdige, rollenkonsistente und respektvolle Verhandlungsführung',
      'Reaktionsfähigkeit auf Vorstöße anderer Akteursgruppen',
      'Differenzierte Reflexion des Simulationsergebnisses und seiner Grenzen zur Realität',
    ],
    evidenceCodes: ['E01', 'E02'],
    aiAffinity: ['K01', 'K03'],
    legalCategory: 'dp',
  },
];

export function formatStudentTask(
  format: ExamFormat,
  topic: string,
  studentAddress: 'du' | 'sie',
  context: ContextTexts = DE_TEXTS.context,
): string {
  const cleanTopic = topic.trim();
  const replacement = cleanTopic
    ? `„${cleanTopic}“`
    : studentAddress === 'sie'
      ? context.taskTopicFormal
      : context.taskTopicInformal;
  const template = studentAddress === 'sie' ? format.taskSie : format.taskDu;
  return template.replace('{T}', () => replacement);
}
