# Entwicklung und Prüfstatus

## Stand 2026-12-19 (UI/UX-Überarbeitung: vier Schritte, Karten, Defektkorrekturen)

| Bereich | Stand |
| --- | --- |
| Arbeitsfläche | Vier Schritte (`Rahmen`, `Formate`, `Remix`, `Merkliste`) als `role="tablist"` mit Pfeiltasten, `Home`/`End`; aktiver Schritt in `?schritt=…` (`pushState`/`popstate`), reiner UI-Zustand ohne Undo und ohne `pic.project.v1` |
| Kontextleiste | Sticky unter dem Header: Kontext, Trefferzahl, `Rückgängig`/`Wiederherstellen`, `Projekt`- und `Exportieren`-Menü. Ersetzt die Aktionsleiste am Seitenende |
| Karten | Nur Entscheidungsrelevantes auf der Karte (Kurzbeschreibung, höchstens drei Gründe oder Warnungen, eine Kopplungszeile); Details im Dialog, drei Nebenaktionen im Überlaufmenü; Raster mit `align-items: start`; Glossarverweise nur beim ersten Vorkommen je Karte (maximal fünf) |
| Entfernte Elemente | Mobiler Filter-Drawer samt Escape-Logik, `.filter-bar`, `.planner-sidebar-wrapper`, `.project-action-bar`, Glossarliste am Seitenende, PDCA im Hauptbereich |
| Glossar | Panel mit Suche aus dem Header; Inline-Begriffe öffnen weiterhin den Definitionsdialog, „Im Glossar öffnen“ positioniert das Panel auf dem Begriff |
| Defektkorrekturen | Zweistufiger Fokusring (`--focus` + `--focus-halo`), kein `overflow: hidden` mehr an `.seg-group`, `--accent-text` für `.deck-count`/`.pdca-card strong` im Dark Mode, Druck setzt Farbtoken auf helle Werte, `html { font-size: 100% }`, Ziele ≥ 44 px (Glossarbegriffe ≥ 24 px), ein Layout-Umbruchpunkt bei 960 px, `overflow-wrap: anywhere` für `pre`, `theme-color` und `color-scheme` in `index.html` |
| Texte | Ein Verb fürs Merken („merken“/„gemerkt“), ein Name für den Arbeitsbereich („Arbeitsbereich“), „Wiederherstellen“ statt „Wiederholen“, „Kopplungs-Check“, „KI-Rolle (Setzung)“, keine Richtungsangaben, Speichern nur einmal, Bestätigung vor dem Überschreiben durch „Mit Beispiel starten“, Statusmeldungen für stille Pfade |
| Prüfungen | `npm run verify` Exit `0` (`2026-12-19`): Lint `0` Warnungen, Typecheck Exit `0`, Unit-Tests `17` Dateien / `179` Tests, Build Exit `0` (größter Chunk `index` `326.87 kB` < `500 kB`), `test:contrast` `50` Prüfungen / `0` Abweichungen, `test:e2e` `41/41` Chromium-Tests (davon `9` in `tests/e2e/work-surface.spec.ts`) |
| Manuelle Sichtprüfung (lokal, Preview-Build) | `1280 × 800 px` und `390 × 844 px`, je vier Schritte: Kontextleiste nach dem Scrollen an `0 px`, Kartenraster `3`/`1` Spalten ohne Streckung (Höhenabweichung `22 px` in der ersten Reihe bei `1280 px`, Kartenhöhen `480`–`502 px`), Deckhöhe `1607 px` bei `1280 px`, keine horizontale Überlauf. Fokussierbare Elemente vor der ersten Karte: `11` (Grenzwert `15`), Glossarbegriffe je Karte maximal `5`. Noch nicht am Stage-Stand geprüft |
| Offen | Merge nach `main`, Produktions-Deploy und Live-Verifikation bleiben Betreiber-Entscheidung; Geräteprüfungen `B-1`–`B-7` und die Prüfung am Stage-Stand bei 1280 px und 390 px stehen aus |

## Stand 2026-12-17 (Wellen W0–W6 + M3 + M5 + Release-1.0.0-Vorbereitung; Commit `5816735` auf `main` & Stage deployt)

| Bereich | Stand |
| --- | --- |
| Lokale Prüf-Runtime | Node.js `v26.8.1`, npm `11.19.0` (Ziel-Runtime jetzt `22.23.3`) |
| W0 (`feat/m1-closeout`) | `npm run typecheck`, `npm run lint`, `npm run test` (`40/40`), `npm run test:contrast` (`44`, `0` Abweichungen), `npm run build`, `npm run test:e2e:chromium` (`18`) — alle Exit `0` |
| W1 Export-Suite (`#10`–`#13`) | `markdownExport`, `docxExport`, `odtExport` mit `fflate@0.8.4` (MIT, dynamischer Import); Druckmodi `merkliste`/`gesamt` mit `@page` und `.print-header`; Merklisten-Kontext-Update mit `updatedAt`; 6 Menüeinträge; Tests: `13` Export-Tests, E2E `exports.spec.ts` (`3`) — Exit `0` |
| W2 Remix (`#15`) | `REMIX_CONSTANTS` auf Issue-Fassung umgestellt (Kriterientransparenz, Quellen-/KI-Transparenz, Eigenleistung); tastaturbedienbare 5×4-Matrix mit `aria-pressed`, `role="grid"` und Live-Kopplungs-Ampel; `fbgExport.test.ts` deckt alle `33` Formate ab; `#16`-Prüfliste als Issue-Kommentar (Betreiber-Gate) |
| W3 (`#18`, `#19`, `#20`) | Schulform `allgemein` mit 25 Fächern und sachlichem Rahmen ohne NDS-Paragrafenpflicht; NDS-Wordschweif in UI, Prompts und Glossar neutralisiert; i18n Stufe 1 (`src/i18n/`), Sprachumschalter, `pic.locale.v1`, 5 Locales für UI-Chrome; `content/en/` mit 7 Seiten, `fr`/`es`/`nl` fallen auf Deutsch zurück (getestet) |
| W4 (`#22`–`#24`) | `chunkSizeWarningLimit: 500`, `advancedChunks` (rolldown): `index` `174.92 kB`, `vendor` `230.88 kB`, `formats` `110.58 kB`, `ContentPageView` lazy `184.68 kB`, Export-Chunks dynamisch — keine Chunk-Warnung; `workshop.spec.ts` (`3` Tests); `wrangler.jsonc` mit Produktionsroute `pic.haak3.de` |
| W5 (`#17`, `#19`, `#20`) | i18n Stufe 2: UI-Chrome und Komponenten in `de|en|fr|es|nl` über Locale-Context, alle sieben Inhaltsseiten in allen fünf Locales (`content/{fr,es,nl}/` mit 21 neuen Dateien), Rechtsübersetzungen mit exaktem Verbindlichkeitshinweis und Direktlink (`?lang=de`), standardkonformer Sprachumschalter (Flaggen, `lang`, `aria-label`, `44×44`), locale-abhängiges Exportdatum, Kontakt/Unterstützung vollständig Markdown-getrieben; `src/data/*` und `skill/*` bleiben dokumentiert deutsch |
| W6 (`#21`, `#24`) | Gates: `verify` enthält `test:contrast`; `smoke-production.mjs` prüft zusätzlich `cross-origin-resource-policy`, `strict-transport-security` und `connect-src 'none'`; `wrangler.jsonc` `env.stage` mit eigenem `assets`-Block und `compatibility_date`; CHANGELOG und Review-Checkliste aktualisiert; Version bleibt `0.1.0` und 1.0.0-Eintrag bleibt bis zu den Betreiber-Gates vorbereitet |
| Gesamtprüfung nach W5/W6 (`2026-12-17`) | `npm run verify` Exit `0`: `lint` `0` Warnungen, `typecheck` Exit `0`, `test` `13` Dateien / `80` Tests, `build` Exit `0` (größter Chunk `index` `281.97 kB`, `vendor` `229.81 kB`, `formats` `110.58 kB`, `ContentPageView` lazy `179.45 kB`; keine Chunk-Warnung über `500 kB`), `test:contrast` `44` Prüfungen / `0` Abweichungen, `test:e2e` `29` Tests (inklusive neuer `tests/e2e/locale.spec.ts` mit `3` Tests). `app-version` im Build ist `0.1.0` |
| M3-Validierung & M5-Gesamtprüfung (`2026-12-17`, Branch `feat/m5-katalog-lokalisierung`) | Syntax-/Referenzfehler in `catalog.test.ts` und `catalogLanguage.test.ts` sowie Sprach-Badge-Logik in `BookmarkSection.tsx` behoben; M3 (`#17`–`#20`) nachgeschärft (zielsprachliche Ansprache-Labels in `src/i18n/ui.ts`, überregionale & Schema-2-konforme Fassung von `content/{de,en,fr,es,nl}/{ueber,hilfe}.md`, `docs/standard-conformance.md`). `npm run verify` Exit `0` (`lint` `0` Warnungen, `typecheck` Exit `0`, `test` `17` Dateien / `168` Tests, `build` Exit `0` mit größtem Chunk `index` `328.08 kB` < `500 kB`, `test:contrast` `44`/`0`, `test:e2e` `30/30` Tests). Epics `#1` und `#9` auf GitHub geschlossen |
| Merge und CI (`main`) | Pull Request `#29` gemergt (`798d6f2`); CI-Lauf `49937179472` auf `main` erfolgreich (Verify-Gate mit `26` E2E-Tests) |
| Produktions-Deploy | `BUILD_COMMIT=798d6f2… npm run build` Exit `0`; `npx wrangler deploy --env="" --domains pic.haak3.de --tag 798d6f2` Exit `0`, Version `affa49f8-a33b-4beb-a84a-3e1b15e7bdd9` |
| Live-Verifikation Produktion | Alle 8 Routen auf `https://pic.haak3.de` liefern HTTP `200`; `build-commit` ist `798d6f20a2ccd0f2cafdc02c95365802cf1a51cd`; Security-Header inklusive `connect-src 'none'` entsprechen `public/_headers`. Prüfung per `curl --resolve` gegen den Cloudflare-Edge (`104.21.16.228`) |
| Smoke-Produktion (`2026-12-17`) | `npm run smoke:production -- https://pic.haak3.de` Exit `0`: Startseite und alle sieben Routen HTTP `200`, alle geprüften Header inklusive `cross-origin-resource-policy`, `strict-transport-security` und `connect-src 'none'` bestanden. Die frühere DNS-Failure-Angabe ist nicht reproduzierbar |
| Release-1.0.0-Vorbereitung (`2026-12-17`, Commit `5816735`) | Alle 15 Rechtstexte (`content/{agb,datenschutz,impressum}.md` + `content/{en,fr,es,nl}/`) vollständig mit Betreiber- (§ 5 DDG, § 18 Abs. 2 MStV) und Cloudflare-Workers-Assets-Angaben befüllt (`#24`); 5-Sprachen- & FBG-2.2-Prüfgenerator `scripts/generate-review-tables.mjs` (`npm run review:tables`, `33/33` Formate, `0` Kriterienfehler) für `#16` & `#39` ergänzt; `vite.config.ts` auf `output.codeSplitting` migriert (`0` Build-Warnungen); `Agent-Memory/20_Projects/PruefungsideenCreator.md` aktualisiert und `LanguageSwitch`-Pattern in `25_Development/inbox/` eingereicht (`urn:uuid:1cde6638-629c-4147-ac38-44aae7bca4d5`, `okf_lint` `0` Fehler). `npm run verify` Exit `0` (`168` Unit-Tests, `30` E2E-Tests, Kontrast `44`/`0`). GitHub Actions CI `50055604400` (Node `22`) `success`. Stage `https://stage.pic.haak3.de` auf Version `7e822841-081e-4c5f-9b38-56aa70d04800` deployt: Stage-Smoke Exit `0`, Live-Playwright (`locale.spec.ts` + `shell.spec.ts`) `5/5` bestanden |
| Offene Betreiber-Gates | Rechtliche Endfreigabe (AGB, Datenschutz, Impressum und alle KI-Übersetzungen), Geräteprüfungen `B-1`–`B-7`, Cloudflare-„Workers Builds“-Check, Rollback-Build-Festlegung, Produktions-Deploy der W5/W6-Änderungen; solange offen bleibt die Version `0.1.0` und 1.0.0 unveröffentlicht |

## Historisch: Stand 2026-12-16

| Bereich | Stand (2026-12-16) |
| --- | --- |
| Ziel-Runtime (CI & `.node-version`) | Node.js `22.23.3` (`>=22.19.0 <23`), npm `>=10` |
| Lokale Prüf-Runtime in dieser Sitzung | Node.js `v26.8.1`, npm `11.19.0` (Abweichung zur Ziel-Runtime `22.x`; CI nutzt Node `22`) |
| Installation (`npm install`) | In dieser Sitzung nicht erneut ausgeführt; Abhaengigkeiten unveraendert aus dem Bestand vom `2026-12-16` |
| Creator-Referenz-Sync (`scripts/sync-creator.mjs`) | Erfolgreich (`node scripts/sync-creator.mjs /Users/christianhaake/Gitea/Agent-Memory 599dc4d59dfb52785d986decc53235a838a15af5`, Exit `0`, `Changed files including ledger: 0`) |
| Statische Prüfungen (`npm run typecheck`, `npm run lint`) | Erfolgreich (Exit `0`, `0` Warnungen). Ein vorbestehender Fehler in `src/components/GlossaryText.tsx` (`react-hooks/immutability`) wurde behoben |
| Unit- und Komponententests (`npm run test`) | Erfolgreich (Exit `0`, `6` Testdateien, `40/40` Tests bestanden); neu: `src/content/skills.test.ts` (Frontmatter, Datenschutz, Ansprache, Anbieterneutralität, 5×4-Parität, JSON-Validierung) und `src/components/SkillLibrary.test.tsx` |
| Kontrastpruefung (`npm run test:contrast`) | Erfolgreich (Exit `0`, `44` Pruefungen, `0` Abweichungen). Protokoll in `docs/contrast-dark-mode.md` |
| Produktionsbuild (`npm run build`) | Erfolgreich (Exit `0`, `dist/assets/index-*.js` `666.73 kB`, Chunk-Warnung ueber `500 kB`) |
| Browser-E2E (`npm run test:e2e:chromium`) | Erfolgreich (Exit `0`, `18` Tests bestanden, davon `2` neue Tests in `tests/e2e/skills.spec.ts` fuer Kopieren, Download, Vorschau und `320 px` ohne Ueberlauf). Chromium wurde lokal ueber `npx playwright install chromium` installiert |
| KI-Skills (Epic `#6`) | Umgesetzt und geprueft: `skill/pruefungsideen-ausarbeitung/SKILL.md`, erweitertes `skill/pruefungsideen-config/SKILL.md`, statische Bündelung in `src/content/skills.ts`, Bibliothek in `src/components/SkillLibrary.tsx` auf `/hilfe`; `connect-src 'none'` unveraendert |
| Barrierefreiheitspruefung | Erfolgreich (Accessibility-Baum und 200-Prozent-Zoom automatisiert geprueft, `11` neue Tests in `tests/e2e/a11y.spec.ts`). Protokoll in `docs/accessibility-pruefung.md`; Geraetepruefung bleibt offen |
| Befund F-1 (Fokusrueckgabe) | Behoben: Nach dem Schliessen des Dialogs `Beispielprojekt laden` kehrt der Fokus zum Ausloeser des Projektmenues zurueck (`src/App.tsx`) |
| Live-Verifikation Produktion | Erfolgreich: Alle oeffentlichen Routen auf `https://pic.haak3.de` liefern HTTP `200`; `build-commit` ist `426d31f6d5041f79fcc05615a8e34998a4e06ece`. Pruefung per `curl --resolve` gegen den Cloudflare-Edge (`104.21.16.228`) |
| Merge und CI (`main`) | Pull Request `#25` gemergt (Merge-Commit `5a9e842`); CI-Lauf `49904253524` auf `main` erfolgreich (Verify-Gate mit `5` Playwright-Tests) |

## Vorgehen bei Pruefungen

1. Pruefe die aktive Node- und npm-Version (`node -v`, `npm -v`) und dokumentiere Abweichungen zur Ziel-Runtime `22.x`.
2. Fuehre nach Codeaenderungen `npm run lint`, `npm run typecheck`, `npm run test` und `npm run build` aus.
3. Installiere fuer lokale Browser-Vertragstests einmalig `npx playwright install chromium` und fuehre `npm run test:e2e:chromium` aus.
4. Pruefe die Kontrastverhaeltnisse mit `npm run test:contrast`. Das Skript liest `src/styles/tokens.css` und veraendert nichts.
5. Stoppe laufende `vite preview`-Prozesse vor einem erneuten `npm run build`.
6. Dokumentiere nicht ausgefuehrte Pruefungen ausdruecklich.
