import type { RemixOverlay } from '../overlayTypes';

/**
 * Remix-Overlay fr (#34).
 *
 * Les noms courts 5×4, les descriptions des coups, les 3 constantes, les
 * libellés de preuve et de 4C sont identiques mot pour mot à
 * docs/terminology-fr.md (parité avec le SKILL.md fr).
 */
export const remixOverlay: RemixOverlay = {
  k4Labels: {
    o: 'Communication',
    l: 'Collaboration',
    r: 'Créativité',
    k: 'Pensée critique',
  },

  formatCategories: {
    tx: 'Produits textuels',
    fo: 'Produits photographiques',
    au: 'Produits audio',
    vi: 'Produits vidéo',
    pj: 'Projets',
    pr: 'Formes de présentation et de représentation',
  },

  timeOptions: {
    '1': '1–2 séances',
    '2': 'jusqu’à 2 semaines',
    '3': 'projet',
  },

  socialOptions: {
    E: 'seul',
    G: 'groupe',
    x: 'ouvert',
  },

  techOptions: {
    '0': 'analogique',
    '1': 'tablettes / smartphones',
    '2': 'ordinateurs portables / PC',
  },

  aiRoles: {
    K01: {
      label: 'Sans IA',
      description:
        'Une limitation délibérée et justifiée pour développer les compétences. Sans cadre supervisé ni preuve en temps réel ou de processus, une interdiction reste une simple demande.',
    },
    K02: {
      label: 'IA comme tuteur',
      description:
        'L’IA donne des indices, des explications ou du feedback dans des phases de travail clairement définies – la réflexion et la révision personnelles restent visibles.',
    },
    K03: {
      label: 'IA comme partenaire de réflexion',
      description:
        'L’IA fournit des contre-arguments, des changements de perspective ou des pierres de touche sur lesquels les apprenants aiguisent leur propre jugement.',
    },
    K04: {
      label: 'IA comme objet d’étude',
      description:
        'Un résultat d’IA est lui-même examiné sur le fond, comparé à des sources, vérifié et replacé dans son contexte.',
    },
  },

  evidenceLabels: {
    E00: 'Preuve de produit',
    E01: 'Preuve en temps réel',
    E02: 'Preuve de processus',
    E03: 'Preuve de contexte',
    E04: 'Preuve incarnée',
  },

  remixConstants: [
    'Transparence des critères : l’objectif d’apprentissage et les critères d’évaluation sont communiqués avant le début du travail.',
    'Transparence des sources/de l’IA : sources autorisées et utilisées ainsi qu’outils d’IA sont révélés.',
    'Contribution personnelle : la contribution vérifiable de l’élève est attestée par des éléments de preuve adaptés.',
  ],

  remixDimensions: {
    Z: {
      title: 'POURQUOI ? Finalité',
      moves: {
        'Z 01': {
          name: 'Découvrir',
          description:
            'Découvrir du nouveau, activer les prérequis et former de premières approches personnelles.',
        },
        'Z 02': {
          name: 'S’entraîner & consolider',
          description:
            'Consolider ce qui est compris – par un effort productif plutôt que par des raccourcis.',
        },
        'Z 03': {
          name: 'Appliquer & approfondir',
          description:
            'Utiliser ses connaissances de manière autonome dans des contextes plus complexes et signifiants.',
        },
        'Z 04': {
          name: 'Prouver',
          description:
            'Montrer ce que l’on sait faire – comme épreuve avec des critères révélés à l’avance.',
        },
      },
    },
    D: {
      title: 'QUOI ? Performance intellectuelle',
      moves: {
        'D 01': {
          name: 'Juger & prendre position',
          description:
            'Choisir des critères, peser le pour et le contre, examiner des contre-arguments et se forger un jugement motivé.',
        },
        'D 02': {
          name: 'Conduire le processus',
          description:
            'Planifier, réviser, consigner et justifier les décisions intermédiaires.',
        },
        'D 03': {
          name: 'Transférer & relier',
          description:
            'Transférer vers des situations nouvelles et inconnues et penser en plusieurs étapes.',
        },
        'D 04': {
          name: 'Expliquer & guider',
          description:
            'Mettre ce qui est compris en forme pour le destinataire et réagir aux questions.',
        },
      },
    },
    S: {
      title: 'COMMENT ? Cadre de travail',
      moves: {
        'S 01': {
          name: 'Supervisé & accompagné',
          description:
            'Le cœur du travail se fait en présentiel ; les aides autorisées sont clairement définies.',
        },
        'S 02': {
          name: 'Coopératif avec redevabilité individuelle',
          description:
            'D’abord seul, puis en échange – chaque contribution individuelle reste traçable.',
        },
        'S 03': {
          name: 'Lié au contexte & au lieu',
          description:
            'Données de mesure personnelles, références locales autour de l’école ou interlocuteurs réels.',
        },
        'S 04': {
          name: 'Échelonné dans le temps',
          description:
            'Plusieurs phases avec des règles d’aides différentes au lieu d’une grande remise finale.',
        },
      },
    },
    K: {
      title: 'AVEC QUOI ? Rôle de l’IA (cadrage)',
      moves: {
        'K 01': {
          name: 'Sans IA – limitation justifiée',
          description:
            'Une limitation délibérée pour construire les compétences ; la justification est rendue transparente.',
        },
        'K 02': {
          name: 'IA comme tuteur',
          description:
            'Indices, explications et feedback dans des phases clairement nommées, avec des garde-fous.',
        },
        'K 03': {
          name: 'IA comme partenaire de réflexion',
          description:
            'Contre-arguments, changements de perspective et pierres de touche pour la réflexion personnelle.',
        },
        'K 04': {
          name: 'IA comme objet d’étude',
          description:
            'Le produit de l’IA est lui-même examiné, comparé et classé de façon critique sur le fond.',
        },
      },
    },
    E: {
      title: 'COMMENT PROUVER ? Preuves de la contribution personnelle',
      moves: {
        'E 01': {
          name: 'Preuve en temps réel',
          description:
            'La performance naît sur le moment (par ex. colloque, débat, présentation) et résiste aux questions.',
        },
        'E 02': {
          name: 'Preuve de processus',
          description:
            'Résultats intermédiaires, versions de brouillon et décisions de révision motivées.',
        },
        'E 03': {
          name: 'Preuve de contexte',
          description:
            'Enquêtes personnelles, références locales ou supports de cours que les modèles de langage ne connaissent pas.',
        },
        'E 04': {
          name: 'Preuve incarnée',
          description:
            'La performance est liée directement à la personne, à sa propre voix, à l’expérimentation pratique ou à un objet réalisé.',
        },
      },
    },
  },

  sliderDimensions: {
    0: {
      title: 'Structure temporelle',
      leftPole: 'Temps de travail fixes',
      rightPole: 'Fenêtres temporelles et jalons flexibles',
    },
    1: {
      title: 'Environnement de travail',
      leftPole: 'Salle de classe',
      rightPole: 'Environnements de travail hybrides',
    },
    2: {
      title: 'Aides',
      leftPole: 'Pas d’aides ou limitées',
      rightPole: 'Outils numériques étendus, IA incluse',
    },
    3: {
      title: 'Formats de produit',
      leftPole: 'Produits textuels standardisés',
      rightPole: 'Résultats multimodaux',
    },
    4: {
      title: 'Mode de travail',
      leftPole: 'Travail individuel',
      rightPole: 'Équipes collaboratives, méthodes agiles',
    },
    5: {
      title: 'Surveillance et pilotage',
      leftPole: 'Pilotage étroit par l’enseignant',
      rightPole: 'Auto-organisation avec points d’étape',
    },
    6: {
      title: 'Structuration',
      leftPole: 'Structure de tâche imposée',
      rightPole: 'Élèves co-concepteurs',
    },
    7: {
      title: 'Méthodes',
      leftPole: 'Méthodes analogiques',
      rightPole: 'Méthodes numériques et hybrides',
    },
    8: {
      title: 'Parcours d’apprentissage',
      leftPole: 'Tâches identiques pour tous',
      rightPole: 'Parcours différenciés avec boucles de retour',
    },
    9: {
      title: 'Systèmes de feedback',
      leftPole: 'Retour centré sur l’enseignant',
      rightPole: 'Évaluation par les pairs, retours auto et enseignant',
    },
  },

  agileMethods: {
    kan: {
      label: 'Tableau Kanban',
      description:
        'Décomposer les tâches en petits lots de travail et les piloter visiblement sur un tableau (à faire – en cours – terminé) ; le tableau peut faire partie de la documentation du processus.',
    },
    scr: {
      label: 'EduScrum',
      description:
        'Les équipes travaillent avec des rôles clairs par étapes courtes (sprints) sur des résultats intermédiaires, recueillent un retour de révision ou des pairs et planifient l’étape suivante.',
    },
    dt: {
      label: 'Design thinking',
      description:
        'Comprendre, observer, définir le problème, développer des idées, construire un prototype et le tester – le chemin de solution itératif entre dans l’évaluation.',
    },
  },

  legalCategoryDescriptions: {
    dp: 'Documenté par écrit ou en pratique disciplinaire et présenté à l’oral – remplit la formule standard pour les épreuves de substitution.',
    hm: 'Épreuve avec des aides expressément autorisées (recherche sur Internet / outils d’IA) – admise directement en Hauptschule/Realschule/Oberschule ; au Gymnasium, à l’IGS et à la KGS, la coupler en plus à une présentation orale ou à un entretien disciplinaire pour une substitution.',
    sc: 'Épreuve écrite dans une culture de tâches évoluée – après accord de la conférence de discipline, généralement directement utilisable comme devoir surveillé.',
    mu: 'Accent sur une prestation orale / dialogique – pour une substitution de travaux écrits, documenter par écrit la préparation, la fiche de thèses ou la réflexion.',
    pr: 'Accent sur une prestation pratique disciplinaire – documenter le processus de travail (compte rendu, photos, croquis) et l’expliquer à l’oral en cas de substitution d’un devoir surveillé.',
  },

  pdcaSteps: [
    {
      phase: 'Plan',
      text: 'Clarifier les objectifs en conférence de discipline, choisir un niveau ou une classe pilote et convenir de critères communs issus du kit d’évaluation.',
    },
    {
      phase: 'Do',
      text: 'Éprouver le format dans un cadre limité ; informer les élèves et les responsables légaux à l’avance du déroulement, des aides et des critères.',
    },
    {
      phase: 'Check',
      text: 'Analyser ensemble : où la contribution personnelle de l’élève est-elle bien apparue, où l’effort était-il trop élevé ? Intégrer les retours des élèves.',
    },
    {
      phase: 'Act',
      text: 'Affiner la consigne et la grille, l’ancrer dans le plan de travail de l’établissement et l’étendre progressivement à d’autres niveaux.',
    },
  ],

  glossary: {
    echtzeit: {
      term: 'Preuve en temps réel (E 01)',
      aliases: ['Preuve en temps réel', 'preuve en temps réel E 01'],
      definition:
        'La prestation naît en direct pendant le cours ou résiste à des questions spontanées – par ex. dans un bref entretien disciplinaire, un débat ou une animation.',
    },
    prozessev: {
      term: 'Preuve de processus (E 02)',
      aliases: ['Preuve de processus', 'preuve de processus E 02'],
      definition:
        'La contribution personnelle se montre dans le chemin de travail documenté : croquis, états de brouillon, historique des versions et révisions motivées comptent.',
    },
    kontextev: {
      term: 'Preuve de contexte (E 03)',
      aliases: ['Preuve de contexte', 'preuve de contexte E 03'],
      definition:
        'La tâche s’appuie sur du matériel qu’aucun modèle de langage ne connaît au préalable : mesures propres, explorations locales autour de l’école ou supports de cours concrets.',
    },
    verkev: {
      term: 'Preuve incarnée (E 04)',
      aliases: ['Preuve incarnée', 'preuve incarnée E 04'],
      definition:
        'La prestation est liée directement à la personne – à sa propre voix (podcast, feuilleton sonore), à son expérimentation pratique ou à un objet réalisé.',
    },
    produktev: {
      term: 'Preuve de produit (E 00)',
      aliases: ['Preuve de produit', 'preuve de produit E 00'],
      definition:
        'Seul le résultat final remis est évalué. Dès que des outils d’IA sont disponibles, un produit final réalisé seul à la maison prouve à peine la contribution personnelle.',
    },
    eigen: {
      term: 'Contribution personnelle de l’élève',
      aliases: ['contribution personnelle', 'contribution personnelle de l’élève'],
      definition:
        'Ce que les apprenants ont eux-mêmes pensé, vérifié, décidé et conçu – par différence avec les sorties d’outil reprises sans réflexion.',
    },
    setzung: {
      term: 'Cadrage de l’IA (AVEC QUOI ?)',
      aliases: ['cadrage de l’IA', 'cadrage'],
      definition:
        'Ton annonce contraignante et motivée avant le début du travail sur le rôle que l’IA joue dans cette tâche – de « Sans IA » (K 01) à « IA comme objet d’étude » (K 04).',
    },
    kopplung: {
      term: 'Contrôle de couplage',
      aliases: ['contrôle de couplage', 'contrôle', 'couplage'],
      definition:
        'Règle directrice du remix de tâches 5×4 : plus l’IA peut être utilisée librement, plus la forme de preuve (temps réel, processus, contexte, incarnation) doit rendre visible la contribution personnelle.',
    },
    kern: {
      term: 'Performance clé',
      aliases: ['performance clé'],
      definition:
        'Formulé en une phrase : quelle performance intellectuelle ou pratique disciplinaire les apprenants doivent-ils fournir eux-mêmes, qu’aucun outil ne peut leur prendre en charge ?',
    },
    stress: {
      term: 'Test de résistance',
      aliases: ['test de résistance'],
      definition:
        'Tu saisis une tâche planifiée à titre d’essai dans un modèle de langage. S’il la résout sans contexte de cours à un bon niveau, la tâche a besoin d’une refonte.',
    },
    konst: {
      term: 'Constantes (remix 5×4)',
      aliases: ['constantes', 'constantes du remix 5×4'],
      definition:
        'Trois principes valables pour toute tâche d’évaluation contemporaine : transparence des critères au préalable, transparence des sources/de l’IA dans le processus et une contribution personnelle sécurisée.',
    },
    ziel: {
      term: 'Transparence des critères',
      aliases: ['transparence des critères', 'transparence des objectifs'],
      definition:
        'Les apprenants connaissent l’objectif d’apprentissage et les critères d’évaluation avant le début de la phase de travail.',
    },
    rueck: {
      term: 'Transparence des sources/de l’IA',
      aliases: ['transparence des sources/de l’IA', 'transparence des sources'],
      definition:
        'La tâche révèle quelles sources et quels outils d’IA sont autorisés ; les aides utilisées sont rendues visibles dans le processus.',
    },
    tutor: {
      term: 'IA comme tuteur (K 02)',
      aliases: ['IA comme tuteur'],
      definition:
        'L’IA explique des notions, pose des questions ou donne un retour guidé par les critères sur un brouillon personnel, mais n’écrit pas le produit final.',
    },
    sparring: {
      term: 'IA comme partenaire de réflexion (K 03)',
      aliases: ['IA comme partenaire de réflexion', 'partenaire de réflexion'],
      definition:
        'L’IA fournit des contre-arguments, des perspectives alternatives ou des dialogues de rôle sur lesquels les apprenants aiguisent leur propre argumentation.',
    },
    gegenstand: {
      term: 'IA comme objet d’étude (K 04)',
      aliases: ['IA comme objet d’étude'],
      definition:
        'Un texte, un code ou une esquisse d’image générés par l’IA sont vérifiés sur le plan disciplinaire, comparés à des sources fiables et corrigés.',
    },
    remix: {
      term: 'Remix de tâches 5×4',
      aliases: ['remix de tâches 5×4', 'remix de tâches', 'remix 5×4'],
      definition:
        'Modèle de planification de Hauke Pölert (CC BY-SA 4.0, s’appuyant sur le modèle 3×3 de Manuel Flick), qui couple le noyau didactique (POURQUOI, QUOI, COMMENT) au cadrage de l’IA (AVEC QUOI) et à la preuve (COMMENT PROUVER).',
    },
    '4k': {
      term: 'Compétences du futur (4C)',
      aliases: ['compétences du futur', '4C'],
      definition:
        'Communication, collaboration, créativité et pensée critique comme compétences clés transversales des formats d’apprentissage et d’évaluation contemporains.',
    },
    kc: {
      term: 'Programme-cadre (KC)',
      aliases: ['programme-cadre', 'programme-cadres', 'KC'],
      definition:
        'Programme obligatoire d’une discipline avec des compétences liées aux processus et aux contenus. En Basse-Saxe : programme-cadre sur cuvo.nibis.de ; d’autres Länder utilisent leurs propres programmes.',
    },
    wpk: {
      term: 'WPK',
      aliases: ['WPK'],
      definition:
        'Abréviation de l’établissement pour les cours où l’arrêté n’autorise le remplacement de l’évaluation écrite que de manière limitée – par exemple avec une ou deux heures hebdomadaires. L’abréviation provient des textes de l’arrêté.',
    },
    afb: {
      term: 'Niveaux d’exigence (I–III)',
      aliases: ['niveaux d’exigence', 'niveau d’exigence'],
      definition:
        'Trois niveaux cognitifs d’exigence : I reproduction, II réorganisation et transfert sur du connu, III réflexion, résolution de problèmes et jugement personnel.',
    },
    prodd: {
      term: 'Dimension de produit',
      aliases: ['dimension de produit'],
      definition:
        'La forme de base médiatique ou actionnelle de l’épreuve : texte, photo, audio, vidéo, projet ou présentation/représentation.',
    },
    auspr: {
      term: 'Déclinaison',
      aliases: ['déclinaison'],
      definition:
        'La conception organisationnelle concrète d’un format – par ex. mode de travail, horizon temporel, aides, degré d’auto-organisation et voies de feedback.',
    },
    schieb: {
      term: 'Modèle des curseurs',
      aliases: ['modèle des curseurs', 'curseurs'],
      definition:
        'Dix dimensions de planification (Haake & Hegermann 2025, d’après Krommer) avec lesquelles tu règles le degré de guidage ou d’ouverture et de multimodalité d’une tâche d’évaluation.',
    },
    bbk: {
      term: 'Kit d’évaluation',
      aliases: ['kit d’évaluation'],
      definition:
        'Système de critères modulaire (compatible avec le générateur de grilles de feedback) : général, niveau du produit, niveau du contenu, usage de la langue, présentation/représentation, réflexion, documentation du processus et feedback entre pairs.',
    },
    prozdok: {
      term: 'Documentation du processus',
      aliases: ['documentation du processus'],
      definition:
        'Preuve accompagnant le chemin de travail : notes de planification, sélection des sources, états intermédiaires, révisions et éventuellement prompts d’IA utilisés.',
    },
    peer: {
      term: 'Feedback entre pairs',
      aliases: ['feedback entre pairs', 'évaluation par les pairs', 'retours des pairs'],
      definition:
        'Retour guidé par les critères entre apprenants pendant une phase de révision.',
    },
    kolloq: {
      term: 'Colloque / entretien disciplinaire',
      aliases: ['colloque', 'entretien disciplinaire'],
      definition:
        'Bref entretien d’évaluation structuré (par ex. 5–10 minutes) dans lequel les élèves expliquent les décisions de leur produit et répondent à des questions de transfert (E 01 preuve en temps réel).',
    },
    sprechp: {
      term: 'Épreuve orale',
      aliases: ['épreuve orale', 'examen oral'],
      definition:
        'Épreuve de communication orale contraignante (en langues vivantes modernes et, à partir du 01.08.2027, également en allemand en Hauptschule/Realschule/Oberschule), qui remplace une épreuve écrite.',
    },
    fk: {
      term: 'Conférence de discipline',
      aliases: ['conférence de discipline'],
      definition:
        'Conférence des enseignants d’une discipline ; elle décide du recours et de l’évaluation des épreuves de substitution dans le cadre de la conférence d’établissement. En Basse-Saxe : § 34/35 NSchG.',
    },
    erlass: {
      term: 'Arrêté de principes',
      aliases: ['arrêté de principes', 'arrêtés de principes', 'RdErl.'],
      definition:
        'Arrêté du ministère de l’Éducation de Basse-Saxe sur le travail dans le type d’établissement respectif – règle entre autres le nombre et la remplaçabilité des contrôles écrites.',
    },
    mk: {
      term: 'Cadre de référence Éducation aux médias',
      aliases: ['éducation aux médias', 'compétence médiatique'],
      definition:
        'Grille de compétences de Basse-Saxe avec six domaines (entre autres chercher & traiter, communiquer & coopérer, produire & présenter, analyser & réfléchir, résoudre des problèmes & agir).',
    },
  },
};
