import type { RemixOverlay } from '../overlayTypes';

/**
 * Remix-Overlay nl (#34). K4-Labels, Remixedimensionen (Titel, Zuege mit
 * name+description), die drei Konstanten und die Evidenz-Labels folgen
 * wortgleich der verbindlichen Terminologie in docs/terminology-nl.md
 * (Paritaet mit dem NL-Skill). Struktur, Codes und Reihenfolge bleiben
 * unverändert aus dem deutschen Kanon.
 */
export const remixOverlay: RemixOverlay = {
  k4Labels: {
    o: 'Communicatie',
    l: 'Samenwerking',
    r: 'Creativiteit',
    k: 'Kritisch denken',
  },

  formatCategories: {
    tx: 'Tekstproducten',
    fo: 'Fotoproducten',
    au: 'Audioproducten',
    vi: 'Videoproducten',
    pj: 'Projecten',
    pr: 'Presentatie- en uitvoeringsvormen',
  },

  timeOptions: {
    '1': '1\u20132 lessen',
    '2': 'tot 2 weken',
    '3': 'project',
  },

  socialOptions: {
    E: 'individueel',
    G: 'groep',
    x: 'open',
  },

  techOptions: {
    '0': 'analoog',
    '1': 'tablets / smartphones',
    '2': 'laptops / pc',
  },

  aiRoles: {
    K01: {
      label: 'Zonder AI',
      description:
        'Bewuste, beargumenteerde beperking om competenties op te bouwen. Zonder begeleide werkvorm of realtime-/procesevidentie blijft een verbod slechts een verzoek.',
    },
    K02: {
      label: 'AI als tutor',
      description:
        'AI geeft hints, uitleg of feedback in duidelijk afgebakende werkfasen \u2013 het eigen denken en herzien blijft zichtbaar.',
    },
    K03: {
      label: 'AI als sparringpartner',
      description:
        'AI levert tegenposities, perspectiefwisselingen of toetsstenen waaraan leerlingen hun eigen oordeel aanscherpen.',
    },
    K04: {
      label: 'AI als onderzoeksobject',
      description:
        'Een AI-resultaat wordt zelf vakinhoudelijk onderzocht, vergeleken met bronnen, gecontroleerd op fouten en ingeschaald.',
    },
  },

  evidenceLabels: {
    E00: 'Productevidentie',
    E01: 'Realtime-evidentie',
    E02: 'Procesevidentie',
    E03: 'Contextevidentie',
    E04: 'Belichaamde evidentie',
  },

  remixConstants: [
    'Criteriatransparantie: leerdoel en beoordelingscriteria zijn vooraf open.',
    'Bron-/AI-transparantie: toegestane en gebruikte bronnen en AI-tools worden openbaar.',
    'Eigen bijdrage: de controleerbare eigen bijdrage wordt met passende evidentie gewaarborgd.',
  ],

  remixDimensions: {
    Z: {
      title: 'WAARTOE? Doel',
      moves: {
        'Z 01': {
          name: 'Verkennen',
          description:
            'Nieuws verkennen, voorkennis activeren en eerste eigen toegangen vormen.',
        },
        'Z 02': {
          name: 'Oefenen en verankeren',
          description:
            'Het begreepene verankeren \u2013 met productieve inspanning in plaats van snelwegen.',
        },
        'Z 03': {
          name: 'Toepassen en verdiepen',
          description:
            'Kennen zelfstandig gebruiken in complexere, betekenisvolle contexten.',
        },
        'Z 04': {
          name: 'Aantonen',
          description:
            'Tonen wat je kunt \u2013 als prestatiestaaf met vooraf opengelegde criteria.',
        },
      },
    },
    D: {
      title: 'WAT? Denkprestatie',
      moves: {
        'D 01': {
          name: 'Oordelen en standpunt innemen',
          description:
            'Criteria kiezen, afwegen, tegenargumenten toetsen en tot een beargumenteerd oordeel komen.',
        },
        'D 02': {
          name: 'Proces vormgeven',
          description:
            'Plannen, herzien, tussentijdse besluiten vastleggen en beargumenteren.',
        },
        'D 03': {
          name: 'Overdragen en verbinden',
          description:
            'Overdragen naar nieuwe, onbekende situaties en meerstaps denken.',
        },
        'D 04': {
          name: 'Uitleggen en begeleiden',
          description:
            'Het begreepene doelgroepgericht presenteren en reageren op vragen.',
        },
      },
    },
    S: {
      title: 'HOE? Werkvorm',
      moves: {
        'S 01': {
          name: 'Begeleid en onder toezicht',
          description:
            'De kern van het werk ontstaat onder begeleiding; toegestane hulpmiddelen zijn duidelijk gedefinieerd.',
        },
        'S 02': {
          name: 'Co\u00f6peratief met individuele verantwoording',
          description:
            'Eerst alleen, dan in uitwisseling \u2013 elke individuele bijdrage blijft herleidbaar.',
        },
        'S 03': {
          name: 'Context- en plaatsgebonden',
          description:
            'Eigen meetgegevens, lokale verwijzingen rond de school of echte gesprekspartners.',
        },
        'S 04': {
          name: 'In de tijd gespreid',
          description:
            'Meerdere fasen met verschillende regels voor hulpmiddelen in plaats van \u00e9\u00e9n grote inlevering.',
        },
      },
    },
    K: {
      title: 'WAARMEE? Rol van AI (instelling)',
      moves: {
        'K 01': {
          name: 'Zonder AI \u2013 bewust beperkt',
          description:
            'Een bewuste beperking om competenties op te bouwen; de onderbouwing wordt transparant gemaakt.',
        },
        'K 02': {
          name: 'AI als tutor',
          description:
            'Hinten, uitleg en feedback in duidelijk benoemde fasen met leunbanden.',
        },
        'K 03': {
          name: 'AI als sparringpartner',
          description:
            'Tegenargumenten, perspectiefwisselingen en toetsstenen voor het eigen denken.',
        },
        'K 04': {
          name: 'AI als onderzoeksobject',
          description:
            'Het AI-product wordt zelf vakinhoudelijk onderzocht, vergeleken en kritisch ingeschaald.',
        },
      },
    },
    E: {
      title: 'WAARDOOR? Evidentie van de eigen bijdrage',
      moves: {
        'E 01': {
          name: 'Realtime-evidentie',
          description:
            'De prestatie ontstaat op het moment (bijv. mondeling, debat, presentatie) en houdt vragen stand.',
        },
        'E 02': {
          name: 'Procesevidentie',
          description:
            'Tussentijdse resultaten, conceptversies en beargumenteerde herzieningsbesluiten.',
        },
        'E 03': {
          name: 'Contextevidentie',
          description:
            'Eigen onderzoek, lokale verwijzingen of lesmaterialen die taalmodellen niet kennen.',
        },
        'E 04': {
          name: 'Belichaamde evidentie',
          description:
            'De prestatie is direct gebonden aan de persoon, de eigen stem, praktisch experimenteren of een gemaakt werkstuk.',
        },
      },
    },
  },

  sliderDimensions: {
    0: {
      title: 'Tijdstructuur',
      leftPole: 'Vaste werktijden',
      rightPole: 'Flexibele tijdvensters en mijlpalen',
    },
    1: {
      title: 'Werkomgeving',
      leftPole: 'Klaslokaal',
      rightPole: 'Hybride werkomgevingen',
    },
    2: {
      title: 'Hulpmiddelen',
      leftPole: 'Geen of beperkte hulpmiddelen',
      rightPole: 'Uitgebreide digitale tools incl. AI',
    },
    3: {
      title: 'Productformaten',
      leftPole: 'Gestandaardiseerde tekstproducten',
      rightPole: 'Multimodale resultaten',
    },
    4: {
      title: 'Werkwijze',
      leftPole: 'Individueel werk',
      rightPole: 'Collaboratieve teams, agile methoden',
    },
    5: {
      title: 'Toezicht en sturing',
      leftPole: 'Strakke sturing door de leerkracht',
      rightPole: 'Zelforganisatie met check-ins',
    },
    6: {
      title: 'Structurering',
      leftPole: 'Voorgeschreven opdrachtstructuur',
      rightPole: 'Leerlingen als mede-ontwerpers',
    },
    7: {
      title: 'Methoden',
      leftPole: 'Analoge werkwijzen',
      rightPole: 'Digitale en hybride methoden',
    },
    8: {
      title: 'Leerpaden',
      leftPole: 'Eenzelfde opdrachten voor iedereen',
      rightPole: 'Gedifferentieerde keuzepaden met feedbackcycli',
    },
    9: {
      title: 'Feedbacksystemen',
      leftPole: 'Leerkrachtgestuurde feedback',
      rightPole: 'Peerreview, zelf- en leerkrachtfeedback',
    },
  },

  agileMethods: {
    kan: {
      label: 'Kanbanbord',
      description:
        'Taken opsplitsen in kleine werkpakketten en zichtbaar sturen op een bord (te doen \u2013 in uitvoering \u2013 klaar); het bord kan deel uitmaken van de procesdocumentatie.',
    },
    scr: {
      label: 'EduScrum',
      description:
        'Teams werken met duidelijke rollen in korte etappes (sprints) aan tussentijdse resultaten, halen review- en peerfeedback op en plannen de volgende stap.',
    },
    dt: {
      label: 'Design thinking',
      description:
        'Begrijpen, observeren, het probleem defini\u00ebren, idee\u00ebn ontwikkelen, een prototype bouwen en testen \u2013 de iteratieve oplossingsweg telt mee in de beoordeling.',
    },
  },

  legalCategoryDescriptions: {
    dp: 'Schriftelijk of vakpraktisch gedocumenteerd en mondeling gepresenteerd \u2013 voldoet aan de standaardformule voor alternatieve beoordelingsvormen.',
    hm: 'Beoordelingsmoment met uitdrukkelijk toegestane hulpmiddelen (internetresearch / AI-tools) \u2013 op HS/RS/ObS direct toegestaan; op Gymnasium, IGS en KGS bij vervanging bovendien koppelen met een mondelinge presentatie of vakgesprek.',
    sc: 'Schriftelijke beoordeling in een verderontwikkelde opdrachtcultuur \u2013 na afspraak in de vakvergadering meestal direct inzetbaar als schriftelijke toets.',
    mu: 'Accent op mondelinge / dialogische prestatie \u2013 ter vervanging van schriftelijke werkstukken de voorbereiding, het stellingenblad of de reflectie schriftelijk documenteren.',
    pr: 'Accent op vakpraktische prestatie \u2013 het werkproces documenteren (verslag, foto\u2019s, schetsen) en ter vervanging van een schriftelijke toets mondeling toelichten.',
  },

  pdcaSteps: [
    {
      phase: 'Plan',
      text: 'Doelen verduidelijken in de vakvergadering, een pilotjaargang of pilotklas kiezen en gezamenlijke criteria uit het beoordelingsbouwpakket afspreken.',
    },
    {
      phase: 'Do',
      text: 'Het format binnen een overzichtelijk kader uitproberen; leerlingen en ouders/verzorgers tijdig informeren over het verloop, de hulpmiddelen en de criteria.',
    },
    {
      phase: 'Check',
      text: 'Samen evalueren: waar werd de eigen bijdrage goed zichtbaar en waar was de inspanning te hoog? Terugkoppelingen van leerlingen meenemen.',
    },
    {
      phase: 'Act',
      text: 'De opdracht en het raster aanscherpen, verankeren in het werkplan van de school en stapsgewijs uitrollen naar andere jaargangen.',
    },
  ],

  glossary: {
    echtzeit: {
      term: 'Realtime-evidentie (E 01)',
      aliases: ['Realtime-evidentie', 'E 01 Realtime-evidentie'],
      definition:
        'De prestatie ontstaat live in de les of houdt spontane terugvragen stand \u2013 bijvoorbeeld in een kort vakgesprek, een debat of een presentatie.',
    },
    prozessev: {
      term: 'Procesevidentie (E 02)',
      aliases: ['Procesevidentie', 'E 02 Procesevidentie'],
      definition:
        'De eigen bijdrage blijkt uit het gedocumenteerde werkproces: schetsen, conceptversies, versieverlopen en beargumenteerde herzieningen tellen mee.',
    },
    kontextev: {
      term: 'Contextevidentie (E 03)',
      aliases: ['Contextevidentie', 'E 03 Contextevidentie'],
      definition:
        'De opdracht steunt op materiaal dat geen taalmodel vooraf kent: eigen meetwaarden, lokale verkenningen rond de school of concrete lesmaterialen.',
    },
    verkev: {
      term: 'Belichaamde evidentie (E 04)',
      aliases: ['Belichaamde evidentie', 'E 04 Belichaamde evidentie'],
      definition:
        'De prestatie is direct gebonden aan de persoon \u2013 aan de eigen stem (podcast, hoorspel), het praktisch experimenteren of een gemaakt werkstuk.',
    },
    produktev: {
      term: 'Productevidentie (E 00)',
      aliases: ['Productevidentie', 'E 00 Productevidentie'],
      definition:
        'Alleen het ingeleverde eindresultaat wordt beoordeeld. Zodra AI-tools beschikbaar zijn, bewijst een onbegeleid thuis gemaakt eindproduct de eigen bijdrage nauwelijks nog.',
    },
    eigen: {
      term: 'Eigen bijdrage',
      aliases: ['eigen bijdrage', 'Eigen bijdrage'],
      definition:
        'Wat leerlingen zelf hebben gedacht, gecontroleerd, besloten en vormgegeven \u2013 in tegenstelling tot ongereflecteerde uitvoer van een gereedschap.',
    },
    setzung: {
      term: 'AI-instelling (WAARMEE?)',
      aliases: ['AI-instelling', 'instelling'],
      definition:
        'Jouw bindende en beargumenteerde aankondiging v\u00f3\u00f3r het begin van het werk welke rol AI bij deze opdracht speelt \u2013 van \u2018Zonder AI\u2019 (K 01) tot \u2018AI als onderzoeksobject\u2019 (K 04).',
    },
    kopplung: {
      term: 'Koppelingscheck',
      aliases: ['koppelingscheck', 'Koppelingscheck', 'koppeling'],
      definition:
        'Leidende regel uit de 5\u00d74-opdrachtremix: hoe opener AI gebruikt mag worden, des te krachtiger moet de evidentievorm (realtime, proces, context, belichaming) de eigen bijdrage zichtbaar maken.',
    },
    kern: {
      term: 'Kernprestatie',
      aliases: ['kernprestatie', 'Kernprestatie'],
      definition:
        'In \u00e9\u00e9n zin geformuleerd: welke vakinhoudelijke denk- of handelingsprestatie moeten leerlingen zelf leveren, die geen enkel gereedschap van hen mag overnemen?',
    },
    stress: {
      term: 'Stresstest',
      aliases: ['stresstest', 'Stresstest'],
      definition:
        'Je voert een geplande opdracht proefsgewijs in bij een taalmodel. Lost het de opdracht zonder lescontext op goed niveau op, dan heeft de opdracht een herontwerp nodig.',
    },
    konst: {
      term: 'Constanten (Remix 5\u00d74)',
      aliases: ['Constanten', 'constanten'],
      definition:
        'Drie grondregels die voor elke eigentijdse examinataak gelden: criteriatransparantie vooraf, bron-/AI-transparantie in het proces en een gewaarborgde eigen bijdrage.',
    },
    ziel: {
      term: 'Criteriatransparantie',
      aliases: ['Criteriatransparantie', 'doeltransparantie'],
      definition:
        'Leerlingen kennen het leerdoel en de beoordelingscriteria v\u00f3\u00f3r het begin van de werkfase.',
    },
    rueck: {
      term: 'Bron-/AI-transparantie',
      aliases: ['Bron-/AI-transparantie', 'brontransparantie'],
      definition:
        'De opdracht legt open welke bronnen en AI-tools zijn toegestaan; gebruikte hulpmiddelen worden in het proces zichtbaar gemaakt.',
    },
    tutor: {
      term: 'AI als tutor (K 02)',
      aliases: ['AI als tutor'],
      definition:
        'AI legt begrippen uit, stelt terugvragen of geeft op criteria gebaseerde feedback op een eigen concept, maar schrijft niet het eindproduct.',
    },
    sparring: {
      term: 'AI als sparringpartner (K 03)',
      aliases: ['AI als sparringpartner', 'sparringpartner'],
      definition:
        'AI levert tegenargumenten, alternatieve perspectieven of rollendialogen waar leerlingen hun eigen redenering mee aanscherpen.',
    },
    gegenstand: {
      term: 'AI als onderzoeksobject (K 04)',
      aliases: ['AI als onderzoeksobject'],
      definition:
        'Een door AI gegenereerde tekst, code of beeldontwerp wordt vakinhoudelijk gecontroleerd, vergeleken met betrouwbare bronnen en gecorrigeerd.',
    },
    remix: {
      term: '5\u00d74-opdrachtremix',
      aliases: ['5\u00d74-opdrachtremix', 'opdrachtremix', 'Remix 5\u00d74'],
      definition:
        'Planningsmodel van Hauke P\u00f6lert (CC BY-SA 4.0, voortbouwend op het 3\u00d73-model van Manuel Flick) dat de didactische kern (WAARTOE, WAT, HOE) koppelt aan de AI-instelling (WAARMEE) en de evidentie (WAARDOOR).',
    },
    '4k': {
      term: '4C / toekomstcompetenties',
      aliases: ['toekomstcompetenties', '4C'],
      definition:
        'Communicatie, samenwerking, creativiteit en kritisch denken als sleutelcompetenties over de vakken heen in eigentijdse leer- en beoordelingsvormen.',
    },
    kc: {
      term: 'Kerncurriculum',
      aliases: ['kerncurriculum', 'Kerncurriculum', 'KC'],
      definition:
        'Het bindende leerplan van een vak met proces- en inhoudsgerichte competenties. In Nedersaksen: kerncurriculum op cuvo.nibis.de; andere deelstaten gebruiken eigen leerplannen.',
    },
    wpk: {
      term: 'WPK',
      aliases: ['WPK'],
      definition:
        'Schoolafkorting voor de lessen waarin het decreet de vervanging van het schriftelijke resultaat slechts beperkt toestaat — bijvoorbeeld bij één of twee lesuren per week. De afkorting komt uit de decreetsteksten van de school.',
    },
    afb: {
      term: 'Cognitieve vraagniveaus (I\u2013III)',
      aliases: ['vraagniveaus', 'cognitieve niveaus', 'Anforderungsbereiche'],
      definition:
        'Drie cognitieve vraagniveaus: I reproductie, II reorganisatie en transfer naar het bekende, III reflectie, probleemoplossing en een eigen oordeel.',
    },
    prodd: {
      term: 'Productdimensie',
      aliases: ['Productdimensie', 'productdimensies'],
      definition:
        'De mediale of handelingsgerichte basisvorm van het prestatiebewijs: tekst, foto, audio, video, project of presentatie/uitvoering.',
    },
    auspr: {
      term: 'Invulling',
      aliases: ['Invulling', 'invulling'],
      definition:
        'De concrete organisatorische vormgeving van een format \u2013 zoals sociale vorm, tijdsvenster, hulpmiddelen, mate van zelforganisatie en feedbackwegen.',
    },
    schieb: {
      term: 'Schuifregelaarmodel',
      aliases: ['Schuifregelaarmodel', 'schuifregelaars'],
      definition:
        'Tien planningsdimensies (Haake & Hegermann 2025, naar Krommer) waarmee je instelt hoe strak gestuurd of hoe open en multimodaal een examinataak wordt opgezet.',
    },
    bbk: {
      term: 'Beoordelingsbouwpakket',
      aliases: ['Beoordelingsbouwpakket', 'beoordelingsbouwpakket'],
      definition:
        'Modulair criteriastelsel (compatibel met de feedbackformuliergenerator): algemeen, productniveau, zaakniveau, taalgebruik, presentatie/uitvoering, reflectie, procesdocumentatie en peerfeedback.',
    },
    prozdok: {
      term: 'Procesdocumentatie',
      aliases: ['Procesdocumentatie', 'procesdocumentatie'],
      definition:
        'Begeleidend bewijs van de werkweg: planningsnotities, bronnenkeuze, tussentijdse resultaten, herzieningen en eventueel gebruikte AI-prompts.',
    },
    peer: {
      term: 'Peerfeedback',
      aliases: ['Peerfeedback', 'peerfeedback', 'peerreviews', 'peercommentaren'],
      definition:
        'Op criteria gebaseerde feedback tussen medeleerlingen tijdens een herzieningsfase.',
    },
    kolloq: {
      term: 'Colloquium / vakgesprek',
      aliases: ['Colloquium', 'vakgesprek'],
      definition:
        'Kort gestructureerd beoordelingsgesprek (bijv. 5\u201310 minuten) waarin leerlingen de beslissingen van hun product toelichten en transfervragen beantwoorden (E 01 realtime-evidentie).',
    },
    sprechp: {
      term: 'Spreektoets',
      aliases: ['Spreektoets', 'spreektoets', 'mondelinge communicatietoets'],
      definition:
        'Verplichte mondelinge communicatietoets (in moderne vreemde talen en vanaf 01.08.2027 op HS/RS/ObS ook in Duits) die een schriftelijke beoordeling vervangt.',
    },
    fk: {
      term: 'Vakvergadering',
      aliases: ['Vakvergadering', 'vakvergadering'],
      definition:
        'Vergadering van de docenten van een vak; zij besluit over de inzet en beoordeling van alternatieve beoordelingsvormen binnen het kader van de schoolconferentie. In Nedersaksen: \u00a7 34/35 NSchG.',
    },
    erlass: {
      term: 'Grondsatbeschikking',
      aliases: ['Grondsatbeschikking', 'grondsatbeschikking', 'circulaire'],
      definition:
        'Circulaire van het Nedersaksische ministerie van onderwijs over het werken in het betreffende schooltype \u2013 regelt onder meer het aantal schriftelijke toetsen en of deze vervangen mogen worden.',
    },
    mk: {
      term: 'Ori\u00ebntatiekader mediawijsheid',
      aliases: ['Mediawijsheid', 'mediawijsheid', 'mediacompetentie'],
      definition:
        'Nedersaksisch competentiekader met zes domeinen (o.a. zoeken en verwerken, communiceren en samenwerken, produceren en presenteren, analyseren en reflecteren, problemen oplossen en handelen).',
    },
  },
};
