import type { CurriculaOverlay } from '../overlayTypes';

/**
 * Curricula-Overlay nl (#33). Alle Schulformen, Kompetenz-Tags und Faecher
 * samt saemtlicher Kompetenz-Labels (204) und Stufenquellen sind uebersetzt.
 * Die Kompetenz-ID-Schluessel ("<subjectId>:<stage>:<index>") bleiben
 * sprachneutral und entsprechen dem deutschen Kanon.
 * Quellenhinweise: woertliche Uebernahme der deutschen Erlasszitate
 * (offizielle deutsche Dokumente bleiben deutsch).
 */
export const curriculaOverlay: CurriculaOverlay = {
  schoolForms: {
    gs: 'Basisschool',
    hs: 'Hauptschule (praktisch gerichte middelbare school)',
    rs: 'Realschule (middelbare school, tussenroute)',
    obs: 'Duitse middelbare school (ObS)',
    gym: 'Duitse middelbare school met academische route (Gymnasium, jaargang 5\u201310)',
    igs: 'Duitse ge\u00efntegreerde middelbare school (IGS, jaargang 5\u201310)',
    kgs: 'Duitse co\u00f6peratieve middelbare school (KGS, jaargang 5\u201310)',
    go: 'Duitse bovenbouw (jaargang 11\u201313)',
    allgemein: 'Overkoepelend (zonder Nedersaksische beschikking)',
    fl: 'Speciale school (accent leren)',
  },

  competencyTags: {
    ko: 'Spreken en communiceren',
    sc: 'Schrijven',
    re: 'Teksten en media interpreteren',
    ur: 'Oordelen en reflecteren',
    ek: 'Kennis verwerven en problemen oplossen',
    ge: 'Vormgeven',
    ha: 'Handelen en bewegen',
    fw: 'Vakkennis toepassen',
  },

  subjects: {
    de: {
      name: 'Duits',
      competencies: {
        'de:sek1:0': 'Spreken en luisteren',
        'de:sek1:1': 'Schrijven',
        'de:sek1:2': 'Lezen \u2013 omgaan met teksten en media',
        'de:sek1:3': 'Taal en taalgebruik onderzoeken',
        'de:gs:0': 'Spreken en luisteren',
        'de:gs:1': 'Schrijven \u2013 schrijfvaardigheid',
        'de:gs:2': 'Schrijven \u2013 spelling',
        'de:gs:3': 'Schrijven \u2013 teksten schrijven',
        'de:gs:4': 'Lezen',
        'de:gs:5': 'Zich verdiepen in teksten en andere media',
        'de:gs:6': 'Taal en taalgebruik onderzoeken',
        'de:go:0': 'Spreken en luisteren',
        'de:go:1': 'Schrijven',
        'de:go:2': 'Lezen',
        'de:go:3': 'Zich verdiepen in teksten en media',
        'de:go:4': 'Taal en taalgebruik reflecteren',
      },
      sources: {
        sek1:
          'Kerncurriculum Deutsch Sekundarstufe I der jeweiligen Schulform (cuvo.nibis.de)',
        gs: 'KC Deutsch Grundschule (2025, cuvo.nibis.de)',
        go: 'KC Deutsch \u2013 gymnasiale Oberstufe (cuvo.nibis.de)',
      },
    },
    ma: {
      name: 'Wiskunde',
      competencies: {
        'ma:sek1:0': 'Wiskundig argumenteren',
        'ma:sek1:1': 'Wiskundig problemen oplossen',
        'ma:sek1:2': 'Wiskundig modelleren',
        'ma:sek1:3': 'Wiskundige voorstellingen gebruiken',
        'ma:sek1:4':
          'Omgaan met symbolische, formele en technische elementen van de wiskunde',
        'ma:sek1:5': 'Communiceren',
        'ma:sek1:6': 'Getallen en bewerkingen',
        'ma:sek1:7': 'Grootheden en meten',
        'ma:sek1:8': 'Ruimte en vorm',
        'ma:sek1:9': 'Functioneel verband',
        'ma:sek1:10': 'Data en toeval',
        'ma:gs:0': 'Wiskundig argumenteren',
        'ma:gs:1': 'Wiskundig communiceren',
        'ma:gs:2': 'Wiskundig problemen oplossen',
        'ma:gs:3': 'Wiskundig modelleren',
        'ma:gs:4': 'Wiskundig weergeven',
        'ma:gs:5': 'Werken met wiskundige objecten en hulpmiddelen',
        'ma:gs:6': 'Getal en bewerking',
        'ma:gs:7': 'Grootheden en meten',
        'ma:gs:8': 'Patronen, structuren en functioneel verband',
        'ma:gs:9': 'Ruimte en vorm',
        'ma:gs:10': 'Data en toeval',
        'ma:go:0': 'Wiskundig argumenteren',
        'ma:go:1': 'Wiskundig problemen oplossen',
        'ma:go:2': 'Wiskundig modelleren',
        'ma:go:3': 'Wiskundige voorstellingen gebruiken',
        'ma:go:4':
          'Omgaan met symbolische, formele en technische elementen van de wiskunde',
        'ma:go:5': 'Communiceren',
        'ma:go:6': 'Algoritme en getal',
        'ma:go:7': 'Meten',
        'ma:go:8': 'Ruimte en vorm',
        'ma:go:9': 'Functioneel verband',
        'ma:go:10': 'Data en toeval',
      },
      sources: {
        sek1:
          'Kerncurriculum Mathematik Sekundarstufe I der jeweiligen Schulform (cuvo.nibis.de)',
        gs: 'KC Mathematik Grundschule (2025, cuvo.nibis.de)',
        go: 'KC Mathematik \u2013 gymnasiale Oberstufe (cuvo.nibis.de)',
      },
    },
    en: {
      name: 'Engels',
      competencies: {
        'en:sek1:0': 'Luisterbegrip en audiovisueel begrip',
        'en:sek1:1': 'Leesbegrip',
        'en:sek1:2': 'Spreken',
        'en:sek1:3': 'Schrijven',
        'en:sek1:4': 'Taalbemiddeling / mediation',
        'en:sek1:5': 'Taalmiddelen',
        'en:sek1:6': 'Interculturele en meertalige competentie',
        'en:sek1:7': 'Tekst- en mediacompetentie',
        'en:sek1:8': 'Taalbewustzijn',
        'en:sek1:9': 'Taalleercompetentie',
        'en:sek1:10': 'Digitale competentie specifiek voor vreemde talen',
        'en:gs:0': 'Luister- en kijkbegrip',
        'en:gs:1': 'Spreken: samenhangend spreken',
        'en:gs:2': 'Spreken: deelnemen aan gesprekken',
        'en:gs:3': 'Leesbegrip',
        'en:gs:4': 'Schrijven',
        'en:gs:5': 'Taalbemiddeling',
        'en:gs:6': 'Taalmiddelen',
        'en:gs:7': 'Interculturele communicatieve competenties',
        'en:gs:8': 'Methodische competenties',
        'en:go:0': 'Luister- en audiovisueel begrip',
        'en:go:1': 'Leesbegrip',
        'en:go:2': 'Spreken',
        'en:go:3': 'Schrijven',
        'en:go:4': 'Taalbemiddeling',
        'en:go:5': 'Interculturele communicatieve competentie',
        'en:go:6': 'Tekst- en mediacompetentie',
        'en:go:7': 'Taalbewustzijn',
        'en:go:8': 'Taalleercompetentie',
      },
      sources: {
        sek1:
          'KC Englisch Sekundarstufe I, schulform\u00fcbergreifend (2026, cuvo.nibis.de)',
        gs: 'KC Englisch Grundschule (ab Jg. 3, cuvo.nibis.de)',
        go: 'KC Englisch \u2013 gymnasiale Oberstufe (cuvo.nibis.de)',
      },
    },
    fs2: {
      name: 'Tweede moderne vreemde taal (Frans/Spaans enz.)',
      competencies: {
        'fs2:sek1:0': 'Luisterbegrip en audiovisueel begrip',
        'fs2:sek1:1': 'Leesbegrip',
        'fs2:sek1:2': 'Spreken',
        'fs2:sek1:3': 'Schrijven',
        'fs2:sek1:4': 'Taalbemiddeling / mediation',
        'fs2:sek1:5': 'Taalmiddelen',
        'fs2:sek1:6': 'Interculturele en meertalige competentie',
        'fs2:sek1:7': 'Tekst- en mediacompetentie',
        'fs2:sek1:8': 'Taalbewustzijn',
        'fs2:sek1:9': 'Taalleercompetentie',
        'fs2:sek1:10': 'Digitale competentie specifiek voor vreemde talen',
        'fs2:go:0': 'Luister- en audiovisueel begrip',
        'fs2:go:1': 'Leesbegrip',
        'fs2:go:2': 'Spreken',
        'fs2:go:3': 'Schrijven',
        'fs2:go:4': 'Taalbemiddeling',
        'fs2:go:5': 'Interculturele communicatieve competentie',
        'fs2:go:6': 'Tekst- en mediacompetentie',
        'fs2:go:7': 'Taalbewustzijn',
        'fs2:go:8': 'Taalleercompetentie',
      },
      sources: {
        sek1:
          'Schulform\u00fcbergreifende KCs moderne Fremdsprachen Sek I (Franz\u00f6sisch/Spanisch, cuvo.nibis.de)',
        go: 'KCs moderne Fremdsprachen \u2013 gymnasiale Oberstufe (Franz\u00f6sisch/Spanisch, cuvo.nibis.de)',
      },
    },
    la: {
      name: 'Latijn',
      competencies: {
        'la:sek1:0': 'Taalcompetentie',
        'la:sek1:1': 'Tekstcompetentie',
        'la:sek1:2': 'Cultuurcompetentie',
        'la:go:0': 'Taalcompetentie',
        'la:go:1': 'Tekst- en literatuurcompetentie',
        'la:go:2': 'Cultuurcompetentie',
      },
      sources: {
        sek1: 'KC Latein Sekundarstufe I / Oberstufe (cuvo.nibis.de)',
        go: 'KC Latein \u2013 gymnasiale Oberstufe (cuvo.nibis.de)',
      },
    },
    bio: {
      name: 'Biologie',
      competencies: {
        'bio:sek1:0': 'Vakkennis (inhoudelijk)',
        'bio:sek1:1': 'Kennisverwerving',
        'bio:sek1:2': 'Communicatie',
        'bio:sek1:3': 'Beoordeling',
        'bio:go:0': 'Vakinhoudelijke competentie',
        'bio:go:1': 'Competentie kennisverwerving',
        'bio:go:2': 'Communicatieve competentie',
        'bio:go:3': 'Beoordelingscompetentie',
      },
      sources: {
        sek1: 'KC Naturwissenschaften / Biologie Sekundarstufe I (cuvo.nibis.de)',
        go: 'KC Biologie \u2013 gymnasiale Oberstufe (2022, cuvo.nibis.de)',
      },
    },
    ch: {
      name: 'Scheikunde',
      competencies: {
        'ch:sek1:0': 'Vakkennis (inhoudelijk)',
        'ch:sek1:1': 'Kennisverwerving',
        'ch:sek1:2': 'Communicatie',
        'ch:sek1:3': 'Beoordeling',
        'ch:go:0': 'Vakinhoudelijke competentie',
        'ch:go:1': 'Competentie kennisverwerving',
        'ch:go:2': 'Communicatieve competentie',
        'ch:go:3': 'Beoordelingscompetentie',
      },
      sources: {
        sek1: 'KC Naturwissenschaften / Chemie Sekundarstufe I (cuvo.nibis.de)',
        go: 'KC Chemie \u2013 gymnasiale Oberstufe (2022, cuvo.nibis.de)',
      },
    },
    ph: {
      name: 'Natuurkunde',
      competencies: {
        'ph:sek1:0': 'Vakkennis (inhoudelijk)',
        'ph:sek1:1': 'Kennisverwerving',
        'ph:sek1:2': 'Communicatie',
        'ph:sek1:3': 'Beoordeling',
        'ph:go:0': 'Vakinhoudelijke competentie',
        'ph:go:1': 'Competentie kennisverwerving',
        'ph:go:2': 'Communicatieve competentie',
        'ph:go:3': 'Beoordelingscompetentie',
      },
      sources: {
        sek1: 'KC Naturwissenschaften / Physik Sekundarstufe I (cuvo.nibis.de)',
        go: 'KC Physik \u2013 gymnasiale Oberstufe (2022, cuvo.nibis.de)',
      },
    },
    nw: {
      name: 'Natuurwetenschappen',
      competencies: {
        'nw:sek1:0': 'Vakkennis (inhoudelijk)',
        'nw:sek1:1': 'Kennisverwerving',
        'nw:sek1:2': 'Communicatie',
        'nw:sek1:3': 'Beoordeling',
      },
      sources: {
        sek1: 'KC Naturwissenschaften Sekundarstufe I (IGS/Oberschule, cuvo.nibis.de)',
      },
    },
    ek: {
      name: 'Aardrijkskunde',
      competencies: {
        'ek:sek1:0': 'Vakkennis',
        'ek:sek1:1': 'Ruimtelijke ori\u00ebntatie',
        'ek:sek1:2': 'Kennisverwerving via methoden',
        'ek:sek1:3': 'Communicatie',
        'ek:sek1:4': 'Beoordeling en evaluatie',
        'ek:sek1:5': 'Handelen',
      },
      sources: {
        sek1: 'KC Erdkunde Sekundarstufe I / Oberstufe (cuvo.nibis.de)',
      },
    },
    gesch: {
      name: 'Geschiedenis',
      competencies: {
        'gesch:sek1:0': 'Vakinhoudelijke competentie',
        'gesch:sek1:1': 'Methodische competentie (bronnen- en voorstellingswerk)',
        'gesch:sek1:2': 'Interpretatie- en reflectiecompetentie',
        'gesch:sek1:3': 'Oordeelscompetentie',
        'gesch:go:0': 'Vakinhoudelijke competentie',
        'gesch:go:1': 'Methodische competentie (bronnen- en voorstellingswerk)',
        'gesch:go:2': 'Interpretatie- en reflectiecompetentie',
        'gesch:go:3': 'Oordeelscompetentie',
      },
      sources: {
        sek1: 'KC Geschichte Sekundarstufe I (cuvo.nibis.de)',
        go: 'KC Geschichte – gymnasiale Oberstufe, Einführungs- und Qualifikationsphase (cuvo.nibis.de)',
      },
    },
    pol: {
      name: 'Politiek',
      competencies: {
        'pol:sek1:0': 'Analysecompetentie',
        'pol:sek1:1': 'Oordeelscompetentie',
        'pol:sek1:2': 'Handelingscompetentie',
        'pol:sek1:3': 'Methodische competentie',
      },
      sources: {
        sek1: 'KC Politik Sekundarstufe I (cuvo.nibis.de)',
      },
    },
    pw: {
      name: 'Politiek en economie',
      competencies: {
        'pw:sek1:0': 'Analysecompetentie',
        'pw:sek1:1': 'Oordeelscompetentie',
        'pw:sek1:2': 'Handelingscompetentie',
        'pw:sek1:3': 'Methodische competentie',
      },
      sources: {
        sek1: 'KC Politik-Wirtschaft ab Jg. 8 / Oberstufe (cuvo.nibis.de)',
      },
    },
    wi: {
      name: 'Economie',
      competencies: {
        'wi:sek1:0': 'Analysecompetentie',
        'wi:sek1:1': 'Oordeelscompetentie',
        'wi:sek1:2': 'Handelingscompetentie',
        'wi:sek1:3': 'Methodische competentie',
      },
      sources: {
        sek1: 'KC Wirtschaft Sekundarstufe I (cuvo.nibis.de)',
      },
    },
    gl: {
      name: 'Maatschappijleer',
      competencies: {
        'gl:sek1:0': 'Vakkennis (aardrijkskunde, geschiedenis, politiek)',
        'gl:sek1:1': 'Kennisverwerving via methoden',
        'gl:sek1:2': 'Communicatie',
        'gl:sek1:3': 'Beoordeling en evaluatie',
        'gl:sek1:4': 'Handelen',
      },
      sources: {
        sek1: 'KC Gesellschaftslehre (IGS/Oberschule, cuvo.nibis.de)',
      },
    },
    su: {
      name: 'Zaakvakken',
      competencies: {
        'su:sek1:0': 'Perspectief maatschappij, politiek, economie',
        'su:sek1:1': 'Perspectief natuur',
        'su:sek1:2': 'Perspectief ruimte',
        'su:sek1:3': 'Perspectief techniek',
        'su:sek1:4': 'Perspectief tijd en geschiedenis',
        'su:sek1:5': 'Herkennen en onderzoeken',
        'su:sek1:6': 'Communiceren',
        'su:sek1:7': 'Beoordelen en handelen',
      },
      sources: {
        sek1: 'KC Sachunterricht Grundschule (cuvo.nibis.de)',
      },
    },
    re: {
      name: 'Godsdienst',
      competencies: {
        're:sek1:0': 'Waarnemings- en voorstellingscompetentie',
        're:sek1:1': 'Interpretatiecompetentie',
        're:sek1:2': 'Oordeelscompetentie',
        're:sek1:3': 'Dialogische competentie',
        're:sek1:4': 'Vormgevingscompetentie',
      },
      sources: {
        sek1:
          'KC Evangelische / Katholische / Islamische Religion (cuvo.nibis.de)',
      },
    },
    wun: {
      name: 'Ethiek (waarden en normen)',
      competencies: {
        'wun:sek1:0': 'Waarnemen en beschrijven',
        'wun:sek1:1': 'Begrijpen en reflecteren',
        'wun:sek1:2': 'Argumenteren en oordelen',
        'wun:sek1:3': 'Handelen en vormgeven',
      },
      sources: {
        sek1: 'KC Werte und Normen (cuvo.nibis.de)',
      },
    },
    ku: {
      name: 'Beeldende kunst',
      competencies: {
        'ku:sek1:0': 'Productie \u2013 vormgeven',
        'ku:sek1:1': 'Receptie \u2013 waarnemen, beschrijven, interpreteren',
        'ku:sek1:2': 'Reflectie op vormgevingsprocessen',
      },
      sources: {
        sek1: 'KC Kunst (cuvo.nibis.de)',
      },
    },
    mu: {
      name: 'Muziek',
      competencies: {
        'mu:sek1:0': 'Muziek vormgeven',
        'mu:sek1:1': 'Muziek beluisteren en beschrijven',
        'mu:sek1:2': 'Muziek reflecteren en situeren',
      },
      sources: {
        sek1: 'KC Musik (cuvo.nibis.de)',
      },
    },
    ds: {
      name: 'Toneelspelen',
      competencies: {
        'ds:sek1:0': 'Theatraal vormgeven',
        'ds:sek1:1': 'Presenteren en interacteren',
        'ds:sek1:2': 'Reflecteren en interpreteren',
      },
      sources: {
        sek1: 'KC Darstellendes Spiel (cuvo.nibis.de)',
      },
    },
    sp: {
      name: 'Lichamelijke opvoeding',
      competencies: {
        'sp:sek1:0': 'Bewegen en handelen',
        'sp:sek1:1': 'Reflecteren en oordelen',
        'sp:sek1:2': 'Interageren en samenwerken',
      },
      sources: {
        sek1: 'KC Sport (cuvo.nibis.de)',
      },
    },
    inf: {
      name: 'Informatica',
      competencies: {
        'inf:sek1:0': 'Data en informatie',
        'inf:sek1:1': 'Algoritmen',
        'inf:sek1:2': 'Informaticasystemen',
        'inf:sek1:3': 'Informatica, mens en maatschappij',
        'inf:sek1:4': 'Modelleren en implementeren',
        'inf:sek1:5': 'Beargumenteren en beoordelen',
        'inf:sek1:6': 'Communiceren en samenwerken',
      },
      sources: {
        sek1: 'KC Informatik (cuvo.nibis.de)',
      },
    },
    tec: {
      name: 'Techniek',
      competencies: {
        'tec:sek1:0': 'Techniek begrijpen',
        'tec:sek1:1': 'Techniek construeren en vervaardigen',
        'tec:sek1:2': 'Techniek gebruiken',
        'tec:sek1:3': 'Techniek beoordelen',
      },
      sources: {
        sek1: 'KC Technik / Gestaltendes Werken (cuvo.nibis.de)',
      },
    },
    sem: {
      name: 'Onderzoeksseminarie',
      competencies: {
        'sem:sek1:0': 'Wetenschapspropedeutisch werken',
        'sem:sek1:1': 'Research en bronnenwerk',
        'sem:sek1:2': 'Presenteren en discussi\u00ebren',
        'sem:sek1:3': 'Vakwerkstuk / wetenschappelijk schrijven',
        'sem:sek1:4': 'Reflectie op het werkproces',
      },
      sources: {
        sek1: 'VO-GO / EB-VO-GO \u2013 Seminarfach gymnasiale Oberstufe',
      },
    },
  },
};
