---
name: pruefungsideen-config
description: Erstellt oder prüft .pruefungsideen-Projektdateien (Schema-Version 1) für PruefungsideenCreator, damit Lehrkräfte oder externe KI-Tools Prüfungsplanungen lokal importieren können.
---

# PruefungsideenCreator Projektdatei-Skill

Erzeuge eine valide `.pruefungsideen`-JSON-Datei (`schemaVersion: 1`), die
Nutzende über `Projekt` → `Projekt laden …` direkt in `PruefungsideenCreator`
(`https://pic.haak3.de`) importieren und dort weiterbearbeiten können.

Die Webapp besitzt keine direkte KI-Anbindung; der JSON-Import bzw. das
Kopieren von KI-Prompts ist die einzige Übergabe.

## Pflichtstruktur (`schemaVersion: 1`)

```json
{
  "format": "haak3.pruefungsideen",
  "schemaVersion": 1,
  "updatedAt": "2026-12-16T12:00:00.000Z",
  "filters": {
    "schoolForm": "obs",
    "subject": "de",
    "grade": 8,
    "topic": "Kurzgeschichten",
    "selectedCompetencies": ["Sprechen und Zuhören", "Schreiben"],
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
- `studentAddress`: `"du"` | `"sie"`

## Grenzen und Datenschutz

- Maximale Dateigröße: `2 MB`.
- Keine personenbezogenen Schülerdaten in `topic`, `remix` oder `bookmarks` eintragen.
- Ungültige Dateien werden von der Webapp ohne Datenverlust abgelehnt.
