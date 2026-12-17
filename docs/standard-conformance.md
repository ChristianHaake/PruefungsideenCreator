# haak3 Standard Conformance

Standard:
https://git.2p4.org/Christian/Agent-Memory/src/branch/main/25_Development/standards/haak3-webapps

Standard version: `1.2.0-draft`

Creator reference commit (`creator-source.lock.json`): `599dc4d59dfb52785d986decc53235a838a15af5`

Last reviewed: `2026-12-17`

## Exceptions

### Catalogue and skill translations are AI drafts pending operator subject-matter review (#39)

```text
Rule: Language migration record (docs/app-adoption.md, docs/ui-patterns.md) — family target locale set comprises Deutsch, English, Français, Español, and Nederlands; a language may only be offered when UI, errors, status messages and required content pages are complete.
Reason: The catalogue-localisation epic (M5, #31–#36) ships text overlays for the 33-format catalogue, curricula (incl. competency labels and decree notes), remix/glossary/PDCA data, example projects, engine/prompt/export texts and both AI skill documents in de|en|fr|es|nl; German remains the canonical structure source and fallback. All non-German catalogue and skill texts are AI-generated drafts. They are complete and test-enforced (catalogue completeness, 5×4 skill parity, placeholder parity), but the operator subject-matter review per language (#39, including the terminology lists in docs/terminology-*.md) has not happened yet.
Scope: Overlay content under `src/data/locales/{en,fr,es,nl}/` and `skill/*/locales/{en,fr,es,nl}/SKILL.md`; the German canonical modules (`src/data/formatsCatalog.ts`, `src/data/curriculaNds.ts`, `src/data/remixAndGlossary.ts`, `src/data/exampleProjects.ts`, `src/data/catalogTexts.de.ts`, `skill/*/SKILL.md`) remain the operator-reviewed source.
Temporary or permanent: Temporary until operator sign-off of all four non-German languages (#39).
Review date: Before the next 1.0.0 follow-up step; operator schedules the #39 language review.
```

### AI-translated legal texts remain drafts pending operator approval

```text
Rule: docs/content-and-legal-pages.md — the operator reviews the German original and every translation before release; each non-German legal page carries the exact binding notice with a direct link to the German version.
Status: content/{agb,datenschutz,impressum}.md and content/en|fr|es|nl/{agb,datenschutz,impressum}.md are fully populated with the operator's § 5 DDG / § 18 Abs. 2 MStV address and Cloudflare Workers Assets / Art. 6 Abs. 1 lit. f GDPR details (dated 2026-12-17). Each non-German legal page preserves the exact notice wording from docs/creator/abnahme.md and links to the German page via ?lang=de. Final operator release sign-off (#24) remains open before 1.0.0 production rollout.
Scope: `content/{en,fr,es,nl}/{agb,datenschutz,impressum}.md`.
Temporary or permanent: Temporary until operator approval.
```

## App-specific decisions

- **Canonical app name and domain:** The app uses `PruefungsideenCreator` with planned production domain `https://pic.haak3.de` and stage domain `https://stage.pic.haak3.de`.
- **Navigation variant:** Uses the default Creator editor shell with persistent `CreatorInfoMenu` in the header (`44 × 44` CSS px trigger) and compact `CreatorFooter` (`haak3` credit, local-processing note, action-orange internal `Unterstützen` coffee link, `Weitere Apps`, and the public repository icon). The repository icon is enabled because the GitHub repository visibility was confirmed on `2026-12-16`.
- **Appearance:** The app follows the system colour scheme via `prefers-color-scheme` and offers no manual dark mode switch. Tokens live in `src/styles/tokens.css`; measured values are documented in `docs/contrast-dark-mode.md`.
- **Mobile filter drawer:** Below `960 px` CSS px the planner sidebar collapses behind the button `Filter anpassen`. The trigger exposes `aria-expanded`, `Escape` closes the panel and returns focus to the trigger. From `961 px` the split view stays unchanged.
- **Example library:** `src/data/exampleProjects.ts` holds five curated example projects. They load via `Projekt` → `Beispiel laden …`. Existing input is protected by a confirmation dialog.
- **Project backup format:** Editable backups use versioned `.pruefungsideen` JSON files (`format: "haak3.pruefungsideen"`). Since M5 (#31) the schema version is `2` (competencies as language-neutral IDs `<subject>:<stage>:<index>`, bookmark language markers). Schema `1` files stay readable and are migrated on read/load with a reported drop count; the writer always emits `schemaVersion: 2`. Corrupt-storage backup under `pic.project.corrupt-backup.v1` and intro state `pic.intro-seen.v1` stay unchanged.
- **Dual licensing:** Application source code is licensed under `GPL-3.0-only`; adapted OER model content (5×4 Aufgaben-Remix, Haake & Hegermann 2025 references) is licensed under `CC BY-SA 4.0` with attribution on `/ueber`.
- **Direct AI avoidance:** No AI vendor APIs are called. Vendor-neutral prompts for school-approved AI tools and two portable AI skills (`skill/pruefungsideen-ausarbeitung/SKILL.md`, `skill/pruefungsideen-config/SKILL.md`) are provided instead.
- **KI-Skill library (`/hilfe`):** Both skills are bundled statically at build time via Vite `?raw` imports in `src/content/skills.ts`. `src/components/SkillLibrary.tsx` offers copy, markdown download and a collapsed preview; no network request is triggered and `connect-src 'none'` in `public/_headers` stays unchanged. Download file names use the `<id>-SKILL.md` pattern so both files can share one folder in an external AI tool.
- **Skill content and language:** Both skills ship in `de|en|fr|es|nl` (via `skill/<id>/SKILL.md` and `skill/<id>/locales/<locale>/SKILL.md`, subject to operator review #39), stay provider-neutral (tools are described by tool type, no vendor binding) and contain the data-protection rule against personal student data. Adapted OER parts of the `pruefungsideen-ausarbeitung` skill (Aufgaben-Remix 5×4) remain `CC BY-SA 4.0`; app source code remains `GPL-3.0-only`.
- **Address convention:** Teacher-facing UI uses `du` (and localized equivalents); student-facing task prompts provide an explicit informal/formal toggle with localized labels (`de` `du/ihr` vs. `Sie`, `en` neutral/informal vs. formal, `fr` `tu/vous` vs. `vous`, `es` `tú/vosotros` vs. `usted/ustedes`, `nl` `je/jullie` vs. `u`) and localized task texts from the active catalogue.
- **Contact and feedback destinations:** Uses `apps@haak3.de`, the confirmed Creator brand profiles (`Christian Haake` on LinkedIn, `@_haake` on Instagram and Threads), and the assigned Creator Atlassian forms for bug reports and feature suggestions.
- **Analytics:** Disabled by default; `public/_headers` enforces `connect-src 'none'`. An alternative header template for Cloudflare Web Analytics is stored inactive under `variants/cloudflare-web-analytics/_headers`.
- **Legal review status:** `content/agb.md`, `content/datenschutz.md`, and `content/impressum.md` as well as `content/{en,fr,es,nl}/{agb,datenschutz,impressum}.md` are populated with complete operator and Cloudflare Workers Assets details (`2026-12-17`); every non-German legal page carries the exact binding notice directly under the title and links to the German version via `?lang=de`. Final operator sign-off (#24) remains open prior to `1.0.0` production release.
- **Export suite (`#10`–`#13`):** Local Markdown, DOCX and ODT exports share the neutral document model in `src/domain/exportDocument.ts`. DOCX uses a minimal OOXML writer, ODT an ODF 1.3 writer with stored first `mimetype` entry. Both load `fflate@0.8.4` (MIT) via dynamic import. The print path offers bookmark and full-view modes with an `@page` rule and a print-only header; `connect-src 'none'` stays unchanged.
- **Bookmark context update (`#13`):** `BookmarkEntry.updatedAt` is additive; files without the field stay valid, invalid values are discarded. The update runs through the undo/redo chain and reports via `CreatorStatus`.
- **Remix matrix (`#15`):** The 5×4 matrix is a `role="grid"` with `aria-pressed` buttons; picks write into `remix.coreMoveCode`, `remix.evidenceMoveCode`, and the AI-role filter, with a live coupling callout. The three constants follow the `#15` issue wording; the operator reviews the wording fachlich.
- **Overregional frame (`#18`):** The school form `allgemein` offers a subject-neutral frame without NDS decree paragraphs. NDS references remain as the labelled reference example in curricula data, prompts, and glossary.
- **i18n stage 2 (`#19`, `#20`):** `src/i18n/` provides complete `de|en|fr|es|nl` UI strings for chrome and components, a React context (`LocaleProvider`, `useT`) and persistence under `pic.locale.v1`; `document.documentElement.lang` follows the active locale and unknown locales resolve via browser language with `de` fallback. All seven content pages exist in all five locales; `?lang=<code>` applies a direct-link locale and is stripped after use. `formatExportDate` formats export dates locale-aware with `de` fallback.
- **Language switch:** The header `<select>` shows flags, localizes its label, and gives every `<option>` a `lang` attribute and full-name `aria-label`; the control measures at least `44×44` CSS px. Project state and `pic.project.v1` stay untouched across a language switch (covered by `tests/e2e/locale.spec.ts`).
- **Mirrored CreatorLanguageMenu:** `src/creator/CreatorShell.tsx` contains an unused `CreatorLanguageMenu`; because `src/creator/` is synced reference source it stays unmodified. Submitted upstream to `Agent-Memory/25_Development/inbox/` (`urn:uuid:1cde6638-629c-4147-ac38-44aae7bca4d5`) so the shared creator shell can adopt the standard-conformant language switch and retire this app-specific header control.
- **Stage delivery config:** `wrangler.jsonc` defines an explicit `assets` block and compatibility date under `env.stage` because Wrangler does not inherit top-level assets into environments. Commit `3db229d` was deployed to `https://stage.pic.haak3.de` on `2026-12-17` (version `c6eabb40-b254-4c4c-a757-1431aa0a691b`, build stamp `3db229dafeb48d5dc95f95e111e0f4b85609152e`) and verified live; production deployment of W5/W6 remains an operator gate.
- **Bundle split (`#22`):** `chunkSizeWarningLimit: 500` with rolldown `output.codeSplitting` for `formats`, `catalog-<locale>`, and `vendor`; `ContentPageView` (including `react-markdown`) loads via `React.lazy`, export writers via dynamic import. All chunks stay below `500 kB` with zero build warnings.
- **Catalogue localisation (M5, #31–#36):** German modules stay the canonical structure and code source (`id`, `fbgId`, criteria IDs, category, codes, stage order). Locale overlays under `src/data/locales/<locale>/` (`formats`, `curricula`, `remix`, `examples`, `texts`) carry the subject texts and are merged over the German base by `loadCatalog(locale)`; German is synchronously available as `deCatalog` fallback. Competencies carry deterministic language-neutral IDs (`<subject>:<stage>:<index>`, snapshot-tested). Engine, prompt, export and FBG output follow the active catalogue; FBG `language` uses the active locale while category/item IDs stay identical to `de` (schema v5 allows all five values). Bookmarks mark the language of their text (`locale`, `contextLocale`) and are never translated. Address conventions per locale: de du/Sie, en neutral/formal, fr tu/vous, es tú/usted, nl je/u. Locale catalogue chunks are split (`catalog-en/fr/es/nl`) and stay below `500 kB` (#22). Terminology decisions per language are documented in `docs/terminology-<locale>.md` and enforced by the 5×4 skill-parity test.
