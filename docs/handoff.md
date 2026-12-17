# Agent Handoff: `PruefungsideenCreator`

Stand: `2026-12-17` (W0–W4 in Produktion; W5–W6 + M3 + M5 + Rechtstexte/Prüfgenerator als Commit `5816735` auf `main`, CI `50055604400` grün und auf Stage `stage.pic.haak3.de` Version `7e822841-081e-4c5f-9b38-56aa70d04800` live verifiziert; Betreiber-Endabnahme offen)

## 0. Stand nach den Umsetzungswellen (2026-12-17)

Die Wellen W0–W4 des Ausplanungsplans sind über Pull Request `#29` gemergt (`main` = `798d6f2`) und am 2026-12-17 deployt worden.
Künftige Merges und Deploys brauchen weiterhin die ausdrückliche Freigabe des Betreibers.

| Welle | Inhalt | Stand |
| --- | --- | --- |
| W0 | M1-Abschluss: sechs Prüfungen Exit `0`; Issues `#2`–`#5` mit Nachweis geschlossen; Live-Smoke-Angabe korrigiert | Erledigt |
| W1 | Export-Suite `#10`–`#13`: Markdown, DOCX/ODT (`fflate`), Druckmodi, Merklisten-Update mit `updatedAt`; 6 Export-Menüeinträge | Erledigt |
| W2 | `#15`: Konstanten auf Issue-Fassung, 5×4-Matrix mit Live-Ampel; `#16`: Prüfliste als Issue-Kommentar (Betreiber-Gate offen) | Erledigt, Gate offen |
| W3 | `#18` Schulform `allgemein`, `#19` i18n Stufe 1, `#20` `content/en/` + Locale-Fallback (`fr`/`es`/`nl` offen) | Erledigt, Teilumfang |
| W4 | `#22` Chunks < `500 kB`, `#23` `workshop.spec.ts`, `#24` Produktionsroute in `wrangler.jsonc`; Stage-Worker und Rechtstexte bleiben Betreiber-Gates | Erledigt, Gates offen |
| W5 | `#17`, `#19`, `#20`: i18n Stufe 2 für `de|en|fr|es|nl` (UI, Komponenten, sieben Inhalts- und Rechtsseiten je Sprache, Rechtshinweise mit Direktlink, standardkonformer Sprachumschalter, locale-abhängiges Exportdatum) | Als Commit `3db229d` umgesetzt und auf Stage verifiziert; Übersetzungen der Rechtstexte bleiben Entwürfe bis Betreiber-Freigabe |
| W6 | `#21`, `#24`: `verify` mit `test:contrast`, Smoke um HSTS/CORP/`connect-src` erweitert, Stage-`assets`-Block in `wrangler.jsonc`, CHANGELOG und Checkliste/Doku aktualisiert | Stage deployt und live verifiziert; Version bleibt `0.1.0`, Produktions-Deploy bleibt Betreiber-Gate |
| M3 + M5 | `#17`–`#20` & `#30`–`#38`: M3 vollständig validiert & nachgeschärft; M5 (`#31`–`#38`) als Merge-Commit `c147693` auf `main` gepusht, GitHub Actions CI `50046779768` (Node 22) grün, auf Stage `stage.pic.haak3.de` deployt (Version `fdda4ac3-9619-42cf-87c5-b698b2e796cf`) und live verifiziert (Smoke Exit `0`, Live-`locale.spec.ts` `4/4`). Issues `#1`, `#9`, `#17`, `#19`, `#20`, `#31`–`#38` geschlossen | Auf `main` & Stage live; `#16`, `#24`, `#39` sowie Produktions-Deploy bleiben Betreiber-Gates |

Prüfnachweise: `docs/development.md` (Abschnitt Stand 2026-12-17). W5/W6: `npm run verify` Exit `0` (`80` Unit-Tests, `29` E2E-Tests inklusive `locale.spec.ts`, Kontrast `44`/`0`), `npm run smoke:production -- https://pic.haak3.de` Exit `0`; Commit `3db229d`, Stage-Deploy `2026-12-17` (Version `c6eabb40-b254-4c4c-a757-1431aa0a691b`), Stage-Smoke Exit `0`, Live-`locale.spec.ts` `3/3` bestanden. Kein Push in diesem Schritt.
Abweichung zum Plan: Das Export-Menü zeigt sechs Einträge, der Plantext nannte sieben; der FBG-Export bleibt pro Karteikarte.
Abweichung zu `#24`: keine. Befund Cloudflare-Integration: Der Check „Workers Builds: pruefungsideencreator“ schlaegt bereits auf dem `main`-Kopf (`8eca96c`) fehl, also unabhaengig von diesem Branch und unabhaengig von der `wrangler.jsonc`-Route. Pruefung im Cloudflare-Dashboard ist ein Betreiber-Gate. Die Produktionsroute bleibt zusaetzlich per CLI (`--domains pic.haak3.de`) gesetzt.

## 1. Projektkontext und Arbeitsbereich

| Feld | Wert |
| --- | --- |
| Arbeitsverzeichnis | `/Users/christianhaake/Git-Repos/PruefungsideenCreator` |
| GitHub-Repository | `https://github.com/ChristianHaake/PruefungsideenCreator` (`PUBLIC`) |
| Live-URL | `https://pic.haak3.de` (veröffentlicht am `2026-12-16`) |
| Stage-URL | `https://stage.pic.haak3.de` (Commit `5816735`, Version `7e822841-081e-4c5f-9b38-56aa70d04800`, deployt `2026-12-17`) |
| Cloudflare Worker | `pruefungsideencreator` |
| Aktive Produktionsversion | `affa49f8-a33b-4beb-a84a-3e1b15e7bdd9`, Tag `798d6f2` (Deploy 2026-12-17) |
| Build-Commit | `798d6f20a2ccd0f2cafdc02c95365802cf1a51cd` |
| Standard-Referenz | `/Users/christianhaake/Gitea/Agent-Memory/25_Development/standards/haak3-webapps` (`1.2.0-draft`) |
| Creator-Lock-Commit | `599dc4d59dfb52785d986decc53235a838a15af5` (`creator-source.lock.json`) |
| Git-Arbeitszustand | `main` auf `5816735` (gepusht nach `origin/main`), sauber; alle 15 Rechtstexte ausgefüllt + `npm run review:tables` bereit; Produktions-Deploy & `1.0.0`-Bump brauchen ausdrückliche Freigabe |

## 2. Verbindliche Leitplanken

1. Lies vor Codeänderungen `AGENTS.md`, `README.md`, `docs/project.md`, `docs/rules.md`, `docs/architecture.md` und `docs/language.md`.
2. Ändere keine Dateien in `src/creator/`, `tests/creator/` oder `docs/creator/abnahme.md`.
3. Baue keine direkte KI-API-Anbindung ein; behalte `connect-src 'none'` in `public/_headers` bei.
4. Verweise nicht auf unveröffentlichte interne NLQ-Entwürfe; zitiere ausschließlich veröffentlichte OER-Quellen (Haake & Hegermann 2025, Hauke Pölert 5×4 v2.2, Manuel Flick 3×3).
5. Wahre das Dual-Licensing-Modell: `GPL-3.0-only` für Quellcode und `CC BY-SA 4.0` für adaptierte OER-Inhalte.
6. Nutze in der App-Oberfläche `du`; biete für erzeugte Schüleraufgaben eine Umschaltung zwischen `du / ihr` und `Sie`.
7. Halte für Doku, Issues, PRs, Commits und Handoffs die Regeln aus `docs/language.md` ein.
8. Melde ausschließlich tatsächlich ausgeführte Prüfungen mit Befehl, Umgebung, Exit-Code und Prüfgrenzen.

## 3. Verifizierter Ist-Stand

Das MVP der Anwendung läuft vollständig lokal im Browser und umfasst folgende Module:

| Pfad | Inhalt |
| --- | --- |
| `src/data/curriculaNds.ts` | 9 allgemeinbildende Schulformen Niedersachsen, 25 Fächer, getaggte KC-Kompetenzen, VORIS-Erlasshinweise |
| `src/data/formatsCatalog.ts` | 33 Prüfungsformate mit `taskDu`, `taskSie`, 5 Schritten, Beispiel, Fachhinweisen, FBG-Kriterien |
| `src/data/exampleProjects.ts` | 5 kuratierte Beispielprojekte (OBS, GS, Gym, IGS, Oberstufe) mit Überschreibschutz über `Projekt` → `Beispiel laden …` |
| `src/data/remixAndGlossary.ts` | 4K, 6 Kategorien, 5×4-Dimensionen, 3 Konstanten, 10 Schieberegler, PDCA, 31 Glossarbegriffe |
| `src/domain/plannerEngine.ts` | Scoring (`fitPercent`), Kopplungs-Check (`Eigenleistung` × `KI-Rolle`), lokaler 5×4-Remix |
| `src/domain/fbgExport.ts` | Schema-v5-konformer JSON-Export für `https://fbg.haak3.de/` (`schemaVersion: 5`) |
| `src/domain/promptGenerator.ts` | Herstellerneutrale Prompts für Schul-KI (telli, Fobizz, ChatGPT, Claude) |
| `src/domain/projectCodec.ts` | Versioniertes `.pruefungsideen`-Format (`schemaVersion: 1`), Laufzeitvalidierung, 2-MB-Limit |
| `src/state/useProjectState.ts` | `localStorage` (`pic.project.v1`, `pic.project.corrupt-backup.v1`), Undo/Redo |
| `src/components/` | `PlannerSidebar`, `LegalBanner`, `RemixWorkshop`, `FormatDeck`, `BookmarkSection`, `GlossaryText`, `SkillLibrary`, `ContentPageView` |
| `src/styles/tokens.css` | Semantische Tokens für Light und Dark Mode (`prefers-color-scheme`), Kontrastprotokoll in `docs/contrast-dark-mode.md` |
| `src/content/skills.ts` | Statische Bündelung beider Skill-Dateien über Vite-`?raw`-Importe |
| `src/components/SkillLibrary.tsx` | Skill-Bibliothek in `/hilfe` mit Kopieren, Download (`.md`), 3-Schritte-Anleitung und Aufklappvorschau |
| `skill/pruefungsideen-config/SKILL.md` | KI-Skill zum Erzeugen und Prüfen gültiger `.pruefungsideen`-Dateien |
| `skill/pruefungsideen-ausarbeitung/SKILL.md` | Zweiter KI-Skill für Aufgaben-Remix 5×4, neue Aufgaben, Bewertungsraster und optionalen `.pruefungsideen`-Entwurf |

Die Anwendung ist seit `2026-12-16` unter `https://pic.haak3.de` veröffentlicht.
Der Worker `pruefungsideencreator` liefert Version `6a16ac72-cf9c-4bb3-b22a-054fb06da3e2` mit Tag `426d31f` zu `100 %` Traffic aus.
Die Custom Domain `pic.haak3.de` wurde beim Deploy angehängt.

### Zuletzt ausgeführte Prüfungen (Stand `2026-12-17`)

Lokale Umgebung des damaligen Prüflaufs: Node `v26.8.1`, npm `11.19.0`. Das aktuelle CI-Ziel steht in `.node-version`.

| Befehl | Umgebung | Ergebnis |
| --- | --- | --- |
| `npm run typecheck` | Lokale Sitzung | Exit `0` |
| `npm run lint` | Lokale Sitzung | Exit `0`, `0` Warnungen |
| `BUILD_COMMIT=426d31f6d5041f79fcc05615a8e34998a4e06ece npm run build` | Lokale Sitzung | Exit `0` (`dist/assets/index-*.js` ist `666.73 kB`, Chunk-Warnung > `500 kB`); HTML enthält `build-commit` |
| `npm run test` | Lokale Sitzung | Exit `0`, `6` Testdateien, `40/40` Tests bestanden |
| `npm run test:contrast` | Lokale Sitzung | Exit `0`, `44` Prüfungen, `0` Abweichungen |
| `node scripts/sync-creator.mjs /Users/christianhaake/Gitea/Agent-Memory 599dc4d59dfb52785d986decc53235a838a15af5` | Lokale Sitzung | Exit `0`, `Changed files including ledger: 0` |
| `npm run test:e2e:chromium` | Lokale Sitzung, Chromium lokal installiert | Exit `0`, `18` Tests bestanden (u. a. Skill-Bibliothek in `/hilfe`: Kopieren, Download, Vorschau, `320 px` ohne Überlauf) |
| GitHub Actions `verify` auf `main` | GitHub Actions, Node 22 | Exit `0`, Lauf `49923228408`, `verify` in `59 s`, `18` E2E-Tests bestanden |
| `npx wrangler deploy --env="" --domains pic.haak3.de --tag 426d31f --message "Deploy main 426d31f6d5041f79fcc05615a8e34998a4e06ece"` | Lokale Sitzung | Exit `0`, Version `6a16ac72-cf9c-4bb3-b22a-054fb06da3e2`, `100 %` Traffic laut `wrangler deployments list` |
| Live-Prüfung `https://pic.haak3.de` | Cloudflare-Edge über `curl --resolve` gegen `104.21.16.228` | `/`, `/hilfe`, `/ueber`, `/kontakt`, `/unterstuetzung`, `/agb`, `/datenschutz`, `/impressum` liefern HTTP `200`; `build-commit` ist `426d31f6d5041f79fcc05615a8e34998a4e06ece`; Skill-Titel ist im Bundle; CSP- und Security-Header entsprechen `public/_headers` |
| `npm run smoke:production -- https://pic.haak3.de` | Lokale Sitzung (`2026-12-17`) | Exit `0`: Startseite und sieben Routen HTTP `200`, Header inklusive `cross-origin-resource-policy`, `strict-transport-security` und `connect-src 'none'` bestanden. Die frühere Aussage, der lokale Router-Resolver löse `pic.haak3.de` nicht auf, ist nicht reproduzierbar |
| `npx wrangler deploy --env stage --domains stage.pic.haak3.de` | Lokale Sitzung (`2026-12-17`, Commit `3db229d`) | Exit `0`, Worker `pruefungsideencreator-stage`, Version `c6eabb40-b254-4c4c-a757-1431aa0a691b`, `100 %` Traffic laut `deployments list` |
| `npm run smoke:production -- https://stage.pic.haak3.de 3db229dafeb48d5dc95f95e111e0f4b85609152e` | Stage (`2026-12-17`) | Exit `0`: Startseite und sieben Routen HTTP `200`, `build-commit` `3db229dafeb48d5dc95f95e111e0f4b85609152e` gestempelt, Header inklusive HSTS, CORP und `connect-src 'none'` bestanden |
| `PLAYWRIGHT_BASE_URL=https://stage.pic.haak3.de npx playwright test tests/e2e/locale.spec.ts` | Stage (`2026-12-17`) | Exit `0`, `3/3` Tests bestanden (Sprachumschalter, Rechtshinweis mit DE-Link, Inhaltsseite/Rücklink) |

## 4. Bestätigte Produktentscheidungen

1. **KI-Skills (`#7`, `#8`):** Erstelle einen zweiten Skill (Fachkonferenz-Ausarbeitung / Aufgaben-Remix) und stelle beide Skills zuerst im `/hilfe`-Bereich zum Kopieren und Herunterladen bereit.
2. **Startreihenfolge:** Beginne direkt mit den App-Features; führe die fachliche Überarbeitung der 33 Formate parallel in `#16` fort.
3. **Export-Suite (`#10`–`#12`):** Implementiere lokale Exporte für Markdown (`.md`), PDF (Drucklayout), DOCX (`.docx`), ODT (`.odt`) und Projektdatei (`.pruefungsideen`) zusätzlich zum FBG-v5-Export.
4. **Merklisten-Aktualisierung (`#13`):** Zeige bei geändertem Kontext einen Hinweis samt Aktualisieren-Button und speichere den aktualisierten Stand (Text, Kontext, Zeitstempel) auch in der `.pruefungsideen`-Projektdatei.
5. **5×4-Matrix (`#15`):** Setze eine erste visuelle Iteration um; prüfe danach gemeinsam mit dem Nutzer die Weiterentwicklung.
6. **Mehrsprachigkeit & Überregionalität (`#18`–`#20`):** Öffne die App für Lehrkräfte außerhalb Niedersachsens (NDS-Erlass als Referenz) und setze alle 5 `haak3`-Zielsprachen (`de`, `en`, `fr`, `es`, `nl`) um.

## 5. GitHub-Projektplanung (`#1` bis `#24`)

Alle Epics, User Stories, Labels und Milestones liegen in `ChristianHaake/PruefungsideenCreator`:

| Milestone | Epic | User Stories |
| --- | --- | --- |
| `M1: Design-Audit, Mobile-UX & KI-Skills` | `#1` Design-Audit, Darstellung & Mobile-UX | `#2` Dark Mode, `#3` Mobile-Filter-Drawer, `#4` Beispielbibliothek, `#5` GitHub-Footer-Icon & `<search>`-Fix |
| `M1: Design-Audit, Mobile-UX & KI-Skills` | `#6` KI-Skills & Schul-KI-Workflow im Hilfe-Bereich | `#7` Zweiter KI-Skill, `#8` KI-Skills in `/hilfe` |
| `M2: Export-Suite (MD/PDF/DOCX/ODT) & 5×4-Remix` | `#9` Export-Suite & Merklisten-Aktualisierung | `#10` Markdown, `#11` DOCX/ODT, `#12` PDF-Druckmodus, `#13` Merklisten-Aktualisierung inkl. `.pruefungsideen` |
| `M2: Export-Suite (MD/PDF/DOCX/ODT) & 5×4-Remix` | `#14` Aufgaben-Remix 5×4 & 33 Formate | `#15` Visuelle 5×4-Matrix (Iteration 1), `#16` Fachliche Durchsicht der 33 Formate |
| `M3: Mehrsprachigkeit (5 Sprachen) & Überregionalität` | `#17` Mehrsprachigkeit & Überregionalität | `#18` Überregionale Rahmenoption, `#19` i18n (`de/en/fr/es/nl`), `#20` Lokalisierte Inhalts-/Rechtsseiten |
| `M4: QA, Performance, Rechtliches & Release 1.0.0` | `#21` Performance, E2E-QA & Release 1.0.0 | `#22` Code-Splitting (`< 500 kB`), `#23` Playwright-E2E & WCAG, `#24` Rechtstexte, Stage & Live-Smoke |

Epic `#1` ist über PR `#25` gemergt (Merge-Commit `5a9e842`).
Epic `#6` ist über PR `#28` gemergt (Merge-Commit `426d31f`) und veröffentlicht.
Die Issues `#6`, `#7` und `#8` sind geschlossen.

## 6. Empfohlener Start für den übernehmenden Agenten

Epic `#1` und Epic `#6` sind abgeschlossen, gemergt und auf `main` geprüft.
Der Produktionsstand `426d31f` ist unter `https://pic.haak3.de` veröffentlicht.
Deploy und weitere Commits benötigen eine ausdrückliche Freigabe.

1. Prüfe den offenen Git-Stand mit `git status` und die offenen Betreiber-Gates aus Abschnitt 7.
2. W5/W6 sind als Commit `3db229d` umgesetzt und auf Stage deployt und live verifiziert; Push, Merge und Produktions-Deploy brauchen ausdrückliche Betreiber-Freigabe.
3. Führe nach jeder Änderung `npm run verify` (lint, typecheck, test, build, test:contrast, test:e2e) aus.
4. Setze für Produktions-Deploys `BUILD_COMMIT=$(git rev-parse HEAD)` beim Build und übergib `--domains pic.haak3.de` an `wrangler deploy`.
5. Prüfe nach jedem Deploy den Stempel `meta name="build-commit"` und alle öffentlichen Routen.
6. Dark Mode folgt bewusst nur der Systemvorgabe; die Sprachwahl ist über `pic.locale.v1` persistiert und wird nicht über einen Theme-Umschalter gesteuert.
7. Wenn der Nutzer die 33 Formate kommentiert, arbeite die Korrekturen in `src/data/formatsCatalog.ts` (`#16`) ein.
8. Aktualisiere `docs/development.md` nach jeder abgeschlossenen Meilenstein-Prüfung.

## 7. Offene Punkte nach Epic #1 und #6

- Screenreader und 200-%-Zoom sind automatisiert geprüft. Das Protokoll liegt in `docs/accessibility-pruefung.md`. Die Geräteprüfung mit VoiceOver, NVDA, Safari und Smartphone bleibt offen (`B-1` bis `B-7`).
- Der Dark Mode ist gemessen, aber visuell am echten Gerät noch nicht abgenommen (OLED-Kontrast).
- Die Beispieldaten sind fachliche Inhalte. Der Betreiber prüft die Curricula-Zuordnung der fünf Beispiele vor der Veröffentlichung.
- Der Bundle-Baustein ist mit W5/W6 unter `500 kB` je Chunk (`index` `281.97 kB`, `vendor` `229.81 kB`, `formats` `110.58 kB`, `ContentPageView` lazy `179.45 kB`).
- Die Produktionsroute `pic.haak3.de` ist seit `235a21f` in `wrangler.jsonc` eingetragen und wurde zusätzlich per CLI-Option `--domains` gesetzt. Die frühere gegenteilige Aussage ist überholt.
- Stage unter `https://stage.pic.haak3.de` ist mit Commit `3db229d` deployt und live verifiziert (Version `c6eabb40-b254-4c4c-a757-1431aa0a691b`, Build-Stempel `3db229dafeb48d5dc95f95e111e0f4b85609152e`, Smoke Exit `0`, Locale-E2E `3/3`). Ein Produktions-Deploy der W5/W6-Änderungen bleibt Betreiber-Gate.
- Der Smoke-Lauf gegen Produktion besteht lokal (Exit `0`); die frühere DNS-Failure-Angabe ist nicht reproduzierbar.
- Ob eine konkrete Schul-KI (telli, Fobizz, ChatGPT, Claude, lokales Modell) die beiden Skills ohne Nacharbeit einbindet, prüft der Betreiber. Die Oberfläche ist in allen fünf Zielsprachen verfügbar; Formatkatalog, Curricula, Glossar und Skill-Texte bleiben deutsch (dokumentierte Ausnahme in `docs/standard-conformance.md`).
- Die KI-übersetzten Rechtstexte (`en`, `fr`, `es`, `nl`) tragen den exakten Verbindlichkeitshinweis und bleiben bis zur Prüfung von Original und Übersetzungen durch den Betreiber Entwürfe.
- Version `0.1.0` bleibt bis zur Erfüllung der Betreiber-Gates bestehen; die 1.0.0-Einträge in `CHANGELOG.md` und der Checkliste sind vorbereitet, aber nicht als Release freigegeben. Ein Commit, Push, Merge oder Produktions-Deploy von W5/W6 braucht ausdrückliche Betreiber-Freigabe.
