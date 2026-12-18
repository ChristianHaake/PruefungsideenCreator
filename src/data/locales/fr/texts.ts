import type { TextsOverlay } from '../overlayTypes';

/**
 * Domänen-Textbausteine fr (#31/#37).
 * Fachterminologie gemaess docs/terminology-fr.md (wortgleich). Alle
 * Platzhalter {name} bleiben unangetastet; Erlasszitate (RdErl., SVBl.,
 * Nr.-Angaben, §-Zeichen, Schulformkuerzel) bleiben inhaltlich identisch.
 */
export const textsOverlay: TextsOverlay = {
  codec: {
    importTooLarge:
      'Import interrompu : le fichier dépasse 2 Mo. Veuillez choisir un fichier de projet PruefungsideenCreator valide.',
    invalidJson:
      'Échec de l’import : le fichier ne contient pas de JSON valide. Ton brouillon actuel reste inchangé.',
    expectedObject: 'Fichier de projet invalide : un objet JSON était attendu.',
    unknownFormat:
      'Import interrompu : format de fichier inconnu. Veuillez ouvrir un fichier de PruefungsideenCreator (.pruefungsideen).',
    schemaMissing: 'Fichier de projet invalide : version de schéma manquante.',
    schemaTooNew:
      'Import interrompu : le fichier utilise une version de schéma ({version}) plus récente que celle prise en charge par cette version de l’application.',
    schemaUnknown: 'Fichier de projet invalide : version de schéma inconnue.',
    filtersMissing: 'Fichier de projet invalide : la section « filters » est manquante.',
    invalidEnum: 'Fichier de projet invalide : valeur invalide pour « {label} ».',
    gradeRange: 'Fichier de projet invalide : le niveau doit être compris entre 1 et 13.',
    fieldMissing:
      'Fichier de projet invalide : le champ « {label} » est manquant ou n’est pas un texte.',
    fieldTooLong:
      'Fichier de projet invalide : le champ « {label} » dépasse la limite de {limit} caractères.',
    competenciesInvalid: 'Fichier de projet invalide : les domaines de compétences sont erronés.',
    k4Invalid: 'Fichier de projet invalide : la sélection 4C est erronée.',
    agileInvalid: 'Fichier de projet invalide : les méthodes agiles sont erronées.',
    slidersInvalid: 'Fichier de projet invalide : les valeurs des curseurs sont erronées.',
    bookmarksTooMany:
      'Fichier de projet invalide : la liste de favoris dépasse {limit} entrées.',
    bookmarkNotObject: 'Fichier de projet invalide : une entrée de favoris n’est pas un objet.',
    bookmarkDuplicateId: 'Fichier de projet invalide : plusieurs entrées de favoris partagent le même identifiant.',
    labelSchoolForm: 'Type d’établissement',
    labelSubject: 'Matière',
    labelGrade: 'Niveau',
    labelTopic: 'Thème',
    labelTime: 'Horizon temporel',
    labelSocial: 'Mode de travail',
    labelTech: 'Technique',
    labelAiRole: 'Rôle de l’IA',
    labelCategory: 'Filtres de catégorie',
    labelAddress: 'Forme d’adresse',
    labelRemixTask: 'Consigne remixée',
    labelCorePerformance: 'Performance clé',
    labelCoreMove: 'Mouvement clé',
    labelEvidenceMove: 'Mouvement de preuve',
    labelBookmarkId: 'ID de favoris',
    labelBookmarkKind: 'Type de favoris',
    labelBookmarkTitle: 'Titre du favori',
    labelBookmarkContext: 'Contexte du favori',
    labelBookmarkText: 'Texte du favori',
  },
  score: {
    fitHigh: 'Convient très bien à {subject} selon le catalogue',
    fitMedium: 'Bien transférable à {subject}',
    fitLow: 'Plutôt inhabituel pour {subject} (à vérifier de manière interdisciplinaire)',
    fitNone: 'Peu de lien direct avec {subject}',
    minGrade: 'Recommandé plutôt à partir du niveau {grade}',
    timeProject: 'Nécessite une phase de projet plus longue',
    timeHours: 'Nécessite plus de 1–2 séances',
    techLaptop: 'Suppose des ordinateurs portables ou des PC',
    techTablet: 'Suppose des tablettes ou des smartphones',
    aiActive: 'Suppose un usage actif de l’IA (partenaire de réflexion ou objet d’étude)',
    aiSupport: 'Travaille avec un soutien de l’IA',
    roleFit: 'Correspond au cadrage « {role} »',
    couplingSharpen: 'Renforcer la contribution personnelle de l’élève pour ce cadrage de l’IA',
    socialGroup: 'Conçu avant tout comme format en groupe',
    socialSingle: 'Conçu avant tout comme format individuel',
    k4Promotes: 'Favorise {labels}',
    competenciesCover: 'Couvre : {labels}',
    competenciesEdge: 'Les domaines de compétences du programme-cadre choisis ne sont qu’effleurés',
    slidersFit: 'Correspond à tes curseurs : {labels}',
    sliderLabels: [
      'Structure temporelle',
      'Environnement de travail',
      'Aides',
      'Formats de produit',
      'Mode de travail',
      'Pilotage',
      'Auto-organisation',
      'Co-conception',
      'Méthodes',
      'Parcours d’apprentissage',
      'Systèmes de feedback',
    ],
  },
  coupling: {
    warnAiMandatory:
      'Ce format travaille de manière ciblée avec l’IA – règle à gauche au moins « IA comme tuteur » ou « IA comme partenaire de réflexion » ou choisis un format sans IA.',
    okSupervised:
      'Le cadrage « Sans IA » est viable : le cœur de la performance naît supervisé en présence ou avec une preuve en temps réel. Justifie la limitation auprès du groupe d’apprentissage.',
    hintNoPresence:
      'Dans les phases à la maison ou les phases de projet, « Sans IA » reste difficile à vérifier sans cœur en présence : place les étapes de conception centrales dans le cours ou ajoute un court entretien disciplinaire.',
    warnNoPresence:
      '« Sans IA » ne serait qu’une simple demande en cas de réalisation non accompagnée en dehors du cours : place le cœur en présence ou sécurise une preuve en temps réel (colloque).',
    okBoth:
      'L’ouverture à l’IA est très bien sécurisée par des preuves en temps réel et de processus.',
    okSingle: 'L’ouverture à l’IA est couverte par {evidence}.',
    hintContext:
      'La contribution personnelle de l’élève dépend fortement de données propres ou d’une action pratique – ajoute, avec un rôle de l’IA ouvert, des états intermédiaires ou un court entretien d’analyse.',
    warnOpen:
      'Avec une IA ouverte, le produit final seul ne suffit pas : ajoute impérativement un court colloque (E 01) ou des états de conception documentés (E 02).',
    decreeOral:
      ' Note d’arrêté pour ce type d’établissement : pour remplacer un contrôle des apprentissages écrit, une présentation orale ou un entretien disciplinaire doit en outre avoir lieu.',
    evidenceOnlyProduct: 'seulement E 00 {label}',
  },
  toolkit: {
    constantsHeading: 'Constantes (remix de consigne 5×4)',
    generalHeading: 'Général',
    generalItems: [
      'Remise dans les délais',
      'Respect des règles, formats et noms de fichiers convenus',
      'Complétude des documents exigés',
      'Références des sources vérifiables',
    ],
    productHeading: 'Niveau des produits',
    subjectHeading: 'Niveau du contenu',
    subjectItems: [
      'Profondeur et étendue de la réflexion disciplinaire',
      'Transfert autonome et emploi de termes disciplinaires appropriés',
      'Lien avec le programme-cadre : {labels}',
    ],
    languageHeading: 'Usage de la langue',
    languageItems: [
      'Correction et intelligibilité de la langue',
      'Expression adaptée au destinataire et à la situation',
      'Construction de la pensée cohérente (cohérence)',
    ],
    presentationHeading: 'Présentation / représentation / réflexion',
    presentationOral:
      'Présentation : exposé libre, contact visuel et réaction assurée aux questions',
    presentationVisual:
      'Représentation : mise en forme claire et adaptée au contenu disciplinaire',
    reflection:
      'Réflexion : analyse honnête des obstacles et pistes de solution motivées',
    processHeading: 'Documentation du processus',
    processItems: ['Documents de planification et états intermédiaires vérifiables'],
    processAiItems: [
      'Usage de l’IA : outils utilisés et prompts importants nommés de manière transparente',
      'Réflexion IA : propositions de l’IA reprises ou rejetées, justifiées de façon critique',
    ],
    peerHeading: 'Optionnel : feedback entre pairs & processus d’équipe',
    peerItems: [
      'Participation fiable et répartition équitable des tâches dans l’équipe',
      'Retour constructif et orienté par les critères aux autres élèves',
    ],
  },
  summary: {
    frame: 'Cadre',
    settings: 'Réglages',
    socialFormLabel: 'Mode de travail',
    techLabel: 'Technique',
    aiSettingLabel: 'Cadrage de l’IA',
    taskLabel: 'Consigne ({address}) :',
    variantsLabel: 'Forme & variantes : {variants}',
    slidersLabel: 'Priorités des curseurs : {notes}',
    agileLabel: 'Méthode de travail agile',
    flowLabel: 'Déroulement (comment ça fonctionne ?) :',
    exampleLabel: 'Exemple pratique : {example}',
    subjectUseLabel: 'Usage en {subject} : {hint}',
    toolsLabel: 'Types d’outils : {tools}',
    hintLabel: 'Remarque : {warning}',
    couplingLabel: 'Contribution personnelle de l’élève & contrôle de couplage : {evidence} – {message}',
    toolkitLabel: 'Kit d’évaluation :',
    legalLabel: 'Cadre légal ({schoolForm}) : {description} ({badge})',
    addressInformal: 'tutoiement (tu)',
    addressFormal: 'vouvoiement (vous)',
    sliderPosition: '{title} : plutôt « {pole} » ({n}/4)',
  },
  context: {
    gradeShort: 'niv. {n}',
    topicSuffix: ' – {topic}',
    taskTopicInformal: 'le thème actuel du cours',
    taskTopicFormal: 'le thème actuel du cours',
  },
  remix: {
    susceptibilityHigh: 'élevée',
    susceptibilityMedium: 'moyenne',
    susceptibilityLow: 'faible',
    stressReasonHigh:
      'La consigne actuelle vise surtout un produit final achevé, sans ancrage contextuel local, sans états intermédiaires documentés ni défense orale – les modèles de langage actuels résolvent généralement de telles tâches complètement, sans contribution personnelle de l’élève visible.',
    stressReasonMedium:
      'Des rappels de processus ou de présentation sont reconnaissables, mais le couplage entre le rôle de l’IA autorisé et la contribution personnelle de l’élève vérifiable devrait être sécurisé de façon contraignante.',
    stressReasonLow:
      'La consigne contient déjà des éléments de processus et de temps réel. Le remix aiguise surtout le cadrage explicite de l’IA et la transparence des critères.',
    stressKeywordsOral: [
      'entretien',
      'colloque',
      'présent',
      'débat',
      'exposé',
      'expérience',
      'cours',
      'surveillance',
      'tableau',
    ],
    stressKeywordsProcess: [
      'brouillon',
      'révis',
      'intermédiaire',
      'protocole',
      'mesure',
      'cour',
      'enquête',
      'propres données',
    ],
    defaultCorePerformance:
      'Porter de manière autonome un jugement motivé sur le plan disciplinaire sur {subject}, prendre des décisions et défendre son propre chemin de solution.',
    couplingNoteForbidden:
      'Attention avec K 01 (« Sans IA ») : sans cadre supervisé en présence (S 01) ni preuve en temps réel (E 01), l’interdiction de l’IA en dehors de la salle de classe reste invérifiable.',
    couplingNoteOral:
      'Remarque pour {schoolForm} : pour remplacer un contrôle des apprentissages écrit, l’arrêté exige en outre une présentation orale (ajoute E 01 preuve en temps réel / colloque court).',
    couplingNoteOk:
      'Le cadrage ({settingCode} {settingName}) et le mouvement de preuve ({evidenceCode} {evidenceName}) s’emboîtent de manière viable.',
    taskInformal:
      'Consigne initiale : {originalTask}\n\nConsigne remaniée ({coreMoveCode} · {settingCode} · {evidenceMoveCode}) :\n1. But & critères : avant de commencer, tu connais la grille d’évaluation de la performance clé (« {corePerformance} »).\n2. Travail & règle IA ({settingName}) : {settingDescription} Travaille selon « {coreMoveName} » ({coreMoveDescription}).\n3. Feedback intermédiaire & révision : demande un retour sur ton état intermédiaire et note ce que tu as amélioré à la suite.\n4. Preuve de ta contribution personnelle ({evidenceMoveName}) : {evidenceMoveDescription} Termine par une courte réflexion sur ta démarche.',
    taskFormal:
      'Consigne initiale : {originalTask}\n\nConsigne remaniée ({coreMoveCode} · {settingCode} · {evidenceMoveCode}) :\n1. But & critères : avant de commencer, vous recevez la grille d’évaluation de la performance clé (« {corePerformance} »).\n2. Travail & règle IA ({settingName}) : {settingDescription} Construisez votre parcours de travail selon « {coreMoveName} » ({coreMoveDescription}).\n3. Feedback intermédiaire & révision : demandez un retour orienté par les critères sur votre état intermédiaire et documentez votre révision.\n4. Preuve de la contribution personnelle de l’élève ({evidenceMoveName}) : {evidenceMoveDescription} Terminez par une courte réflexion sur votre démarche.',
    titlePrefix: 'Remix de consigne : {task}',
    summaryStress: '1. Test de résistance (vulnérabilité à l’IA : {value}) : {reason}',
    summaryCore: '2. Performance clé : {core}',
    summaryMovesHeading: '3. Mouvements choisis (remix de consigne 5×4) :',
    summarySettingMove: '- Cadrage (AVEC QUOI ?) : {code} {name} – {description}',
    summaryCoreMoveHeading: '- Mouvement au cœur : {code} {name} – {description}',
    summaryEvidenceMoveHeading: '- Mouvement dans COMMENT PROUVER : {code} {name} – {description}',
    summaryCouplingMove: '- Contrôle de couplage : {result} – {note}',
    couplingPassedLabel: 'Réussi',
    couplingSharpenLabel: 'Renforcement recommandé',
    summaryRebuiltHeading: '4. Consigne remaniée (y compris les 3 constantes) :',
    summaryFormats: 'Formats adaptés de l’atelier : {formats}',
  },
  export: {
    sectionFrame: 'Cadre général',
    sectionDecree: 'Note d’arrêté',
    sectionFormats: 'Formats et favoris',
    formatsEmpty: 'Aucun format n’est encore marqué comme favori ni recommandé.',
    sectionTasks: 'Consignes (tutoiement et vouvoiement)',
    tasksEmpty: 'Marque un format comme favori pour exporter des consignes.',
    sectionAssessment: 'Kit d’évaluation',
    constantsLine: 'Constantes du remix de consigne 5×4 : {constants}',
    sectionBookmarks: 'Autres entrées de favoris',
    bookmarksEmpty: 'La liste de favoris ne contient aucun remix ni brouillon IA.',
    sectionPdca: 'Ancrer dans l’établissement (PDCA)',
    labelSchoolForm: 'Type d’établissement',
    labelGrade: 'Niveau',
    labelSubject: 'Matière',
    labelTopic: 'Thème',
    topicOpen: 'ouvert',
    labelTime: 'Horizon temporel',
    labelSocial: 'Mode de travail',
    labelTech: 'Technique',
    labelAi: 'Cadrage de l’IA',
    labelAddress: 'Forme d’adresse',
    labelSliders: 'Curseurs',
    labelAgile: 'Méthodes agiles',
    contextUpdated: 'Contexte mis à jour le {date}',
    addressInformal: 'tutoiement (tu)',
    addressFormal: 'vouvoiement (vous)',
    labelContext: 'Cadre',
    labelDate: 'Date',
    labelDecree: 'Note d’arrêté',
    titleFallback: 'Idées d’examen {subject}',
  },
  prompt: {
    topicOpen:
      'encore ouvert – choisis un thème typique de ce niveau selon le programme-cadre et nomme-le explicitement',
    contextBlock:
      'Contexte ({region}) :\n- Type d’établissement : {schoolForm}\n- Niveau : {grade}\n- Matière : {subject}\n- Thème : {topic}\n- Domaines de compétences du programme-cadre à évaluer : {competencies}\n- Compétences du futur (4C) : {k4}\n- Conditions : {conditions}\n- Rôle de l’IA (cadrage selon le remix de consigne 5×4) : {aiRole}\n- Cadre légal (résumé) : {legalSummary} {legalDetails}\n- Forme selon le modèle des curseurs : {sliders}\n- Méthode de travail agile : {agile}\n\nRègles :\n- {rules}\n- {addressRule}\n- Nomme les outils uniquement comme types d’outils (par ex. « programme de montage audio »), sans noms de marques commerciales.\n- N’invente aucun numéro d’arrêté ni adresse web.\n- N’entre aucune donnée personnelle d’élèves (protection des données).',
    rules:
      'Réponds en français, de façon concrète, collegiale et directement utilisable en classe.',
    addressRuleInformal:
      'Formule la consigne directement aux élèves en tutoiement (tu).',
    addressRuleFormal:
      'Formule la consigne directement aux élèves en vouvoiement (vous).',
    regionNational: 'Basse-Saxe',
    regionOpen: 'interrégional – Land ouvert',
    regionScopeNational: 'en Basse-Saxe',
    regionScopeOpen:
      'dans la région respective de ton Land (Basse-Saxe uniquement comme référence)',
    competenciesOpen: 'non prédéfini – choisis des domaines adaptés : {labels}',
    k4Open: 'aucune exigence',
    slidersBalancedFallback: 'équilibré',
    agileOpen: 'aucune exigence',
    formatElaborationTemplate:
      'Tu es une didacticienne ou un didacticien disciplinaire expérimenté(e) pour des formats d’examen orientés vers l’avenir {roleScope}.\nÉlabore le format d’examen « {formatTitle} » comme prestation de remplacement – structuré ainsi :\n1. Qu’est-ce que c’est ? (2–3 phrases)\n2. Comment ça fonctionne ? (déroulement concret en classe avec phases et temps nécessaire)\n3. Consigne pour le groupe d’apprentissage (80–150 mots, adaptée à l’âge, avec un mandat clair de produit et de processus)\n4. Différenciation & soutien\n5. Où la contribution personnelle de l’élève devient-elle visible ? (adaptée au cadrage de l’IA)\n6. Évaluation selon le kit d’évaluation (général, niveau des produits, niveau du contenu, le cas échéant usage de la langue, présentation/représentation/réflexion, documentation du processus, feedback entre pairs en option)\n7. Courte remarque sur le cadre légal\n\nDonnées de base du format :\n- Description : {description}\n- Structure de base du déroulement : {steps}\n- Exemple pratique : {example}\n- Critères spécifiques au produit : {criteria}\n- Preuve & contrôle de couplage : {couplingEvidence} ({couplingMessage})\n\n{contextBlock}',
    remixTemplate:
      'Travaille selon le modèle « remix de consigne 5×4 » (Hauke Pölert, v2.2, CC BY-SA 4.0, d’après Manuel Flick).\nNiveau 1 (cœur didactique) : POURQUOI, QUOI, COMMENT.\nNiveau 2 (couche IA) : AVEC QUOI comme cadrage obligatoire du rôle de l’IA et COMMENT PROUVER comme preuve de la contribution personnelle de l’élève.\nConstantes : transparence des critères à l’avance, transparence des sources et de l’IA dans le processus, contribution personnelle de l’élève sécurisée par une preuve adaptée.\nRègle de planification : un cadrage (AVEC QUOI), un mouvement au cœur, un mouvement dans COMMENT PROUVER ainsi qu’un contrôle de couplage (plus l’IA est ouverte, plus la preuve est contraignante ; K 01 sans cadre supervisé n’est qu’une demande).\n\nModules :\n{overview}\n\nConsigne actuelle dans son texte original :\n{originalTask}\n\nPerformance clé (ce que les élèves doivent pouvoir faire eux-mêmes) : {corePerformance}\nCadrage prédéfini (AVEC QUOI) : {settingMove}\nMouvement choisi au cœur : {coreMoveCode}\nMouvement choisi dans COMMENT PROUVER : {evidenceMoveCode}\nCatalogue de formats pour le classement (nomme 1 à 3 formats adaptés de cette liste) : {catalogNames}\n\n{contextBlock}\n\nStructure ta réponse ainsi :\n1. Test de résistance (vulnérabilité à l’IA élevée/moyenne/faible + comment un modèle de langage résoudrait la consigne actuelle)\n2. Performance clé en une phrase\n3. Remix de consigne (cadrage, mouvement au cœur, mouvement dans COMMENT PROUVER + contrôle de couplage)\n4. Consigne reformulée pour le groupe d’apprentissage (y compris les trois constantes)\n5. Formats adaptés et critères d’évaluation',
    newIdeasTemplate:
      'Développe trois formats d’examen alternatifs différents et proches de la pratique, qui pourraient dans ce contexte remplacer une épreuve écrite ou servir de prestation spécifique à la matière.\nAu moins une idée doit aller au-delà de formats classiques comme l’exposé ou l’affiche.\nUtilise la systématique : réflexion sur l’objectif -> dimension du produit (texte, photo, audio, vidéo, projet, présentation) -> forme -> formulation de la consigne -> évaluation selon le kit d’évaluation -> preuve de la contribution personnelle de l’élève.\n\nNe propose aucun des formats déjà présents dans le catalogue : {knownFormats}.\n\n{contextBlock}\n\nIndique pour chaque idée : titre, dimension du produit, brève description, consigne concrète, lien avec le programme-cadre, critères d’évaluation centraux ainsi que la manière dont la contribution personnelle de l’élève devient visible.',
    taskPlaceholder: '[Colle ici ta consigne actuelle]',
    coreOpen: 'pas encore définie – propose une phrase claire',
    roleOpen: 'libre',
    coreAuto: 'choisis toi-même le mouvement le plus adapté parmi POURQUOI, QUOI ou COMMENT',
    evidenceAuto: 'choisis toi-même le mouvement de preuve le plus adapté',
  },
  fbg: {
    headerName: 'Nom',
    headerCourse: 'Matière / niveau',
    headerCourseValue: '{subject} ({schoolForm}, niv. {grade})',
    headerFormat: 'Format d’examen',
    headerTopic: 'Thème',
    customCategoryExtra: 'Critères de produit complémentaires : {title}',
    customCategoryProduct: 'Niveau des produits : {title}',
    customCategoryKc: 'Programme-cadre {subject}',
  },
  legal: {
    generalNote:
      'Les formats alternatifs peuvent être utilisés comme prestation spécifique à la matière (note de participation) ou – dans le cadre de l’arrêté respectif – comme remplacement de contrôles des apprentissages écrits. Sont déterminants : l’arrêté en vigueur, le programme-cadre ainsi que les décisions de la conférence d’établissement (§ 34 Abs. 2 Nr. 5 NSchG) et de la conférence de discipline (§ 35 Abs. 1 NSchG).',
    allgemein: {
      badge: '{subject} : cadre selon le droit de ton Land',
      summary:
        'Ce réglage est transrégional : vérifie le règlement de formation et d’examen ou l’arrêté en vigueur de ton Land. Les indications Basse-Saxe de cette application servent d’exemple référencé.',
      details:
        'Choisis au besoin un type d’établissement de Basse-Saxe pour voir directement les notes d’arrêté déposées ici (RdErl. du MK). Clarifie toujours les règles de remplacement, les aides autorisées et les exigences IA par rapport à la version applicable à ton établissement.',
    },
    hsrs: {
      summary:
        'Arrêtés de principe pour la Hauptschule, la Realschule et l’Oberschule (RdErl. d. MK v. 18.08.2026, SVBl. S. 487/498/509, in Kraft seit 01.08.2026, Nr. 6.6) : les justificatifs de performance écrits obligatoires peuvent être remplacés, sur décision de la conférence de discipline, par des justificatifs de performance alternatifs – soit documentés par écrit ou de façon pratique et présentés oralement, soit comme justificatif avec des aides explicitement autorisées (par ex. recherche sur internet ou outils d’IA).',
      details:
        'Décision par résolution de la conférence de discipline (Nr. 6.6) ; elle règle également les aides autorisées et les outils d’IA. Remarque : dans les « autres matières » (hors musique, art, informatique et WPK), aucun remplacement n’est possible en cas d’enseignement à une seule heure hebdomadaire ou d’un seul semestre. Le nouveau nombre total de justificatifs écrits (Nr. 6.5) s’applique à partir du 01.08.2027.',
      detailsForeignLanguage:
        ' En outre, une épreuve orale remplace un justificatif de performance écrit par double année scolaire (sur décision de la conférence de discipline par année scolaire).',
      detailsGerman:
        ' À partir du 01.08.2027, une épreuve orale remplace également, en allemand, un justificatif de performance écrit par double année scolaire (en option par année scolaire).',
      badgeSport: 'Sport : aucun justificatif de performance écrit (Nr. 6.5)',
      badgeCreative: '{subject} : tous les justificatifs de performance écrits peuvent être remplacés',
      badgeCoreHalf: '{subject} : remplaçable jusqu’à la moitié (dans le WPK hors 2. FS : tous)',
      badgeOtherHalf: '{subject} : remplaçable jusqu’à la moitié (dans le WPK : tous)',
    },
    gym: {
      summary:
        'RdErl. « Die Arbeit in den Schuljahrgängen 5 bis 10 des Gymnasiums » v. 01.08.2025 (SVBl. S. 492, Nr. 6.4, 6.6, 6.7) : sur décision de la conférence de discipline (dans le cadre des décisions de la conférence d’établissement), jusqu’à la moitié des contrôles des apprentissages écrits peut être remplacée par un contrôle des apprentissages documenté et présenté oralement.',
      details:
        'Important pour le Gymnasium (Nr. 6.6) : un contrôle des apprentissages de remplacement doit impérativement être documenté par écrit ou de façon pratique ET présenté oralement (l’arrêté du Gymnasium ne contient pas de clause pour des épreuves de remplacement purement écrites de type IA ou Open-Book sans présentation). Dans les autres matières enseignées à une seule heure hebdomadaire ou un seul semestre, aucun remplacement n’est possible (Nr. 6.7).',
      detailsForeignLanguage:
        ' Dans les langues vivantes modernes, une épreuve orale remplace également un contrôle des apprentissages écrit par double année scolaire (Nr. 6.7).',
      badgeSport: 'Sport : aucun contrôle des apprentissages écrit (Nr. 6.4)',
      badgeDefault: '{subject} : jusqu’à la moitié des contrôles des apprentissages écrits remplaçable',
    },
    igs: {
      summary:
        'RdErl. « Die Arbeit in den Schuljahrgängen 5 bis 10 der Integrierten Gesamtschule (IGS) » v. 01.08.2026 (SVBl. S. 369, Nr. 7.4, 7.5) : sur décision de la conférence de discipline, les justificatifs de performance écrits obligatoires peuvent être remplacés par des alternatives documentées et présentées oralement.',
      details:
        'Selon le Nr. 7.5 de l’arrêté IGS, le justificatif de performance alternatif doit être documenté par écrit ou de façon pratique ET présenté oralement. Dans les autres matières enseignées à une seule heure hebdomadaire ou un seul semestre (hors musique, art, informatique, WPK de 2 heures), aucun remplacement n’est possible.',
      detailsForeignLanguage:
        ' Dans les langues vivantes modernes, une épreuve orale remplace en outre un justificatif de performance écrit par double année scolaire.',
      badgeSport: 'Sport : aucun justificatif de performance écrit (Nr. 7.4)',
      badgeCreative: '{subject} : tous les justificatifs de performance écrits peuvent être remplacés',
      badgeDefault: '{subject} : remplaçable jusqu’à la moitié (dans le WPK de 2 heures : tous)',
    },
    kgs: {
      summary:
        'RdErl. « Die Arbeit in den Schuljahrgängen 5 bis 10 der Kooperativen Gesamtschule (KGS) » v. 01.06.2023 (SVBl. S. 304, 375, Nr. 7.4, 7.6 ; vérifier sur place d’éventuelles modifications ultérieures) : remplacement par des contrôles des apprentissages documentés et présentés oralement selon le nombre d’heures hebdomadaires.',
      details:
        'Selon le Nr. 7.6 de l’arrêté KGS, sur décision de la conférence de discipline, dans les matières à une à deux heures hebdomadaires ainsi que dans les matières semestrielles (si deux épreuves sont obligatoires), un contrôle des apprentissages, et dans les matières d’au moins trois heures jusqu’à deux contrôles par année scolaire, peut être remplacé par une forme documentée par écrit ou de façon pratique et présentée oralement.',
      detailsArt:
        ' En art, deux travaux pratiques avec documentation d’atelier peuvent en outre se substituer à deux contrôles des apprentissages écrits (Nr. 7.4).',
      detailsForeignLanguage:
        ' Dans les langues vivantes modernes, l’épreuve orale compte déjà, par double année scolaire, comme un contrôle des apprentissages alternatif (Nr. 7.6).',
      badgeNoWritten: '{subject} : aucun contrôle des apprentissages écrit (Nr. 7.4)',
      badgeDefault: '{subject} : 1 à 2 contrôles des apprentissages remplaçables par année scolaire (Nr. 7.6)',
    },
    gsGerman: {
      badge: 'Allemand à l’école primaire : autres prestations spécifiques à la matière évaluables à partir du niv. 3',
      summary:
        'RdErl. « Die Arbeit in der Grundschule » v. 01.07.2024 (SVBl. S. 372) et programme-cadre d’allemand pour l’école primaire (2025) : outre les observations dans le processus d’apprentissage, des contrôles des apprentissages oraux, écrits et d’autres prestations spécifiques à la matière servent à constater les performances.',
      details:
        'Selon le programme-cadre d’allemand (2025), quatre à six contrôles des apprentissages écrits sont réalisés aux niveaux 3 et 4 (dont quatre avec « écrire en respectant l’orthographe »). S’y ajoutent d’autres prestations spécifiques à la matière comme présentation d’un livre, lecture à voix haute, journal d’apprentissage, livre audio ou podcast. Le nombre, les formats et les critères sont fixés par la conférence de discipline.',
    },
    gsOther: {
      badge: 'École primaire : contrôles des apprentissages spécifiques à la matière sur décision de la conférence de discipline',
      summary:
        'RdErl. « Die Arbeit in der Grundschule » v. 01.07.2024 (SVBl. S. 372) : aux niveaux 1 et 2, l’observation directe est au centre ; aux niveaux 3 et 4, des contrôles des apprentissages oraux, écrits et d’autres prestations spécifiques à la matière complètent l’évaluation des performances.',
      details:
        'La conférence de discipline convient des formes, de l’étendue et de l’évaluation des contrôles des apprentissages sur la base des programmes-cadres.',
    },
    go: {
      badge: 'Gymnasiale Oberstufe : épreuves écrites selon VO-GO / EB-VO-GO et prestations de participation',
      summary:
        'Dans la phase d’introduction et la phase de qualification, les épreuves écrites sont réglementées de manière contraignante par la VO-GO et l’EB-VO-GO. Les formats d’examen alternatifs conviennent surtout comme participation par ailleurs en classe, pour le cours de séminaire (travail disciplinaire/présentation) ainsi que pour la préparation de l’épreuve de présentation et de la prestation d’apprentissage particulière (BLL).',
      details:
        'Pour d’éventuels formats de remplacement d’épreuves (par ex. épreuves orales dans les langues vivantes modernes ou développements actuels du règlement de l’Oberstufe), vérifie toujours la version en vigueur de la VO-GO / EB-VO-GO.',
    },
    fl: {
      badge: 'Förderschwerpunkt Lernen : contrôles des apprentissages orientés vers l’action sur décision de la conférence de discipline',
      summary:
        'L’enseignement dans le Förderschwerpunkt Lernen s’oriente vers les programmes-cadres de l’école primaire et de la Hauptschule, en tenant compte des conditions d’apprentissage individuelles et des plans de soutien.',
      details:
        'La conférence de discipline coordonne les formes et les critères des contrôles des apprentissages ; les formats pratiques, oraux et multimédias s’y prêtent particulièrement bien. Remarque : en cas de soutien pédagogique spécial à objectifs identiques, les arrêtés du cursus respectif s’appliquent ; les écoles professionnelles (BBS, § 35a NSchG) ne sont pas représentées dans cette vue d’ensemble.',
    },
  },
};
