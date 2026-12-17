# À propos de PruefungsideenCreator

## Objectif

`PruefungsideenCreator` est un outil éducatif libre de la famille d’applications web `haak3`. L’application aide les enseignants, les séminaires de formation et les équipes disciplinaires, toutes régions et tous types d’établissements confondus, à planifier des formats d’examen alternatifs sur des bases didactiques, juridiques et évaluatives solides (avec les décrets de Basse-Saxe comme exemple de référence concret).

## Fonctionnement et confidentialité

- **Sans connexion :** Toutes les fonctions principales sont disponibles directement dans le navigateur sans compte.
- **Traitement local :** Vos brouillons sont modifiés et mis en cache localement dans le navigateur. Il n’existe ni base de données de projets côté serveur ni liaison directe à une API d’IA.
- **Format de projet ouvert, exports de documents et export FBG :** Les projets peuvent être enregistrés à tout moment comme fichier `.pruefungsideen` versionné ainsi qu’en Markdown (`.md`), PDF d’impression, Word (`.docx`) ou LibreOffice (`.odt`) ; chaque format d’examen fournit en plus un **export Feedbackbogen-Generator (config v5 `.json`)** prêt pour [fbg.haak3.de](https://fbg.haak3.de/).
- **Compétences IA dans l’aide :** Deux fichiers texte regroupés statiquement (`skill/pruefungsideen-ausarbeitung/SKILL.md` et `skill/pruefungsideen-config/SKILL.md`) peuvent être copiés ou téléchargés en `.md` sur `/hilfe`. Ils fonctionnent de manière neutre dans toute IA scolaire ; l’application n’appelle aucune interface IA.

## Open source et licences (double licence)

- **Code source de l’application web :** **GNU General Public License v3.0 only (`GPL-3.0-only`)**.
  Dépôt source : `https://github.com/ChristianHaake/PruefungsideenCreator`
- **Contenus pédagogiques OER et adaptations de modèles :** **Creative Commons Attribution-ShareAlike 4.0 International (`CC BY-SA 4.0`)**. Cela inclut les parties OER adaptées des compétences IA (remix de tâche 5×4) ; le code source de l’application reste `GPL-3.0-only`.

### Sources et références

- **Remix de tâche 5×4 (v2.2) :** Adapté de Hauke Pölert (*unterrichten.digital*, `CC BY-SA 4.0`), sur la base du remix de tâche 3×3 de Manuel Flick (`CC BY 4.0`).
- **Fondements didactiques et réglages IA :** Haake, Christian & Hegermann, Sarah (2025) : publications Open Educational Resources sur Zenodo (notamment évaluation actuelle et culture d’examen assistée par IA).
- **Cadre juridique de référence :** Utilisable dans toutes les régions et tous les pays ; les décrets généraux et de travail du ministère de l’Éducation de Basse-Saxe (état VORIS) servent d’exemple de référence concret.

## Responsable

Un projet de Christian Haake ([haak3.de](https://haak3.de/)).

Contact pour questions et remarques : [apps@haak3.de](mailto:apps@haak3.de).
