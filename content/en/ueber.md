# About PruefungsideenCreator

## Purpose

`PruefungsideenCreator` is a free education tool from the `haak3` web app family. The app helps teachers, teacher training seminars and subject teams across regions and school types plan alternative exam formats with a sound didactic, legal and assessment basis (using the Lower Saxony decrees as a concrete reference example).

## How it works and privacy

- **No login:** All core functions are available directly in the browser without an account.
- **Local processing:** Your drafts are edited and cached locally in the browser. There is no server-side project database and no direct AI API connection.
- **Open project format, document exports & FBG export:** Projects can be saved at any time as a versioned `.pruefungsideen` file as well as Markdown (`.md`), print PDF, Word (`.docx`) or LibreOffice (`.odt`); each exam format also provides a ready **Feedbackbogen-Generator export (config v5 `.json`)** for [fbg.haak3.de](https://fbg.haak3.de/).
- **AI skills in the help section:** Two statically bundled text files (`skill/pruefungsideen-ausarbeitung/SKILL.md` and `skill/pruefungsideen-config/SKILL.md`) can be copied or downloaded as `.md` files on `/hilfe`. They work vendor-neutral in any school AI; the app calls no AI interface.

## Open source and licences (dual licensing)

- **Web app source code:** **GNU General Public License v3.0 only (`GPL-3.0-only`)**.
  Source repository: `https://github.com/ChristianHaake/PruefungsideenCreator`
- **Educational OER content and model adaptations:** **Creative Commons Attribution-ShareAlike 4.0 International (`CC BY-SA 4.0`)**. This includes the adapted OER parts in the AI skills (task remix 5×4); the app source code remains `GPL-3.0-only`.

### Sources & references

- **Task remix 5×4 (v2.2):** Adapted from Hauke Pölert (*unterrichten.digital*, `CC BY-SA 4.0`), based on Manuel Flick's 3×3 task remix (`CC BY 4.0`).
- **Didactic foundations & AI settings:** Haake, Christian & Hegermann, Sarah (2025): Open Educational Resources publications on Zenodo (including modern assessment and AI-supported exam culture).
- **Legal reference framework:** Usable across regions and countries; the general basic and working decrees of the Lower Saxony Ministry of Education (VORIS status) serve as a concrete reference example.

## Responsibility

A project by Christian Haake ([haak3.de](https://haak3.de/)).

Contact for questions and feedback: [apps@haak3.de](mailto:apps@haak3.de).
