---
name: pruefungsideen-config
description: Erstellt oder prüft .pruefungsideen-Projektdateien (Schema-Version 2) für PruefungsideenCreator, damit Lehrkräfte oder externe KI-Tools Prüfungsplanungen lokal importieren können.
---

# PruefungsideenCreator Projektdatei-Skill

Erzeuge eine valide `.pruefungsideen`-JSON-Datei (`schemaVersion: 2`), die
Nutzende über `Projekt` → `Projekt laden …` direkt in `PruefungsideenCreator`
(`https://pic.haak3.de`) importieren und dort weiterbearbeiten können.

Die Webapp besitzt keine direkte KI-Anbindung; der JSON-Import bzw. das
Kopieren von KI-Prompts ist die einzige Übergabe. Der Skill ist anbieterneutral
und funktioniert mit jeder Schul-KI (z. B. telli, Fobizz, ChatGPT, Claude oder
einem lokalen Modell), ohne Bindung an einen Anbieter.

## Arbeitskette

1. **Skill laden:** diesen Skill in die Schul-KI kopieren oder als `.md`-Datei
   laden.
2. **Idee erarbeiten:** Aufgabe, Kernleistung und gewünschte Ansprache nennen;
   für den Aufgaben-Remix 5×4 den Skill `pruefungsideen-ausarbeitung` verwenden.
3. **Datei importieren:** die erzeugte `.pruefungsideen`-Datei über
   `Projekt` → `Projekt laden …` in PruefungsideenCreator öffnen.

## Pflichtstruktur (`schemaVersion: 2`)

```json
{
  "format": "haak3.pruefungsideen",
  "schemaVersion": 2,
  "updatedAt": "2026-12-16T12:00:00.000Z",
  "filters": {
    "schoolForm": "obs",
    "subject": "de",
    "grade": 8,
    "topic": "Kurzgeschichten",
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

## Erlaubte Werte

- `schoolForm`: `gs` | `hs` | `rs` | `obs` | `gym` | `igs` | `kgs` | `go` | `fl`
- `subject`: `de` | `ma` | `en` | `fs2` | `la` | `bio` | `ch` | `ph` | `nw` | `ek` | `gesch` | `pol` | `pw` | `wi` | `gl` | `su` | `re` | `wun` | `ku` | `mu` | `ds` | `sp` | `inf` | `tec` | `sem`
- `grade`: Ganzzahl `1..13` (passend zur Schulform)
- `selectedK4`: Teilmenge von `["o", "l", "r", "k"]` (Kommunikation, Kollaboration, Kreativität, Kritisches Denken)
- `timeFrame`: `"1"` (1–2 Std.) | `"2"` (bis 2 Wochen) | `"3"` (Projekt)
- `socialForm`: `"E"` (Einzeln) | `"G"` (Gruppe) | `"x"` (Offen)
- `techLevel`: `"0"` (Analog) | `"1"` (Tablets/Smartphones) | `"2"` (Laptops/PC)
- `aiRole`: `"K01"` (Ohne KI) | `"K02"` (Tutor) | `"K03"` (Sparringspartner) | `"K04"` (Gegenstand)
- `sliders`: Array mit genau 10 Ganzzahlen `0..4`
- `agileMethods`: Teilmenge von `["kan", "scr", "dt"]`
- `categoryFilter`: `"all"` | `"tx"` | `"fo"` | `"au"` | `"vi"` | `"pj"` | `"pr"`
- `selectedCompetencyIds`: Array mit bis zu 30 Kompetenz-IDs der Form `"<subject>:<stage>:<index>"` (Stufen: `sek1`, `gs`, `go`; zum Beispiel `"de:sek1:0"`). Die IDs sind sprachneutral; die App zeigt sie in der aktiven Sprache an.
- `studentAddress`: `"du"` | `"sie"`

## Ansprache für Lernende

- `studentAddress: "du"` formuliert Schüleraufgaben in der `du`/`ihr`-Form.
- `studentAddress: "sie"` formuliert Schüleraufgaben in der `Sie`-Form.
- Die Lehrkraft-Ansprache in der App und in Erklärtexten bleibt `du`.

## Anbieterneutralität

- Nenne keine Produkt- oder Anbieternamen als Voraussetzung; Werkzeuge nur als
  Werkzeugtypen beschreiben (z. B. „Tabellenkalkulation“).
- Erfinde keine Erlassnummern oder Webadressen.
- Verweise für die Ausarbeitung von Aufgaben und Bewertungsrastern auf den Skill
  `pruefungsideen-ausarbeitung`.

## Grenzen und Datenschutz

- Maximale Dateigröße: `2 MB`.
- Feldlimits: `originalTask` höchstens `4000` Zeichen, `corePerformance`
  höchstens `500` Zeichen, Move-Codes höchstens `16` Zeichen.
- Keine personenbezogenen Schülerdaten in `topic`, `remix` oder `bookmarks`
  eintragen.
- Ungültige Dateien werden von der Webapp ohne Datenverlust abgelehnt.
