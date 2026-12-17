---
name: pruefungsideen-config
description: Maakt of controleert .pruefungsideen-projectbestanden (schemaversie 2) voor PruefungsideenCreator, zodat leerkrachten of externe AI-tools toetsplanning lokaal kunnen importeren.
---

# PruefungsideenCreator projectbestand-skill

Maak een valide `.pruefungsideen`-JSON-bestand (`schemaVersion: 2`) dat
gebruikers via `Project` → `Project laden …` direct in `PruefungsideenCreator`
(`https://pic.haak3.de`) kunnen importeren en daar verder bewerken.

De webapp heeft geen directe AI-aansluiting; de JSON-import respectievelijk het
kopiëren van AI-prompts is de enige overdracht. De skill is leveranciersonafhankelijk
en werkt met elke school-AI (bijv. telli, Fobizz, ChatGPT, Claude of
een lokaal model), zonder binding aan een leverancier.

## Werkketen

1. **Skill laden:** deze skill naar de school-AI kopiëren of als `.md`-bestand
   laden.
2. **Idee uitwerken:** opdracht, kernprestatie en de gewenste aanspreekvorm
   noemen; voor de opdrachtremix 5×4 de skill
   `pruefungsideen-ausarbeitung` gebruiken.
3. **Bestand importeren:** het gemaakte `.pruefungsideen`-bestand via
   `Project` → `Project laden …` in PruefungsideenCreator openen.

## Verplichte structuur (`schemaVersion: 2`)

```json
{
  "format": "haak3.pruefungsideen",
  "schemaVersion": 2,
  "updatedAt": "2026-12-16T12:00:00.000Z",
  "filters": {
    "schoolForm": "obs",
    "subject": "de",
    "grade": 8,
    "topic": "Korte verhalen",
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

## Toegestane waarden

- `schoolForm`: `gs` | `hs` | `rs` | `obs` | `gym` | `igs` | `kgs` | `go` | `fl`
- `subject`: `de` | `ma` | `en` | `fs2` | `la` | `bio` | `ch` | `ph` | `nw` | `ek` | `gesch` | `pol` | `pw` | `wi` | `gl` | `su` | `re` | `wun` | `ku` | `mu` | `ds` | `sp` | `inf` | `tec` | `sem`
- `grade`: geheel getal `1..13` (passend bij het schooltype)
- `selectedK4`: deelverzameling van `["o", "l", "r", "k"]` (Communicatie, Samenwerking, Creativiteit, Kritisch denken)
- `timeFrame`: `"1"` (1–2 lessen) | `"2"` (tot 2 weken) | `"3"` (project)
- `socialForm`: `"E"` (individueel) | `"G"` (groep) | `"x"` (open)
- `techLevel`: `"0"` (analoog) | `"1"` (tablets / smartphones) | `"2"` (laptops / pc)
- `aiRole`: `"K01"` (Zonder AI) | `"K02"` (tutor) | `"K03"` (sparringpartner) | `"K04"` (onderzoeksobject)
- `sliders`: array met precies 10 gehele getallen `0..4`
- `agileMethods`: deelverzameling van `["kan", "scr", "dt"]`
- `categoryFilter`: `"all"` | `"tx"` | `"fo"` | `"au"` | `"vi"` | `"pj"` | `"pr"`
- `selectedCompetencyIds`: array met tot 30 competentie-IDs van de vorm `"<subject>:<stage>:<index>"` (stadia: `sek1`, `gs`, `go`; bijvoorbeeld `"de:sek1:0"`). De IDs zijn taalneutraal; de app toont ze in de actieve taal.
- `studentAddress`: `"du"` | `"sie"`

## Aanspreekvorm voor leerlingen

- `studentAddress: "du"` formuleert leerlingopdrachten in de je-vorm (`du`/`ihr`).
- `studentAddress: "sie"` formuleert leerlingopdrachten in de u-vorm (`Sie`).
- De aanspreekvorm voor de leerkracht in de app en in uitlegteksten blijft `du`.

## Leveranciersonafhankelijkheid

- Noem geen product- of leveranciersnamen als voorwaarde; beschrijf hulpmiddelen
  alleen als type hulpmiddel (bijv. "rekenblad").
- Verzin geen beschikkingsnummers of webadressen.
- Verwijs voor de uitwerking van opdrachten en beoordelingsrasters naar de skill
  `pruefungsideen-ausarbeitung`.

## Grenzen en privacy

- Maximale bestandsgrootte: `2 MB`.
- Veldlimieten: `originalTask` hoogstens `4000` tekens, `corePerformance`
  hoogstens `500` tekens, zetcodes hoogstens `16` tekens.
- Vul geen persoonsgegevens van leerlingen in `topic`, `remix` of `bookmarks`
  in.
- Ongeldige bestanden worden door de webapp zonder gegevensverlies geweigerd.
