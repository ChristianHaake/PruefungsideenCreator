# Aide

## Que fait PruefungsideenCreator ?

`PruefungsideenCreator` aide les enseignants, les équipes disciplinaires et les apprenants à concevoir dans le navigateur des idées d’examen actuelles et des formats d’examen axés sur les compétences, à les analyser et à les préparer pour la pratique scolaire.

## Démarrage rapide

1. Choisissez à gauche le **type d’établissement**, la **matière**, le **niveau** et éventuellement les **compétences du programme**.
2. Définissez la **durée**, la **forme sociale**, la **technique**, le **rôle de l’IA (`K01`–`K04`)**, l’**adresse pour les élèves (`tu` / `vous`)** et les **curseurs**.
3. Consultez l’**indication réglementaire** en haut, ouvrez les fiches adaptées parmi les **37 formats d’examen** et exportez si nécessaire une **config v5 du générateur de fiche d’évaluation (`.json`)** prête pour [fbg.haak3.de](https://fbg.haak3.de/).
4. Utilisez le **remix de tâche 5×4** pour reconstruire localement une tâche existante ou copiez un **prompt pour l’IA scolaire** (telli, Fobizz, ChatGPT, Claude – ne saisissez aucune donnée personnelle d’élèves).
5. Rassemblez votre sélection dans les **favoris**, exportez-la via `Exporter` (Markdown `.md`, PDF d’impression, Word `.docx`, LibreOffice `.odt`) ou enregistrez l’état complet via `Projet` → `Enregistrer le projet (.pruefungsideen)`.

## Flux de travail avec l’IA scolaire

Dans la section **Compétences IA pour votre IA scolaire** sous cette page, deux compétences sont disponibles en copie et téléchargement : la compétence d’élaboration pour le remix de tâche 5×4, la grille d’évaluation et les ébauches `.pruefungsideen` facultatives, ainsi que la compétence de configuration pour les fichiers projet `.pruefungsideen` valides.

1. Copiez la compétence ou téléchargez le fichier `.md` et chargez-le dans votre IA scolaire.
2. Élaborez une tâche avec le type d’établissement, la matière, le niveau, le thème, le rôle de l’IA et l’adresse (`tu` / `vous`).
3. Importez le fichier `.pruefungsideen` généré via `Projet` → `Charger un projet …`.

Les compétences sont des fichiers texte statiques ; l’application n’envoie aucune donnée à des services d’IA. Ne saisissez pas de données personnelles d’élèves dans des outils IA externes.

## Enregistrer et ouvrir des projets

- **Sauvegarde automatique :** Les modifications sont enregistrées localement dans le navigateur (`localStorage`, clé `pic.project.v1`) afin qu’un rechargement accidentel ne perde pas les saisies.
- **Sauvegarde durable (`Projet` → `Enregistrer le projet`) :** Télécharge le projet actuel sous forme de fichier `.pruefungsideen` versionné sur votre appareil. Utilisez les fichiers projet pour des sauvegardes durables ou un changement d’appareil.
- **Ouvrir un projet (`Projet` → `Charger un projet`) :** Lit un fichier projet `.pruefungsideen` ou `.json` enregistré. L’application vérifie le fichier avant de l’ouvrir ; s’il est endommagé ou invalide, votre travail actuel reste inchangé. Si des saisies existent déjà, l’application demande confirmation avant de les remplacer.

## Supprimer des données

Via `Projet` → `Réinitialiser` (avec dialogue de confirmation), vous supprimez le brouillon actuel et la sauvegarde locale dans ce navigateur. Les fichiers `.pruefungsideen` téléchargés sur votre appareil ne sont pas concernés.

## Appareils et fichiers pris en charge

- Versions actuelles de Chromium/Chrome, Edge, Firefox et Safari (ordinateur, tablette et smartphone à partir de `320` pixels CSS de largeur).
- Fichiers projet au format `.pruefungsideen` (JSON, version de schéma `2` ; les fichiers plus anciens en version `1` sont migrés automatiquement à l’ouverture) jusqu’à `2 Mo` de taille.
- En navigation privée ou avec stockage web bloqué, la modification fonctionne pendant la session ouverte ; enregistrez votre résultat avant de fermer l’onglet via `Projet` → `Enregistrer le projet`.

## Retour d’information

- [Signaler une erreur (formulaire Atlassian)](https://haak3.atlassian.net/jira/software/form/69a50efc-0474-445e-8f01-66eb6b747cc1)
- [Proposer une fonction (formulaire Atlassian)](https://haak3.atlassian.net/jira/software/form/50d4fc51-bff4-4e21-b46e-8fd987b90d24)

Les liens de retour ouvrent des formulaires Atlassian externes dans un nouvel onglet. N’envoyez pas de données personnelles d’élèves ni de documents d’examen confidentiels.

Pour les questions générales et de confidentialité : [apps@haak3.de](mailto:apps@haak3.de).
