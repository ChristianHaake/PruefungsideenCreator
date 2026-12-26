# Agent Handoff: `PruefungsideenCreator`

Stand: `2026-12-19` (Release `1.0.0`: Merge `27f0c42`, Produktion `https://pic.haak3.de` auf Commit `96766ec` / Version `541a67eb-c71c-4c40-816d-96a4e4e9f7e4`, Nachweis Smoke Exit `0` und Chromium-E2E `47/47`; Gates `#16`, `#24`, `#39` und Epics `#14`, `#30`, `#21` geschlossen)

## Repository-Aufräumen und GitHub-Einrichtung (2026-12-26)

Der Zweig `chore/repo-aufraeumen` räumt das Repository auf und richtet die GitHub-Metadaten ein. Er ist als Pull Request `#50` mit dem Merge-Commit `adee016` nach `main` gemergt und in Produktion veröffentlicht.

| Feld | Wert |
| --- | --- |
| Verschoben | `2026-12_Prüfungsforamte-Übersicht.json` → `docs/quellen/2026-12_pruefungsformate-uebersicht.json` (ohne Referenz im Repository, Tippfehler im Dateinamen korrigiert) |
| Verschoben | `prototyp/arbeitsflaeche.html` → `docs/prototyp/arbeitsflaeche.html` (ohne Referenz im Repository) |
| Unverändert | `variants/cloudflare-web-analytics/_headers` bleibt, weil `docs/standard-conformance.md` darauf verweist |
| README | Neu aufgebaut mit Live-Status, Badges, Exportunterstützung, bekannten Grenzen, Deployment, Repository-Struktur und englischem Kurzteil |
| Korrigiert | `AGENTS.md`: Repository ist öffentlich, Live- und Stage-URL sind nicht mehr „geplant“ |
| Korrigiert | `docs/standard-conformance.md`: Produktions- und Stage-Domain sind nicht mehr „geplant“ |
| Korrigiert | `docs/handoff.md`: Ist-Stand nennt 37 statt 33 Prüfungsformate |
| Neu | `.github/ISSUE_TEMPLATE/bug_report.yml`, `.github/ISSUE_TEMPLATE/feature_request.yml`, `.github/ISSUE_TEMPLATE/config.yml`, `.github/PULL_REQUEST_TEMPLATE.md`, `CONTRIBUTING.md`, `SECURITY.md` |
| GitHub-Metadaten | Description, Homepage `https://pic.haak3.de` und Topics gesetzt |
| Korrigiert | `content/hilfe.md` und die vier Sprachfassungen nennen 37 statt 33 Prüfungsformate; `src/data/catalog.ts` und `scripts/generate-review-tables.mjs` ebenso; das GitHub-Label `content` ebenfalls |
| Befund CI | Die CI war seit `7e0ac0b` rot. Sechs Tests maßen bei 320 px einen horizontalen Überlauf von 6 px. Ursache war die Aktionszeile der Kontextleiste. Der Fehler ist mit Pull Request `#51` behoben; siehe den folgenden Abschnitt. |

## Kontextleiste: Überlauf bei 320 px behoben (2026-12-26)

| Feld | Wert |
| --- | --- |
| Befund | Die CI war seit `7e0ac0b` rot. Sechs Tests maßen bei 320 px einen horizontalen Überlauf von 6 px. |
| Ursache | `.context-bar__actions` steht unter `40rem` auf `flex-wrap: nowrap` und hat bei 320 px keine Reserve. Der Knopf `Exportieren` endete bei 326 px. |
| Umsetzung | `1625d17` auf `fix/kontextleiste-ueberlauf-320`: drei Änderungen in `src/styles/app.css`, nur unter `40rem` |
| Pull Request | `#51`; CI-Lauf `51988566607` auf dem Zweig erfolgreich |
| Merge | `82ba253` auf `main`; CI-Lauf `51989276343` erfolgreich, 25 Testdateien mit 241 Unit-Tests, `66/66` Chromium-E2E |
| Produktion | Auto-Deploy; Build-Stempel `82ba253953cb32a40367392e44f6621a939103b3` live; Smoke Exit `0`; Live-E2E `66/66`; Messung bei 320 px: letzter Knopf bei 296 px |
| Offen | Keine |

## Arbeitsflaeche: Produktions-Deploy (2026-12-24)

Nach dem Stage-Deploy wurde Branch `stage` nach `main` uebernommen und die Produktion ausgeloest. Der Build-Stempel im Live-HTML entspricht dem HEAD von `origin/main`.

| Feld | Wert |
| --- | --- |
| Merge | `stage` (Fachstand `7e0ac0b`, Doku bis `befe9e8`) nach `main` uebernommen und nach `origin/main` gepusht |
| Deploy | Automatischer Deploy durch die Cloudflare-Workers-Builds-Integration; `npm run verify` Exit `0` vor dem Push |
| Produktions-Smoke | `npm run smoke:production -- https://pic.haak3.de <origin/main>` Exit `0` (18 Pruefungen), Build-Stempel live bestaetigt |
| Live-E2E | `PLAYWRIGHT_BASE_URL=https://pic.haak3.de npx playwright test` Exit `0`, `66/66` |
| Live-Messung | Kontextleiste `82 px` bei `390`, `360` und `320 px`; erstes Eingabefeld `668-692 px`, erste Karte `721-773 px`, Remix-Eingabefeld `671-692 px`, Remix-Button `779-800 px`; kein horizontaler Ueberlauf; Leiste blendet beim Runterscrollen aus und beim Hochscrollen wieder ein; Aufgabenimpuls je Karte sichtbar; 5x4-Matrix eingeklappt |
| Version | `package.json` bleibt auf `1.0.0`; die Changelog-Eintraege stehen weiter unter `[Nicht veroeffentlicht]` bis zur naechsten freigegebenen Release |
| Offen | Geraetepruefung auf echten Smartphones, Screenreader-Durchlauf und die nicht deutschen Textfassungen bleiben Betreiber-Gates |

## Arbeitsflaeche: Stage-Deploy und Live-Messung (2026-12-24)

Der Plan "Verstaendlichkeit der Arbeitsflaeche (Desktop und Mobil)" ist umgesetzt. Commit `7e0ac0b` liegt auf `stage` (von `main` fast-forwarded) und ist auf `https://stage.pic.haak3.de` deployt. Die Produktion ist nicht angefasst; `origin/main` steht weiter auf `13f6fb1`.

| Feld | Wert |
| --- | --- |
| Commit | `7e0ac0b1e050f97ef111ec6acbbc5f97c203c9a0` auf Branch `stage`, gepusht nach `origin/stage` |
| Stage-Version | `npx wrangler deploy --env stage --domains stage.pic.haak3.de`; Fachstand `7e0ac0b`. Der Build-Stempel im Live-HTML entspricht dem HEAD von `origin/stage`; die Version-ID steht in `npx wrangler deployments list --env stage` |
| Verifikation | `npm run verify` Exit `0` (Lint 0 Warnungen, Creator-Lock ok, Typecheck ok, 241 Unit-Tests, Build ok, Kontrast 50/0, 66 Chromium-E2E) |
| Stage-Smoke | `npm run smoke:production -- https://stage.pic.haak3.de 86b82f26d0030bacba5f9fb14bad12e8db866a04` Exit `0` (18 Pruefungen) |
| Stage-E2E | `PLAYWRIGHT_BASE_URL=https://stage.pic.haak3.de npx playwright test tests/e2e/mobile-work-surface.spec.ts tests/e2e/work-surface.spec.ts tests/e2e/responsive.spec.ts` Exit `0`, `26/26` |
| Live-Messung | Kontextleiste `82 px` bei `390`, `360` und `320 px` (vorher `173-193 px`); erstes Eingabefeld `668-692 px`, erste Karte `721-773 px`, Remix-Eingabefeld `671-692 px`, Remix-Button `779-800 px`, Einstiegsbuttons `488-535 px`; kein horizontaler Ueberlauf; Leiste blendet beim Runterscrollen aus und beim Hochscrollen wieder ein; Aufgabenimpuls je Karte sichtbar; 5x4-Matrix eingeklappt |
| Offen | Merge nach `main` und Produktions-Deploy bleiben Betreiber-Gate |

## Release 1.0.0 (2026-12-19)

Release `1.0.0` ist freigegeben, gemergt und in Produktion live verifiziert.

| Feld | Wert |
| --- | --- |
| Betreiber-Freigaben | `#16` (33 Formate), `#39` (vier Sprachkataloge) und `#24` (Rechtstexte) am `2026-12-19` per Anweisung erteilt; Grundlage: `docs/abnahme-fazit-gates-16-39.md` |
| Sprachfreigaben | `b5c1edd` (`en`), `5ba654d` (`fr`), `cf3955f` (`es`), `398a985` (`nl`); je `npm run verify` Exit `0` auf Node `22.23.3` |
| Versions-Bump | `e3f1a22` setzt `package.json` auf `1.0.0` |
| Merge und Deploy | Merge `27f0c42` auf `main`; der Cloudflare-Workers-Build deployt Version `541a67eb-c71c-4c40-816d-96a4e4e9f7e4` am `2026-12-19T00:14:32Z` |
| Erster Live-E2E | `43/48` Tests bestanden; vier Sprachspezifikationen und die Größenprüfung des Sprachumschalters setzten den früheren hostabhängigen Stand voraus |
| Spec-Fix | `96766ec` passt `tests/e2e/locale.spec.ts` an die Freigabe aller Sprachen an |
| Finale Live-Verifikation | Build-Stempel `96766ecb816eb9547940527c598250ddc6b1c0a4`; `npm run smoke:production -- https://pic.haak3.de 96766ecb816eb9547940527c598250ddc6b1c0a4` Exit `0`; Chromium-E2E `47/47` |
| Issue-Schlüsse | `#16`, `#24`, `#39` sowie die Epics `#14`, `#30`, `#21` sind mit Nachweis-Kommentaren geschlossen; keine offenen Issues |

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

Prüfnachweise: `docs/development.md` (Abschnitt Stand 2026-12-17). W5/W6: `npm run verify` Exit `0` (`80` Unit-Tests, `29` E2E-Tests inklusive `locale.spec.ts`, Kontrast `44`/`0`), `npm run smoke:production -- https://pic.haak3.de 798d6f20a2ccd0f2cafdc02c95365802cf1a51cd` Exit `0`; Commit `3db229d`, Stage-Deploy `2026-12-17` (Version `c6eabb40-b254-4c4c-a757-1431aa0a691b`), Stage-Smoke Exit `0`, Live-`locale.spec.ts` `3/3` bestanden. Kein Push in diesem Schritt.
Abweichung zum Plan: Das Export-Menü zeigt sechs Einträge, der Plantext nannte sieben; der FBG-Export bleibt pro Karteikarte.
Abweichung zu `#24`: keine. Befund Cloudflare-Integration: Der Check „Workers Builds: pruefungsideencreator“ schlaegt bereits auf dem `main`-Kopf (`8eca96c`) fehl, also unabhaengig von diesem Branch und unabhaengig von der `wrangler.jsonc`-Route. Pruefung im Cloudflare-Dashboard ist ein Betreiber-Gate. Die Produktionsroute bleibt zusaetzlich per CLI (`--domains pic.haak3.de`) gesetzt.

## 1. Projektkontext und Arbeitsbereich

| Feld | Wert |
| --- | --- |
| Arbeitsverzeichnis | `/Users/christianhaake/Git-Repos/PruefungsideenCreator` |
| GitHub-Repository | `https://github.com/ChristianHaake/PruefungsideenCreator` (`PUBLIC`) |
| Live-URL | `https://pic.haak3.de` (automatischer Deploy aus `main`; Stand der Arbeitsflaeche-Ueberarbeitung vom `2026-12-24`, Build-Stempel entspricht dem HEAD von `origin/main`) |
| Stage-URL | `https://stage.pic.haak3.de` (Fachstand `7e0ac0b`, Build-Stempel entspricht dem HEAD von `origin/stage`, deployt `2026-12-24`) |
| Cloudflare Worker | `pruefungsideencreator` |
| Aktive Produktionsversion | `541a67eb-c71c-4c40-816d-96a4e4e9f7e4` (Auto-Deploy aus `96766ec`, 100 % Traffic, `2026-12-19T00:14:32Z`) |
| Build-Commit | `meta name="build-commit"` im Live-HTML; Auflösung über `BUILD_COMMIT`, `CF_GIT_COMMIT_SHA`, `GITHUB_SHA` oder `git rev-parse HEAD` (`vite.config.ts`) |
| Rückfallversion nach `1.0.0` | Vor-Release-Stand `f260b62`, Version `1c5f4e99-e45c-4031-8a32-9b920a9f309a` |
| Standard-Referenz | `/Users/christianhaake/Gitea/Agent-Memory/25_Development/standards/haak3-webapps` (`1.2.0-draft`) |
| Creator-Lock-Commit | `599dc4d59dfb52785d986decc53235a838a15af5` (`creator-source.lock.json`) |
| Git-Arbeitszustand | `origin/main` auf `82ba253` (Stand `2026-12-26`); `fix/audit-folgearbeit` ist gepusht und bleibt erhalten |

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
| `src/data/formatsCatalog.ts` | 37 Prüfungsformate mit `taskDu`, `taskSie`, 5 Schritten, Beispiel, Fachhinweisen, FBG-Kriterien |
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

Die Anwendung ist unter `https://pic.haak3.de` veröffentlicht.
Der Worker `pruefungsideencreator` liefert Version `541a67eb-c71c-4c40-816d-96a4e4e9f7e4` (Auto-Deploy aus `96766ec`) zu `100 %` Traffic aus.
Die Custom Domain `pic.haak3.de` wurde beim Deploy angehängt.

### Zuletzt ausgeführte Prüfungen (Stand `2026-12-18`)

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
| `npm run smoke:production -- https://pic.haak3.de 798d6f20a2ccd0f2cafdc02c95365802cf1a51cd` | Lokale Sitzung (`2026-12-17`) | Exit `0`: Startseite und sieben Routen HTTP `200`, Header inklusive `cross-origin-resource-policy`, `strict-transport-security` und `connect-src 'none'` bestanden. Die frühere Aussage, der lokale Router-Resolver löse `pic.haak3.de` nicht auf, ist nicht reproduzierbar |
| `npx wrangler deploy --env stage --domains stage.pic.haak3.de` | Lokale Sitzung (`2026-12-17`, Commit `3db229d`) | Exit `0`, Worker `pruefungsideencreator-stage`, Version `c6eabb40-b254-4c4c-a757-1431aa0a691b`, `100 %` Traffic laut `deployments list` |
| `npm run smoke:production -- https://stage.pic.haak3.de 3db229dafeb48d5dc95f95e111e0f4b85609152e` | Stage (`2026-12-17`) | Exit `0`: Startseite und sieben Routen HTTP `200`, `build-commit` `3db229dafeb48d5dc95f95e111e0f4b85609152e` gestempelt, Header inklusive HSTS, CORP und `connect-src 'none'` bestanden |
| `PLAYWRIGHT_BASE_URL=https://stage.pic.haak3.de npx playwright test tests/e2e/locale.spec.ts` | Stage (`2026-12-17`) | Exit `0`, `3/3` Tests bestanden (Sprachumschalter, Rechtshinweis mit DE-Link, Inhaltsseite/Rücklink) |
| `git merge --no-ff stage` auf `main` | Lokale Sitzung (`2026-12-18`) | Exit `0`, Merge-Commit `d07499e`, `12` Commits, `75` Dateien, `+4898`/`-1275` |
| `npm run verify` auf `main` | Lokale Sitzung, macOS, Node `22.23.3` (`2026-12-18`) | Exit `0`: Lint `0` Warnungen, Typecheck Exit `0`, Unit-Tests `17` Dateien / `179` Tests, Build Exit `0` (größter Chunk `index` `326.87 kB`), Kontrast `50` Prüfungen / `0` Abweichungen, Chromium-E2E `41/41` |
| `npx wrangler deploy --env="" --domains pic.haak3.de --tag 689d2f8 --message "Deploy main 689d2f87c04a585e12f7483bf4a78024616ac510 UI/UX-Arbeitsflaeche"` | Lokale Sitzung (`2026-12-18`) | Exit `0`, Version `c29a9fec-e719-49fc-b8ff-07a4696028b0`, `100 %` Traffic laut `wrangler deployments list` |
| Live-Prüfung `https://pic.haak3.de` | Cloudflare-Edge (`2026-12-18`) | Build-Stempel live `689d2f87c04a585e12f7483bf4a78024616ac510`; alle öffentlichen Routen HTTP `200`; auf dem Produktions-Host nur `de` (`html lang="de"`, kein `.lang-switch`) |
| `npm run smoke:production -- https://pic.haak3.de 81606b9be9a4575af637d89feff0c5f8143ef75e` | Lokale Sitzung (`2026-12-18`) | Exit `0`: Startseite und sieben Routen HTTP `200`, alle geprüften Header inklusive HSTS, CORP und `connect-src 'none'` bestanden |
| `PLAYWRIGHT_BASE_URL=https://pic.haak3.de npx playwright test --project=chromium` | Produktion live (`2026-12-18`) | Exit `0`, `41/41` Tests bestanden. Der erste Lauf meldete `5` Fehlschläge (vier Sprachspezifikationen plus Größenprüfung des Sprachumschalters), weil diese ein Sprachmenü voraussetzen, das der Produktions-Host wegen der Sprachfreigabe (#39) nicht rendert. Nach der hostabhängigen Anpassung (`689d2f8`) besteht der Lauf vollständig. |
| `gh pr merge 49 --merge` | Lokale Sitzung (`2026-12-18`) | Exit `0`; Pull Request `#49` Status `MERGED`, Merge-Commit `09e4a9138649561178fadd8d9ded2e98967a3564`. Der Merge trägt auch den zuvor nur lokalen Commit `850beac`. |
| Stempel-Abfrage `https://pic.haak3.de` | Cloudflare-Edge, zyklisches `curl` (`2026-12-18`) | Stempel `09e4a9138649561178fadd8d9ded2e98967a3564` etwa zwei Minuten nach dem Merge; vorheriger Stempel `482b7fa`. `npx wrangler deployments list` meldet Version `1915be24-82a8-4524-bd92-1bc9ca9184a4` mit 100 % Traffic (`2026-12-18T17:09:18Z`) |
| `npm run smoke:production -- https://pic.haak3.de 09e4a9138649561178fadd8d9ded2e98967a3564` | Lokale Sitzung (`2026-12-18`) | Exit `0`: Startseite und sieben Routen HTTP `200`, Stempel geprüft, Header inklusive HSTS, CORP und `connect-src 'none'` bestanden |
| `PLAYWRIGHT_BASE_URL=https://pic.haak3.de npx playwright test --project=chromium` | Produktion live (`2026-12-18`, Stand `09e4a91`) | Exit `0`, `48/48` Tests bestanden (`56,5 s`). Der Produktions-Host zeigt weiter nur `de`; die hostabhängigen Sprach-Spezifikationen greifen dort nicht |
| GitHub Actions `verify` auf Pull Request `#49` | GitHub Actions, Node `22`, Lauf `50342472402` | Exit `0`, erfolgreich in `1m43s` |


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
Der Produktionsstand `96766ec` (Release `1.0.0`) ist unter `https://pic.haak3.de` veröffentlicht und live verifiziert.
Weitere Deploys benötigen eine ausdrückliche Freigabe.

1. Prüfe den offenen Git-Stand mit `git status` und die offenen Betreiber-Gates aus Abschnitt 7.
2. Die UI/UX-Überarbeitung ist als Merge-Commit `d07499e` von `stage` nach `main` übernommen, mit `689d2f8` nachgezogen und in Produktion veröffentlicht. Weitere Pushes, Merges und Deploys brauchen ausdrückliche Betreiber-Freigabe.
3. Führe nach jeder Änderung `npm run verify` (lint, typecheck, test, build, test:contrast, test:e2e) aus.
4. Die Produktion wird von der Cloudflare-Workers-Builds-Integration bei jedem Push auf `main` automatisch deployt. Ein manueller `wrangler deploy` mit Tag wird beim nächsten Push überschrieben und taugt nur zur betweenzeitlichen Kontrolle.
5. Prüfe nach jedem Push auf `main` den Live-Stand: Stempel `meta name="build-commit"` (muss dem `origin/main`-HEAD entsprechen), alle öffentlichen Routen und `npm run smoke:production -- https://pic.haak3.de $(git rev-parse origin/main)`. Der automatische Deploy setzt den Stempel über `git rev-parse HEAD` im Build-Checkout.
6. Dark Mode folgt bewusst nur der Systemvorgabe; die Sprachwahl ist über `pic.locale.v1` persistiert und wird nicht über einen Theme-Umschalter gesteuert.
7. Wenn der Nutzer die 33 Formate kommentiert, arbeite die Korrekturen in `src/data/formatsCatalog.ts` (`#16`) ein.
8. Aktualisiere `docs/development.md` nach jeder abgeschlossenen Meilenstein-Prüfung.

## 7. Offene Punkte nach Epic #1 und #6

- Epik `#40` (`#41` bis `#48`) ist über Pull Request `#49` gemergt (Merge-Commit `09e4a91`) und in Produktion live verifiziert; die Issues `#41` bis `#48` sind geschlossen.
- Screenreader und 200-%-Zoom sind automatisiert geprüft. Das Protokoll liegt in `docs/accessibility-pruefung.md`. Die Geräteprüfungen `B-1` bis `B-7` sind am `2026-12-18` gegen Stage dokumentiert; die Prüfung auf echten Smartphones ist laut Betreiberentscheidung verschoben. Sprachausgabe, NVDA, VoiceOver auf iOS und Edge bleiben offen.
- Die Katalog-Übersetzungen für `en`, `fr`, `es` und `nl` sind am `2026-12-19` freigegeben (#39); Release `1.0.0` liefert die freigegebenen Sprachen aus.
- Der Dark Mode ist gemessen, aber visuell am echten Gerät noch nicht abgenommen (OLED-Kontrast).
- Die Beispieldaten sind fachliche Inhalte. Der Betreiber prüft die Curricula-Zuordnung der fünf Beispiele vor der Veröffentlichung.
- Der Bundle-Baustein ist mit W5/W6 unter `500 kB` je Chunk (`index` `281.97 kB`, `vendor` `229.81 kB`, `formats` `110.58 kB`, `ContentPageView` lazy `179.45 kB`).
- Die Produktionsroute `pic.haak3.de` ist seit `235a21f` in `wrangler.jsonc` eingetragen und wurde zusätzlich per CLI-Option `--domains` gesetzt. Die frühere gegenteilige Aussage ist überholt.
- Stage unter `https://stage.pic.haak3.de` ist mit Commit `58b0b3e` deployt und live verifiziert (Version `a2c81f6a-686a-45d0-bc15-62ce68191bf3`, Build-Stempel `58b0b3e45ba1081b71f675eb4812d7a2f1562e80`, Smoke Exit `0`, Chromium-E2E `41/41`). Der Stand ist in `main` enthalten und in Produktion veröffentlicht.
- Der Smoke-Lauf gegen Produktion besteht lokal (Exit `0`); die frühere DNS-Failure-Angabe ist nicht reproduzierbar.
- Ob eine konkrete Schul-KI (telli, Fobizz, ChatGPT, Claude, lokales Modell) die beiden Skills ohne Nacharbeit einbindet, prüft der Betreiber. Oberfläche und Kataloginhalte sind in allen fünf Zielsprachen freigegeben (#39).
- Die KI-übersetzten Rechtstexte (`en`, `fr`, `es`, `nl`) tragen den exakten Verbindlichkeitshinweis und sind am `2026-12-19` durch den Betreiber freigegeben (#24).
- Release `1.0.0` ist auf `main` gemergt (`27f0c42`) und in Produktion live verifiziert (`96766ec`); weitere Commits, Pushes, Merges und Deployments brauchen eine ausdrückliche Betreiber-Freigabe.
