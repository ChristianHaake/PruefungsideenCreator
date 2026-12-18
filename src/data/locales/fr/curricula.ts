import type { CurriculaOverlay } from '../overlayTypes';

/**
 * Curricula-Overlay fr (#33).
 *
 * Complet : 10 types d’établissement, 8 étiquettes de compétences et les
 * 25 disciplines avec toutes leurs compétences (clés <subjectId>:<stage>:<index>)
 * ainsi que les indications de sources. Les citations officielles allemandes
 * (sources) restent volontairement en allemand.
 */
export const curriculaOverlay: CurriculaOverlay = {
  schoolForms: {
    gs: 'École primaire',
    hs: 'Hauptschule (collège à filière pratique)',
    rs: 'Realschule (collège à filière intermédiaire)',
    obs: 'Collège allemand (ObS)',
    gym: 'Lycée allemand à filière générale (Gymnasium, niveaux 5–10)',
    igs: 'École polyvalente intégrée (IGS, niveaux 5–10)',
    kgs: 'École polyvalente coopérative (KGS, niveaux 5–10)',
    go: 'Cycles terminaux (lycée, niveaux 11–13)',
    allgemein: 'Transrégional (sans arrêté de Basse-Saxe)',
    fl: 'École spécialisée (axe « apprentissage »)',
  },

  competencyTags: {
    ko: 'Parler & communiquer',
    sc: 'Écrire',
    re: 'Explorer des textes & des médias',
    ur: 'Porter un jugement & réfléchir',
    ek: 'Acquérir des connaissances & résoudre des problèmes',
    ge: 'Créer & concevoir',
    ha: 'Agir & se mouvoir',
    fw: 'Appliquer les savoirs disciplinaires',
  },

  subjects: {
    de: {
      name: 'Allemand',
      sources: {
        sek1: 'Kerncurriculum Deutsch Sekundarstufe I der jeweiligen Schulform (cuvo.nibis.de)',
        gs: 'KC Deutsch Grundschule (2025, cuvo.nibis.de)',
        go: 'KC Deutsch – gymnasiale Oberstufe (cuvo.nibis.de)',
      },
      competencies: {
        'de:sek1:0': 'Parler et écouter',
        'de:sek1:1': 'Écrire',
        'de:sek1:2': 'Lire – aborder les textes et les médias',
        'de:sek1:3': 'Examiner la langue et l’usage linguistique',
        'de:gs:0': 'Parler et écouter',
        'de:gs:1': 'Écrire – savoir-faire en écriture',
        'de:gs:2': 'Écrire – maîtriser l’orthographe',
        'de:gs:3': 'Écrire – rédiger des textes',
        'de:gs:4': 'Lire',
        'de:gs:5': 'S’approprier des textes et d’autres médias',
        'de:gs:6': 'Examiner la langue et l’usage linguistique',
        'de:go:0': 'Parler et écouter',
        'de:go:1': 'Écrire',
        'de:go:2': 'Lire',
        'de:go:3': 'S’approprier des textes et des médias',
        'de:go:4': 'Réfléchir sur la langue et l’usage linguistique',
      },
    },

    ma: {
      name: 'Mathématiques',
      sources: {
        sek1: 'Kerncurriculum Mathematik Sekundarstufe I der jeweiligen Schulform (cuvo.nibis.de)',
        gs: 'KC Mathematik Grundschule (2025, cuvo.nibis.de)',
        go: 'KC Mathematik – gymnasiale Oberstufe (cuvo.nibis.de)',
      },
      competencies: {
        'ma:sek1:0': 'Raisonner en mathématiques',
        'ma:sek1:1': 'Résoudre des problèmes mathématiques',
        'ma:sek1:2': 'Modéliser en mathématiques',
        'ma:sek1:3': 'Utiliser des représentations mathématiques',
        'ma:sek1:4':
          'Manier les éléments symboliques, formels et techniques des mathématiques',
        'ma:sek1:5': 'Communiquer',
        'ma:sek1:6': 'Nombres et opérations',
        'ma:sek1:7': 'Grandeurs et mesures',
        'ma:sek1:8': 'Espace et formes',
        'ma:sek1:9': 'Relation fonctionnelle',
        'ma:sek1:10': 'Données et hasard',
        'ma:gs:0': 'Raisonner en mathématiques',
        'ma:gs:1': 'Communiquer en mathématiques',
        'ma:gs:2': 'Résoudre des problèmes mathématiques',
        'ma:gs:3': 'Modéliser en mathématiques',
        'ma:gs:4': 'Représenter en mathématiques',
        'ma:gs:5': 'Travailler avec des objets et des outils mathématiques',
        'ma:gs:6': 'Nombre et opération',
        'ma:gs:7': 'Grandeurs et mesures',
        'ma:gs:8': 'Motifs, structures et relation fonctionnelle',
        'ma:gs:9': 'Espace et formes',
        'ma:gs:10': 'Données et hasard',
        'ma:go:0': 'Raisonner en mathématiques',
        'ma:go:1': 'Résoudre des problèmes mathématiques',
        'ma:go:2': 'Modéliser en mathématiques',
        'ma:go:3': 'Utiliser des représentations mathématiques',
        'ma:go:4':
          'Manier les éléments symboliques, formels et techniques des mathématiques',
        'ma:go:5': 'Communiquer',
        'ma:go:6': 'Algorithme et nombre',
        'ma:go:7': 'Mesurer',
        'ma:go:8': 'Espace et formes',
        'ma:go:9': 'Relation fonctionnelle',
        'ma:go:10': 'Données et hasard',
      },
    },

    en: {
      name: 'Anglais',
      sources: {
        sek1: 'KC Englisch Sekundarstufe I, schulformübergreifend (2026, cuvo.nibis.de)',
        gs: 'KC Englisch Grundschule (ab Jg. 3, cuvo.nibis.de)',
        go: 'KC Englisch – gymnasiale Oberstufe (cuvo.nibis.de)',
      },
      competencies: {
        'en:sek1:0': 'Compréhension orale et audiovisuelle',
        'en:sek1:1': 'Compréhension écrite',
        'en:sek1:2': 'Expression orale',
        'en:sek1:3': 'Expression écrite',
        'en:sek1:4': 'Médiation linguistique',
        'en:sek1:5': 'Ressources linguistiques',
        'en:sek1:6': 'Compétence interculturelle et plurilingue',
        'en:sek1:7': 'Compétence textuelle et médiatique',
        'en:sek1:8': 'Conscience linguistique',
        'en:sek1:9': 'Compétence d’apprentissage des langues',
        'en:sek1:10': 'Compétence numérique spécifique aux langues vivantes',
        'en:gs:0': 'Compréhension orale et orale/visuelle',
        'en:gs:1': 'Expression orale : discours continu',
        'en:gs:2': 'Expression orale : participer à des conversations',
        'en:gs:3': 'Compréhension écrite',
        'en:gs:4': 'Expression écrite',
        'en:gs:5': 'Médiation linguistique',
        'en:gs:6': 'Ressources linguistiques',
        'en:gs:7': 'Compétences de communication interculturelle',
        'en:gs:8': 'Compétences méthodologiques',
        'en:go:0': 'Compréhension orale / audiovisuelle',
        'en:go:1': 'Compréhension écrite',
        'en:go:2': 'Expression orale',
        'en:go:3': 'Expression écrite',
        'en:go:4': 'Médiation linguistique',
        'en:go:5': 'Compétence communicative interculturelle',
        'en:go:6': 'Compétence textuelle et médiatique',
        'en:go:7': 'Conscience linguistique',
        'en:go:8': 'Compétence d’apprentissage des langues',
      },
    },

    fs2: {
      name: '2e langue vivante (espagnol/allemand etc.)',
      sources: {
        sek1:
          'Schulformübergreifende KCs moderne Fremdsprachen Sek I (Französisch/Spanisch, cuvo.nibis.de)',
        go: 'KCs moderne Fremdsprachen – gymnasiale Oberstufe (Französisch/Spanisch, cuvo.nibis.de)',
      },
      competencies: {
        'fs2:sek1:0': 'Compréhension orale et audiovisuelle',
        'fs2:sek1:1': 'Compréhension écrite',
        'fs2:sek1:2': 'Expression orale',
        'fs2:sek1:3': 'Expression écrite',
        'fs2:sek1:4': 'Médiation linguistique',
        'fs2:sek1:5': 'Ressources linguistiques',
        'fs2:sek1:6': 'Compétence interculturelle et plurilingue',
        'fs2:sek1:7': 'Compétence textuelle et médiatique',
        'fs2:sek1:8': 'Conscience linguistique',
        'fs2:sek1:9': 'Compétence d’apprentissage des langues',
        'fs2:sek1:10': 'Compétence numérique spécifique aux langues vivantes',
        'fs2:go:0': 'Compréhension orale / audiovisuelle',
        'fs2:go:1': 'Compréhension écrite',
        'fs2:go:2': 'Expression orale',
        'fs2:go:3': 'Expression écrite',
        'fs2:go:4': 'Médiation linguistique',
        'fs2:go:5': 'Compétence communicative interculturelle',
        'fs2:go:6': 'Compétence textuelle et médiatique',
        'fs2:go:7': 'Conscience linguistique',
        'fs2:go:8': 'Compétence d’apprentissage des langues',
      },
    },

    la: {
      name: 'Latin',
      sources: {
        sek1: 'KC Latein Sekundarstufe I / Oberstufe (cuvo.nibis.de)',
        go: 'KC Latein – gymnasiale Oberstufe (cuvo.nibis.de)',
      },
      competencies: {
        'la:sek1:0': 'Compétence linguistique',
        'la:sek1:1': 'Compétence textuelle',
        'la:sek1:2': 'Compétence culturelle',
        'la:go:0': 'Compétence linguistique',
        'la:go:1': 'Compétence textuelle et littéraire',
        'la:go:2': 'Compétence culturelle',
      },
    },

    bio: {
      name: 'Biologie',
      sources: {
        sek1: 'KC Naturwissenschaften / Biologie Sekundarstufe I (cuvo.nibis.de)',
        go: 'KC Biologie – gymnasiale Oberstufe (2022, cuvo.nibis.de)',
      },
      competencies: {
        'bio:sek1:0': 'Savoirs disciplinaires (contenus)',
        'bio:sek1:1': 'Acquisition de connaissances',
        'bio:sek1:2': 'Communication',
        'bio:sek1:3': 'Évaluation',
        'bio:go:0': 'Compétence disciplinaire',
        'bio:go:1': 'Compétence d’acquisition de connaissances',
        'bio:go:2': 'Compétence de communication',
        'bio:go:3': 'Compétence d’évaluation',
      },
    },

    ch: {
      name: 'Chimie',
      sources: {
        sek1: 'KC Naturwissenschaften / Chemie Sekundarstufe I (cuvo.nibis.de)',
        go: 'KC Chemie – gymnasiale Oberstufe (2022, cuvo.nibis.de)',
      },
      competencies: {
        'ch:sek1:0': 'Savoirs disciplinaires (contenus)',
        'ch:sek1:1': 'Acquisition de connaissances',
        'ch:sek1:2': 'Communication',
        'ch:sek1:3': 'Évaluation',
        'ch:go:0': 'Compétence disciplinaire',
        'ch:go:1': 'Compétence d’acquisition de connaissances',
        'ch:go:2': 'Compétence de communication',
        'ch:go:3': 'Compétence d’évaluation',
      },
    },

    ph: {
      name: 'Physique',
      sources: {
        sek1: 'KC Naturwissenschaften / Physik Sekundarstufe I (cuvo.nibis.de)',
        go: 'KC Physik – gymnasiale Oberstufe (2022, cuvo.nibis.de)',
      },
      competencies: {
        'ph:sek1:0': 'Savoirs disciplinaires (contenus)',
        'ph:sek1:1': 'Acquisition de connaissances',
        'ph:sek1:2': 'Communication',
        'ph:sek1:3': 'Évaluation',
        'ph:go:0': 'Compétence disciplinaire',
        'ph:go:1': 'Compétence d’acquisition de connaissances',
        'ph:go:2': 'Compétence de communication',
        'ph:go:3': 'Compétence d’évaluation',
      },
    },

    nw: {
      name: 'Sciences naturelles',
      sources: {
        sek1: 'KC Naturwissenschaften Sekundarstufe I (IGS/Oberschule, cuvo.nibis.de)',
      },
      competencies: {
        'nw:sek1:0': 'Savoirs disciplinaires (contenus)',
        'nw:sek1:1': 'Acquisition de connaissances',
        'nw:sek1:2': 'Communication',
        'nw:sek1:3': 'Évaluation',
      },
    },

    ek: {
      name: 'Géographie',
      sources: {
        sek1: 'KC Erdkunde Sekundarstufe I / Oberstufe (cuvo.nibis.de)',
      },
      competencies: {
        'ek:sek1:0': 'Savoirs disciplinaires',
        'ek:sek1:1': 'Orientation spatiale',
        'ek:sek1:2': 'Acquisition de connaissances par les méthodes',
        'ek:sek1:3': 'Communication',
        'ek:sek1:4': 'Appréciation et évaluation',
        'ek:sek1:5': 'Action',
      },
    },

    gesch: {
      name: 'Histoire',
      sources: {
        sek1: 'KC Geschichte Sekundarstufe I (cuvo.nibis.de)',
        go: 'KC Geschichte – gymnasiale Oberstufe, Einführungs- und Qualifikationsphase (cuvo.nibis.de)',
      },
      competencies: {
        'gesch:sek1:0': 'Compétence disciplinaire',
        'gesch:sek1:1':
          'Compétence méthodologique (travail sur les sources et les représentations historiques)',
        'gesch:sek1:2': 'Compétence d’interprétation et de réflexion',
        'gesch:sek1:3': 'Compétence de jugement',
        'gesch:go:0': 'Compétence disciplinaire',
        'gesch:go:1': 'Compétence méthodologique (travail sur les sources et les représentations historiques)',
        'gesch:go:2': 'Compétence d’interprétation et de réflexion',
        'gesch:go:3': 'Compétence de jugement',
      },
    },


    pol: {
      name: 'Politique',
      sources: {
        sek1: 'KC Politik Sekundarstufe I (cuvo.nibis.de)',
      },
      competencies: {
        'pol:sek1:0': 'Compétence d’analyse',
        'pol:sek1:1': 'Compétence de jugement',
        'pol:sek1:2': 'Compétence d’action',
        'pol:sek1:3': 'Compétence méthodologique',
      },
    },

    pw: {
      name: 'Politique et économie',
      sources: {
        sek1: 'KC Politik-Wirtschaft ab Jg. 8 / Oberstufe (cuvo.nibis.de)',
      },
      competencies: {
        'pw:sek1:0': 'Compétence d’analyse',
        'pw:sek1:1': 'Compétence de jugement',
        'pw:sek1:2': 'Compétence d’action',
        'pw:sek1:3': 'Compétence méthodologique',
      },
    },

    wi: {
      name: 'Économie',
      sources: {
        sek1: 'KC Wirtschaft Sekundarstufe I (cuvo.nibis.de)',
      },
      competencies: {
        'wi:sek1:0': 'Compétence d’analyse',
        'wi:sek1:1': 'Compétence de jugement',
        'wi:sek1:2': 'Compétence d’action',
        'wi:sek1:3': 'Compétence méthodologique',
      },
    },

    gl: {
      name: 'Sciences sociales',
      sources: {
        sek1: 'KC Gesellschaftslehre (IGS/Oberschule, cuvo.nibis.de)',
      },
      competencies: {
        'gl:sek1:0': 'Savoirs disciplinaires (géographie, histoire, politique)',
        'gl:sek1:1': 'Acquisition de connaissances par les méthodes',
        'gl:sek1:2': 'Communication',
        'gl:sek1:3': 'Appréciation et évaluation',
        'gl:sek1:4': 'Action',
      },
    },

    su: {
      name: 'Leçons de choses',
      sources: {
        sek1: 'KC Sachunterricht Grundschule (cuvo.nibis.de)',
      },
      competencies: {
        'su:sek1:0': 'Perspective société, politique, économie',
        'su:sek1:1': 'Perspective nature',
        'su:sek1:2': 'Perspective espace',
        'su:sek1:3': 'Perspective technique',
        'su:sek1:4': 'Perspective temps et histoire',
        'su:sek1:5': 'Reconnaître et examiner',
        'su:sek1:6': 'Communiquer',
        'su:sek1:7': 'Évaluer et agir',
      },
    },

    re: {
      name: 'Religion',
      sources: {
        sek1: 'KC Evangelische / Katholische / Islamische Religion (cuvo.nibis.de)',
      },
      competencies: {
        're:sek1:0': 'Compétence de perception et de représentation',
        're:sek1:1': 'Compétence d’interprétation',
        're:sek1:2': 'Compétence de jugement',
        're:sek1:3': 'Compétence de dialogue',
        're:sek1:4': 'Compétence créatrice',
      },
    },

    wun: {
      name: 'Éthique (valeurs et normes)',
      sources: {
        sek1: 'KC Werte und Normen (cuvo.nibis.de)',
      },
      competencies: {
        'wun:sek1:0': 'Percevoir et décrire',
        'wun:sek1:1': 'Comprendre et réfléchir',
        'wun:sek1:2': 'Argumenter et juger',
        'wun:sek1:3': 'Agir et créer',
      },
    },

    ku: {
      name: 'Arts plastiques',
      sources: {
        sek1: 'KC Kunst (cuvo.nibis.de)',
      },
      competencies: {
        'ku:sek1:0': 'Production – créer',
        'ku:sek1:1': 'Réception – percevoir, décrire, interpréter',
        'ku:sek1:2': 'Réflexion sur les processus de création',
      },
    },

    mu: {
      name: 'Musique',
      sources: {
        sek1: 'KC Musik (cuvo.nibis.de)',
      },
      competencies: {
        'mu:sek1:0': 'Créer de la musique',
        'mu:sek1:1': 'Écouter et décrire de la musique',
        'mu:sek1:2': 'Réfléchir sur la musique et la situer',
      },
    },

    ds: {
      name: 'Théâtre',
      sources: {
        sek1: 'KC Darstellendes Spiel (cuvo.nibis.de)',
      },
      competencies: {
        'ds:sek1:0': 'Création théâtrale',
        'ds:sek1:1': 'Présenter et interagir',
        'ds:sek1:2': 'Réfléchir et interpréter',
      },
    },

    sp: {
      name: 'EPS',
      sources: {
        sek1: 'KC Sport (cuvo.nibis.de)',
      },
      competencies: {
        'sp:sek1:0': 'Se mouvoir et agir',
        'sp:sek1:1': 'Réfléchir et juger',
        'sp:sek1:2': 'Interagir et coopérer',
      },
    },

    inf: {
      name: 'Informatique',
      sources: {
        sek1: 'KC Informatik (cuvo.nibis.de)',
      },
      competencies: {
        'inf:sek1:0': 'Données et information',
        'inf:sek1:1': 'Algorithmes',
        'inf:sek1:2': 'Systèmes informatiques',
        'inf:sek1:3': 'Informatique, humain et société',
        'inf:sek1:4': 'Modéliser et implémenter',
        'inf:sek1:5': 'Justifier et évaluer',
        'inf:sek1:6': 'Communiquer et coopérer',
      },
    },

    tec: {
      name: 'Technologie',
      sources: {
        sek1: 'KC Technik / Gestaltendes Werken (cuvo.nibis.de)',
      },
      competencies: {
        'tec:sek1:0': 'Comprendre la technique',
        'tec:sek1:1': 'Construire et fabriquer des objets techniques',
        'tec:sek1:2': 'Utiliser la technique',
        'tec:sek1:3': 'Évaluer la technique',
      },
    },

    sem: {
      name: 'Atelier de recherche',
      sources: {
        sek1: 'VO-GO / EB-VO-GO – Seminarfach gymnasiale Oberstufe',
      },
      competencies: {
        'sem:sek1:0': 'Démarche propédeutique à la recherche scientifique',
        'sem:sek1:1': 'Recherche documentaire et travail sur les sources',
        'sem:sek1:2': 'Présenter et discuter',
        'sem:sek1:3': 'Travail disciplinaire / écriture scientifique',
        'sem:sek1:4': 'Réflexion sur le processus de travail',
      },
    },
  },
};
