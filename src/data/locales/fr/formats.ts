import type { FormatsOverlay } from '../overlayTypes';

/**
 * Format-Overlay fr (#32): vollstaendige franzoesische Fachtexte fuer alle
 * 37 Formate des deutschen Kanon-Katalogs.
 */
export const formatsOverlay: FormatsOverlay = {
  rede: {
    title: 'Rédiger un discours',
    shortDescription:
      'Les élèves rédigent un discours adapté à la situation et au destinataire (discours parlementaire, plaidoirie, discours de fête ou discours d’impulsion), l’étayent sur des arguments solides et le présentent sans notes.',
    mediaCompetence: 'Produire et présenter',
    taskDu:
      'Rédige un discours sur {T} destiné à un public concret (par exemple : assemblée scolaire, conseil municipal ou parlement des jeunes). Appuie ta position sur au moins trois arguments solidement étayés, emploie les procédés rhétoriques de façon ciblée et présente ton discours sans notes, à l’aide de cartes de mots-clés.',
    taskSie:
      'Rédigez un discours sur {T} destiné à un public concret (par exemple : conseil municipal, colloque spécialisé ou débat parlementaire). Appuyez votre position sur au moins trois arguments solidement étayés, employez les procédés rhétoriques de façon ciblée et présentez votre discours sans notes, à l’aide de cartes de mots-clés.',
    variants:
      'Duos de discours pour et contre ; discours en rôle historique à partir d’une perspective de source ; enregistrement vidéo en option au lieu de la présentation en direct ; l’IA au maximum pour un feedback critérié sur son propre brouillon.',
    steps: [
      'Clarifier ensemble l’occasion du discours, le rôle, le public visé et les critères d’évaluation.',
      'Rechercher des arguments et des preuves disciplinaires et rassembler les contre-arguments possibles.',
      'Concevoir le manuscrit du discours avec entrée en matière, progression argumentative, procédés rhétoriques et appel final.',
      'Recueillir un feedback par les pairs en petits groupes et condenser le manuscrit en cartes de mots-clés.',
      'Présenter le discours en direct (ou l’enregistrer) et répondre dans un bref entretien à une question du public.',
    ],
    example:
      'Politique-Économie / Allemand, niveau 9 : discours de trois minutes devant le parlement communal fictif sur la refonte du centre-ville – à remettre : esquisses du discours, liste des sources et note de révision ; évalués : le manuscrit et la présentation sans notes.',
    subjectHints: {
      de: 'Allemand : concevoir un discours politique ou littéraire et réfléchir aux stratégies rhétoriques.',
      fs: 'Langues vivantes : discours persuasif (par exemple club de débat / assemblée de jeunes de l’ONU) dans la langue cible.',
      gesch: 'Histoire : discours décisionnel historique sur une base de sources (avec mise en perspective critique).',
      pol: 'Politique : discours de motion au parlement communal ou au parlement des jeunes.',
      pw: 'Politique-Économie : prise de position lors d’une audition publique.',
      we: 'Religion / Valeurs et normes : discours d’impulsion éthique sur un dilemme de société.',
    },
    tools: [
      'cartes fiches (analogique)',
      'traitement de texte',
      'en option : enregistrement audio/vidéo pour l’autocontrôle',
    ],
    productCriteria: [
      'Justesse disciplinaire et solidité des arguments',
      'Référence claire au destinataire et à la situation',
      'Construction cohérente et emploi efficace des procédés rhétoriques',
      'Présentation libre et engageante avec une intonation adaptée',
      'Réaction assurée à une question complémentaire',
    ],
    fbgCustomCriteria: [
      { id: 'pic_rede_adressatenbezug', label: 'référence claire au destinataire et à la situation' },
      { id: 'pic_rede_argumente', label: 'arguments et preuves disciplinairement solides' },
      { id: 'pic_rede_vortrag', label: 'présentation cohérente et sans notes à l’aide de cartes de mots-clés' },
    ],
  },
  kip: {
    title: 'Dialogues fictifs avec une persona d’IA',
    shortDescription:
      'Les élèves mènent une interview disciplinaire préparée avec une persona d’IA (position historique, personnage littéraire ou expertise disciplinaire) et vérifient les réponses de l’IA de façon critique par rapport aux sources.',
    mediaCompetence: 'Analyser et réfléchir',
    taskDu:
      'Prépare au moins cinq questions directrices approfondies sur {T} et mène une interview avec une persona d’IA définie. Vérifie ensuite chaque réponse de l’IA à l’aide de sources fiables du domaine, repère au moins deux simplifications, anachronismes ou erreurs et corrige-les en les justifiant.',
    taskSie:
      'Préparez au moins cinq questions directrices approfondies sur {T} et menez une interview avec une persona d’IA définie. Vérifiez ensuite chaque réponse de l’IA à l’aide de sources fiables du domaine, repérez au moins deux simplifications, anachronismes ou erreurs et corrigez-les en les justifiant.',
    variants:
      'Prompt de système de la persona imposé par l’enseignant ou construit par les élèves à partir des sources ; entretien d’évaluation final de trois minutes.',
    steps: [
      'Élaborer le contexte disciplinaire et clarifier les critères des bonnes questions directrices ainsi que la critique des sources.',
      'Examiner le prompt de rôle (ou l’élaborer à partir des sources disciplinaires) et formuler cinq questions d’interview ciblées.',
      'Mener le dialogue avec le système d’IA scolaire conforme à la protection des données et relancer de manière ciblée.',
      'Exporter le protocole de chat et vérifier les affirmations phrase par phrase par rapport au manuel, aux sources ou à la littérature spécialisée.',
      'Rédiger un commentaire de vérification des faits ainsi qu’une réflexion sur les angles morts et les biais du modèle de langage.',
    ],
    example:
      'Histoire, niveau 9 (industrialisation) : interview avec un patron de fabrique simulé par IA vers 1870 – à l’aide de sources authentiques, les élèves révèlent où le modèle de langage emploie anachronistiquement des notions actuelles du droit du travail.',
    subjectHints: {
      de: 'Allemand : interroger un personnage secondaire littéraire sur les motifs et les lacunes d’un roman et le prouver à partir du texte.',
      fs: 'Langues vivantes : mener une interview dans la langue cible et analyser les stéréotypes culturels de l’IA.',
      gesch: 'Histoire : simuler des perspectives d’époque et prouver les anachronismes par la critique des sources.',
      nw: 'Sciences naturelles : interroger des chercheurs historiques (par exemple Bohr, Curie) sur leurs modèles et leurs limites.',
      we: 'Religion / Valeurs et normes : tester des positions philosophiques (par exemple Kant contre utilitarisme) sur un cas concret.',
    },
    tools: [
      'accès IA scolaire conforme à la protection des données (sans noms réels des élèves)',
      'traitement de texte avec fonction de commentaires',
      'sources et littérature spécialisée',
    ],
    sisterAppNote: 'Aide à la préparation structurée de guides d’entretien.',
    didacticWarning:
      'Ne saisir aucune donnée personnelle. Les personas d’IA fournissent des affirmations probabilistes, pas des sources historiques originales – la vérification des faits constitue la véritable preuve de la contribution personnelle de l’élève.',
    productCriteria: [
      'Profondeur et précision disciplinaires des questions directrices',
      'Comparaison rigoureuse avec les sources et flair pour détecter les imprécisions de l’IA',
      'Documentation intelligible des prompts et de l’historique du chat',
      'Mise en perspective réfléchie des possibilités et des limites de la simulation d’IA',
    ],
  },
  fig: {
    title: 'Générer des figures littéraires et des témoins fictifs avec l’IA',
    shortDescription:
      'À partir de textes primaires ou de sources analysées, les élèves reconstituent une figure littéraire ou une figure sociale historique typée, la mettent en œuvre de façon médiatique et prouvent chaque décision de conception.',
    mediaCompetence: 'Produire et présenter',
    taskDu:
      'Élaborez à partir des textes et des sources sur {T} un profil de figure précis. Rédigez un monologue intérieur ou un texte en perspective, générez une image de figure appropriée (avec monologue enregistré en option) et prouvez chaque détail de contenu comme visuel dans un commentaire de sources.',
    taskSie:
      'Élaborez à partir des textes et des sources sur {T} un profil de figure précis. Rédigez un monologue intérieur ou un texte en perspective, générez une image de figure appropriée (avec monologue enregistré en option) et prouvez chaque détail de contenu comme visuel dans un commentaire de sources.',
    variants:
      'Également réalisable sans animation vidéo : portrait généré par IA avec piste audio enregistrée par l’élève et comparaison critique image-source (quelles erreurs ou quels clichés le générateur d’images a-t-il produits ?).',
    steps: [
      'Exploiter le texte primaire ou les sources historiques et consolider les caractéristiques (langage, vêtements, espace, conflit, posture) avec des références.',
      'Rédiger soi-même le texte du monologue et vérifier la fidélité au texte ou aux sources lors de la relecture par les pairs.',
      'Développer un prompt d’image justifié, générer l’image de la figure et documenter les erreurs de l’IA (anachronismes, clichés).',
      'Enregistrer soi-même le monologue ou fusionner les médias et marquer clairement le résultat comme reconstruction synthétique.',
      'Présenter le produit avec son appareil de preuves et une réflexion sur l’éthique des sources.',
    ],
    example:
      'Allemand, niveau 10 (drame bourgeois) : monologue d’un personnage secondaire à partir d’un passage clé – le prompt d’image, le rejet d’images IA erronées et les citations du texte sont confrontés dans un dossier d’accompagnement.',
    subjectHints: {
      de: 'Allemand : traduire la caractérisation d’une figure littéraire en prompt d’image, monologue et citations du texte.',
      fs: 'Langues vivantes : monologue de personnage sur une lecture avec commentaire justificatif dans la langue cible.',
      gesch: 'Histoire : reconstituer une figure sociale typée (par exemple compagnon artisan en 1848) et déconstruire les images de l’histoire produites par l’IA.',
      ku: 'Arts plastiques : traduire les caractéristiques picturales d’une époque en prompts et analyser les écarts de l’IA d’images.',
    },
    tools: [
      'traitement de texte',
      'générateur d’images conforme à la protection des données',
      'enregistrement audio (de préférence sa propre voix)',
    ],
    didacticWarning:
      'Respecter l’éthique des sources : ne pas animer de victimes réelles du national-socialisme ni de personnes persécutées réellement existantes sous forme de deepfakes d’IA. Les médias synthétiques doivent être visiblement marqués comme reconstruction par IA.',
    productCriteria: [
      'Fidélité au texte et aux sources de tous les détails de la figure (appareil de preuves)',
      'Profondeur de la mise en perspective dans le monologue rédigé par l’élève',
      'Développement justifié du prompt et analyse critique des erreurs de représentation de l’IA',
      'Marquage transparent comme produit d’apprentissage synthétique',
    ],
  },
  kis: {
    title: 'Prise de position assistée par l’IA sur un thème',
    shortDescription:
      'Les élèves élaborent une prise de position argumentée fondée, utilisent l’IA de manière ciblée comme fournisseur d’idées ou de contre-arguments et prouvent leurs propres décisions de pondération.',
    mediaCompetence: 'Analyser et réfléchir',
    taskDu:
      'Rédige une prise de position argumentée sur une question controversée issue de {T}. Utilise l’outil d’IA autorisé pour rassembler des arguments ou des positions opposées, vérifie leur solidité à l’aide des matériaux du cours et documente dans un protocole de décision quels apports de l’IA tu as repris, remaniés ou écartés – et pourquoi.',
    taskSie:
      'Rédigez une prise de position argumentée sur une question controversée issue de {T}. Utilisez l’outil d’IA autorisé pour rassembler des arguments ou des positions opposées, vérifiez leur solidité à l’aide des matériaux du cours et documentez dans un protocole de décision quels apports de l’IA vous avez repris, remaniés ou écartés – et pourquoi.',
    variants:
      'En deux étapes en présentiel : d’abord esquisse personnelle sans IA (15 min), puis phase d’échange avec l’IA (20 min) et formulation autonome avec un exemple de cas local.',
    steps: [
      'Analyser la question controversée et esquisser au préalable son propre premier point de vue.',
      'Interroger l’IA de manière ciblée sur des contre-arguments, des angles morts ou des variantes de plan.',
      'Vérifier factuellement les propositions de l’IA et les enrichir de références concrètes tirées du cours ou du contexte local.',
      'Formuler la prise de position de manière autonome (aucune copie non commentée de paragraphes d’IA).',
      'Remplir un bref protocole de décision : prompts utilisés, affirmations d’IA écartées et justification du propre jugement.',
    ],
    example:
      'Politique-Économie, niveau 10 (« l’âge de vote à 16 ans pour les élections communales et régionales ? ») : après une esquisse personnelle de thèse, les élèves génèrent trois contre-arguments, les réfutent ou les pondèrent avec des données du cours et documentent leur sélection.',
    subjectHints: {
      de: 'Allemand : argumenter à partir de documents avec une étape documentée de contre-lecture par IA.',
      fs: 'Langues vivantes : commentaire / essai d’opinion – filtrer de manière critique les propositions de vocabulaire et d’arguments de l’IA.',
      pol: 'Politique / Politique-Économie : pondérer des projets de loi controversés et ajouter des exemples locaux.',
      gesch: 'Histoire : affiner le jugement historique de fait et de valeur face aux résumés généraux de l’IA.',
      we: 'Religion / Valeurs et normes : formation du jugement éthique avec un changement de perspective vérifié.',
      inf: 'Informatique : évaluer les conséquences sociales des systèmes algorithmiques.',
    },
    tools: [
      'assistant IA scolaire autorisé',
      'traitement de texte',
      'protocole structuré de prompts et de décisions',
    ],
    productCriteria: [
      'Cohérence, nuance et densité de preuves du propre jugement',
      'Transfert autonome vers les matériaux du cours ou des cas concrets',
      'Vérification critique au lieu d’une reprise sans examen des propositions de l’IA',
      'Protocole de décision complet et intelligible sur l’usage de l’IA',
    ],
  },
  diy: {
    title: 'Épreuve écrite DIY (DIY-Klassenarbeit)',
    shortDescription:
      'En travail individuel ou en binôme, les élèves conçoivent leur propre épreuve écrite couvrant les trois domaines d’exigence, avec corrigé type, grille d’attentes et justification didactique.',
    mediaCompetence: 'Résoudre des problèmes et agir',
    taskDu:
      'Conçois (ou concevez en binôme) une épreuve écrite sur {T} avec au moins trois sous-tâches issues des domaines d’exigence I, II et III. Créez un corrigé type complet avec barème de points, justifiez votre choix de tâches et testez au moins une tâche lors d’un essai avec d’autres élèves.',
    taskSie:
      'Concevez (individuellement ou en binôme) une épreuve écrite ou un contrôle de connaissances sur {T} avec des sous-tâches issues des domaines d’exigence I, II et III. Élaborez une grille d’attentes complète avec corrigé type, justifiez votre choix de tâches sur le plan disciplinaire et testez au moins une tâche lors d’un essai entre pairs.',
    variants:
      'Version compacte en 90 minutes : concevoir deux tâches (domaines II et III) plus un corrigé type commenté ; version élargie : les binômes résolvent mutuellement une tâche et donnent un feedback sur la compréhensibilité.',
    steps: [
      'Clarifier ensemble le cadre thématique, les compétences et la signification des domaines d’exigence I à III.',
      'Concevoir une ébauche de tâches pour les trois domaines d’exigence, y compris un déclencheur de document.',
      'Élaborer un corrigé type complet, le barème de points et une brève justification du choix des tâches.',
      'Réaliser un essai par échantillonnage avec un autre binôme et préciser la formulation des tâches.',
      'Remettre l’épreuve révisée avec le corrigé type et une brève réflexion sur le processus.',
    ],
    example:
      'Mathématiques, niveau 8 (fonctions linéaires) : les binômes construisent une tâche de base, une tâche de modélisation sur les forfaits mobiles et une tâche de détection d’erreurs (domaine III), testent mutuellement le temps de traitement et corrigent les énoncés ambigus.',
    subjectHints: {
      ma: 'Mathématiques : combiner compétences de base, modélisation contextualisée et tâche de justification.',
      de: 'Allemand : créer une tâche de compréhension de texte, d’analyse linguistique et de rédaction avec grille d’évaluation.',
      fs: 'Langues vivantes : concevoir une tâche de lecture, de médiation et de rédaction avec grille d’attentes.',
      nw: 'Sciences naturelles : construire une tâche de connaissances, d’exploitation de données et d’évaluation.',
      gesch: 'Histoire : travail sur sources avec opérateurs gradués (décrire – situer – juger).',
      inf: 'Informatique : développer une tâche de traçabilité du code, de conception d’algorithmes et de diagnostic d’erreurs.',
    },
    tools: [
      'papier ou traitement de texte collaboratif',
      'vue d’ensemble des opérateurs de la discipline',
      'formulaire de feedback pour l’essai entre pairs',
    ],
    productCriteria: [
      'Énoncés clairs et compréhensibles avec des opérateurs adaptés',
      'Couverture équilibrée des domaines d’exigence I à III',
      'Corrigé type correct et intelligiblement expliqué',
      'Attribution justifiée aux compétences contrôlées',
      'Intégration visible des retours de l’essai entre pairs',
    ],
  },
  ob: {
    title: 'Épreuve Open Media / Book',
    shortDescription:
      'Épreuve surveillée avec des aides spécifiquement autorisées (dossier personnel, ouvrage spécialisé, antisèche ou sources numériques définies) – ce sont le transfert et la capacité de jugement qui sont évalués, non l’apprentissage par cœur.',
    mediaCompetence: 'Chercher, traiter et conserver',
    taskDu:
      'Traite en présentiel une tâche de transfert et de résolution de problèmes sur {T}. Tu peux utiliser les documents convenus ; prouve de manière intelligible pour tes solutions à quelle règle, formule ou source tu te réfères et transpose-les sur le nouveau cas.',
    taskSie:
      'Traitez en présentiel une tâche de transfert et de résolution de problèmes sur {T}. Vous pouvez utiliser les documents convenus ; prouvez de manière intelligible pour vos solutions à quelle règle, méthode ou source vous vous référez et transposez-les sur le nouveau cas.',
    variants:
      'Entrée à faible seuil (« épreuve avec antisèche ») : une page de connaissances A4 conçue à la main par l’élève est la seule aide autorisée et est remise avec la copie ; au lycée allemand à filière générale (Gymnasium), à l’école polyvalente intégrée (IGS) ou à l’école polyvalente coopérative (KGS), la combiner comme forme de remplacement avec un bref entretien oral d’examen.',
    steps: [
      'Définir au préalable de manière contraignante les aides autorisées (par exemple dossier personnel, formulaire de formules, page de connaissances d’une feuille ou paquet de sources hors ligne).',
      'Orienter systématiquement les tâches vers les domaines d’exigence II et III (analyse de cas, diagnostic d’erreurs, comparaison, transfert sur un document inconnu).',
      'Heure de préparation : les élèves structurent leurs documents (recopier purement les livres coûte trop de temps pendant l’épreuve).',
      'Réalisation en présentiel avec l’obligation claire d’indiquer sources et passages pour les aides utilisées.',
      'Débriefing (ou bref colloque) : quelles aides ont été utiles, comment le transfert a-t-il été accompli ?',
    ],
    example:
      'Biologie, niveau 9 (écosystème forêt) : avec le classeur de cours ouvert, les élèves exploitent de nouvelles données de mesure d’un ruisseau endommagé, justifient des chaînes de causalité et évaluent deux propositions d’assainissement.',
    subjectHints: {
      ma: 'Mathématiques : tâche de modélisation ouverte avec carnet de règles conçu par l’élève – justifier le chemin de résolution et les hypothèses du modèle.',
      nw: 'Sciences naturelles : interpréter une fiche d’expérience ou de données inconnue à l’aide du propre dossier de cours.',
      gw: 'Histoire / Politique / Géographie : situer une nouvelle source ou statistique à l’aide de modèles d’analyse connus.',
      inf: 'Informatique : résoudre une tâche de programmation ou de modélisation avec la documentation de langage autorisée.',
      spr: 'Langues : comparaison de textes ou médiation linguistique avec dictionnaire et registre personnel de procédés stylistiques.',
    },
    tools: [
      'propre dossier de cours ou page de connaissances structurée (analogique)',
      'en option : pool de documents hors ligne défini ou sources disciplinaires numériques',
    ],
    productCriteria: [
      'Transfert autonome du savoir disciplinaire sur un document inconnu',
      'Justification cohérente et emploi précis du vocabulaire disciplinaire',
      'Sélection ciblée et marquage transparent des aides utilisées',
      'Structuration claire de l’argumentation ou du chemin de résolution',
    ],
    fbgCustomCriteria: [
      { id: 'pic_ob_quellenwahl', label: 'sélection ciblée et indication correcte des documents/sources utilisés' },
      { id: 'pic_ob_argumentation', label: 'mise en lien autonome, justification et vocabulaire disciplinaire précis' },
    ],
  },
  alc: {
    title: 'Épreuve à la carte (Klassenarbeit à la Carte)',
    shortDescription:
      'À partir d’un menu de tâches différencié à l’intérieur avec des valeurs de points transparentes et des niveaux d’exigence, les élèves composent eux-mêmes leurs tâches d’épreuve selon des règles.',
    mediaCompetence: '—',
    taskDu:
      'Compose ton épreuve à partir du menu de tâches sur {T} : choisis une entrée (savoirs de base, domaine I), deux plats principaux (application, domaine II) et un dessert (transfert ou jugement, domaine III), de sorte que ta sélection atteigne exactement la valeur de points exigée.',
    taskSie:
      'Composez votre épreuve à partir du menu de tâches sur {T} : choisissez un module de base (domaine I), deux modules d’application (domaine II) et un module de transfert ou de jugement (domaine III), de sorte que votre sélection atteigne la valeur de points totale exigée.',
    variants:
      'Choix non seulement selon l’accès thématique, mais aussi selon la forme de représentation (par exemple texte continu, croquis commenté, schéma structurel ou exploitation de tableau) à compétence visée identique.',
    steps: [
      'Définir les compétences centrales de l’unité et développer deux à trois tâches au choix équivalentes par domaine d’exigence (entrée / plat principal / dessert).',
      'Entraîner au préalable la règle du menu et la pondération des points sur une feuille d’exercice en cours, afin qu’aucun temps de sélection ne soit perdu pendant l’épreuve.',
      'Début de l’épreuve : 5 minutes de lecture et de sélection avec coche du menu choisi.',
      'Traitement surveillé des tâches choisies en présentiel.',
      'Brève auto-évaluation à la fin : pourquoi ai-je choisi cette combinaison et qu’est-ce qui a particulièrement réussi ?',
    ],
    example:
      'Anglais, niveau 7 : partie obligatoire Listening pour tous, puis choix au menu pour Reading/Médiation et pour le déclencheur d’écriture (entrée de journal, courriel-conseil ou scène de dialogue avec cadre identique de compétences et de points).',
    subjectHints: {
      all: 'Utilisable dans presque toutes les disciplines à partir du niveau 3 comme contrôle de connaissances écrit différencié à l’intérieur.',
      ma: 'Mathématiques : tâches de base obligatoires plus choix entre justification intra-mathématique et modélisation contextualisée.',
      de: 'Allemand : choix entre différents accès au texte ou formes de rédaction à profil d’exigence comparable.',
    },
    tools: [
      'feuille de menu de tâches structurée avec compte de points (analogique ou numérique)',
    ],
    productCriteria: [
      'Composition conforme aux règles des domaines d’exigence exigés',
      'Justesse et profondeur disciplinaires des solutions aux tâches choisies',
      'Représentation cohérente et vocabulaire disciplinaire dans les formats choisis',
      'Brève justification réfléchie du propre choix de tâches',
    ],
  },
  blog: {
    title: 'Blog d’accompagnement du processus',
    shortDescription:
      'Les élèves documentent et réfléchissent leur confrontation à un thème du cours de manière continue sur plusieurs étapes dans un blog de cours protégé et commentent des contributions.',
    mediaCompetence: 'Communiquer et coopérer',
    taskDu:
      'Accompagne ton travail sur {T} dans au moins quatre contributions de blog datées : (1) question de recherche et savoirs préalables, (2) recherche/exploitation de documents, (3) obstacles et révision après un feedback, (4) conclusion disciplinaire. Rédige en outre deux commentaires disciplinaires constructifs sur des contributions de tes camarades.',
    taskSie:
      'Accompagnez votre travail sur {T} dans au moins quatre contributions de blog datées : (1) question de recherche et situation de départ, (2) exploitation des sources ou des documents, (3) obstacles et révision après un feedback, (4) conclusion disciplinaire. Rédigez en outre deux commentaires disciplinaires critériés sur des contributions du cours.',
    variants:
      'Sélection de portfolio à la fin : sur cinq contributions rédigées, les élèves choisissent leurs deux plus fortes plus la contribution de réflexion pour la notation et les expliquent dans un bref entretien final.',
    steps: [
      'Mettre en place un espace de cours protégé sur la plateforme d’apprentissage de l’établissement et convenir de la nétiquette des commentaires et des jalons.',
      'Rédiger la contribution d’entrée en cours (question de recherche, hypothèse ou observation de départ).',
      'Publier des contributions intermédiaires aux étapes du cours avec des preuves de sources, des graphiques personnels ou des données de mesure.',
      'Réaliser une tour de commentaires mutuels entre pairs selon des questions directrices et réviser visiblement au moins une contribution.',
      'Écrire la contribution finale avec un bilan et présenter la sélection dans une brève présentation ou une permanence.',
    ],
    example:
      'Géographie / Sciences sociales, niveau 9 (« l’adaptation au climat devant notre porte ») : en trois semaines naissent des contributions avec photos de lieux personnelles, observations de microclimat, commentaires entre pairs et une proposition de mesures justifiée.',
    subjectHints: {
      de: 'Allemand : journal de lecture accompagnant une lecture avec hypothèses d’interprétation et discussion entre pairs.',
      gw: 'Sciences sociales : suivre en continu un thème d’actualité hebdomadaire ou un cas communal.',
      nw: 'Sciences naturelles : exploiter en continu une observation à long terme (par exemple croissance de plantes, données météo).',
      sem: 'Séminaire : journal de recherche en route vers le travail scientifique.',
    },
    tools: [
      'plateforme d’apprentissage scolaire conforme à la protection des données (module blog/forum, pas de web public)',
      'traitement de texte',
    ],
    didacticWarning:
      'Utiliser exclusivement des plateformes d’apprentissage scolaires protégées – aucune publication de contributions d’élèves avec données personnelles sur l’Internet ouvert.',
    productCriteria: [
      'Conduite continue et dans les délais sur tous les jalons',
      'Substance disciplinaire, travail sur les sources et exemples autonomes',
      'Développement intelligible après difficultés et retours',
      'Commentaires entre pairs constructifs et axés sur le fond',
    ],
    fbgCustomCriteria: [
      { id: 'pic_blog_regelmaessigkeit', label: 'documentation régulière et structurée des étapes d’apprentissage et de travail' },
      { id: 'pic_blog_fachlichkeit', label: 'profondeur disciplinaire, référence aux sources et termes précis du domaine dans les contributions' },
      { id: 'pic_blog_reflexion', label: 'analyse honnête des obstacles, des essais manqués et des chemins de résolution' },
      { id: 'pic_blog_peer', label: 'commentaires constructifs et critériés des contributions des autres' },
    ],
  },
  wiki: {
    title: 'Wiki',
    shortDescription:
      'Le groupe-classe construit ensemble un lexique disciplinaire en réseau ; les prestations individuelles et les relectures entre pairs restent transparentes via l’historique des versions et une brève présentation.',
    mediaCompetence: 'Chercher, traiter et conserver',
    taskDu:
      'Construisez ensemble un wiki de cours sur {T}. Assume personnellement au moins un article principal avec des références de sources, relie les notions voisines appropriées dans le wiki et révise de manière intelligible un article d’une autre personne sur le plan disciplinaire ou linguistique.',
    taskSie:
      'Construisez ensemble un wiki de cours sur {T}. Assumez personnellement au moins un article principal avec des références de sources, reliez systématiquement les notions voisines appropriées et relisez intelligiblement un article d’autrui via l’historique des versions.',
    variants:
      'Version compacte : glossaire disciplinaire commun avant une phase d’épreuves ; variante IA comme objet d’étude (K 04) : vérifier un brouillon brut d’IA à la recherche d’erreurs et le réécrire en un article de wiki étayé.',
    steps: [
      'Élaborer la carte thématique et la structure des articles en plénum, répartir les responsabilités et convenir des règles de style.',
      'Rechercher des sources et créer son propre premier brouillon avec titres, définitions et exemples.',
      'Poser des renvois croisés vers les articles wiki apparentés du groupe-classe et clarifier les interfaces manquantes.',
      'Tour de relecture entre pairs : vérifier l’article d’autrui quant à la justesse, la compréhensibilité et les preuves et l’améliorer dans l’historique des versions.',
      'Présenter brièvement en plénum son propre article et la décision de mise en réseau la plus importante.',
    ],
    example:
      'Biologie, niveau 8 (« la cellule et le métabolisme ») : chaque personne rédige un article sur un organite ou un processus, relie les flux de substances aux articles voisins et présente en deux minutes une chaîne de mise en réseau.',
    subjectHints: {
      nw: 'Sciences naturelles : réseau de notions sur les systèmes du corps, les classes de substances ou les formes d’énergie.',
      gesch: 'Histoire : wiki d’époques avec articles sur des événements, des personnages et des sources.',
      inf: 'Informatique : ouvrage de référence sur les protocoles de réseau, les structures de données ou les concepts de sécurité.',
      spr: 'Langues : wiki d’époques, de personnages ou de civilisation dans la langue cible.',
    },
    tools: [
      'module wiki de la plateforme d’apprentissage scolaire (avec historique des versions)',
      'documents texte collaboratifs',
    ],
    productCriteria: [
      'Justesse disciplinaire et style de lexique adapté au destinataire',
      'Structuration réfléchie et mise en réseau croisée interne sensée',
      'Références de sources et d’images soignées',
      'Relecture entre pairs constructive et prouvée dans l’historique des versions',
    ],
    fbgCustomCriteria: [
      { id: 'pic_wiki_fachrichtigkeit', label: 'justesse disciplinaire, compréhensibilité et style lexical des propres articles' },
      { id: 'pic_wiki_vernetzung', label: 'mise en lien interne sensée, structuration et références de sources correctes' },
      { id: 'pic_wiki_kollaboration', label: 'contribution personnelle intelligible et révision constructive d’articles d’autrui dans l’historique des versions' },
    ],
  },
  foto: {
    title: 'Histoire en photos (Fotostory)',
    shortDescription:
      'Un déroulement disciplinaire, un conflit ou une matière narrative est raconté et expliqué visuellement dans une séquence planifiée de photos mises en scène soi-même, avec bulles ou légendes.',
    mediaCompetence: 'Produire et présenter',
    taskDu:
      'Racontez {T} comme histoire en photos en 6 à 10 photos prises par vous-mêmes. Planifiez au préalable un court storyboard, ajoutez des bulles ou des légendes pertinentes et expliquez lors de la présentation deux décisions conscientes de perspective et de cadrage.',
    taskSie:
      'Réalisez {T} comme histoire en photos en 6 à 10 photos prises par vous-mêmes. Planifiez au préalable un storyboard, ajoutez des textes d’image ou des dialogues précis et expliquez dans le cadre de la présentation vos décisions de langage visuel.',
    variants:
      'Respectueux des données avec objets, figures en papier, modèles Lego/pâte à modeler ou détails (mains/accessoires) au lieu de visages reconnaissables ; de manière analogique en série d’affiches ou numériquement en livre électronique/diapositives.',
    steps: [
      'Clarifier le cœur disciplinaire ou l’arc narratif et le condenser en 6 à 10 moments clés.',
      'Esquisser le storyboard : taille de plan, perspective de la caméra, accessoires et texte court par image.',
      'Prendre les photos dans le bâtiment scolaire en respectant les droits d’image ainsi que lumière et netteté.',
      'Monter la séquence d’images, insérer linguistiquement des bulles ou des textes factuels précis et vérifier lors d’un contrôle entre pairs.',
      'Présenter l’histoire en photos et justifier la liaison entre contenu disciplinaire et conception d’images.',
    ],
    example:
      'Religion / Valeurs et normes, niveau 6 (« le courage civil à l’école ») : des groupes mettent en scène une situation de conflit avec deux dénouements en 8 images fixes (sans visages de personnes non concernées) et justifient leur choix de perspective.',
    subjectHints: {
      spr: 'Allemand / Langues vivantes : adapter une scène clé d’une nouvelle ou mettre en scène photographiquement un dialogue de la vie quotidienne dans la langue cible.',
      gesch: 'Histoire : rejouer une situation de la vie quotidienne historique avec accessoires/symboles et expliquer la référence aux sources.',
      we: 'Religion / Valeurs et normes : visualiser un dilemme moral avec des alternatives d’action.',
      ku: 'Arts plastiques : utiliser de manière ciblée les tailles de plan, la perspective et la conduite de la lumière pour orienter le sens.',
      nw: 'Biologie / Chimie : stations d’un cycle ou d’un phénomène du quotidien en série de photos commentée.',
    },
    tools: [
      'appareil photo de smartphone ou de tablette',
      'modèle de storyboard (papier ou numérique)',
      'application de présentation, de mise en page ou de bande dessinée',
    ],
    sisterAppNote: 'Soutient la planification des plans et des séquences d’images avant la prise de vue.',
    didacticWarning:
      'Respecter les droits de la personnalité : ne photographier aucune personne non impliquée ; travailler à la demande avec des figures, des modèles ou des prises de vue détaillées sans visages.',
    productCriteria: [
      'Cohérence disciplinaire et fil rouge de la séquence d’images',
      'Emploi conscient des tailles de plan et des perspectives de caméra',
      'Interaction percutante de l’image et du texte / des bulles',
      'Justification intelligible des décisions de conception',
    ],
  },
  post: {
    title: 'Publication pour les réseaux sociaux (Social Media Post)',
    shortDescription:
      'Un fait disciplinaire complexe est condensé de manière adaptée au public cible dans une simulation hors ligne protégée sous forme de publication d’information en plusieurs parties (carrousel) et réfléchi de manière critique par rapport aux médias.',
    mediaCompetence: 'Produire et présenter',
    taskDu:
      'Conçois dans un modèle hors ligne une publication d’information ou un carrousel de diapositives (3 à 5 vignettes) sur {T}, qui informe des pairs de manière correcte sur le plan disciplinaire. Ajoute un texte d’accompagnement et des indications de sources et justifie dans un court commentaire ce que tu as simplifié – et où la simplification devient problématique sur les plateformes.',
    taskSie:
      'Concevez dans un environnement de simulation hors ligne un carrousel d’information (3 à 5 diapositives) sur {T}, qui prépare des contenus disciplinaires complexes de manière adaptée au public cible. Ajoutez un texte d’accompagnement et des références de sources et réfléchissez par écrit ou dans un bref entretien aux chances et aux limites de la condensation médiatique.',
    variants:
      'Variante vérification des faits (K 04) : réfuter disciplinairement une publication d’affirmations erronée (ou générée par IA) et la préparer comme carrousel de rectification ; possible aussi de manière analogique sur des vignettes en papier carrées.',
    steps: [
      'Déterminer le cœur disciplinaire : quelles trois à quatre affirmations centrales doivent rester précises malgré la brièveté ?',
      'Planifier la dramaturgie des vignettes (accroche/question directrice → explication/graphique → exemple/mise en contexte → sources).',
      'Créer localement la simulation de publication (dessin/graphique personnel, photos libres de droits ou personnelles, texte d’accompagnement concis).',
      'Réaliser un parcours de galerie ou une brève présentation dans le groupe-classe.',
      'Réflexion critique sur les médias : quels détails ont été sacrifiés à la réduction et comment fonctionnent les mécanismes d’attention ?',
    ],
    example:
      'Politique / Histoire, niveau 9 : carrousel d’information en cinq parties sur une source historique ou une statistique sur le changement climatique – avec diapositive de sources et réflexion sur les raccourcis populistes.',
    subjectHints: {
      de: 'Allemand : condensation de textes factuels, conseil de lecture ou analyse de stratégies de cadrage linguistique.',
      gesch: 'Histoire : mise en contexte de sources ou vérification des faits sur un mythe historique.',
      pol: 'Politique / Économie : visualiser intelligiblement une procédure de décision politique ou une information aux consommateurs.',
      nw: 'Biologie / Chimie / Physique : vérifier scientifiquement un mythe du quotidien (carrousel à la manière des Mythbusters).',
      ku: 'Arts plastiques : employer consciemment la typographie, la hiérarchie image-texte et l’effet des couleurs.',
    },
    tools: [
      'environnement de simulation de réseaux sociaux locale (sans compte)',
      'programme de présentation ou de graphisme',
      'vignettes en carton carrées (analogique)',
    ],
    sisterAppNote: 'Crée des publications fictives pour les réseaux sociaux localement dans le navigateur, sans véritables comptes de plateforme.',
    didacticWarning:
      'Ne jamais exiger de véritables réseaux sociaux ni de comptes privés des élèves – utiliser exclusivement des maquettes locales ou des formats papier.',
    productCriteria: [
      'Justesse disciplinaire malgré la condensation percutante',
      'Montage dramaturgique sensé des vignettes (interaction image-texte)',
      'Indications de sources intelligibles',
      'Réflexion critique des simplifications choisies et de leur effet sur le public cible',
    ],
  },
  prof: {
    title: 'Profil fictif de réseaux sociaux (Social Media Profil)',
    shortDescription:
      'Les élèves conçoivent un profil fictif pour un personnage littéraire, un acteur historique ou une entité disciplinaire (par exemple élément chimique, organe) avec biographie, historique de publications et interactions.',
    mediaCompetence: 'Produire et présenter',
    taskDu:
      'Crée dans un modèle hors ligne un profil fictif sur {T} : courte biographie expressive, au moins quatre publications ordonnées dans le temps sur des moments tournants ainsi que trois commentaires disciplinairement cohérents d’autres personnages ou acteurs impliqués. Prouve chaque élément dans la feuille d’accompagnement à partir de sources textuelles ou disciplinaires.',
    taskSie:
      'Créez dans un modèle de simulation hors ligne un profil fictif sur {T} : courte biographie, au moins quatre publications chronologiquement justifiées sur des stations clés ainsi que trois interactions disciplinairement cohérentes d’acteurs pertinents. Étayez toutes les indications dans un commentaire de sources.',
    variants:
      'Tâche de classe en réseau : différents groupes conçoivent des profils d’acteurs différents (par exemple personnages d’un drame ou parties en conflit) et rédigent sur papier/modèle des commentaires mutuels justifiés.',
    steps: [
      'Choisir le personnage, l’acteur historique ou l’objet disciplinaire et rassembler les caractéristiques centrales avec des références.',
      'Structurer la fiche signalétique/biographie ainsi que les stations ou propriétés centrales dans le temps ou de manière logique.',
      'Élaborer les publications, les motifs d’images et les commentaires mutuels d’autres acteurs dans le modèle local.',
      'Compléter la feuille de preuves : quel détail s’appuie sur quel passage du texte, quelle source ou quelle information disciplinaire ?',
      'Présenter le profil et réfléchir dans un bref entretien aux limites de cette forme moderne de représentation (contrôle des anachronismes).',
    ],
    example:
      'Chimie, niveau 8 (« profil des éléments ») : fiche signalétique d’un élément chimique avec « relations » (partenaires de réaction), apparitions dans la vie quotidienne et avertissements de sécurité – ou allemand, niveau 9 : profil de personnage de « La visite de la vieille dame » avec références textuelles.',
    subjectHints: {
      de: 'Allemand : rendre visibles la caractérisation d’un personnage et son réseau de relations dans une œuvre intégrale.',
      fs: 'Langues vivantes : concevoir un profil de personnage ou de région dans la langue cible.',
      gesch: 'Histoire : représenter des groupes d’acteurs historiques avec une réflexion explicite sur les anachronismes.',
      nw: 'Biologie / Chimie : portraiturer des organes, des espèces animales ou des éléments chimiques avec propriétés et interactions.',
    },
    tools: [
      'simulateur local de réseaux sociaux',
      'logiciel de présentation ou modèle d’affiche (analogique)',
    ],
    sisterAppNote: 'Propose des vues locales de profils et de publications sans publication en ligne.',
    didacticWarning:
      'Ne créer aucun compte réel. En cours d’histoire, réfléchir explicitement à la différence entre source historique et format de communication actuel.',
    productCriteria: [
      'Justesse disciplinaire et preuves textuelles/de sources de tous les éléments du profil',
      'Développement cohérent au fil de la chronologie des publications',
      'Représentation pertinente des relations dans les commentaires des acteurs',
      'Mise en perspective réfléchie des chances et des limites de la métaphore du profil',
    ],
    fbgCustomCriteria: [
      { id: 'pic_prof_quellenbelege', label: 'cohérence disciplinaire et preuves textuelles/de sources attestées pour tous les éléments du profil' },
    ],
  },
  comic: {
    title: 'Bande dessinée',
    shortDescription:
      'Les élèves organisent des images, cases, bulles et légendes en une séquence claire pour transmettre des contenus disciplinaires de manière narrative et visuellement condensée.',
    mediaCompetence: 'Produire et présenter',
    taskDu:
      'Crée une bande dessinée explicative sur {T} en 8 à 10 cases. Réalise d’abord un storyboard, associe image et texte (bulles, légendes) de manière ciblée pour ton public et justifie tes choix de conception.',
    taskSie:
      'Concevez une bande dessinée disciplinaire sur {T} en 8 à 10 cases. Planifiez les scènes, cadrages et dialogues au préalable dans un storyboard, veillez à une interaction cohérente entre image et texte et justifiez vos choix de conception.',
    variants:
      'Sur papier ou carton à dessin (analogique) ou en version numérique dans un éditeur de BD ; comme BD explicative pour des niveaux plus jeunes ou comme récit controversé à plusieurs perspectives.',
    steps: [
      'Clarifier les contenus, les condenser en messages clés et définir la ligne narrative ou argumentative.',
      'Concevoir un storyboard avec les scènes, cadrages, bulles et sens de lecture.',
      'Réaliser les personnages, décors et cases sur papier ou sur support numérique.',
      'Vérifier l’interaction image-texte, les contrastes, la lisibilité et la justesse disciplinaire par un contrôle entre pairs.',
      'Présenter la bande dessinée et justifier les principaux choix de conception ainsi que la démarche de travail.',
    ],
    example:
      'Biologie, niveau 8 (« Le trajet d’un morceau de pomme dans la digestion ») : les élèves créent une BD explicative de 8 à 10 cases pour un niveau inférieur avec storyboard, notions scientifiques et justification des transitions entre cases.',
    subjectHints: {
      de: 'Allemand : expérimenter la condensation narrative ou argumentative et l’interaction entre image et dialogue.',
      fs: 'Langues vivantes : raconter visuellement des dialogues du quotidien ou littéraires dans la langue cible.',
      gesch: 'Histoire : condenser des contextes historiques ou la multiperspectivité en séquences de cases.',
      bio: 'Biologie : représenter des processus (par exemple digestion, métabolisme) sous forme de BD explicative adaptée au public.',
      ku: 'Arts plastiques : concevoir de manière ciblée la mise en page des cases, les échelles de plans, les contrastes et le sens de lecture.',
    },
    tools: [
      'papier et crayons (analogique)',
      'modèle de storyboard',
      'logiciel de dessin numérique ou outil de BD / présentation',
    ],
    sisterAppNote: 'Aide à concevoir les cases, cadrages et dialogues avant la réalisation.',
    didacticWarning:
      'Veiller à un sens de lecture clair, à des contrastes suffisants et à la lisibilité ; en travail de groupe, rendre visibles les contributions individuelles grâce au storyboard et aux esquisses.',
    productCriteria: [
      'Justesse disciplinaire, exhaustivité et compréhensibilité pour le public cible',
      'Lisibilité et sens de lecture clair',
      'Interaction pertinente entre image et texte',
      'Justification des choix de conception et démarche de travail traçable (storyboard, esquisses)',
    ],
    fbgCustomCriteria: [
      { id: 'pic_comic_fachlichkeit', label: 'justesse disciplinaire, exhaustivité et compréhensibilité pour le public cible' },
      { id: 'pic_comic_leserichtung', label: 'lisibilité, sens de lecture clair et interaction pertinente entre image et texte' },
      { id: 'pic_comic_prozess', label: 'justification des choix de conception et documentation traçable du processus (storyboard, esquisses)' },
    ],
  },
  pod: {
    title: 'Podcast',
    shortDescription:
      'Une série audio structurée (entretien disciplinaire, interview d’expert ou reportage) dans laquelle les élèves rendent audible un thème sous plusieurs perspectives en parlant librement.',
    mediaCompetence: 'Produire et présenter',
    taskDu:
      'Produisez un épisode de podcast (4 à 7 minutes) sur {T} – par exemple comme entretien disciplinaire controversé ou interview d’expert. Travaillez avec un plan éditorial en mots-clés au lieu d’un texte complet lu, veillez à des parts de parole équilibrées et remettez votre plan éditorial avec la liste des sources.',
    taskSie:
      'Produisez un épisode de podcast (5 à 8 minutes) sur {T} – par exemple comme entretien disciplinaire analytique ou interview d’expert. Parlez librement à l’aide d’un plan éditorial en mots-clés, veillez à des parts de parole équilibrées et remettez le plan éditorial ainsi que la liste des sources.',
    variants:
      'École primaire : courte énigme audio ou contribution sonore factuelle (2 min) ; langues vivantes : épisode de podcast dans la langue cible ; travail individuel : chronique audio ; enregistrement en une seule prise possible sans logiciel de montage.',
    steps: [
      'Clarifier la question directrice, le format de l’épisode (interview, controverse, reportage explicatif) et les rôles dans l’équipe éditoriale.',
      'Effectuer la recherche disciplinaire et créer un plan de déroulement en mots-clés (intro/accroche auditive, parties principales, conclusion) – pas de script lu mot à mot.',
      'Tester lors d’une courte prise d’essai (30 s) la réverbération de la pièce, la distance au micro et la parole libre.',
      'Enregistrer la prise principale et couper avec précaution si nécessaire (n’utiliser les jingles libres de droits qu’avec parcimonie).',
      'Remettre le fichier audio avec plan éditorial et sources et le présenter par extraits en cours.',
    ],
    example:
      'Géographie, niveau 8 (« les mers d’Europe sous pression ») : des équipes de trois conçoivent un épisode de radio scolaire sur les aquacultures en Norvège du point de vue de la pêche, de la biologie marine et des consommatrices – parlé librement à l’aide d’un plan d’une page.',
    subjectHints: {
      all: 'Utilisable de manière transdisciplinaire – de la présentation de livre à l’évaluation des conséquences techniques.',
      fs: 'Langues vivantes : occasion de parole authentique (par exemple podcast d’adolescents sur l’échange, la culture ou une lecture).',
      ma: 'Mathématiques : « les maths au quotidien » – comment les statistiques trompent ou comment les algorithmes prennent des décisions.',
      gw: 'Histoire / Politique : confronter de manière audible des perspectives controversées sur une question en litige.',
    },
    tools: [
      'magnétophone / enregistrement audio sur tablette ou smartphone',
      'programme de montage audio simple (en option pour une seule prise)',
      'plan éditorial en mots-clés',
    ],
    sisterAppNote: 'Aide à structurer les phases d’entretien, les rôles et les cartes de mots-clés.',
    productCriteria: [
      'Profondeur disciplinaire, nuance et base de sources correcte',
      'Arc de tension clair de l’entrée à la conclusion',
      'Parole libre naturelle (aucune lecture) et parts de parole équilibrées',
      'Enregistrement sonore bien compréhensible et montage cohérent',
    ],
  },
  hoer: {
    title: 'Pièce radiophonique et livre audio (Hörspiel und Hörbuch)',
    shortDescription:
      'Des textes littéraires, des scènes historiques ou des thèmes factuels sont mis en scène acoustiquement et interprétés par la formulation parlée, la distribution des rôles et des bruitages produits par les élèves.',
    mediaCompetence: 'Produire et présenter',
    taskDu:
      'Réalisez une courte pièce radiophonique (3 à 6 minutes) sur {T}. Rédigez un manuscrit radiophonique avec indications de mise en scène et de bruitage, produisez vous-mêmes des sons appropriés et expliquez dans un commentaire d’accompagnement quelle interprétation votre mise en scène acoustique met en évidence.',
    taskSie:
      'Mettez en scène une pièce radiophonique (4 à 7 minutes) sur {T}. Élaborez un script radiophonique avec mise en scène de la parole et des sons, employez de manière ciblée bruitages et intonation et justifiez vos décisions d’interprétation dans le commentaire de mise en scène.',
    variants:
      'École primaire et école spéciale (Förderschule) : lecture expressive en livre audio d’un passage de texte avec boîte à bruitages en direct dans la salle de classe ; secondaire I/II (Sek I/II) : élaborer les lacunes d’une lecture comme scène radiophonique.',
    steps: [
      'Analyser le texte de base : quelle ambiance, quel conflit et quel dessin des personnages doivent devenir audibles ?',
      'Écrire le script radiophonique avec dialogues, indications de tempo et d’accentuation de la parole et pistes de bruitage.',
      'Produire soi-même des bruits du quotidien (bruitages Foley) et répéter les rôles sur le plan de la diction.',
      'Enregistrer les scènes et les assembler en cas de travail multipiste (respecter strictement le droit d’auteur pour la musique).',
      'Présentation auditive dans le cours avec brève explication des décisions de mise en scène et d’interprétation.',
    ],
    example:
      'Allemand, niveau 6 (ballades / textes narratifs) : des petits groupes mettent en musique une ballade avec des bruits du quotidien produits par eux-mêmes et une intonation contrastante et justifient comment le tempo et les pauses marquent le moment tournant.',
    subjectHints: {
      de: 'Allemand : rendre audible une interprétation littéraire par l’intonation, les pauses et la trame sonore.',
      fs: 'Langues vivantes : radio play pour entraîner la prononciation, l’intonation et l’expression dans la langue cible.',
      mu: 'Musique : relier histoires sonores, composition de bruitages (Foley) et leitmotive musicaux.',
      we: 'Religion / Valeurs et normes : mettre en musique des paraboles ou des histoires de dilemmes sous plusieurs perspectives.',
    },
    tools: [
      'enregistrement audio sur tablette/smartphone',
      'objets du quotidien / instruments pour les sons en direct',
      'en option : application de montage audio',
    ],
    productCriteria: [
      'Interprétation cohérente ou cohérence disciplinaire de la scène',
      'Conception vocale et parlée expressive et adaptée aux rôles',
      'Emploi ciblé et conforme au droit d’auteur de bruitages produits par les élèves',
      'Script radiophonique réfléchi et décisions de mise en scène justifiées',
    ],
  },
  mus: {
    title: 'Projet créatif musical',
    shortDescription:
      'Les élèves mettent en musique, composent ou rappent des contenus disciplinaires ou littéraires – avec des instruments, des outils de boucles ou un soutien documenté de manière réfléchie.',
    mediaCompetence: 'Produire et présenter',
    taskDu:
      'Développez une chanson, un rap ou une composition sonore sur {T}. Veillez à ce que l’ambiance musicale, le rythme et le texte portent justement le contenu disciplinaire, présentez ou jouez votre morceau et expliquez vos décisions de composition.',
    taskSie:
      'Développez une composition musicale, une mise en musique ou une interprétation de chanson sur {T}. Reliez de manière cohérente le message disciplinaire ou textuelle et les paramètres musicaux, présentez le résultat et justifiez vos décisions de conception.',
    variants:
      'Purement acoustique avec instruments de classe/percussion corporelle, numérique avec séquenceurs de boucles ou en cours de musique comme analyse critique et retravail personnel d’un playback d’accompagnement généré par IA.',
    steps: [
      'Définir le cœur du contenu (par exemple ambiance d’un poème, motif historique ou termes du domaine) et les moyens d’expression musicaux.',
      'Concevoir le texte ou la structure du déroulement ainsi que le rythme, l’harmonie ou les couleurs sonores.',
      'Élaborer l’arrangement avec des instruments, la voix ou un logiciel de boucles et l’affiner après un feedback intermédiaire.',
      'Interpréter en direct ou enregistrer proprement.',
      'Réfléchir dans un bref entretien aux décisions de conception (tempo, instrumentation, lien texte-musique, le cas échéant usage de l’outil).',
    ],
    example:
      'Musique / Allemand, niveau 8 : mise en musique d’un poème urbain comme morceau de spoken word avec des boucles rythmiques enregistrées par les élèves – au colloque, le groupe justifie les changements de tonalité, de tempo et de structure.',
    subjectHints: {
      mu: 'Musique : écriture de chansons, musique de film pour une scène de cinéma muet ou copie de style avec analyse de paramètres.',
      de: 'Allemand : mise en musique de poésie ou adaptation en rap pour rendre visibles le mètre et l’ambiance.',
      fs: 'Langues vivantes : rédiger un texte de chanson dans la langue cible et le réciter rythmiquement.',
    },
    tools: [
      'instruments de classe / voix / percussion corporelle',
      'programmes audio et de boucles sur tablettes',
      'feuille de notation ou de texte',
    ],
    productCriteria: [
      'Liaison cohérente entre le message disciplinaire/textuelle et la musique',
      'Force d’expression musicale, assurance du rythme et de la conception',
      'Interprétation soignée ou qualité d’enregistrement',
      'Réflexion intelligible des décisions de composition',
    ],
  },
  film: {
    title: 'Court-métrage',
    shortDescription:
      'Un thème, une expérience ou un texte est mis en œuvre avec des moyens cinématographiques conscients (storyboard, tailles de plan, montage, son) sous forme de court-métrage, de documentaire ou de film en animation image par image.',
    mediaCompetence: 'Produire et présenter',
    taskDu:
      'Tournez un court-métrage ou un film en animation image par image (2 à 4 minutes) sur {T}. Planifiez au préalable avec un storyboard, utilisez consciemment au moins quatre tailles de plan différentes et remettez votre storyboard avec la répartition des tâches pour la projection du film.',
    taskSie:
      'Réalisez un court-métrage ou un documentaire (2 à 4 minutes) sur {T}. Planifiez avec un storyboard contraignant, employez les moyens de conception cinématographique de manière ciblée pour orienter le sens et expliquez vos décisions de montage lors de la présentation.',
    variants:
      'Trucage par déplacement ou animation image par image (idéal pour les sciences naturelles et la protection des données sans visages) ; film en une seule prise dans une séance double comme variante économe en temps.',
    steps: [
      'Définir le message central, la forme du film (scénique, documentaire, trucage par déplacement/animation image par image) et les rôles dans l’équipe de film.',
      'Élaborer le scénario et le storyboard avec tailles de plan, mouvement de caméra et piste sonore (contrôle intermédiaire par l’enseignant).',
      'Tourner en respectant le calme, la lumière, la compréhensibilité du son et les droits de la personnalité.',
      'Montage et sonorisation ultérieure (uniquement musique/bruitages libres de droits ou personnels).',
      'Présenter le film et expliquer l’intention d’effet à partir de plans sélectionnés.',
    ],
    example:
      'Arts plastiques / Allemand, niveau 10 : court-métrage de deux minutes et demie sur une parabole avec au moins cinq changements de plan conscients – le storyboard est brièvement validé avant le début du tournage.',
    subjectHints: {
      ku: 'Arts plastiques : expérimenter de manière ciblée le langage du film (perspective, lumière, montage, cadrage).',
      de: 'Allemand : adapter une nouvelle au cinéma ou traduire un conflit intérieur en images.',
      fs: 'Langues vivantes : scène de la vie quotidienne, journal télévisé ou court reportage dans la langue cible.',
      nw: 'Sciences naturelles : film en animation image par image sur la mitose, l’action des enzymes ou la dérive des continents.',
      gesch: 'Histoire : mini-documentaire critique sur un lieu de mémoire local.',
    },
    tools: [
      'caméra de tablette ou de smartphone (avec un trépied simple au besoin)',
      'modèle de storyboard',
      'application de montage vidéo ou d’animation image par image',
    ],
    sisterAppNote: 'Facilite la création des plans, des textes et des indications de mise en scène avant le tournage.',
    didacticWarning:
      'Respecter les droits de la personnalité et le droit d’auteur : filmer uniquement avec consentement, ne capturer aucune personne non impliquée en arrière-plan et utiliser uniquement de la musique libre de droits ou personnelle.',
    productCriteria: [
      'Interaction cohérente entre contenu disciplinaire et conception cinématographique',
      'Emploi conscient des tailles de plan, des perspectives et du montage',
      'Son compréhensible et exécution technique soignée',
      'Storyboard intelligible et répartition équitable des tâches dans l’équipe',
    ],
  },
  kam: {
    title: 'Analyse d’un processus avec l’application caméra',
    shortDescription:
      'Des mouvements ou processus réels sont filmés par les élèves au ralenti, en accéléré ou en rafale, décomposés en phases et exploités avec des termes du domaine.',
    mediaCompetence: 'Analyser et réfléchir',
    taskDu:
      'Filmez de manière stable un processus réel sur {T} au ralenti, en accéléré ou en rafale. Décomposez l’enregistrement en ses phases décisives, marquez les caractéristiques d’observation sur l’image fixe et expliquez le déroulement avec une précision disciplinaire.',
    taskSie:
      'Enregistrez un processus sur {T} au ralenti, en accéléré ou en rafale. Extrayez les phases de processus pertinentes à partir d’images fixes marquées et exploitez observations, causes et pistes d’optimisation avec le langage disciplinaire.',
    variants:
      'Restitution sous forme de tableau d’images fixes légendées avec flèches de forces/mouvement ou screencast d’analyse enregistré de deux minutes ; supprimer les enregistrements de manière conforme à la protection des données après l’exploitation.',
    steps: [
      'Définir la question d’investigation et les critères d’observation du processus.',
      'Choisir le mode de caméra (ralenti, accéléré, rafale), un point de vue fixe et une échelle dans l’image.',
      'Réaliser le processus et l’enregistrer depuis une perspective latérale stable.',
      'Sélectionner les images clés, marquer phases/angles/transformations et les exploiter disciplinairement.',
      'Présenter brièvement les résultats et réfléchir aux limites de mesure et d’observation.',
    ],
    example:
      'Sport, niveau 8 (saut en longueur ou tir au panier) ou physique, niveau 8 (choc élastique / mouvement de pendule) : les binômes analysent trois phases sur leur propre vidéo au ralenti et en tirent des conseils de correction ou des lois justifiés.',
    subjectHints: {
      sp: 'Sport : analyse du mouvement (phase de préparation, principale et finale) avec coaching technique concret.',
      ph: 'Physique : mesurer image par image un mouvement accéléré, une parabole de lancer ou une oscillation.',
      ch: 'Chimie : documenter en accéléré le déroulement d’une réaction, la cristallisation ou la diffusion.',
      bio: 'Biologie : étudier la germination en accéléré ou des mouvements animaux/humains.',
      ma: 'Mathématiques : modéliser des relations fonctionnelles (par exemple courbes de remplissage ou paraboles de lancer) à partir de données vidéo.',
    },
    tools: [
      'caméra de tablette ou de smartphone (ralenti / accéléré / rafale)',
      'outil de marquage d’images ou de présentation',
    ],
    didacticWarning:
      'En cours de sport, filmer uniquement en binômes coordonnés ; les enregistrements de camarades restent localement sur les appareils de l’établissement et sont supprimés après la fin.',
    productCriteria: [
      'Perspective de caméra stable et mode choisis pertinents pour la question posée',
      'Sélection et marquage pertinents des phases de processus déterminantes',
      'Interprétation disciplinaire précise avec emploi correct des termes du domaine',
      'Conclusions intelligibles ou analyse des erreurs/de l’optimisation',
    ],
  },
  erkl: {
    title: 'Créer, améliorer et remixer des vidéos explicatives',
    shortDescription:
      'Les élèves produisent leur propre vidéo explicative compacte (par exemple trucage par déplacement/screencast) ou soumettent une vidéo existante à un contrôle disciplinaire et l’enrichissent de manière interactive.',
    mediaCompetence: 'Produire et présenter',
    taskDu:
      'Créez votre propre courte vidéo explicative (2 à 3 minutes) sur {T} avec des croquis et votre propre voix – ou examinez de manière critique une vidéo existante quant à ses imprécisions disciplinaires et transformez-la en vidéo d’apprentissage interactive avec des questions de compréhension, des indications de correction et des pauses de réflexion.',
    taskSie:
      'Concevez une vidéo explicative compacte sur {T} – ou analysez sous l’angle didactique une vidéo explicative existante quant à ses simplifications et enrichissez-la de pauses de réflexion ciblées, de corrections et de tâches de vérification. Justifiez vos décisions didactiques.',
    variants:
      'Trucage par déplacement papier proche de l’analogique sous le trépied de tablette (une seule prise avec sa propre voix, E 04) ; remix H5P d’une vidéo existante avec protocole d’erreurs ; objet d’étude IA (K 04) : corriger disciplinairement un script explicatif généré par IA.',
    steps: [
      'Déterminer le public cible (par exemple la classe parallèle) et l’obstacle de compréhension le plus fréquent du thème.',
      'Concevoir le scénario/storyboard – ou vérifier lors du remix la vidéo de départ avec une liste de contrôle disciplinaire.',
      'Concevoir les visualisations (cartes à disposer, image au tableau, diapositives) de manière claire et épurée.',
      'Enregistrer librement la piste explicative ou intégrer des points d’arrêt interactifs, des indications d’explication et des questions de contrôle.',
      'Tester la vidéo lors d’un essai entre pairs et expliquer brièvement à l’oral les décisions didactiques.',
    ],
    example:
      'Mathématiques, niveau 7 (« étendre et simplifier des fractions ») : les binômes vérifient une courte vidéo explicative en ligne, nomment une règle mnémotechnique trompeuse et produisent un trucage papier amélioré de deux minutes avec une tâche de pause de réflexion.',
    subjectHints: {
      ma: 'Mathématiques : expliquer une méthode de résolution avec du matériel d’illustration au lieu d’une simple recette.',
      nw: 'Sciences naturelles : expliquer un modèle et nommer ses limites.',
      inf: 'Informatique : visualiser pas à pas un algorithme (par exemple un tri) sur un exemple.',
      spr: 'Langues : présenter de manière illustrative un phénomène grammatical ou une caractéristique de genre de texte pour les plus jeunes.',
    },
    tools: [
      'cartes à disposer en papier + caméra de tablette ou enregistrement screencast',
      'outils de vidéo d’apprentissage interactive (par exemple H5P sur la plateforme scolaire)',
    ],
    productCriteria: [
      'Précision disciplinaire et explication intelligible des obstacles typiques',
      'Fil rouge clair et visualisation épurée favorable à l’apprentissage',
      'Piste parlée compréhensible ou pauses de réflexion interactives réfléchies',
      'Réflexion justifiée de la sélection didactique ou des corrections',
    ],
    fbgCustomCriteria: [
      { id: 'pic_erkl_fachkorrektheit', label: 'justesse disciplinaire, compréhensibilité et améliorations didactiques justifiées' },
    ],
  },
  stop: {
    title: 'Film en stop-motion',
    shortDescription:
      'Des images fixes sont prises étape par étape avec des figurines, objets ou pâte à modeler et montées en un court film qui rend visibles des processus disciplinaires ou des récits.',
    mediaCompetence: 'Produire et présenter',
    taskDu:
      'Réalise un film en stop-motion (environ 60 secondes) sur {T}. Élabore d’abord un storyboard, prends les images fixes avec une caméra stable, ajoute si besoin du son ou des sous-titres et documente ta démarche.',
    taskSie:
      'Concevez et réalisez un film en stop-motion (environ 60 secondes) sur {T}. Établissez d’abord un storyboard, utilisez la prise d’images fixes, le mouvement et le son de manière ciblée pour l’explication disciplinaire et documentez votre démarche.',
    variants:
      'Avec de la pâte à modeler, du papier, des figurines ou des objets du quotidien (respectueux de la vie privée, sans visages) ; individuellement en court format explicatif ou en équipe avec contributions individuelles documentées.',
    steps: [
      'Clarifier la question disciplinaire, rechercher les contenus et les condenser en une séquence narrative ou explicative claire.',
      'Élaborer un concept, un scénario ou un storyboard précisant scènes, matériaux et piste texte/son.',
      'Installer figurines et décors, fixer la caméra et prendre les images fixes sous un éclairage constant.',
      'Assembler les images fixes en film et compléter éventuellement par une voix off, de la musique ou des sous-titres.',
      'Vérifier la justesse disciplinaire et la clarté du film, le présenter et l’analyser à l’aide du storyboard et des rushes.',
    ],
    example:
      'Biologie, niveau 6 (« Le cycle de l’eau ») : en petits groupes, les élèves disposent évaporation, formation des nuages et précipitations avec pâte à modeler, papier et flèches, tournent environ 60 secondes de stop-motion sur tablette et ajoutent une voix off.',
    subjectHints: {
      nw: 'Sciences naturelles : rendre visibles étape par étape des processus invisibles ou lents (cycle de l’eau, mitose, états de la matière).',
      gesch: 'Histoire : animer sous forme de maquette des évolutions historiques, migrations ou changements de pouvoir.',
      de: 'Allemand / Langues vivantes : mettre en scène des passages narratifs ou des poèmes avec figurines et voix off.',
      ku: 'Arts plastiques : expérimenter de manière ciblée le mouvement, la perspective, la séquence d’images et l’esthétique des matériaux.',
    },
    tools: [
      'smartphone, tablette ou caméra sur support fixe',
      'application de stop-motion / d’animation',
      'figurines, papier, pâte à modeler ou matériel de décor',
    ],
    sisterAppNote: 'Aide à planifier les scènes, séquences d’images et textes de voix off avant le tournage.',
    didacticWarning:
      'Assurer un support de caméra fixe et un éclairage constant ; vérifier la protection des données, l’accessibilité et les formats d’export des outils et prévoir des alternatives pour les élèves sans appareil personnel.',
    productCriteria: [
      'Justesse disciplinaire, exhaustivité et compréhensibilité de l’explication',
      'Association pertinente de l’image et du son',
      'Utilisation ciblée du mouvement, de la perspective et de la séquence d’images',
      'Réalisation technique adaptée et documentation du processus (storyboard, rushes)',
    ],
    fbgCustomCriteria: [
      { id: 'pic_stop_fachlichkeit', label: 'justesse disciplinaire, exhaustivité et compréhensibilité de l’explication' },
      { id: 'pic_stop_gestaltung', label: 'association pertinente de l’image et du son et utilisation ciblée du mouvement, de la perspective et de la séquence' },
      { id: 'pic_stop_technik', label: 'réalisation technique adaptée et documentation traçable du processus (storyboard, rushes)' },
    ],
  },
  fors: {
    title: 'Projet de recherche',
    shortDescription:
      'Les élèves poursuivent leur propre question investiguable par une expérience, une observation ou une enquête, exploitent leurs propres données et les présentent lors du colloque d’affiches scientifiques.',
    mediaCompetence: 'Résoudre des problèmes et agir',
    taskDu:
      'Développez une question de recherche vérifiable sur {T}, planifiez une investigation propre (série de mesures, expérience, cartographie ou enquête), consignez les données brutes et les étapes intermédiaires dans un journal de recherche et présentez vos résultats avec la critique de la méthode sur une affiche de recherche.',
    taskSie:
      'Développez une question de recherche précise avec hypothèse sur {T}, réalisez votre propre investigation empirique ou expérimentale, documentez les données brutes et la méthodologie dans un journal de recherche et défendez vos résultats lors du colloque d’affiches.',
    variants:
      'Mini-recherche sur deux séances doubles avec instrument de mesure imposé ; colloque-galerie sur le modèle des sessions d’affiches scientifiques (5 min de présentation + questions à chacun).',
    steps: [
      'Cerner l’observation, formuler une question de recherche vérifiable et une hypothèse (validation-jalon par l’enseignant).',
      'Planifier le design de l’investigation (contrôle des variables, échantillon, protection des données lors des enquêtes).',
      'Collecter ses propres données et sécuriser en continu les données brutes et les écarts dans le journal de recherche.',
      'Exploiter les données graphiquement/statistiquement, vérifier l’hypothèse et discuter de manière critique les sources d’erreurs.',
      'Créer l’affiche scientifique et répondre au colloque court aux questions sur la méthodologie.',
    ],
    example:
      'Géographie / Biologie, niveau 9 : des petits groupes cartographient l’imperméabilisation, la température de surface et les places d’ombre sur le terrain scolaire, exploitent leur série de mesures et présentent des propositions de désimperméabilisation sur l’affiche.',
    subjectHints: {
      nw: 'Sciences naturelles : série de mesures guidée par hypothèse avec contrôle des variables et analyse d’erreurs.',
      gw: 'Géographie / Politique / Économie : cartographie locale, comptage de trafic ou brève enquête anonymisée.',
      ma: 'Mathématiques : planifier une enquête statistique, calculer des paramètres et vérifier de manière critique les représentations.',
      sem: 'Séminaire : design de recherche propédeutique comme préfiguration ou alternative au travail scientifique.',
    },
    tools: [
      'appareils de mesure / fiches d’observation',
      'tableur',
      'journal de recherche (cahier ou numérique)',
      'affiche ou mise en page d’affiche numérique',
    ],
    didacticWarning:
      'Lors d’enquêtes, clarifier au préalable l’anonymat, le volontariat et l’autorisation dans le cadre scolaire – ne collecter aucune donnée brute personnelle.',
    productCriteria: [
      'Question de recherche précise et investiguable et hypothèse justifiée',
      'Rigueur méthodologique lors de la collecte de données et de la conduite du journal de recherche',
      'Exploitation, représentation et interprétation intelligibles des propres données',
      'Discussion critique des sources d’erreurs et des limites de validité au colloque',
    ],
  },
  samm: {
    title: 'Projet de collection',
    shortDescription:
      'Sur une période définie, les élèves rassemblent des trouvailles réelles, leurs propres photos, des preuves du quotidien ou des exemples linguistiques, les systématisent selon des critères et les commentent disciplinairement.',
    mediaCompetence: 'Chercher, traiter et conserver',
    taskDu:
      'Constitue une collection commentée de 8 à 10 trouvailles, photos ou preuves du quotidien personnelles sur {T}. Documente le lieu et la date, ordonne les entrées selon des critères disciplinaires choisis par toi et explique ton classement lors d’une courte présentation de la collection.',
    taskSie:
      'Créez un compendium systématiquement ordonné et commenté disciplinairement à partir de 8 à 12 preuves authentiques sur {T}. Documentez l’origine et le contexte de chaque preuve, justifiez vos critères de classification et présentez oralement des pièces sélectionnées.',
    variants:
      'Herbier photographique au lieu de cueillir des plantes protégées ; chasse aux formes géométriques sur le chemin de l’école ; trouvailles linguistiques et médiatiques de son propre quotidien ; classeur analogique ou livre électronique numérique.',
    steps: [
      'Convenir de l’objet de la collection, de l’ampleur (par exemple 8 à 10 preuves), des règles de protection de la nature/droit d’auteur et du gabarit de fiche.',
      'Repérer les preuves dans l’environnement de manière autonome, les photographier ou les sécuriser avec date/lieu.',
      'Examen intermédiaire en cours : présenter les 3 premières trouvailles et vérifier la détermination disciplinaire.',
      'Ordonner l’ensemble selon des catégories disciplinaires supérieures et commenter chaque entrée de manière autonome.',
      'Présenter la collection lors d’une exposition de classe ou d’une brève présentation.',
    ],
    example:
      'Biologie, niveau 6 : herbier photographique d’arbres feuillus indigènes dans l’environnement scolaire (feuille, écorce, station, clé de détermination) – les espèces protégées restent intactes sur leur station.',
    subjectHints: {
      bio: 'Biologie : herbier photographique, protocole sur les organismes du sol ou formes de fleurs au fil des saisons.',
      ek: 'Géographie : collection de roches, de traces météo ou spatiales dans le lieu de résidence.',
      ma: 'Mathématiques (dès l’école primaire) : collecter et analyser des symétries, des patrons de solides ou des diagrammes trompeurs du quotidien.',
      spr: 'Langues : collection d’anglicismes, de langage publicitaire, de métaphores ou de multilinguisme issue du quotidien.',
      ku: 'Arts plastiques / Musique : structures de surface, design du quotidien ou paysages sonores commentés (soundscape).',
    },
    tools: [
      'classeur de collection / fichier à fiches (analogique)',
      'appareil photo pour photos de lieu personnelles',
      'en option : application de livre électronique ou de tableau d’affichage',
    ],
    productCriteria: [
      'Authenticité et documentation complète de la provenance (lieu, temps, contexte)',
      'Critères de classement et de classification disciplinairement sensés',
      'Exactitude factuelle et autonomie des commentaires des objets',
      'Préparation claire et présentation courte illustrative',
    ],
  },
  vers: {
    title: 'Protocole d’expérience (Versuchsprotokoll)',
    shortDescription:
      'Une expérience ouverte ou semi-ouverte est planifiée et réalisée par les élèves dans la salle spécialisée, consignée avec précision et exploitée quant aux écarts de mesure.',
    mediaCompetence: '—',
    taskDu:
      'Planifie une expérience adaptée à une question issue de {T}, réalise-la après validation de sécurité et rédige un protocole d’expérience complet : question, hypothèse, schéma du montage, observation/valeurs de mesure, interprétation disciplinaire et analyse critique des erreurs.',
    taskSie:
      'Planifiez une expérience à variables contrôlées sur une problématique issue de {T}, réalisez-la après validation de sécurité et rédigez un protocole d’expérience complet incluant l’exploitation des données de mesure, la référence au modèle et une discussion systématique des erreurs.',
    variants:
      'Au lieu de l’expérience-recette : boîte mystère ou question-problème avec choix libre de matériaux sur un plateau préparé ; coupler, comme remplacement d’une épreuve écrite, avec un bref entretien d’exploitation au montage expérimental.',
    steps: [
      'Formuler la question-problème et discuter les consignes de sécurité pour les appareils et les produits chimiques.',
      'Esquisser le plan d’expérience et la supposition (hypothèse) ; brève validation de sécurité par l’enseignant.',
      'Réaliser l’expérience et noter immédiatement les vraies valeurs de mesure ou observations (séparation de l’observation et de l’interprétation !).',
      'Formuler en présentiel l’exploitation, l’équation de réaction/le diagramme et une discussion réaliste des erreurs.',
      'En option, bref entretien de deux minutes au poste de travail pour justifier le montage expérimental.',
    ],
    example:
      'Chimie / Sciences naturelles, niveau 8 : identifier sans ambiguïté trois poudres blanches ménagères inconnues à l’aide de réactions de détection choisies par les élèves et tout consigner sans lacune.',
    subjectHints: {
      ch: 'Chimie : planifier de manière autonome l’identification de substances, les conditions de réaction ou les réactions de détection.',
      ph: 'Physique : relever des courbes caractéristiques, déterminer le rendement et discuter les incertitudes de mesure.',
      bio: 'Biologie : vérifier expérimentalement l’activité enzymatique, les facteurs de photosynthèse ou la physiologie sensorielle.',
      tec: 'Technique : planifier un essai de charge ou de matériau et l’exploiter systématiquement.',
    },
    tools: [
      'matériel d’expérimentation dans la salle spécialisée',
      'formulaire de protocole / cahier de laboratoire (analogique ou tablette avec photo de mesure)',
    ],
    didacticWarning:
      'Respecter l’évaluation des dangers et les règles de sécurité de la salle spécialisée : valider les plans d’expérience des élèves avant la réalisation.',
    productCriteria: [
      'Planification d’expérience orientée vers le but (contrôle des variables) et hypothèse justifiée',
      'Expérimentation pratique sûre et soignée',
      'Séparation nette entre observation/valeurs de mesure et interprétation disciplinaire',
      'Exploitation précise en langage disciplinaire et analyse d’erreurs réaliste',
    ],
  },
  upc: {
    title: 'Upcycling avec tutoriels',
    shortDescription:
      'Un objet du quotidien ou un matériau résiduel est réparé ou fonctionnellement revalorisé (upcycling) ; les vidéos tutorielles utilisées sont vérifiées de manière critique et le propre processus de construction est documenté.',
    mediaCompetence: 'Produire et présenter',
    taskDu:
      'Réparez ou concevez à partir de matériaux anciens ou résiduels existants un produit fonctionnel adapté à {T}. Vérifiez de manière critique la faisabilité des tutoriels en ligne utilisés, documentez vos étapes de construction (y compris les changements de plan) avec des photos et présentez l’ouvrage ainsi que le processus.',
    taskSie:
      'Développez par réparation ou upcycling fonctionnel, à partir de matériaux existants, un objet sur {T}. Évaluez disciplinairement les tutoriels consultés, documentez dans un journal d’atelier les décisions de construction et d’adaptation et présentez l’ouvrage et le bilan de durabilité.',
    variants:
      'Variante inversée : élaborer pour l’ouvrage upcyclé développé par les élèves une notice étape par étape précisément illustrée destinée aux camarades.',
    steps: [
      'Examiner le matériau de départ ou l’objet défectueux et définir l’objectif fonctionnel ou de conception.',
      'S’approprier les techniques appropriées (au besoin à l’aide de tutoriels vidéo) et clarifier les besoins en outils et en sécurité.',
      'Réaliser le croquis de construction et mettre en œuvre l’ouvrage ; consigner les obstacles et les changements de plan avec des photos intermédiaires.',
      'Effectuer l’essai fonctionnel et évaluer les notices utilisées (qu’est-ce qui manquait au tutoriel, qu’est-ce qui a été amélioré ?).',
      'Présenter l’ouvrage physique et réfléchir au chemin de résolution et au gain de ressources.',
    ],
    example:
      'Technique / Arts plastiques, niveau 7 : à partir de boîtiers de déchets électroniques, de bois de récupération ou de Tetrapaks naît un organiseur de bureau fonctionnel ou un support de maquette solaire – documenté avec 5 photos de processus et une critique du tutoriel vidéo utilisé.',
    subjectHints: {
      tec: 'Technique / Travail manuel : projet de réparation, construction à partir de matériaux résiduels et connaissance des outils.',
      ku: 'Arts plastiques : design de produit et art de l’objet à partir de matériaux du quotidien avec exigence fonctionnelle.',
      nw: 'Sciences naturelles : éprouver pratiquement l’économie circulaire, les propriétés des matériaux et l’économie de ressources.',
      wi: 'Économie : étudier l’obsolescence, la culture de la réparation et la création de valeur sur un objet concret.',
    },
    tools: [
      'outils dans la salle spécialisée/atelier et matériaux résiduels',
      'appareil photo pour photos de processus (journal d’atelier)',
      'sélection de vidéos tutorielles vérifiées',
    ],
    didacticWarning:
      'Respecter les règles de l’atelier et de la protection du travail : n’utiliser que des matériaux résiduels sans danger et des outils validés sous une surveillance compétente.',
    productCriteria: [
      'Fonctionnalité, stabilité et minutie artisanale de l’ouvrage',
      'Résolution autonome des problèmes face aux obstacles matériels et de construction',
      'Documentation de processus expressive (croquis, états intermédiaires, adaptations)',
      'Réflexion critique des notices utilisées et de l’aspect de durabilité',
    ],
  },
  d3d: {
    title: 'Impression 3D',
    shortDescription:
      'Les élèves conçoivent un modèle 3D numérique en CAO à partir d’une esquisse à l’échelle, le préparent dans un slicer pour l’impression et analysent sa fonction ainsi que les limites du modèle.',
    mediaCompetence: 'Résoudre des problèmes et agir',
    taskDu:
      'Conçois un modèle 3D numérique sur {T}, consigne les exigences et les cotes dans une esquisse et prépare l’impression dans le slicer. Teste l’objet imprimé, améliore-le si nécessaire et formule une critique du modèle.',
    taskSie:
      'Planifiez et concevez un modèle 3D numérique sur {T} à partir d’une esquisse à l’échelle, préparez l’impression au format STL dans le slicer et documentez les étapes intermédiaires ainsi que les optimisations. Terminez par une analyse des erreurs et une critique du modèle.',
    variants:
      'Pièce fonctionnelle (technologie/quotidien) avec itération de prototype ou modèle démonstratif disciplinaire (biologie/géographie) ; sans imprimante sur place, impression via un centre de ressources ou évaluation du modèle CAO numérique.',
    steps: [
      'Clarifier la question disciplinaire et consigner exigences, échelle et cotes dans une esquisse.',
      'Modéliser les pièces dans une application de CAO et les exporter au format STL.',
      'Régler les paramètres d’impression dans le logiciel slicer (supports, remplissage, durée) et tenir un journal d’impression.',
      'Imprimer l’objet (par exemple PLA en FDM), effectuer les finitions, vérifier l’ajustement et améliorer par itérations si besoin.',
      'Présenter le modèle, expliquer les choix de conception à partir des esquisses et étapes CAO et mener une critique du modèle.',
    ],
    example:
      'Biologie, niveau 8 (« Cellule humaine à l’échelle 1 : 10 000 ») : les élèves esquissent les organites avec leurs dimensions, modélisent une maquette ouvrante en CAO, l’impriment avec précision et analysent ses atouts et simplifications.',
    subjectHints: {
      bio: 'Biologie / Sciences naturelles : modéliser en volume des structures très petites ou difficiles d’accès et examiner les limites du modèle.',
      ma: 'Mathématiques : calculer et vérifier concrètement solides géométriques, échelles, volumes et tolérances.',
      tec: 'Technologie : concevoir des prototypes fonctionnels, tester la résistance et optimiser lors d’une seconde impression.',
      inf: 'Informatique : comprendre la conception paramétrique et la chaîne de fabrication numérique (CAO → STL → slicer → G-code).',
      ek: 'Géographie / Histoire : reconstituer à l’échelle des maquettes de relief, structures d’habitat ou édifices historiques.',
    },
    tools: [
      'application de CAO (en ligne ou paramétrique)',
      'logiciel slicer',
      'imprimante 3D FDM et filament PLA (ou partenaire / centre de ressources)',
    ],
    didacticWarning:
      'Planifier les temps d’impression à l’avance, bien ventiler la salle et ne pas toucher les pièces chaudes ; pour les outils de CAO en ligne, respecter la protection des données et les comptes scolaires et attribuer des pièces distinctes en groupe.',
    productCriteria: [
      'Justesse disciplinaire, pertinence du modèle ainsi que respect de l’échelle et des cotes',
      'Ajustement, imprimabilité et fonctionnalité adaptées à l’usage et au public cible',
      'Réalisation soignée et finitions',
      'Documentation traçable du processus (esquisses, étapes CAO, journaux d’impression) et critique du modèle',
    ],
    fbgCustomCriteria: [
      { id: 'pic_d3d_modell', label: 'justesse disciplinaire, pertinence du modèle ainsi que respect de l’échelle, des cotes et de l’ajustement' },
      { id: 'pic_d3d_fertigung', label: 'imprimabilité, fonctionnalité et réalisation soignée avec finitions' },
      { id: 'pic_d3d_reflexion', label: 'planification traçable (esquisses, étapes CAO, journaux d’impression) ainsi qu’analyse des erreurs et critique du modèle' },
    ],
  },
  prak: {
    title: 'Rapport de stage numérique',
    shortDescription:
      'Les élèves documentent leurs stages en entreprise de façon structurée avec textes, photos ou extraits audio et réfléchissent en continu à leurs expériences pour leur orientation professionnelle.',
    mediaCompetence: 'Analyser et réfléchir',
    taskDu:
      'Documente ton stage en entreprise sur {T} selon une structure numérique convenue : note tes attentes au préalable, consigne tes activités et découvertes du métier (par exemple avec audio ou photos conformes à la protection des données) et analyse en fin de stage ton orientation professionnelle.',
    taskSie:
      'Documentez votre stage sur {T} dans un espace numérique structuré ou un portfolio : formulez vos attentes au préalable, consignez les activités exercées et le domaine professionnel dans le respect de la protection des données de l’entreprise et analysez vos acquis pour votre orientation.',
    variants:
      'Sous forme de portfolio évolutif sur plusieurs années scolaires et plusieurs stages ; renoncement à l’évaluation de l’effort esthétique ou technique au profit de la profondeur de réflexion.',
    steps: [
      'Clarifier la structure et la grille d’évaluation et consigner attentes et objectifs personnels avant le début du stage.',
      'Consigner en continu les activités, procédures de travail et expériences pendant le stage.',
      'Mettre en forme les découvertes du secteur professionnel (missions, exigences, formations) via textes, audio ou photos conformes au RGPD.',
      'Comparer attentes et expériences réelles et analyser les conséquences pour sa propre orientation professionnelle.',
      'Déposer le rapport numérique sur la plateforme scolaire et l’exploiter lors d’un entretien de bilan ou d’orientation.',
    ],
    example:
      'Orientation professionnelle / Politique-Économie, niveau 9 : avant le stage de deux semaines, les élèves enregistrent leurs attentes en bref audio, tiennent un journal quotidien avec photos conformes du poste ou du résultat et concluent par une fiche métier, une réflexion et des perspectives.',
    subjectHints: {
      pw: 'Politique-Économie / Économie : situer avec précision secteurs professionnels, processus d’entreprise et parcours de formation.',
      de: 'Allemand : distinguer clairement sur le plan linguistique les comptes rendus factuels des passages réflexifs.',
      gl: 'Sciences sociales / Orientation : comparer les expériences sur plusieurs années et documenter l’évolution personnelle.',
    },
    tools: [
      'traitement de texte ou outil de portfolio numérique (par exemple LibreOffice, Word, OneNote)',
      'plateforme d’apprentissage scolaire (par exemple Moodle) pour un dépôt protégé',
      'en option fonction audio/photo pour des traces conformes à la protection des données',
    ],
    didacticWarning:
      'Respecter strictement les règles de confidentialité de l’entreprise (aucun secret professionnel, aucune photo non autorisée de personnes) ; ne pas privilégier la mise en forme technique par rapport à la réflexion disciplinaire.',
    productCriteria: [
      'Exhaustivité, soin et structure claire de la documentation',
      'Description compréhensible des activités et du domaine professionnel',
      'Respect rigoureux de la protection des données (données d’entreprise, photos de personnes)',
      'Qualité de la réflexion personnelle et lien avec l’orientation professionnelle',
    ],
    fbgCustomCriteria: [
      { id: 'pic_prak_doku', label: 'exhaustivité, soin et structure claire de la documentation' },
      { id: 'pic_prak_inhalt', label: 'description compréhensible des activités et du domaine professionnel dans le respect de la protection des données' },
      { id: 'pic_prak_reflexion', label: 'qualité de la réflexion personnelle et lien entre expériences de stage et orientation professionnelle' },
    ],
  },
  port: {
    title: 'Portfolio numérique',
    shortDescription:
      'Sur une unité d’enseignement, les élèves regroupent des produits de travail sélectionnés, des brouillons intermédiaires et des réflexions et expliquent leur progression de compétences dans un bref entretien de portfolio.',
    mediaCompetence: 'Analyser et réfléchir',
    taskDu:
      'Constitue pour {T} un portfolio à partir de trois preuves de travail sélectionnées (par exemple un brouillon révisé, un produit central réussi et un approfondissement). Justifie pour chaque preuve ta progression d’apprentissage et présente ton portfolio dans un bref entretien d’apprentissage.',
    taskSie:
      'Créez pour {T} un portfolio curaté avec trois preuves de prestation expressives incluant une étape de révision documentée. Réfléchissez de manière critériée à votre acquisition de compétences et expliquez votre sélection lors de l’entretien de portfolio final.',
    variants:
      'À l’école primaire également sous forme de classeur de portfolio analogique avec codes QR audio ou inserts photo ; en cours de sport comme portfolio d’entraînement et de mouvement.',
    steps: [
      'Révéler au début les objectifs de compétences de l’unité, les preuves obligatoires et au choix ainsi que les questions directrices pour la réflexion.',
      'Pendant l’unité, rassembler en continu les résultats de travail, les croquis et les notes de feedback.',
      'Point d’étape intermédiaire avec un retour des pairs ou de l’enseignant sur une preuve de brouillon.',
      'Curater les meilleures preuves, rendre la révision visible (avant-après) et rédiger la réflexion finale.',
      'Mener un bref entretien de portfolio (5 à 8 minutes) à partir d’une preuve centrale choisie par l’élève.',
    ],
    example:
      'Mathématiques, niveau 6 (« solides et patrons – design d’emballage ») : le portfolio réunit le premier croquis, le calcul de surface avec erreur de mesure corrigée, les photos du modèle construit et un entretien final de cinq minutes.',
    subjectHints: {
      de: 'Allemand : portfolio de rédaction ou de lecture avec brouillon brut, feedback des pairs et version finale.',
      fs: 'Langues vivantes : dossier au sens du portfolio européen des langues (audio + texte + réflexion).',
      ma: 'Mathématiques : portfolio de résolution de problèmes avec chemins erronés documentés et stratégies de résolution.',
      ku: 'Arts plastiques : classeur de processus d’œuvre du premier croquis d’idée à l’œuvre achevée.',
      sp: 'Sport : portfolio d’entraînement sur l’endurance, un élément de gymnastique ou la tactique de jeu.',
    },
    tools: [
      'fonction portfolio/carnet de notes de la plateforme scolaire',
      'application de livre électronique ou de présentation',
      'en alternative : classeur de collecte analogique',
    ],
    productCriteria: [
      'Sélection expressive et justifiée des preuves de travail',
      'Progression de révision et d’apprentissage visible (comparaison avant-après)',
      'Profondeur et honnêteté de la réflexion disciplinaire sur le processus',
      'Structure multimédia claire et entretien de portfolio convaincant',
    ],
    fbgCustomCriteria: [
      { id: 'pic_port_belegauswahl', label: 'sélection justifiée de preuves de travail expressives et progression d’apprentissage visible' },
      { id: 'pic_port_reflexion', label: 'réflexion différenciée sur le processus et entretien de portfolio assuré' },
    ],
  },
  mmp: {
    title: 'Présentation multimédia',
    shortDescription:
      'Un exposé disciplinaire orienté problème avec des médias visuels délibérément épurés, une démonstration ou une visualisation de données – couplé à un entretien disciplinaire ultérieur (colloque).',
    mediaCompetence: 'Produire et présenter',
    taskDu:
      'Fais (ou faites) une présentation orientée par la question directrice (6 à 10 minutes) sur {T}. Utilise des médias illustratifs, non surchargés de texte, pour soutenir ton exposé sans notes et réponds au colloque ultérieur à des questions d’approfondissement.',
    taskSie:
      'Faites une présentation orientée par la question directrice (8 à 12 minutes) sur {T} avec des médias visuels fonctionnellement épurés. Prenez position de manière justifiée sur la question directrice et défendez vos résultats lors du colloque disciplinaire ultérieur.',
    variants:
      'Format Pecha-Kucha (par exemple 12 images à 20 secondes pour une focalisation stricte au lieu de diapositives de texte) ; dans les cycles terminaux (lycée) comme entraînement ciblé à l’épreuve de présentation de l’Abitur.',
    steps: [
      'Formuler une question directrice problématique au lieu d’un simple thème de survol et la faire valider.',
      'Rechercher les contenus disciplinaires, vérifier les sources et concevoir un fil argumentatif clair.',
      'Concevoir les médias de manière fonctionnelle (diagrammes, croquis, images clés au lieu de murs de texte lus) et sécuriser le document de synthèse/la feuille de sources.',
      'Répéter l’exposé sans notes avec chronométrage ; en travail de groupe, attribuer clairement les domaines de responsabilité individuels.',
      'Tenir la présentation et faire suivre un court colloque préparé avec des questions de transfert.',
    ],
    example:
      'Histoire / Politique, niveau 10 : présentation à question directrice (8 min d’exposé + 5 min de colloque) avec au maximum 6 diapositives de sources visuelles – la contribution personnelle de l’élève se révèle surtout dans les réponses du colloque.',
    subjectHints: {
      all: 'Utilisable dans toutes les disciplines à partir du niveau 4 – ce qui compte : une vraie question directrice plus un colloque au lieu du pur exposé type Wikipédia.',
      gw: 'Sciences sociales et séminaire : préparation à l’épreuve de présentation et au colloque.',
    },
    tools: [
      'logiciel de présentation, caméra de document ou tableau/paperboard',
      'cartes de mots-clés et feuille de sources',
    ],
    productCriteria: [
      'Question directrice claire, pénétration disciplinaire et conclusion justifiée',
      'Réduction sensée et force visuelle des médias employés',
      'Exposé libre, adapté au destinataire, et gestion du temps cohérente',
      'Assurance disciplinaire face aux questions complémentaires et de transfert au colloque',
    ],
  },
  mind: {
    title: 'Cartes mentales interactives',
    shortDescription:
      'Des relations complexes sont structurées en réseau dans une carte mentale ou conceptuelle numérique (avec des relations d’effet légendées et des preuves médiatiques) et défendues à l’oral.',
    mediaCompetence: 'Chercher, traiter et conserver',
    taskDu:
      'Crée pour {T} une carte conceptuelle ou mentale structurée avec au moins 15 termes centraux du domaine, des flèches de liaison clairement légendées (« conduit à », « inhibe », « justifie ») et des exemples sélectionnés. Explique dans un bref entretien trois relations d’effet centrales.',
    taskSie:
      'Développez pour {T} une carte conceptuelle enrichie multimédia avec des relations précisément nommées entre les termes du domaine. Expliquez et défendez au court colloque ultérieur des chaînes cause-effet sélectionnées et les frontières du système.',
    variants:
      'Carte avant-après (réseau de connaissances créé au début de l’unité, enrichi en couleurs à la fin avec réflexion sur les acquis) ; de manière analogique avec des cartes de modération sur papier kraft.',
    steps: [
      'Clarifier la différence : carte mentale hiérarchique (termes génériques/spécifiques) contre carte conceptuelle en réseau (flèches de relation légendées).',
      'Rassembler les termes centraux sur {T}, les pondérer et les intégrer dans une structure hiérarchique.',
      'Tirer des liaisons croisées, légender précisément les relations et attacher de manière ciblée des preuves médiatiques (graphique, source, court son).',
      'Vérifier la structure quant à sa clarté et sécuriser/exporter le fichier localement.',
      'Expliquer disciplinairement dans le bref entretien (3 à 5 min) des nœuds et liaisons croisées sélectionnés spontanément.',
    ],
    example:
      'Biologie / Géographie, niveau 8 (« cycle du carbone et changement climatique ») : les élèves mettent en réseau réservoirs, flux et interventions humaines avec des flèches légendées et expliquent dans un bref entretien ce qui change si un puits défaille.',
    subjectHints: {
      nw: 'Sciences naturelles : mettre en réseau cycles de substances, boucles de régulation ou chaînes de conversion d’énergie.',
      gw: 'Histoire / Politique / Économie : systèmes de causes, organes constitutionnels ou circuit économique.',
      de: 'Allemand / Langues vivantes : constellation de personnages (sociogramme) avec citations textuelles sur les flèches de liaison.',
      inf: 'Informatique : visualiser l’architecture d’un système ou une préfiguration de diagramme de classes.',
    },
    tools: [
      'application de carte mentale/conceptuelle (avec export local) ou tableau d’affichage numérique',
      'en alternative : cartes de modération sur carton d’affiche',
    ],
    productCriteria: [
      'Justesse et exhaustivité des termes clés sélectionnés',
      'Force expressive et précision des liaisons croisées légendées',
      'Hiérarchie claire et emploi fonctionnel de médias/preuves complémentaires',
      'Explication orale assurée de mises en réseau interrogées spontanément',
    ],
    fbgCustomCriteria: [
      { id: 'pic_mind_erlaeuterung', label: 'légende disciplinairement précise des relations et explication orale cohérente' },
    ],
  },
  scr: {
    title: 'Produits d’apprentissage animés par programmation à blocs',
    shortDescription:
      'Avec une programmation visuelle à blocs (par exemple Scratch, Snap!), les élèves conçoivent une simulation interactive, un quiz d’apprentissage ou une scène animée sur un contenu disciplinaire et expliquent leur code.',
    mediaCompetence: 'Résoudre des problèmes et agir',
    taskDu:
      'Programmez avec un langage à blocs une petite simulation interactive, un quiz ou une scène animée sur {T}. Documentez brièvement votre idée de programme et expliquez lors d’une démonstration en direct (ou d’un court screencast) le contenu disciplinaire ainsi que votre structure de code.',
    taskSie:
      'Développez dans un environnement de programmation à blocs une simulation interactive ou une visualisation sur {T}. Expliquez lors d’une démonstration en direct la modélisation disciplinaire ainsi que les structures de contrôle algorithmiques employées.',
    variants:
      'Remix semi-ouvert : l’enseignant met à disposition un projet de départ inachevé que les élèves enrichissent disciplinairement et déboguent – cela abaisse considérablement le seuil d’entrée hors du cours d’informatique.',
    steps: [
      'Décomposer le déroulement disciplinaire ou le dialogue en états, événements et conditions (plan de déroulement papier).',
      'Concevoir les personnages/décors ou ouvrir le projet de départ.',
      'Implémenter pas à pas la commande avec des boucles, branchements, variables ou messages.',
      'Test de jeu/fonctionnalité mutuel par un binôme voisin (tour de débogage).',
      'Remettre le fichier projet et expliquer ou adapter en direct un petit passage de code lors de la démonstration.',
    ],
    example:
      'Physique / Informatique, niveau 7 : simulation interactive d’une distance de freinage sur route sèche contre mouillée avec curseur de vitesse – dans le bref entretien, les élèves expliquent la variable et le bloc de formule.',
    subjectHints: {
      inf: 'Informatique : prouver sur un projet propre la commande par événements, les boucles, les conditions et les variables.',
      ma: 'Mathématiques : programmer un repère cartésien, un simulateur d’expérience aléatoire ou un traceur de polygones.',
      nw: 'Sciences naturelles : simulation d’états simple (états de la matière, prédateur-proie, quiz de circuit).',
      spr: 'Langues (dès le niveau 4) : dialogue interactif de deux personnages avec branchements de choix dans la langue cible.',
    },
    tools: [
      'environnement de programmation à blocs (par exemple Scratch / Snap! dans le navigateur ou hors ligne)',
      'esquisse de déroulement papier',
    ],
    productCriteria: [
      'Représentation ou modélisation disciplinairement correcte du thème',
      'Fonctionnement fiable du programme et structure de blocs claire',
      'Emploi approprié des modules algorithmiques (boucles, conditions, variables)',
      'Explication autonome de la logique de programmation lors de la démonstration',
    ],
  },
  vr: {
    title: 'Visites virtuelles',
    shortDescription:
      'Un espace réel, un lieu historique ou un modèle praticable est curaté en visite interactive par stations (exposition cliquable, carte ou vue à 360°) avec des points d’information.',
    mediaCompetence: 'Produire et présenter',
    taskDu:
      'Curate (ou curatez) une visite interactive sur {T} avec 5 à 8 stations reliées (par exemple comme présentation de plan cliquable ou scène à 360°). Déposez à chaque station des textes factuels précis, des guides audio personnels ou des images de sources et conduisez le public en direct à travers des stations sélectionnées.',
    taskSie:
      'Concevez une exposition virtuelle ou une visite interactive sur {T} avec 6 à 8 stations curatées. Reliez l’orientation spatiale à des textes factuels étayés, des sources et des commentaires audio personnels et guidez de manière exemplaire à travers l’exposition.',
    variants:
      'Sobre en technique et respectueux des données : présentation de diapositives interactive avec plan/plan de situation relié (entièrement sans compte VR spécial) ou exposition réelle dans le couloir de l’école avec guides audio fournis localement.',
    steps: [
      'Concevoir ensemble le concept d’exposition, la question directrice et le plan d’espaces/stations et le répartir dans l’équipe.',
      'Rechercher pour chaque station des sources, des images (photos personnelles ou fonds du domaine public) et des faits disciplinaires.',
      'Écrire des textes d’exposition courts et percutants et enregistrer au moins deux pistes audio explicatives personnelles.',
      'Relier les stations, tester la navigation et compléter le répertoire des sources.',
      'Vernissage en cours : visite guidée en direct de la visite avec questions du public.',
    ],
    example:
      'Histoire / Arts plastiques, niveau 9 : exposition virtuelle sur des constructions ou des lieux de mémoire de sa propre ville – via un plan de ville cliquable s’ouvrent photos personnelles, informations comparatives historiques et guides audio enregistrés de deux minutes.',
    subjectHints: {
      gesch: 'Histoire : lieu de mémoire virtuel ou espace de musée avec expositions de sources commentées.',
      ek: 'Géographie : carte d’excursion interactive avec photos de sites et analyses spatiales.',
      ku: 'Arts plastiques : rétrospective curatée d’une époque ou de travaux d’élèves personnels avec commentaire audio.',
      bio: 'Biologie : « voyage dans la cellule / le cœur » comme visite fonctionnelle cliquable.',
      fs: 'Langues vivantes : visite de ville / guide audio d’un lieu de langue cible.',
    },
    tools: [
      'programme de présentation avec liens internes entre diapositives (navigation par plan)',
      'outils d’images interactives/à 360° (H5P Virtual Tour)',
      'enregistrement audio pour pistes de guide personnelles',
    ],
    productCriteria: [
      'Recherche fondée, profondeur disciplinaire et références d’images/de sources correctes',
      'Fil rouge du concept d’exposition et navigation intuitive',
      'Intégration cohérente de textes, graphiques ou guides audio personnels',
      'Visite guidée compétente et réponse aux questions du public',
    ],
  },
  szen: {
    title: 'Interprétation scénique',
    shortDescription:
      'Des textes, des conflits historiques ou des situations sociales sont interprétés par le corps à travers images fixes, biographies de rôles et jeu scénique, puis justifiés à partir du texte.',
    mediaCompetence: '—',
    taskDu:
      'Élaborez sur {T} une interprétation scénique (par exemple séquence de scènes avec images fixes figées ou voix intérieures). Rédigez au préalable une courte biographie de rôle avec références textuelles, jouez votre scène et justifiez dans l’entretien d’évaluation vos décisions de posture, d’espace et d’expression.',
    taskSie:
      'Développez sur {T} une interprétation scénique avec un emploi ciblé des moyens théâtraux (constellation d’espace, posture, intonation, accessoire). Documentez vos approches d’interprétation dans une courte esquisse de mise en scène/de rôle et expliquez-les dans l’entretien d’évaluation ultérieur.',
    variants:
      'Pour un remplacement d’épreuve écrite (« documenté et présenté »), ramasser absolument la biographie de rôle écrite ou l’esquisse de mise en scène avec références textuelles comme part de documentation !',
    steps: [
      'Lire exactement le passage de texte ou la situation de conflit et marquer les lacunes, les rapports de pouvoir et les objectifs des personnages.',
      'Rédiger une courte biographie de rôle écrite ou une esquisse de mise en scène avec disposition spatiale et citations clés.',
      'Répéter postures, distances, directions du regard, transitions et accessoire épuré.',
      'Jouer la scène en direct devant le groupe-classe.',
      'Entretien d’évaluation (le cas échéant « interrogatoire dans le rôle / chaise chaude ») : prouver les décisions de représentation à partir du texte.',
    ],
    example:
      'Allemand / Art dramatique, niveau 8 : des groupes jouent le moment tournant d’une nouvelle en trois images fixes commentées avec sous-titres parlés et remettent leur esquisse de mise en scène et de citations d’une page.',
    subjectHints: {
      de: 'Allemand : rendre visibles les conflits intérieurs et les relations entre personnages dans le drame, l’épopée ou la ballade.',
      ds: 'Art dramatique : employer l’espace, la tension corporelle, le statut et le tempo comme porteurs de sens.',
      fs: 'Langues vivantes : adaptation scénique de dialogues dans la langue cible.',
      we: 'Religion / Valeurs et normes : aborder les conflits éthiques et le changement de perspective à travers des images fixes et la « chaise chaude ».',
    },
    tools: [
      'espace de jeu libre dans la salle de classe',
      'accessoires économes',
      'esquisse écrite de rôle/mise en scène comme documentation',
    ],
    productCriteria: [
      'Profondeur disciplinaire ou proche du texte de l’interprétation élaborée',
      'Emploi précis de la posture, de la mimique, de la voix et des distances dans l’espace',
      'Structure dramaturgique claire de la scène',
      'Esquisse de mise en scène écrite convaincante et justification dans l’entretien d’évaluation',
    ],
    fbgCustomCriteria: [
      { id: 'pic_szen_deutung', label: 'justification intelligible de l’interprétation du texte ou du fait dans l’entretien de réflexion' },
    ],
  },
  chal: {
    title: 'Défis par niveaux (Challenges)',
    shortDescription:
      'Tâches-défis graduées, orientées action et résolution de problèmes, en plusieurs niveaux – du savoir-faire de base en passant par l’application créative jusqu’à la conception d’un propre défi.',
    mediaCompetence: 'Résoudre des problèmes et agir',
    taskDu:
      'Releve (ou relevez en équipe) le défi en trois étapes sur {T} : niveau 1 (montrer avec assurance la compétence de base), niveau 2 (application dans une condition modifiée) et niveau 3 (concevoir un propre défi réalisable avec indice de solution pour une autre équipe et le faire valider).',
    taskSie:
      'Relevez le défi de résolution de problèmes en trois étapes sur {T} (preuve de base, transfert sous conditions auxiliaires ainsi que conception et essai d’une propre tâche-défi) et expliquez brièvement votre stratégie de résolution.',
    variants:
      'Sport : carte de défis de coordination ou d’acrobatie ; physique/technique : défi de construction (par exemple pont en papier avec force portante minimale) ; mathématiques/informatique : relais d’énigmes ou de débogage ; langues : micro-défis d’expression orale.',
    steps: [
      'Mettre à disposition des cartes de défis graduées (niveaux 1 à 3) avec des critères de réussite clairs et des règles de sécurité.',
      'Les élèves éprouvent les niveaux 1 et 2 en présentiel et font brièvement paraphe les étapes franchies ou les prouvent par clip court/croquis.',
      'Au niveau 3, les élèves conçoivent un propre défi complémentaire disciplinairement adapté avec sa solution.',
      'Les équipes échangent leurs défis de niveau 3 entre elles et les testent.',
      'Brève réflexion éclair : quelle stratégie a mené au but et où se trouvait le plus grand obstacle ?',
    ],
    example:
      'Physique / Technique, niveau 6 (« statique ») : avec 10 feuilles de papier recyclé et du ruban adhésif, construire en 45 minutes un pont de 40 cm de portée (niveau 1 : porte 200 g, niveau 2 : porte 500 g, niveau 3 : expliquer disciplinairement la course des forces sur le croquis).',
    subjectHints: {
      sp: 'Sport : défis gradués de mouvement, de gymnastique ou d’équipe avec des caractéristiques d’exécution claires.',
      ma: 'Mathématiques : stations graduées d’énigmes, d’estimation et de justification en présentiel.',
      nw: 'Sciences naturelles / Technique : défi de construction ou d’expérimentation avec matériel limité.',
      inf: 'Informatique : énigmes de code graduées (capture-the-bug / niveaux d’algorithmique).',
    },
    tools: [
      'cartes de défis graduées avec champ de paraphe/validation (analogique)',
      'matériel de salle spécialisée ou de sport',
    ],
    productCriteria: [
      'Franchissement sûr des exigences disciplinaires ou motrices dans les niveaux',
      'Chemin de résolution systématique et gestion productive des essais manqués',
      'Qualité disciplinaire et réalisabilité du propre défi de niveau 3 conçu par les élèves',
      'Explication courte et pertinente de sa propre stratégie',
    ],
    fbgCustomCriteria: [
      { id: 'pic_chal_levels', label: 'pertinence disciplinaire des approches et traitement compréhensible des tâches-défis graduées' },
      { id: 'pic_chal_strategie', label: 'chemin de résolution intelligible et adaptation habile après des essais manqués' },
      { id: 'pic_chal_eigene_aufgabe', label: 'qualité et réalisabilité du propre défi de transfert développé par l’élève' },
      { id: 'pic_chal_kooperation', label: 'coopération équitable au sein de l’équipe' },
    ],
  },
  deb: {
    title: 'Débat',
    shortDescription:
      'Conflit d’opinions oral structuré sur une question de décision précise avec des temps de parole clairs, des rôles (pour/contre) et une exploitation critériée.',
    mediaCompetence: 'Communiquer et coopérer',
    taskDu:
      'Préparez-vous avec des cartes d’arguments pour les deux camps (pour et contre) à une question en litige sur {T}. La position à défendre est attribuée peu avant le début ; apportez vos arguments dans le tour d’ouverture, la discussion libre et le tour de conclusion et remettez vos cartes de préparation avec.',
    taskSie:
      'Élaborez pour les deux positions (pour et contre) d’une question en litige sur {T} un dossier argumentatif étayé. Défendez la position attribuée selon les règles dans la plaidoirie d’ouverture, la discussion et la conclusion et remettez votre dossier comme part de documentation.',
    variants:
      'Déroulement inspiré de « Jugend debattiert » (2 pour contre 2 contre, 12 à 24 min) ; débat fishbowl avec siège de remplacement ; anglais : débat parlementaire ; pour un remplacement d’épreuve écrite, ramasser la feuille d’argumentation bilatérale comme documentation écrite.',
    steps: [
      'Formuler une question en litige précise sur une mesure (par exemple « Faut-il introduire … dans notre établissement / notre Land ? »).',
      'Préparer les deux camps : faits, exemples, situations d’intérêt et objections possibles sur des cartes pour/contre.',
      'En option, utiliser l’IA comme partenaire de réflexion (K 03) dans la préparation pour mettre à l’épreuve les contre-arguments.',
      'Attribuer les positions peu avant le début du débat et mener celui-ci avec des fenêtres de temps fixes (ouverture – discussion libre – conclusion).',
      'Les binômes d’observation donnent un feedback critérié (on évalue la performance de débat, pas l’opinion politique personnelle !).',
    ],
    example:
      'Biologie / Valeurs et normes, niveau 10 (« Faut-il autoriser l’emploi des ciseaux génétiques CRISPR/Cas dans l’agriculture européenne ? ») – préparé avec une fiche de faits bilatérale, débattu en groupes de quatre.',
    subjectHints: {
      de: 'Allemand : argumenter à l’oral, s’attacher aux propos des intervenants précédents et conclure précisément.',
      pol: 'Politique / Politique-Économie : négocier des questions législatives ou communales actuelles sous plusieurs perspectives.',
      nw: 'Biologie / Chimie / Physique : compétence d’évaluation sur des questions d’énergie, d’environnement ou de bioéthique.',
      we: 'Religion / Valeurs et normes : mener des controverses éthiques de manière équitable et argumentée.',
      inf: 'Informatique : questions en litige sur la protection des données, l’usage de l’IA et la régulation des plateformes.',
      fs: 'Langues vivantes : débat structuré en classe avec étayage des moyens d’expression.',
    },
    tools: [
      'cartes de préparation pour/contre (comme preuve de documentation écrite)',
      'carte de temps / minuteur',
      'fiche d’observation pour les camarades',
    ],
    productCriteria: [
      'Connaissance du sujet convaincante et preuves disciplinaires concrètes',
      'Expression claire et adaptée au destinataire',
      'Aptitude au dialogue : écoute précise et réponse directe aux contre-arguments',
      'Force de conviction par la pondération et une conclusion nuancée',
    ],
  },
  mod: {
    title: 'Modération d’une discussion',
    shortDescription:
      'Les élèves préparent avec un guide une table ronde disciplinaire, une simulation d’entretien ou une phase d’exploitation, conduisent l’échange de manière neutre et synthétisent les résultats.',
    mediaCompetence: 'Communiquer et coopérer',
    taskDu:
      'Prépare un guide de modération pour un entretien disciplinaire de 12 à 15 minutes sur {T} (impulsion d’entrée, questions centrales ouvertes, relances, plan de temps). Anime la table ronde en cours de manière activante, consigne visiblement les résultats centraux et synthétise consensus et points de litige.',
    taskSie:
      'Concevez un guide de modération structuré pour une discussion de 15 minutes en panel ou en groupe de travail sur {T}. Conduisez l’échange avec compétence et impartialité, reliez spontanément les prises de parole et assurez une conclusion précise des résultats.',
    variants:
      'Combinaison avec un jeu de rôles (une personne anime la table ronde, trois personnes représentent des rôles d’acteurs) ; modération d’une phase de résultats et de tableau en cours disciplinaire.',
    steps: [
      'Élaborer la controverse thématique et les perspectives impliquées.',
      'Créer un plan de modération écrit : accroche, questions ouvertes, transitions, marge de temps et forme de consignation.',
      'Conduire en direct la table ronde : équilibrer les prises de parole, relancer disciplinairement en cas d’ambiguïté, limiter avec bienveillance les digressions.',
      'Regrouper les résultats intermédiaires et finaux au tableau/au tableau blanc et nommer précisément les points de litige ouverts.',
      'Remettre le plan de modération et réfléchir brièvement au déroulement.',
    ],
    example:
      'Politique-Économie, niveau 10 : une élève anime une table ronde de 15 minutes sur la transition mobilité entre urbanisme, commerce de détail, conseil des jeunes et association environnementale à partir de son guide de modération remis.',
    subjectHints: {
      de: 'Allemand : conduire des échanges, relier de manière structurée les prises de parole et les synthétiser.',
      pol: 'Politique / Économie : modérer une discussion en panel ou un dialogue citoyen sur des conflits d’intérêts.',
      fs: 'Langues vivantes : animateur de panel avec des moyens d’expression ciblés pour piloter l’échange.',
      sem: 'Séminaire : conduite de colloque et de discussion sur des exposés scientifiques.',
    },
    tools: [
      'guide de modération écrit / cartes de modération',
      'tableau, paperboard ou panneau pour la consignation des résultats',
    ],
    sisterAppNote: 'Soutient l’élaboration de guides de modération et de blocs de temps.',
    productCriteria: [
      'Guide de modération écrit réfléchi avec des questions directrices ouvertes',
      'Accroche compétente et structuration claire de l’échange',
      'Implication activante et équilibrée de tous les participants',
      'Relance disciplinaire spontanée et synthèse précise des résultats',
    ],
  },
  modl: {
    title: 'Présentation d’une maquette (Modellpräsentation)',
    shortDescription:
      'Les élèves développent une maquette explicative/fonctionnelle physique ou un modèle 3D numérique sur un fait, le présentent et réfléchissent explicitement aux limites du modèle.',
    mediaCompetence: 'Produire et présenter',
    taskDu:
      'Conçois et construis (ou construisez) une maquette de structure ou de fonction illustrative sur {T} à partir d’un croquis de construction légendé. Présentez la maquette en cinq minutes et expliquez exactement quelles propriétés de l’original elle reproduit bien – et où se situent ses limites.',
    taskSie:
      'Construisez une maquette physique ou numérique sur {T} à partir d’un croquis de planification documenté. Expliquez lors d’une présentation de cinq minutes les analogies fonctionnelles ou structurelles avec l’original et évaluez systématiquement les limites du modèle.',
    variants:
      'Matériaux du quotidien simples dans une boîte à chaussures (ne pas évaluer de coffrets de bricolage coûteux !) ; modèle 3D/CAD numérique ; en allemand/art dramatique comme maquette de décor pour une scène de drame.',
    steps: [
      'Analyser l’objet original : quelles structures ou fonctions la maquette doit-elle rendre visibles (et lesquelles omet-on délibérément) ?',
      'Créer le croquis de construction avec légende et liste de matériaux.',
      'Construire la maquette à partir de matériaux du quotidien simples (ou dans un éditeur 3D).',
      'Préparer la critique du modèle : qu’est-ce qui correspond à la réalité (par exemple la structure), qu’est-ce qui s’en écarte (par exemple échelle, matériau, vitesse) ?',
      'Présenter la maquette, remettre la légende/le croquis et répondre aux questions de transfert sur le fonctionnement.',
    ],
    example:
      'Biologie, niveau 7 (« respiration diaphragmatique ») : maquette fonctionnelle à partir d’un gobelet, de ballons de baudruche et d’une paille – dans le bref entretien, l’élève explique les rapports de pression ainsi que la limite du modèle (gobelet rigide au lieu d’une cage thoracique mobile).',
    subjectHints: {
      bio: 'Biologie : maquette fonctionnelle d’articulation, de poumon, d’œil ou de cellule avec critique explicite du modèle.',
      ph: 'Physique / Chimie : maquette de particules, de circuit, de planètes ou de molécules.',
      ma: 'Mathématiques : solides géométriques, maquettes à l’échelle ou illustration de formules de volume.',
      ek: 'Géographie : maquette en strates d’un volcan, d’une nappe phréatique ou d’un quartier.',
      ku: 'Arts plastiques / Allemand : maquette d’architecture ou de décor pour une scène.',
    },
    tools: [
      'matériaux du quotidien simples / carton (garantir l’égalité des chances !)',
      'croquis de construction et de fonction légendé',
      'en option : logiciel de construction 3D',
    ],
    productCriteria: [
      'Traduction disciplinairement correcte des caractéristiques centrales de structure ou de fonction',
      'Croquis de planification expressif avec légende claire',
      'Réalisation appropriée et illustrative (sans évaluation de pièces achetées coûteuses)',
      'Réflexion différenciée des limites du modèle dans la présentation',
    ],
    fbgCustomCriteria: [
      { id: 'pic_modl_modellkritik', label: 'réflexion critique de la force probante et des limites du propre modèle' },
    ],
  },
  rol: {
    title: 'Jeux de rôle et simulations',
    shortDescription:
      'Dans un jeu de simulation, une négociation ou une simulation du quotidien, les élèves défendent des intérêts propres à chaque acteur de manière fondée et exploitent ensuite le déroulement et les compromis.',
    mediaCompetence: 'Communiquer et coopérer',
    taskDu:
      'Prépare ton rôle pour la simulation sur {T} sur une carte de rôle écrite (objectifs, arguments disciplinaires, lignes rouges, compromis possibles). Défends ta position activement dans la négociation et réfléchis ensuite par écrit ou à l’oral au résultat obtenu par rapport à la réalité.',
    taskSie:
      'Élaborez pour votre rôle d’acteur dans le jeu de simulation sur {T} un document de stratégie (situation d’intérêts, arguments factuels, options d’action, lignes de compromis). Agissez de manière cohérente avec le rôle lors de la phase de négociation et analysez ensuite le déroulement, les rapports de pouvoir et la référence à la réalité.',
    variants:
      'Séance du conseil communal, conférence climat de l’ONU, négociation tarifaire, conseil de crise historique ou procès ; en langues vivantes : situations communicatives du quotidien et entretiens de résolution de conflits.',
    steps: [
      'Introduire le scénario de départ, l’objet du conflit, les règles de procédure et les rôles des acteurs.',
      'Préparation des rôles : élaborer par écrit sur la carte de rôle les intérêts, les données/faits et la stratégie de négociation.',
      'Réalisation de la simulation avec des phases claires (déclarations liminaires – négociation informelle – vote/décision).',
      '« Sortie de rôle » consciente (sortir du rôle !) : séparation entre la position jouée et la personne propre.',
      'Exploitation et réflexion : pourquoi ce résultat est-il advenu et où la simulation diffère-t-elle de la réalité ?',
    ],
    example:
      'Politique-Économie, niveau 9 : jeu de simulation d’une séance du conseil communal sur la désignation d’une zone artisanale contre une zone de protection de la nature – à remettre : la feuille de stratégie et une brève réflexion ; observée : la conduite de la négociation.',
    subjectHints: {
      pol: 'Politique / Économie : jeu de simulation législatif, tarifaire ou communal pour rendre visibles les conflits d’intérêts.',
      gesch: 'Histoire : situation de décision historique (avec comparaison ultérieure : comment cela s’est-il réellement déroulé ?).',
      fs: 'Langues vivantes : dialogues de rôles (entretien d’embauche, réclamation, négociation interculturelle) dans la langue cible.',
      we: 'Religion / Valeurs et normes : simulation d’un comité d’éthique sur des cas de médecine ou de technique.',
    },
    tools: [
      'documents de scénario et carte de rôle/stratégie écrite',
      'écriteaux de nom/rôle pour séparer clairement personne et rôle',
    ],
    productCriteria: [
      'Préparation de rôle écrite fondée avec des arguments factuels pertinents',
      'Conduite de négociation crédible, cohérente avec le rôle et respectueuse',
      'Capacité de réaction aux initiatives des autres groupes d’acteurs',
      'Réflexion différenciée du résultat de la simulation et de ses limites face à la réalité',
    ],
  },
};
