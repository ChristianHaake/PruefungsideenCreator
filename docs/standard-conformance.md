# haak3 Standard Conformance

Standard:
https://git.2p4.org/Christian/Agent-Memory/src/branch/main/25_Development/standards/haak3-webapps

Standard version: `1.2.0-draft`

Creator reference commit (`creator-source.lock.json`): `599dc4d59dfb52785d986decc53235a838a15af5`

Last reviewed: `2026-12-17`

## Exceptions

### Data catalogue, curriculum data, glossary and skill documents remain German

```text
Rule: Language migration record (docs/app-adoption.md, docs/ui-patterns.md) — family target locale set comprises Deutsch, English, Français, Español, and Nederlands; a language may only be offered when UI, errors, status messages and required content pages are complete.
Reason: i18n stage 2 (#19, #20) ships the full UI chrome, components and all seven content/legal pages in de|en|fr|es|nl. The 33-format catalogue, curriculum data, glossary/PDCA content and the two AI skill documents remain German until a dedicated catalogue-localisation epic with operator subject-matter review.
Scope: Content-page catalogue terms and generated task/prompt output from `src/data/formatsCatalog.ts`, `src/data/curriculaNds.ts`, `src/data/remixAndGlossary.ts`, `src/data/exampleProjects.ts`, and `skill/*/SKILL.md` plus glossary tooltips for German catalogue terms.
Temporary or permanent: Temporary.
Review date: Before the next 1.0.0 follow-up step or the catalogue-localisation epic; operator to schedule.
```

### AI-translated legal texts remain drafts pending operator approval

```text
Rule: docs/content-and-legal-pages.md — the operator reviews the German original and every translation before release; each non-German legal page carries the exact binding notice with a direct link to the German version.
Status: content/en|fr|es|nl/{agb,datenschutz,impressum}.md are AI translations based on the German draft dated 2026-12-16. They preserve the exact notice wording from docs/creator/abnahme.md and link to the German page via ?lang=de. They remain drafts until operator sign-off (Betreiber-Gate, see docs/review-checklist.md).
Scope: `content/{en,fr,es,nl}/{agb,datenschutz,impressum}.md`.
Temporary or permanent: Temporary until operator approval.
```

## App-specific decisions

- **Canonical app name and domain:** The app uses `PruefungsideenCreator` with planned production domain `https://pic.haak3.de` and stage domain `https://stage.pic.haak3.de`.
- **Navigation variant:** Uses the default Creator editor shell with persistent `CreatorInfoMenu` in the header (`44 × 44` CSS px trigger) and compact `CreatorFooter` (`haak3` credit, local-processing note, action-orange internal `Unterstützen` coffee link, `Weitere Apps`, and the public repository icon). The repository icon is enabled because the GitHub repository visibility was confirmed on `2026-12-16`.
- **Appearance:** The app follows the system colour scheme via `prefers-color-scheme` and offers no manual dark mode switch. Tokens live in `src/styles/tokens.css`; measured values are documented in `docs/contrast-dark-mode.md`.
- **Mobile filter drawer:** Below `960 px` CSS px the planner sidebar collapses behind the button `Filter anpassen`. The trigger exposes `aria-expanded`, `Escape` closes the panel and returns focus to the trigger. From `961 px` the split view stays unchanged.
- **Example library:** `src/data/exampleProjects.ts` holds five curated example projects. They load via `Projekt` → `Beispiel laden …`. Existing input is protected by a confirmation dialog.
- **Project backup format:** Editable backups use versioned `.pruefungsideen` JSON files (`format: "haak3.pruefungsideen"`, `schemaVersion: 1`) validated at runtime before state replacement, plus corrupt-storage backup under `pic.project.corrupt-backup.v1` and intro state `pic.intro-seen.v1`.
- **Dual licensing:** Application source code is licensed under `GPL-3.0-only`; adapted OER model content (5×4 Aufgaben-Remix, Haake & Hegermann 2025 references) is licensed under `CC BY-SA 4.0` with attribution on `/ueber`.
- **Direct AI avoidance:** No AI vendor APIs are called. Vendor-neutral prompts for school-approved AI tools and two portable AI skills (`skill/pruefungsideen-ausarbeitung/SKILL.md`, `skill/pruefungsideen-config/SKILL.md`) are provided instead.
- **KI-Skill library (`/hilfe`):** Both skills are bundled statically at build time via Vite `?raw` imports in `src/content/skills.ts`. `src/components/SkillLibrary.tsx` offers copy, markdown download and a collapsed preview; no network request is triggered and `connect-src 'none'` in `public/_headers` stays unchanged. Download file names use the `<id>-SKILL.md` pattern so both files can share one folder in an external AI tool.
- **Skill content and language:** Skill texts remain German by documented exception (catalogue-localisation epic pending), provider-neutral (tools are described by tool type, no vendor binding) and contain the data-protection rule against personal student data. Adapted OER parts of the `pruefungsideen-ausarbeitung` skill (Aufgaben-Remix 5×4) remain `CC BY-SA 4.0`; app source code remains `GPL-3.0-only`.
- **Address convention:** Teacher-facing UI uses `du`; student-facing task prompts provide an explicit `du / ihr` vs. `Sie` toggle with localized labels (en informal/formal, fr tutoiement/vouvoiement, es tú/usted, nl je/u vs. u). Task texts generated from the German catalogue remain German (documented catalogue exception).
- **Contact and feedback destinations:** Uses `apps@haak3.de`, the confirmed Creator brand profiles (`Christian Haake` on LinkedIn, `@_haake` on Instagram and Threads), and the assigned Creator Atlassian forms for bug reports and feature suggestions.
- **Analytics:** Disabled by default; `public/_headers` enforces `connect-src 'none'`. An alternative header template for Cloudflare Web Analytics is stored inactive under `variants/cloudflare-web-analytics/_headers`.
- **Legal review status:** `content/agb.md`, `content/datenschutz.md`, and `content/impressum.md` contain draft operator templates and are marked as unapproved drafts until operator sign-off. The `content/{en,fr,es,nl}/` legal translations are AI-generated drafts based on the German draft dated `2026-12-16`; each carries the exact binding notice from `docs/creator/abnahme.md` directly under the title and links to the German version via `?lang=de`. Operator review of the German original and every translation remains an open gate.
- **Export suite (`#10`–`#13`):** Local Markdown, DOCX and ODT exports share the neutral document model in `src/domain/exportDocument.ts`. DOCX uses a minimal OOXML writer, ODT an ODF 1.3 writer with stored first `mimetype` entry. Both load `fflate@0.8.4` (MIT) via dynamic import. The print path offers bookmark and full-view modes with an `@page` rule and a print-only header; `connect-src 'none'` stays unchanged.
- **Bookmark context update (`#13`):** `BookmarkEntry.updatedAt` is additive; files without the field stay valid, invalid values are discarded. The update runs through the undo/redo chain and reports via `CreatorStatus`.
- **Remix matrix (`#15`):** The 5×4 matrix is a `role="grid"` with `aria-pressed` buttons; picks write into `remix.coreMoveCode`, `remix.evidenceMoveCode`, and the AI-role filter, with a live coupling callout. The three constants follow the `#15` issue wording; the operator reviews the wording fachlich.
- **Overregional frame (`#18`):** The school form `allgemein` offers a subject-neutral frame without NDS decree paragraphs. NDS references remain as the labelled reference example in curricula data, prompts, and glossary.
- **i18n stage 2 (`#19`, `#20`):** `src/i18n/` provides complete `de|en|fr|es|nl` UI strings for chrome and components, a React context (`LocaleProvider`, `useT`) and persistence under `pic.locale.v1`; `document.documentElement.lang` follows the active locale and unknown locales resolve via browser language with `de` fallback. All seven content pages exist in all five locales; `?lang=<code>` applies a direct-link locale and is stripped after use. `formatExportDate` formats export dates locale-aware with `de` fallback.
- **Language switch:** The header `<select>` shows flags, localizes its label, and gives every `<option>` a `lang` attribute and full-name `aria-label`; the control measures at least `44×44` CSS px. Project state and `pic.project.v1` stay untouched across a language switch (covered by `tests/e2e/locale.spec.ts`).
- **Mirrored CreatorLanguageMenu:** `src/creator/CreatorShell.tsx` contains an unused `CreatorLanguageMenu`; because `src/creator/` is synced reference source it stays unmodified. Upstream request to Agent-Memory: extend the shared creator shell/menu with the standard-conformant language switch so this app-specific header switch can be retired.
- **Stage delivery config:** `wrangler.jsonc` defines an explicit `assets` block and compatibility date under `env.stage` because Wrangler does not inherit top-level assets into environments. Commit `3db229d` was deployed to `https://stage.pic.haak3.de` on `2026-12-17` (version `c6eabb40-b254-4c4c-a757-1431aa0a691b`, build stamp `3db229dafeb48d5dc95f95e111e0f4b85609152e`) and verified live; production deployment of W5/W6 remains an operator gate.
- **Bundle split (`#22`):** `chunkSizeWarningLimit: 500` with rolldown `advancedChunks` for `formats` and `vendor`; `ContentPageView` (including `react-markdown`) loads via `React.lazy`, export writers via dynamic import. All chunks stay below `500 kB`.
