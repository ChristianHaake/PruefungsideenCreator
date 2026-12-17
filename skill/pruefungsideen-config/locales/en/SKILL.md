---
name: pruefungsideen-config
description: Creates or validates .pruefungsideen project files (schema version 2) for PruefungsideenCreator so that teachers or external AI tools can import exam planning locally.
---

# PruefungsideenCreator Project File Skill

Produce a valid `.pruefungsideen` JSON file (`schemaVersion: 2`) that
users can import directly into `PruefungsideenCreator`
(`https://pic.haak3.de`) via `Project` → `Load project …` and continue
working with it there.

The web app has no direct AI connection; the JSON import or copying of
AI prompts is the only handover. The skill is vendor-neutral
and works with any school AI (e.g. telli, Fobizz, ChatGPT, Claude or
a local model), without ties to a provider.

## Workflow

1. **Load the skill:** copy this skill into the school AI or load it
   as an `.md` file.
2. **Develop the idea:** state the task, the core performance and the
   desired form of address; for the 5×4 task remix use the skill
   `pruefungsideen-ausarbeitung`.
3. **Import the file:** open the generated `.pruefungsideen` file in
   PruefungsideenCreator via `Project` → `Load project …`.

## Required structure (`schemaVersion: 2`)

```json
{
  "format": "haak3.pruefungsideen",
  "schemaVersion": 2,
  "updatedAt": "2026-12-16T12:00:00.000Z",
  "filters": {
    "schoolForm": "obs",
    "subject": "de",
    "grade": 8,
    "topic": "Short stories",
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

## Allowed values

- `schoolForm`: `gs` | `hs` | `rs` | `obs` | `gym` | `igs` | `kgs` | `go` | `fl`
- `subject`: `de` | `ma` | `en` | `fs2` | `la` | `bio` | `ch` | `ph` | `nw` | `ek` | `gesch` | `pol` | `pw` | `wi` | `gl` | `su` | `re` | `wun` | `ku` | `mu` | `ds` | `sp` | `inf` | `tec` | `sem`
- `grade`: integer `1..13` (matching the school type)
- `selectedK4`: subset of `["o", "l", "r", "k"]` (Communication, Collaboration, Creativity, Critical thinking)
- `timeFrame`: `"1"` (1–2 lessons) | `"2"` (up to 2 weeks) | `"3"` (project)
- `socialForm`: `"E"` (individual) | `"G"` (group) | `"x"` (open)
- `techLevel`: `"0"` (analogue) | `"1"` (tablets / smartphones) | `"2"` (laptops / PC)
- `aiRole`: `"K01"` (Without AI) | `"K02"` (tutor) | `"K03"` (sparring partner) | `"K04"` (object of study)
- `sliders`: array with exactly 10 integers `0..4`
- `agileMethods`: subset of `["kan", "scr", "dt"]`
- `categoryFilter`: `"all"` | `"tx"` | `"fo"` | `"au"` | `"vi"` | `"pj"` | `"pr"`
- `selectedCompetencyIds`: array with up to 30 competency IDs of the form `"<subject>:<stage>:<index>"` (stages: `sek1`, `gs`, `go`; for example `"de:sek1:0"`). The IDs are language-neutral; the app displays them in the active language.
- `studentAddress`: `"du"` | `"sie"`

## Form of address for learners

- `studentAddress: "du"` phrases student tasks in the informal `du`/`ihr` form.
- `studentAddress: "sie"` phrases student tasks in the formal `Sie` form.
- The teacher’s form of address in the app and in explanatory texts remains the informal `du`.

## Vendor neutrality

- Do not name products or providers as a requirement; describe tools only as
  tool types (e.g. "spreadsheet").
- Do not invent decree numbers or web addresses.
- For drafting tasks and assessment grids, refer to the skill
  `pruefungsideen-ausarbeitung`.

## Limits and data privacy

- Maximum file size: `2 MB`.
- Field limits: `originalTask` at most `4000` characters, `corePerformance`
  at most `500` characters, move codes at most `16` characters.
- Never enter personal student data in `topic`, `remix` or `bookmarks`.
- Invalid files are rejected by the web app without any data loss.