export type K4Id = 'o' | 'l' | 'r' | 'k';
export type FormatCategoryId = 'tx' | 'fo' | 'au' | 'vi' | 'pj' | 'pr';
export type TimeFrameId = '1' | '2' | '3';
export type SocialFormFilterId = 'E' | 'G' | 'x';
export type TechLevelId = '0' | '1' | '2';
export type AiRoleId = 'K01' | 'K02' | 'K03' | 'K04';
export type EvidenceCode = 'E01' | 'E02' | 'E03' | 'E04';
export type AgileMethodId = 'kan' | 'scr' | 'dt';
export type LegalCategoryId = 'dp' | 'hm' | 'sc' | 'mu' | 'pr';
export type StudentAddress = 'du' | 'sie';

export const K4_LABELS: Record<K4Id, string> = {
  o: 'Kommunikation',
  l: 'Kollaboration',
  r: 'Kreativität',
  k: 'Kritisches Denken',
};

export const FORMAT_CATEGORIES: Record<FormatCategoryId, string> = {
  tx: 'Textprodukte',
  fo: 'Fotoprodukte',
  au: 'Audioprodukte',
  vi: 'Videoprodukte',
  pj: 'Projekte',
  pr: 'Präsentations- und Darstellungsformen',
};

export const TIME_OPTIONS: readonly { id: TimeFrameId; label: string }[] = [
  { id: '1', label: '1–2 Stunden' },
  { id: '2', label: 'bis 2 Wochen' },
  { id: '3', label: 'Projekt' },
];

export const SOCIAL_OPTIONS: readonly {
  id: SocialFormFilterId;
  label: string;
}[] = [
  { id: 'E', label: 'Einzeln' },
  { id: 'G', label: 'Gruppe' },
  { id: 'x', label: 'Offen' },
];

export const TECH_OPTIONS: readonly { id: TechLevelId; label: string }[] = [
  { id: '0', label: 'Analog' },
  { id: '1', label: 'Tablets / Smartphones' },
  { id: '2', label: 'Laptops / PC' },
];

export const AI_ROLE_OPTIONS: readonly {
  id: AiRoleId;
  code: string;
  label: string;
  description: string;
}[] = [
  {
    id: 'K01',
    code: 'K 01',
    label: 'Ohne KI',
    description:
      'Bewusste, begründete Begrenzung zum Kompetenzaufbau. Ohne beaufsichtigtes Setting oder Echtzeit-/Prozess-Evidenz bleibt ein Verbot eine bloße Bitte.',
  },
  {
    id: 'K02',
    code: 'K 02',
    label: 'KI als Tutor',
    description:
      'KI gibt Hinweise, Erklärungen oder Feedback in klar definierten Arbeitsphasen – das eigene Denken und Überarbeiten bleibt sichtbar.',
  },
  {
    id: 'K03',
    code: 'K 03',
    label: 'KI als Sparringspartner',
    description:
      'KI liefert Gegenpositionen, Perspektivwechsel oder Prüfsteine, an denen Lernende ihr eigenes Urteil schärfen.',
  },
  {
    id: 'K04',
    code: 'K 04',
    label: 'KI als Gegenstand',
    description:
      'Ein KI-Ergebnis wird selbst fachlich untersucht, mit Quellen abgeglichen, auf Fehler geprüft und eingeordnet.',
  },
];

export const EVIDENCE_LABELS: Record<'E00' | EvidenceCode, string> = {
  E00: 'Produkt-Evidenz',
  E01: 'Echtzeit-Evidenz',
  E02: 'Prozess-Evidenz',
  E03: 'Kontext-Evidenz',
  E04: 'Verkörperte Evidenz',
};

/** Eine Dimension der 5×4-Matrix mit ihren vier Zuegen. */
export interface RemixDimension {
  key: 'Z' | 'D' | 'S' | 'K' | 'E';
  title: string;
  moves: readonly { code: string; name: string; description: string }[];
}

/**
 * Adaptiert nach dem Modell „Aufgaben-Remix 5×4“ (Version 2.2) von Hauke Pölert
 * (unterrichten.digital, CC BY-SA 4.0), Weiterentwicklung des 3×3-Modells von
 * Manuel Flick (CC BY-SA 4.0). Für die App sprachlich leicht gekürzt und strukturiert.
 */
export const REMIX_DIMENSIONS: readonly {
  key: 'Z' | 'D' | 'S' | 'K' | 'E';
  title: string;
  moves: readonly { code: string; name: string; description: string }[];
}[] = [
  {
    key: 'Z',
    title: 'WOZU? Zweck',
    moves: [
      {
        code: 'Z 01',
        name: 'Erarbeiten',
        description:
          'Neues erschließen, Vorwissen aktivieren und erste eigene Zugriffe bilden.',
      },
      {
        code: 'Z 02',
        name: 'Üben & Sichern',
        description:
          'Verstandenes festigen – mit produktiver Anstrengung statt Abkürzung.',
      },
      {
        code: 'Z 03',
        name: 'Anwenden & Vertiefen',
        description:
          'Wissen in komplexeren, bedeutsamen Zusammenhängen selbstständig nutzen.',
      },
      {
        code: 'Z 04',
        name: 'Nachweisen',
        description:
          'Können zeigen – als Leistungsnachweis mit vorab offengelegten Kriterien.',
      },
    ],
  },
  {
    key: 'D',
    title: 'WAS? Denkleistung',
    moves: [
      {
        code: 'D 01',
        name: 'Urteilen & Position beziehen',
        description:
          'Kriterien wählen, abwägen, Gegenargumente prüfen und begründet einordnen.',
      },
      {
        code: 'D 02',
        name: 'Prozess gestalten',
        description:
          'Planen, überarbeiten, Zwischenentscheidungen festhalten und begründen.',
      },
      {
        code: 'D 03',
        name: 'Transferieren & verknüpfen',
        description:
          'Auf neue, unbekannte Situationen übertragen und mehrstufig denken.',
      },
      {
        code: 'D 04',
        name: 'Erklären & anleiten',
        description:
          'Verstandenes adressatengerecht aufbereiten und auf Rückfragen reagieren.',
      },
    ],
  },
  {
    key: 'S',
    title: 'WIE? Setting',
    moves: [
      {
        code: 'S 01',
        name: 'Beaufsichtigt & begleitet',
        description:
          'Der Kern der Arbeit entsteht in Präsenz; erlaubte Hilfsmittel sind klar definiert.',
      },
      {
        code: 'S 02',
        name: 'Kooperativ mit Einzelrechenschaft',
        description:
          'Erst allein, dann im Austausch – jeder Einzelbeitrag bleibt nachvollziehbar.',
      },
      {
        code: 'S 03',
        name: 'Kontext- & ortsgebunden',
        description:
          'Eigene Messdaten, lokale Bezüge im Schulumfeld oder reale Gesprächspartner.',
      },
      {
        code: 'S 04',
        name: 'Zeitlich gestaffelt',
        description:
          'Mehrere Phasen mit unterschiedlichen Hilfsmittelregeln statt einer großen Endabgabe.',
      },
    ],
  },
  {
    key: 'K',
    title: 'WOMIT? Rolle der KI (Setzung)',
    moves: [
      {
        code: 'K 01',
        name: 'Ohne KI – begründet begrenzt',
        description:
          'Bewusste Begrenzung für den Kompetenzaufbau; die Begründung wird transparent gemacht.',
      },
      {
        code: 'K 02',
        name: 'KI als Tutor',
        description:
          'Hinweise, Erklärungen und Feedback in klar benannten Phasen mit Leitplanken.',
      },
      {
        code: 'K 03',
        name: 'KI als Sparringspartner',
        description:
          'Gegenpositionen, Perspektivwechsel und Prüfsteine für das eigene Denken.',
      },
      {
        code: 'K 04',
        name: 'KI als Gegenstand',
        description:
          'Das KI-Produkt wird selbst fachlich geprüft, verglichen und kritisch eingeordnet.',
      },
    ],
  },
  {
    key: 'E',
    title: 'WORAN? Evidenz der Eigenleistung',
    moves: [
      {
        code: 'E 01',
        name: 'Echtzeit-Evidenz',
        description:
          'Die Leistung entsteht im Moment (z. B. Kolloquium, Debatte, Präsentation) und hält Rückfragen stand.',
      },
      {
        code: 'E 02',
        name: 'Prozess-Evidenz',
        description:
          'Zwischenstände, Entwurfsversionen und begründete Überarbeitungsentscheidungen.',
      },
      {
        code: 'E 03',
        name: 'Kontext-Evidenz',
        description:
          'Eigene Erhebungen, lokale Bezüge oder Unterrichtsmaterialien, die Sprachmodelle nicht kennen.',
      },
      {
        code: 'E 04',
        name: 'Verkörperte Evidenz',
        description:
          'Die Leistung ist unmittelbar an Person, eigene Stimme, Experimentierhandeln oder Werkstück gebunden.',
      },
    ],
  },
];

export const REMIX_CONSTANTS: readonly string[] = [
  'Kriterientransparenz: Lernziel und Bewertungskriterien stehen vor Arbeitsbeginn offen.',
  'Quellen-/KI-Transparenz: Erlaubte und genutzte Quellen sowie KI-Werkzeuge werden offengelegt.',
  'Eigenleistung: Der überprüfbare eigene Beitrag wird mit passender Evidenz gesichert.',
];

interface SliderDimension {
  title: string;
  leftPole: string;
  rightPole: string;
}

export const SLIDER_DIMENSIONS: readonly SliderDimension[] = [
  {
    title: 'Zeitstruktur',
    leftPole: 'Feste Bearbeitungszeiten',
    rightPole: 'Flexible Zeitfenster und Meilensteine',
  },
  {
    title: 'Arbeitsumgebung',
    leftPole: 'Klassenraum',
    rightPole: 'Hybride Arbeitsumgebungen',
  },
  {
    title: 'Hilfsmittel',
    leftPole: 'Keine oder begrenzte Hilfsmittel',
    rightPole: 'Erweiterte digitale Werkzeuge inkl. KI',
  },
  {
    title: 'Produktformate',
    leftPole: 'Standardisierte Textprodukte',
    rightPole: 'Multimodale Ergebnisse',
  },
  {
    title: 'Arbeitsweise',
    leftPole: 'Einzelarbeit',
    rightPole: 'Kollaborative Teams, agile Methoden',
  },
  {
    title: 'Aufsicht und Steuerung',
    leftPole: 'Enge Lehrkraftsteuerung',
    rightPole: 'Selbstorganisation mit Check-ins',
  },
  {
    title: 'Strukturierung',
    leftPole: 'Vorgegebene Aufgabenstruktur',
    rightPole: 'Lernende als Mitgestaltende (Co-Design)',
  },
  {
    title: 'Methoden',
    leftPole: 'Analoge Arbeitsweisen',
    rightPole: 'Digitale und hybride Methoden',
  },
  {
    title: 'Lernpfade',
    leftPole: 'Einheitliche Aufgaben für alle',
    rightPole: 'Differenzierte Wahlwege mit Feedbackzyklen',
  },
  {
    title: 'Feedbacksysteme',
    leftPole: 'Lehrkräftezentrierte Rückmeldung',
    rightPole: 'Peer-Reviews, Selbst- und Lehrkräftefeedback',
  },
];

export const AGILE_METHODS: Record<
  AgileMethodId,
  { label: string; description: string }
> = {
  kan: {
    label: 'Kanban-Board',
    description:
      'Aufgaben in kleine Arbeitspakete zerlegen und auf einem Board (Zu erledigen – In Arbeit – Erledigt) sichtbar steuern; das Board kann Teil der Prozessdokumentation sein.',
  },
  scr: {
    label: 'EduScrum',
    description:
      'Teams arbeiten mit klaren Rollen in kurzen Etappen (Sprints) an Zwischenergebnissen, holen Review-/Peer-Feedback ein und planen den nächsten Schritt.',
  },
  dt: {
    label: 'Design Thinking',
    description:
      'Verstehen, Beobachten, Problem definieren, Ideen entwickeln, Prototyp bauen und testen – der iterative Lösungsweg fließt in die Bewertung ein.',
  },
};

export const LEGAL_CATEGORY_DESCRIPTIONS: Record<LegalCategoryId, string> = {
  dp: 'Schriftlich oder fachpraktisch dokumentiert und mündlich präsentiert – erfüllt die Standardformel für alternative Leistungsnachweise.',
  hm: 'Leistungsnachweis mit ausdrücklich zugelassenen Hilfsmitteln (Internetrecherche / KI-Tools) – an HS/RS/ObS direkt zulässig; an Gymnasium, IGS und KGS für einen Ersatz zusätzlich mit mündlicher Präsentation bzw. Fachgespräch koppeln.',
  sc: 'Schriftlicher Leistungsnachweis in weiterentwickelter Aufgabenkultur – nach Fachkonferenzabsprache meist direkt als Klassenarbeit einsetzbar.',
  mu: 'Schwerpunkt mündliche / dialogische Leistung – für einen Ersatz schriftlicher Arbeiten Vorbereitung, Thesenpapier oder Reflexion schriftlich dokumentieren.',
  pr: 'Schwerpunkt fachpraktische Leistung – Arbeitsprozess dokumentieren (Protokoll, Fotos, Skizzen) und für einen Klassenarbeitsersatz mündlich erläutern.',
};

export const PDCA_STEPS: readonly { phase: string; text: string }[] = [
  {
    phase: 'Plan',
    text: 'Ziele in der Fachkonferenz klären, Pilotjahrgang oder -klasse wählen und gemeinsame Kriterien aus dem Bewertungsbaukasten vereinbaren.',
  },
  {
    phase: 'Do',
    text: 'Format im überschaubaren Rahmen erproben; Lernende und Erziehungsberechtigte frühzeitig über Ablauf, Hilfsmittel und Kriterien informieren.',
  },
  {
    phase: 'Check',
    text: 'Gemeinsam auswerten: Wo wurde Eigenleistung gut sichtbar, wo war der Aufwand zu hoch? Rückmeldungen der Lernenden einbeziehen.',
  },
  {
    phase: 'Act',
    text: 'Aufgabenstellung und Raster nachschärfen, im schuleigenen Arbeitsplan verankern und schrittweise auf weitere Jahrgänge übertragen.',
  },
];

export interface GlossaryEntry {
  id: string;
  term: string;
  aliases: readonly string[];
  definition: string;
}

export const GLOSSARY: readonly GlossaryEntry[] = [
  {
    id: 'echtzeit',
    term: 'Echtzeit-Evidenz (E 01)',
    aliases: ['Echtzeit-Evidenz', 'E 01 Echtzeit-Evidenz'],
    definition:
      'Die Leistung entsteht live im Unterricht oder hält spontanen Rückfragen stand – etwa in einem kurzen Fachgespräch, einer Debatte oder einer Moderation.',
  },
  {
    id: 'prozessev',
    term: 'Prozess-Evidenz (E 02)',
    aliases: ['Prozess-Evidenz', 'E 02 Prozess-Evidenz'],
    definition:
      'Die Eigenleistung zeigt sich im dokumentierten Arbeitsweg: Skizzen, Entwurfsstände, Versionsverläufe und begründete Überarbeitungen zählen mit.',
  },
  {
    id: 'kontextev',
    term: 'Kontext-Evidenz (E 03)',
    aliases: ['Kontext-Evidenz', 'E 03 Kontext-Evidenz'],
    definition:
      'Die Aufgabe stützt sich auf Material, das kein Sprachmodell vorab kennt: eigene Messwerte, lokale Erkundungen im Schulumfeld oder konkrete Unterrichtsmaterialien.',
  },
  {
    id: 'verkev',
    term: 'Verkörperte Evidenz (E 04)',
    aliases: ['Verkörperte Evidenz', 'E 04 Verkörperte Evidenz'],
    definition:
      'Die Leistung ist unmittelbar an die Person gebunden – an ihre eigene Stimme (Podcast, Hörspiel), ihr praktisches Experimentieren oder ein gebautes Werkstück.',
  },
  {
    id: 'produktev',
    term: 'Produkt-Evidenz (E 00)',
    aliases: ['Produkt-Evidenz', 'E 00 Produkt-Evidenz'],
    definition:
      'Bewertet wird allein das abgegebene Endergebnis. Sobald KI-Werkzeuge verfügbar sind, belegt ein unbegleitet zu Hause entstandenes Endprodukt die Eigenleistung kaum noch.',
  },
  {
    id: 'eigen',
    term: 'Eigenleistung',
    aliases: ['Eigenleistung'],
    definition:
      'Das, was Lernende selbst gedacht, geprüft, entschieden und gestaltet haben – im Unterschied zu unreflektiert übernommenen Werkzeug-Ausgaben.',
  },
  {
    id: 'setzung',
    term: 'Setzung (WOMIT?)',
    aliases: ['Setzung'],
    definition:
      'Deine verbindliche und begründete Ansage vor Arbeitsbeginn, welche Rolle KI bei dieser Aufgabe spielt – von „Ohne KI“ (K 01) bis „KI als Gegenstand“ (K 04).',
  },
  {
    id: 'kopplung',
    term: 'Kopplungs-Check',
    aliases: ['Kopplungs-Check', 'Kopplung'],
    definition:
      'Leitregel aus dem Aufgaben-Remix 5×4: Je offener KI genutzt werden darf, desto tragfähiger muss die Evidenzform (Echtzeit, Prozess, Kontext, Verkörperung) die Eigenleistung sichtbar machen.',
  },
  {
    id: 'kern',
    term: 'Kernleistung',
    aliases: ['Kernleistung'],
    definition:
      'In einem Satz formuliert: Welche fachliche Denk- oder Handlungsleistung sollen Lernende selbst erbringen, die ihnen kein Werkzeug abnehmen darf?',
  },
  {
    id: 'stress',
    term: 'Stresstest',
    aliases: ['Stresstest'],
    definition:
      'Du gibst eine geplante Aufgabe probeweise in ein Sprachmodell ein. Löst es die Aufgabe ohne Unterrichtskontext auf gutem Niveau, braucht die Aufgabe einen Umbau.',
  },
  {
    id: 'konst',
    term: 'Konstanten (Remix 5×4)',
    aliases: ['Konstanten'],
    definition:
      'Drei Grundsätze, die bei jeder zeitgemäßen Prüfungsaufgabe gelten: Kriterientransparenz vorab, Quellen-/KI-Transparenz im Prozess und eine gesicherte Eigenleistung.',
  },
  {
    id: 'ziel',
    term: 'Kriterientransparenz',
    aliases: ['Kriterientransparenz', 'Zieltransparenz'],
    definition:
      'Lernende kennen Lernziel und Bewertungskriterien vor Beginn der Arbeitsphase.',
  },
  {
    id: 'rueck',
    term: 'Quellen-/KI-Transparenz',
    aliases: ['Quellen-/KI-Transparenz'],
    definition:
      'Die Aufgabe legt offen, welche Quellen und KI-Werkzeuge erlaubt sind; genutzte Hilfsmittel werden im Prozess sichtbar gemacht.',
  },
  {
    id: 'tutor',
    term: 'KI als Tutor (K 02)',
    aliases: ['KI als Tutor'],
    definition:
      'KI erklärt Begriffe, stellt Rückfragen oder gibt kriteriengeleitetes Feedback auf einen eigenen Entwurf, schreibt aber nicht das Endprodukt.',
  },
  {
    id: 'sparring',
    term: 'KI als Sparringspartner (K 03)',
    aliases: ['KI als Sparringspartner', 'Sparringspartner'],
    definition:
      'KI liefert Gegenargumente, alternative Perspektiven oder Rollendialoge, an denen Lernende ihre eigene Argumentation schärfen.',
  },
  {
    id: 'gegenstand',
    term: 'KI als Gegenstand (K 04)',
    aliases: ['KI als Gegenstand'],
    definition:
      'Ein KI-generierter Text, Code oder Bildentwurf wird fachlich überprüft, mit verlässlichen Quellen verglichen und korrigiert.',
  },
  {
    id: 'remix',
    term: 'Aufgaben-Remix 5×4',
    aliases: ['Aufgaben-Remix 5×4', 'Aufgaben-Remix', 'Remix 5×4'],
    definition:
      'Planungsmodell von Hauke Pölert (CC BY-SA 4.0, aufbauend auf Manuel Flicks 3×3-Modell), das didaktischen Kern (WOZU, WAS, WIE) mit KI-Setzung (WOMIT) und Evidenz (WORAN) koppelt.',
  },
  {
    id: '4k',
    term: '4K / Zukunftskompetenzen',
    aliases: ['Zukunftskompetenzen', '4K'],
    definition:
      'Kommunikation, Kollaboration, Kreativität und Kritisches Denken als überfachliche Schlüsselkompetenzen zeitgemäßer Lern- und Prüfungsformate.',
  },
  {
    id: 'kc',
    term: 'Kerncurriculum (KC)',
    aliases: ['Kerncurriculums', 'Kerncurriculum', 'Kerncurricula', 'KC'],
    definition:
      'Verbindlicher Lehrplan eines Unterrichtsfachs mit prozess- und inhaltsbezogenen Kompetenzen. In Niedersachsen: Kerncurriculum auf cuvo.nibis.de; andere Bundesländer nutzen eigene Lehrpläne.',
  },
  {
    id: 'wpk',
    term: 'WPK',
    aliases: ['WPK'],
    definition:
      'Schulische Abkürzung für die Kurse, in denen der Erlass einen Ersatz des schriftlichen Leistungsnachweises nur eingeschränkt zulässt – etwa bei ein- oder zweistündigem Unterricht. Die Abkürzung stammt aus den Erlasstexten der Schule.',
  },
  {
    id: 'afb',
    term: 'Anforderungsbereiche (I–III)',
    aliases: ['Anforderungsbereichen', 'Anforderungsbereiche', 'Anforderungsbereich'],
    definition:
      'Drei kognitive Anspruchsniveaus: I Reproduktion, II Reorganisation und Transfer auf Bekanntes, III Reflexion, Problemlösen und eigenes Urteil.',
  },
  {
    id: 'prodd',
    term: 'Produktdimension',
    aliases: ['Produktdimension'],
    definition:
      'Die mediale bzw. handlungsbezogene Grundform des Leistungsnachweises: Text, Foto, Audio, Video, Projekt oder Präsentation/Darstellung.',
  },
  {
    id: 'auspr',
    term: 'Ausprägung',
    aliases: ['Ausprägung'],
    definition:
      'Die konkrete organisatorische Gestaltung eines Formats – etwa Sozialform, Zeitfenster, Hilfsmittel, Grad der Selbstorganisation und Feedbackwege.',
  },
  {
    id: 'schieb',
    term: 'Schieberegler-Modell',
    aliases: ['Schieberegler-Modell'],
    definition:
      'Zehn Planungsdimensionen (Haake & Hegermann 2025, nach Krommer), mit denen du einstellst, wie eng geführt oder offen und multimodal eine Prüfungsaufgabe angelegt wird.',
  },
  {
    id: 'bbk',
    term: 'Bewertungsbaukasten',
    aliases: ['Bewertungsbaukasten'],
    definition:
      'Modulares Kriteriensystem (kompatibel mit dem Feedbackbogen-Generator): Allgemein, Produktebene, Sachebene, Sprachgebrauch, Präsentation/Darstellung, Reflexion, Prozessdokumentation und Peer-Feedback.',
  },
  {
    id: 'prozdok',
    term: 'Prozessdokumentation',
    aliases: ['Prozessdokumentation'],
    definition:
      'Begleitender Nachweis des Arbeitswegs: Planungsnotizen, Quellenauswahl, Zwischenstände, Überarbeitungen und ggf. verwendete KI-Prompts.',
  },
  {
    id: 'peer',
    term: 'Peer-Feedback',
    aliases: ['Peer-Feedback', 'Peer-Reviews', 'Peer-Kommentare'],
    definition:
      'Kriteriengeleitete Rückmeldung unter Mitlernenden während einer Überarbeitungsphase.',
  },
  {
    id: 'kolloq',
    term: 'Kolloquium / Fachgespräch',
    aliases: ['Kolloquium', 'Fachgespräch'],
    definition:
      'Kurzes strukturiertes Prüfungsgespräch (z. B. 5–10 Minuten), in dem Lernende Entscheidungen ihres Produkts erläutern und Transferfragen beantworten (E 01 Echtzeit-Evidenz).',
  },
  {
    id: 'sprechp',
    term: 'Sprechprüfung',
    aliases: ['Sprechprüfung'],
    definition:
      'Verbindliche mündliche Kommunikationsprüfung (in modernen Fremdsprachen sowie an HS/RS/ObS ab 01.08.2027 auch in Deutsch), die einen schriftlichen Leistungsnachweis ersetzt.',
  },
  {
    id: 'fk',
    term: 'Fachkonferenz',
    aliases: ['Fachkonferenz', 'Fachkonferenz (§ 35 NSchG)'],
    definition:
      'Konferenz der Lehrkräfte eines Fachs; sie beschließt den Einsatz und die Bewertung alternativer Leistungsnachweise im Rahmen der Schulkonferenz. In Niedersachsen: § 34/35 NSchG.',
  },
  {
    id: 'erlass',
    term: 'Grundsatzerlass',
    aliases: ['Grundsatzerlasse', 'Grundsatzerlass', 'RdErl.'],
    definition:
      'Runderlass des Niedersächsischen Kultusministeriums zur Arbeit in der jeweiligen Schulform – regelt u. a. Anzahl und Ersetzbarkeit schriftlicher Lernkontrollen.',
  },
  {
    id: 'mk',
    term: 'Orientierungsrahmen Medienbildung',
    aliases: ['Medienkompetenz'],
    definition:
      'Niedersächsisches Kompetenzraster mit sechs Bereichen (u. a. Suchen & Verarbeiten, Kommunizieren & Kooperieren, Produzieren & Präsentieren, Analysieren & Reflektieren, Problemlösen & Handeln).',
  },
];
