---
name: pruefungsideen-ausarbeitung
description: Révise des tâches d’examen existantes selon le remix de tâches 5×4 ou rédige de nouvelles consignes d’élève avec grille d’évaluation pour PruefungsideenCreator – avec test de résistance, contrôle de couplage et fichier .pruefungsideen facultatif.
---

# Skill d’élaboration de PruefungsideenCreator

## Objet et déclencheur

Utilise ce Skill lorsque tu veux réviser une épreuve ou un contrôle existant selon le remix de tâches 5×4 ou rédiger une nouvelle consigne d’élève avec la grille d’évaluation adaptée. Le Skill fonctionne dans toute IA scolaire (par ex. telli, Fobizz, ChatGPT, Claude ou un modèle local) et est indépendant de tout fournisseur.

La webapp ne dispose d’aucune connexion directe à l’IA. Tu copies ce Skill dans ton IA scolaire, puis tu transfères le résultat manuellement ou via un fichier de projet `.pruefungsideen` dans PruefungsideenCreator.

## Données d’entrée

Ne demande au début que les indications manquantes :

- Tâche existante dans son libellé exact (mode A) ou thème et occasion (mode B)
- Performance clé (facultatif, une phrase)
- Type d’établissement, niveau, discipline et thème
- Horizon temporel, mode de travail et technique
- Rôle de l’IA comme cadrage : `K 01` (Sans IA), `K 02` (IA comme tuteur), `K 03` (IA comme partenaire de réflexion) ou `K 04` (IA comme objet d’étude)
- Choix des compétences du futur (4C) : Communication, Collaboration, Créativité, Pensée critique
- Forme d’adresse pour les consignes aux élèves : tutoiement ou vouvoiement

## Mode A : remixer une tâche existante

1. **Test de résistance :** Estime la vulnérabilité à l’IA comme `élevée`, `moyenne` ou `faible` et décris comment un modèle de langage résoudrait la tâche existante.
2. **Performance clé :** Nomme en une phrase ce que les élèves doivent savoir faire eux-mêmes et ce qu’aucune IA ne doit leur épargner.
3. **Choisir les composants :** Fixe exactement un cadrage (`K 01`–`K 04`), choisis une trajectoire pour le cœur (parmi POURQUOI, QUOI ou COMMENT) et une trajectoire pour la preuve (COMMENT PROUVER).
4. **Contrôle de couplage :** Vérifie le cadrage par rapport à la preuve selon les règles ci-dessous et précise-le au besoin.
5. **Reformuler la consigne :** Reformule la tâche avec les trois constantes et nomme explicitement le feedback intermédiaire, la révision et la preuve de la contribution personnelle.

## Mode B : rédiger une nouvelle tâche

1. Clarifie l’objectif, la performance clé et les critères d’évaluation en amont.
2. Élabore une consigne selon le schéma en quatre parties :
   1. Objectif et critères en amont
   2. Traitement et règle IA (cadrage)
   3. Feedback intermédiaire et révision
   4. Preuve de la contribution personnelle et courte réflexion
3. Choisis exactement une trajectoire du cœur et une trajectoire de preuve et effectue le contrôle de couplage.
4. Complète avec une grille d’évaluation comprenant critères, niveau d’exigence et forme de preuve.

## Règles du 5×4

### Règle de planification

Un cadrage de l’IA (AVEC QUOI), une trajectoire au cœur, une trajectoire en COMMENT PROUVER ainsi qu’un contrôle de couplage.

### Dimensions et trajectoires

- **POURQUOI ? Finalité**
  - Z 01 Découvrir: Découvrir du nouveau, activer les prérequis et former de premières approches personnelles.
  - Z 02 S’entraîner & consolider: Consolider ce qui est compris – par un effort productif plutôt que par des raccourcis.
  - Z 03 Appliquer & approfondir: Utiliser ses connaissances de manière autonome dans des contextes plus complexes et signifiants.
  - Z 04 Prouver: Montrer ce que l’on sait faire – comme épreuve avec des critères révélés à l’avance.
- **QUOI ? Performance intellectuelle**
  - D 01 Juger & prendre position: Choisir des critères, peser le pour et le contre, examiner des contre-arguments et se forger un jugement motivé.
  - D 02 Conduire le processus: Planifier, réviser, consigner et justifier les décisions intermédiaires.
  - D 03 Transférer & relier: Transférer vers des situations nouvelles et inconnues et penser en plusieurs étapes.
  - D 04 Expliquer & guider: Mettre ce qui est compris en forme pour le destinataire et réagir aux questions.
- **COMMENT ? Cadre de travail**
  - S 01 Supervisé & accompagné: Le cœur du travail se fait en présentiel ; les aides autorisées sont clairement définies.
  - S 02 Coopératif avec redevabilité individuelle: D’abord seul, puis en échange – chaque contribution individuelle reste traçable.
  - S 03 Lié au contexte & au lieu: Données de mesure personnelles, références locales autour de l’école ou interlocuteurs réels.
  - S 04 Échelonné dans le temps: Plusieurs phases avec des règles d’aides différentes au lieu d’une grande remise finale.
- **AVEC QUOI ? Rôle de l’IA (cadrage)**
  - K 01 Sans IA – limitation justifiée: Une limitation délibérée pour construire les compétences ; la justification est rendue transparente.
  - K 02 IA comme tuteur: Indices, explications et feedback dans des phases clairement nommées, avec des garde-fous.
  - K 03 IA comme partenaire de réflexion: Contre-arguments, changements de perspective et pierres de touche pour la réflexion personnelle.
  - K 04 IA comme objet d’étude: Le produit de l’IA est lui-même examiné, comparé et classé de façon critique sur le fond.
- **COMMENT PROUVER ? Preuves de la contribution personnelle**
  - E 01 Preuve en temps réel: La performance naît sur le moment (par ex. colloque, débat, présentation) et résiste aux questions.
  - E 02 Preuve de processus: Résultats intermédiaires, versions de brouillon et décisions de révision motivées.
  - E 03 Preuve de contexte: Enquêtes personnelles, références locales ou supports de cours que les modèles de langage ne connaissent pas.
  - E 04 Preuve incarnée: La performance est liée directement à la personne, à sa propre voix, à l’expérimentation pratique ou à un objet réalisé.

### Les 3 constantes

- Transparence des critères : l’objectif d’apprentissage et les critères d’évaluation sont communiqués avant le début du travail.
- Transparence des sources/de l’IA : sources autorisées et utilisées ainsi qu’outils d’IA sont révélés.
- Contribution personnelle : la contribution vérifiable de l’élève est attestée par des éléments de preuve adaptés.

### Règles de couplage

- `K 01` (Sans IA) sans `S 01` ni `E 01` n’est pas vérifiable : sans cadre présentiel supervisé ni preuve en temps réel, une interdiction de l’IA en dehors de la salle de classe ne reste qu’une demande.
- L’IA ouverte (`K 02`, `K 03`, `K 04`) exige `E 01` (preuve en temps réel) ou `E 02` (preuve de processus).
- La seule preuve de produit (`E 00`) est inadmissible avec l’IA ; le produit final seul ne suffit pas.
- Si le type d’établissement exige, pour remplacer un contrôle écrit, une présentation orale, il faut `E 01` (preuve en temps réel).

## Modèle de réponse

Fournis la réponse en français dans les cinq sections suivantes :

1. **Test de résistance et performance clé :** vulnérabilité à l’IA (`élevée`, `moyenne`, `faible`), justification, performance clé en une phrase.
2. **Composants avec contrôle de couplage :** cadrage de l’IA (AVEC QUOI), trajectoire du cœur, trajectoire de preuve (COMMENT PROUVER), résultat du contrôle de couplage.
3. **Consigne :** en quatre parties (objectif et critères en amont ; traitement et règle IA ; feedback intermédiaire et révision ; preuve de la contribution personnelle et réflexion) dans la forme d’adresse choisie, tutoiement ou vouvoiement.
4. **Grille d’évaluation :** critères, niveau d’exigence et forme de preuve (par ex. preuve en temps réel, de processus, de contexte ou incarnée).
5. **Impulsion de réflexion :** une courte question aux élèves sur la démarche, les difficultés et l’utilisation de l’IA.

## Fichier de projet facultatif (`.pruefungsideen`)

Demande à l’enseignant si un fichier de projet importable doit en outre être créé. Reflète dans le bloc `remix` la tâche choisie, la performance clé, la trajectoire du cœur et la trajectoire de preuve. La forme d’adresse doit correspondre à `studentAddress` (`du` ou `sie`). Les références aux compétences portent, dans la version de schéma 2, des IDs linguistiquement neutres de la forme `<subject>:<stage>:<index>` (par exemple `de:sek1:0`). Limites : au maximum `2 MB`, `originalTask` au plus `4000` caractères, `corePerformance` au plus `500` caractères.

```json
{
  "format": "haak3.pruefungsideen",
  "schemaVersion": 2,
  "updatedAt": "2026-12-16T12:00:00.000Z",
  "filters": {
    "schoolForm": "obs",
    "subject": "de",
    "grade": 8,
    "topic": "Nouvelles courtes",
    "selectedCompetencyIds": ["de:sek1:0", "de:sek1:1"],
    "selectedK4": ["o", "r"],
    "timeFrame": "2",
    "socialForm": "x",
    "techLevel": "1",
    "aiRole": "K02",
    "sliders": [2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
    "agileMethods": [],
    "categoryFilter": "all",
    "showAllFormats": false,
    "studentAddress": "du"
  },
  "remix": {
    "originalTask": "Rédige un essai argumentatif sur le thème de l’interdiction du téléphone portable à l’école.",
    "corePerformance": "Justifier un jugement personnel guidé par des critères et peser des contre-arguments.",
    "coreMoveCode": "D 01",
    "evidenceMoveCode": "E 01"
  },
  "bookmarks": []
}
```

## Garde-fous

- **Protection des données :** N’inscris pas de données personnelles d’élèves dans les consignes, les grilles ou les fichiers de projet. Ne saisis aucun nom, aucune note ni aucun diagnostic dans des outils IA externes.
- **Forme d’adresse :** L’interface enseignant s’adresse aux enseignants au tutoiement ; les consignes aux élèves sont formulées, selon le réglage `studentAddress` (`du` ou `sie`), au tutoiement ou au vouvoiement.
- **Neutralité à l’égard des fournisseurs :** Aucune dépendance envers un produit ou un fournisseur. Nomme les outils uniquement comme types d’outils (par ex. « programme de montage audio »), sans noms de marques commerciales.
- **Aucune invention :** N’invente aucun numéro d’arrêté ni aucune adresse web et ne renvoie qu’à des sources publiées.
- **Limites :** Fichiers de projet au maximum `2 MB` ; respecte les limites de champs de `PruefungsideenCreator`. Les fichiers non valides sont refusés par la webapp sans perte de données.
- **Aucune connexion directe à l’IA :** La webapp n’envoie aucune donnée à des services d’IA ; le transfert se fait par copie ou par import.

## Sources

- Remix de tâches 5×4 (v2.2) : Hauke Pölert (`unterrichten.digital`, CC BY-SA 4.0), qui s’appuie sur le remix de tâches 3×3 de Manuel Flick (CC BY 4.0), légèrement raccourci et restructuré pour l’application.
- Haake, Christian & Hegermann, Sarah (2025) : publications Open Educational Resources sur Zenodo sur l’évaluation actuelle des acquis et sur une culture d’examen assistée par l’IA.
