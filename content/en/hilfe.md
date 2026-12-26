# Help

## What does PruefungsideenCreator do?

`PruefungsideenCreator` helps teachers, subject teams and learners design modern exam ideas and competency-based exam formats directly in the browser, review them and prepare them for classroom use.

## Quick start

1. Choose **school type**, **subject**, **grade** and optional **curriculum competencies** in the left planning panel.
2. Set **time frame**, **grouping**, **technology**, **AI role (`K01`–`K04`)**, **student address (`informal` / `formal`)** and the **sliders**.
3. Check the **framework note** above, open matching cards from the **37 exam formats** and, if needed, export a ready **Feedbackbogen-Generator config v5 (`.json`)** for [fbg.haak3.de](https://fbg.haak3.de/).
4. Use the **task remix 5×4** to rework existing tasks locally or copy a **school AI prompt** (telli, Fobizz, ChatGPT, Claude – never enter personal student data).
5. Collect your selection in the **bookmark list**, export it via `Export` (Markdown `.md`, print PDF, Word `.docx`, LibreOffice `.odt`) or save the full state via `Project` → `Save project (.pruefungsideen)`.

## School AI workflow

In the **AI skills for your school AI** section below this page, two skills are available to copy and download: the elaboration skill for task remix 5×4, assessment grids and optional `.pruefungsideen` drafts, and the config skill for valid `.pruefungsideen` project files.

1. Copy the skill or download it as an `.md` file and load it into your school AI.
2. Develop a task with school type, subject, grade, topic, AI role and address (informal or formal).
3. Import the generated `.pruefungsideen` file via `Project` → `Load project …`.

The skills are static text files; the app sends no data to AI services. Do not enter personal student data into external AI tools.

## Saving and opening projects

- **Automatic draft saving:** Changes are stored locally in your browser (`localStorage`, key `pic.project.v1`) so an accidental reload does not discard input.
- **Permanent backup (`Project` → `Save project`):** Downloads the current project as a versioned `.pruefungsideen` file to your device. Use project files for permanent backups or moving to another device.
- **Open project (`Project` → `Load project`):** Reads a saved `.pruefungsideen` or `.json` project file. The app validates the file before opening it; if it is corrupt or invalid, your current work stays unchanged. If input already exists, the app asks before overwriting it.

## Delete data

Via `Project` → `Reset` (with confirmation dialog) you delete the current draft and the local draft storage in this browser. Downloaded `.pruefungsideen` files on your device remain unaffected.

## Supported devices and files

- Current versions of Chromium/Chrome, Edge, Firefox and Safari (desktop, tablet and smartphone from `320` CSS pixels wide).
- Project files in the `.pruefungsideen` format (JSON, schema version `2`; older schema version `1` files are migrated automatically on load) up to `2 MB` file size.
- In private browsing mode or with blocked web storage, editing works during the open session; save your result before closing the tab via `Project` → `Save project`.

## Feedback

- [Report a bug (Atlassian form)](https://haak3.atlassian.net/jira/software/form/69a50efc-0474-445e-8f01-66eb6b747cc1)
- [Suggest a feature (Atlassian form)](https://haak3.atlassian.net/jira/software/form/50d4fc51-bff4-4e21-b46e-8fd987b90d24)

The feedback links open external Atlassian forms in a new tab. Do not send personal student data or confidential project files.

For general questions and privacy enquiries: [apps@haak3.de](mailto:apps@haak3.de).
