---
name: pruefungsideen-config
description: Crée ou vérifie des fichiers de projet .pruefungsideen (version de schéma 2) pour PruefungsideenCreator, afin que les enseignants ou des outils IA externes puissent importer localement des planifications d’examen.
---

# Skill de fichier de projet de PruefungsideenCreator

Génère un fichier JSON `.pruefungsideen` valide (`schemaVersion: 2`) que les utilisateurs peuvent importer directement dans `PruefungsideenCreator` (`https://pic.haak3.de`) via `Projet` → `Charger un projet …` et y poursuivre l’édition.

La webapp ne dispose d’aucune connexion directe à l’IA ; l’import JSON ou la copie de prompts IA est le seul transfert. Le Skill est indépendant de tout fournisseur et fonctionne avec toute IA scolaire (par ex. telli, Fobizz, ChatGPT, Claude ou un modèle local), sans dépendance envers un fournisseur.

## Chaîne de travail

1. **Charger le Skill :** copie ce Skill dans l’IA scolaire ou charge-le comme fichier `.md`.
2. **Élaborer l’idée :** nomme la tâche, la performance clé et la forme d’adresse souhaitée ; pour le remix de tâches 5×4, utilise le Skill `pruefungsideen-ausarbeitung`.
3. **Importer le fichier :** ouvre le fichier `.pruefungsideen` créé via `Projet` → `Charger un projet …` dans PruefungsideenCreator.

## Structure obligatoire (`schemaVersion: 2`)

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
    "originalTask": "",
    "corePerformance": "",
    "coreMoveCode": "",
    "evidenceMoveCode": ""
  },
  "bookmarks": []
}
```

## Valeurs autorisées

- `schoolForm`: `gs` | `hs` | `rs` | `obs` | `gym` | `igs` | `kgs` | `go` | `fl`
- `subject`: `de` | `ma` | `en` | `fs2` | `la` | `bio` | `ch` | `ph` | `nw` | `ek` | `gesch` | `pol` | `pw` | `wi` | `gl` | `su` | `re` | `wun` | `ku` | `mu` | `ds` | `sp` | `inf` | `tec` | `sem`
- `grade`: nombre entier `1..13` (adapté au type d’établissement)
- `selectedK4`: sous-ensemble de `["o", "l", "r", "k"]` (Communication, Collaboration, Créativité, Pensée critique)
- `timeFrame`: `"1"` (1–2 séances) | `"2"` (jusqu’à 2 semaines) | `"3"` (projet)
- `socialForm`: `"E"` (seul) | `"G"` (groupe) | `"x"` (ouvert)
- `techLevel`: `"0"` (analogique) | `"1"` (tablettes / smartphones) | `"2"` (ordinateurs portables / PC)
- `aiRole`: `"K01"` (Sans IA) | `"K02"` (tuteur) | `"K03"` (partenaire de réflexion) | `"K04"` (objet d’étude)
- `sliders`: tableau d’exactement 10 nombres entiers `0..4`
- `agileMethods`: sous-ensemble de `["kan", "scr", "dt"]`
- `categoryFilter`: `"all"` | `"tx"` | `"fo"` | `"au"` | `"vi"` | `"pj"` | `"pr"`
- `selectedCompetencyIds`: tableau comportant jusqu’à 30 IDs de compétences de la forme `"<subject>:<stage>:<index>"` (stades : `sek1`, `gs`, `go` ; par exemple `"de:sek1:0"`). Les IDs sont linguistiquement neutres ; l’application les affiche dans la langue active.
- `studentAddress`: `"du"` | `"sie"`

## Forme d’adresse pour les élèves

- `studentAddress: "du"` formule les consignes aux élèves au tutoiement.
- `studentAddress: "sie"` formule les consignes aux élèves au vouvoiement.
- L’adresse à l’enseignant dans l’application et dans les textes explicatifs reste le tutoiement.

## Neutralité à l’égard des fournisseurs

- Ne nomme aucun nom de produit ou de fournisseur comme condition ; décris les outils uniquement comme types d’outils (par ex. « tableur »).
- N’invente aucun numéro d’arrêté ni aucune adresse web.
- Pour l’élaboration de tâches et de grilles d’évaluation, renvoie au Skill `pruefungsideen-ausarbeitung`.

## Limites et protection des données

- Taille de fichier maximale : `2 MB`.
- Limites de champs : `originalTask` au plus `4000` caractères, `corePerformance` au plus `500` caractères, codes de trajectoire au plus `16` caractères.
- N’inscris pas de données personnelles d’élèves dans `topic`, `remix` ou `bookmarks`.
- Les fichiers non valides sont refusés par la webapp sans perte de données.
