# Entwicklung und Prüfstatus

## npm-Installation

Die CI verwendet `npm ci --strict-allow-scripts`. Prüfe bei Updates die Installationsskripte mit `npm install-scripts ls` und lies die geänderten Skripte vor der Freigabe. Die Freigaben für `esbuild` und `workerd` gelten jeweils für die geprüfte Version. Das macOS-Paket `fsevents` enthält die Binärdatei bereits.

Wrangler verwendet das SDK `cloudflare@5.2.0`. Nur für diese Version ersetzt ein Override `formdata-node` 4 durch 6.0.3. Damit entfällt das veraltete Paket `node-domexception`.

Die CI führt `npm run check:formdata-override` bei Pushes und Pull Requests für `stage` und `main` sowie montags um 06:17 UTC auf dem Standardbranch aus. Der Wochenlauf prüft nur den Override. Die Prüfung löst den ursprünglichen Versionsbereich des SDK in einem temporären Verzeichnis über die npm-Registry auf. Sie führt keine Installationsskripte aus.

Maßgeblich ist die SDK-Version im Lockfile. Neue SDK-Versionen prüft die CI erst nach einem Lockfile-Update.

Der Job schlägt fehl, wenn der Override nicht mehr greift oder die Auflösung ohne `node-domexception` auskommt. Entferne dann den veralteten Override und aktualisiere das Lockfile mit `npm install --package-lock-only --ignore-scripts`. Prüfe mit `npm run check:formdata-override`, `npm ci --strict-allow-scripts` und `npm run verify`. Wenn das Lockfile weiterhin `node-domexception` enthält, prüfe den Abhängigkeitspfad. Bei Registry-Fehlern wiederhole den Lauf.

## Stand 2026-12-26 (Kontextleiste: Überlauf bei 320 px behoben; Produktion)

| Bereich | Stand |
| --- | --- |
| Befund | Die CI war seit `7e0ac0b` rot. Sechs Tests maßen bei 320 px einen horizontalen Überlauf von 6 px (`scrollWidth 326`, `clientWidth 320`). |
| Ursache | Die Aktionszeile der Kontextleiste (`.context-bar__actions`, `flex-wrap: nowrap`) hat bei 320 px keine Reserve. Der Knopf `Exportieren` endete bei 326 px. |
| Umsetzung | `1625d17` auf `fix/kontextleiste-ueberlauf-320`: drei Änderungen in `src/styles/app.css`, nur unter `40rem`. Innenabstand der Leiste `clamp(0.5rem, 2.5vw, 1rem)` → `clamp(0.375rem, 2vw, 1rem)`. Abstand der Aktionen `0.4rem` → `0.25rem`. Innenabstände der Knöpfe `0 0.75rem` → `0 0.5rem` und `0 0.95rem` → `0 0.6rem`. |
| Messung | Bei 320 px mit breiter Schrift: `scrollWidth` 326 vorher, 320 nachher. Der letzte Knopf endet bei 310,5 px statt 326 px. Leiste 82 px, Bedienziele 44 × 44 px. |
| Pull Request und CI | Pull Request `#51`. Lauf `51988566607` auf dem Zweig: `verify` und `formdata-override` erfolgreich. |
| Merge | `82ba253` auf `main`. Lauf `51989276343`: `verify` erfolgreich, 25 Testdateien mit 241 Unit-Tests, `66/66` Chromium-E2E. |
| Produktions-Deploy | Auto-Deploy der Cloudflare-Workers-Builds-Integration nach dem Merge. Der Build-Stempel `82ba253953cb32a40367392e44f6621a939103b3` war nach rund 40 s live. |
| Live-Verifikation | `npm run smoke:production -- https://pic.haak3.de 82ba253953cb32a40367392e44f6621a939103b3` Exit `0`. Messung bei 320 px live: `scrollWidth 320`, letzter Knopf bei 296 px. `PLAYWRIGHT_BASE_URL=https://pic.haak3.de npx playwright test --project=chromium` Exit `0`, `66/66`. |
| Umgebung | macOS arm64, Node `v26.8.1`, npm `11.19.0`. Das CI-Ziel ist Node `24.24.0`. |
| Offen | Keine. |

## Stand 2026-12-26 (Repository-Aufräumen und GitHub-Einrichtung; Produktion)

| Bereich | Stand |
| --- | --- |
| Umsetzung | Zweig `chore/repo-aufraeumen` mit `2c20285` und `cb70514`: zwei Dateien nach `docs/quellen` und `docs/prototyp` verschoben, README neu aufgebaut, `AGENTS.md`, `docs/standard-conformance.md` und `docs/handoff.md` korrigiert, Issue- und Pull-Request-Vorlagen, `CONTRIBUTING.md` und `SECURITY.md` ergänzt, Formatzahl 33 auf 37 korrigiert. |
| Pull Request und CI | Pull Request `#50`. Der Job `verify` schlug fehl, weil die sechs Überlauf-Tests seit `7e0ac0b` auf `main` rot waren. `Workers Builds` und `formdata-override` bestanden. |
| Merge | `adee016` auf `main`. |
| Produktions-Deploy | Auto-Deploy nach dem Merge. Der Build-Stempel `adee016da7a3fd584b2bfcb8cca4d10c5b7aed43` war nach rund 40 s live. |
| Live-Verifikation | `npm run smoke:production -- https://pic.haak3.de adee016da7a3fd584b2bfcb8cca4d10c5b7aed43` Exit `0`. `PLAYWRIGHT_BASE_URL=https://pic.haak3.de npx playwright test --project=chromium` Exit `0`, `66/66`. Die Hilfeseite nennt live „37 Prüfungsformaten“. |
| GitHub | Description, Homepage `https://pic.haak3.de` und zwölf Topics gesetzt. Community-Health 85 Prozent. Das Label `content` nennt 37 Formate. |
| Umgebung | macOS arm64, Node `v26.8.1`, npm `11.19.0`. |
| Offen | Die Issue-Vorlagen zählen in der Health-Kennzahl nicht; die Dateien liegen auf `main`. |

## Lokale Review vom 20. Dezember 2026

Die Prüfung betrifft den Arbeitsbaum auf `stage`. Die Prüfung umfasst keine Bereitstellung.

| Priorität | Befund | Korrektur und Nachweis |
| --- | --- | --- |
| Hoch | Die Oberfläche erzeugte Projekte mit zu langen Texten oder über 50 Einträgen. | Die Oberfläche verwendet die Grenzen des Validators. `tests/e2e/workshop.spec.ts` prüft die volle Merkliste und das Neuladen. |
| Hoch | Ein Reset konnte den einzigen ungesicherten Speicherstand löschen. | `src/state/useProjectState.test.ts` prüft fehlgeschlagene Sicherungen, Tabwechsel und das Zurücksetzen. |
| Hoch | Der Leerstandstest erfasste den eingefügten KI-Text nicht. | `tests/e2e/workshop.spec.ts` prüft Abbruch und Bestätigung bei einem einzelnen KI-Entwurf. |
| Mittel | Der bestätigte Import verlor den Migrationshinweis. Doppelte Kompetenzangaben beeinflussten die Bewertung. | Beide Importwege nutzen denselben Abschluss. Der Validator entfernt doppelte Kompetenz-IDs. |
| Mittel | Reglerpole ohne Bewertungsregel senkten die prozentuale Passung. | `src/domain/plannerEngine.test.ts` prüft die Gleichheit zur neutralen Einstellung. |
| Mittel | Ein langes Thema erzeugte bei 320 Pixeln eine Seitenbreite von 3191 Pixeln. | Die Kontextleiste zeigt maximal zwei Zeilen. `tests/e2e/responsive.spec.ts` prüft den vollständigen Inhalt nach dem Neuladen. |
| Mittel | WebKit zeigte die Sprachwahl mit 25 Pixeln Höhe. Das Menü fing Escape im Glossar ab. | Die Sprachwahl erreicht 44 Pixel. Der Fokuswechsel zum Dialog schließt das Menü. |
| Mittel | Der Druckdialog konnte `afterprint` vor der Registrierung auslösen. | `tests/e2e/exports.spec.ts` prüft das synchrone Ereignis und beide Klappbereiche. |
| Mittel | Der Kontrasttest vermischte die beiden Dunkelmodi. | `scripts/contrast-check.mjs` vergleicht getrennte Tokenblöcke und prüft ungerundete Werte. |

Alle folgenden Prüfungen liefen lokal auf macOS arm64 mit Node.js `22.23.3` und npm `10.9.9`.

| Befehl | Exit | Ergebnis |
| --- | --- | --- |
| `npm run verify` | 0 | Lint, acht Creator-Prüfsummen, Typprüfung, 241 Tests in 25 Dateien, Build, 50 Kontrastprüfungen und 57 Chromium-Tests bestanden. |
| `PLAYWRIGHT_BROWSERS=all PLAYWRIGHT_BASE_URL=http://127.0.0.1:4219 npm run test:e2e -- --project=firefox --project=webkit --workers=3 --output=/tmp/pic-extra-results` | 0 | Die lokale Vite-Vorschau bestand je 57 Tests in Firefox und WebKit. |

Der erste Lauf mit drei Browsern meldete 17 Fehler. Der zweite Lauf meldete noch einen Fehler beim Schließen des Glossars in WebKit.
Die abschließenden Läufe bestanden alle 171 Browserprüfungen.
Alle Browser prüften Rollen, Namen und Fokus. Nur Chromium lieferte zusätzlich den Accessibility-Baum über das Chrome DevTools Protocol.
Die Drucktests simulierten den Dialog und prüften die Druckansicht. Die Exporttests lasen Markdown und die XML-Inhalte der Office-Dateien.
Echte Mobilgeräte, Screenreader, native Druckausgabe, Office-Anwendungen und die produktive Website blieben ungeprüft.

## Stand 2026-12-19 (Header, Menü und Footer; Produktion)

| Bereich | Stand |
| --- | --- |
| Umsetzung | `8acff91`: Der Knopf `So geht's` zeigt nur das Fragezeichen ohne Rahmen. Der Glossar-Knopf wandert aus dem Header in das Burgermenü. Der Sprachumschalter zeigt nur die Fahne. `Unterstützen` und `Weitere Apps` sind 44 px hoch und bündig zum GitHub-Knopf. |
| Prüfungen | `npm run verify` am `2026-12-19` vor dem Commit, Exit `0`: Lint `0` Warnungen, Creator-Lock aktuell, Typecheck Exit `0`, Unit-Tests `25` Dateien / `232` Tests, Build Exit `0`, Kontrast `50` Prüfungen / `0` Abweichungen, Chromium-E2E `50/50`. |
| Commit und Push | `8acff91df016bdc4b4093dee430d8a52ab267c6e` auf `main`; `git push origin main` Exit `0` (`64a08b1..8acff91`). |
| Produktions-Deploy | Auto-Deploy der Cloudflare-Workers-Builds-Integration nach dem Push. Der Live-Stempel `8acff91df016bdc4b4093dee430d8a52ab267c6e` erschien nach etwa 60 s; der vorherige Stempel war `64a08b1a29ad913a6ad4d54deb526f6b46d43575`. |
| Live-Verifikation Produktion | `npm run smoke:production -- https://pic.haak3.de 8acff91df016bdc4b4093dee430d8a52ab267c6e` Exit `0`, alle Produktionsprüfungen bestanden. Browserprüfung in Chromium mit `?lang=de`: `So geht's` 44×44 px ohne Rahmen, kein Icon im Sprachumschalter, `Glossar` als Menüzeile mit 44 px, Fokus nach dem Schließen am Menüknopf, Footer-Ziele auf gleicher Kante (1437–1481 px). |
| Offen | Firefox, WebKit und echte Geräte sind nicht geprüft. `docs/development.md` führt diesen Deploy erst mit diesem Eintrag. |

## Stand 2026-12-19 (Release `1.0.0`: Freigaben, Sprachfreischaltung, Produktion)

- Betreiber-Freigaben zu `#16`, `#24` und `#39` (alle vier Sprachen) am `2026-12-19` per Anweisung; Grundlage: `docs/review-synopsis-2026-12.md`, `docs/abnahme-fazit-gates-16-39.md`.
- Release-Zweig `release/1.0.0-prep`: Freischaltung `en` (`b5c1edd`), `fr` (`5ba654d`), `es` (`cf3955f`), `nl` (`398a985`); je `npm run verify` auf Node `22.23.3` mit npm `10.9.9`, Exit `0`. Die Konformitäts-Ausnahme zu `#39` entfällt.
- Bump (`e3f1a22`): `package.json` auf `1.0.0`, `CHANGELOG.md` mit `[1.0.0] – 2026-12-19`, Release-Metadaten in der Checkliste; der Build weist `1.0.0` aus.
- Merge nach `main` als `27f0c42`, Push löst den Auto-Deploy aus; Live-Stempel nach ca. 60 s, Smoke-Test Exit `0`.
- Erster Live-E2E-Lauf `43/48`: fünf Spezifikationen in `tests/e2e/locale.spec.ts` bildeten die alte Entwurfs-Sperre ab; angepasst in `96766ec` (lokal Verify Exit `0`, `47` E2E).
- Finaler Live-Stand `96766ec`: Stempel nach ca. 45 s, Smoke Exit `0`, Chromium-E2E `47/47` Exit `0`, Cloudflare-Version `541a67eb-c71c-4c40-816d-96a4e4e9f7e4` mit 100 % Traffic.
- Produktion `https://pic.haak3.de` bietet `de|en|fr|es|nl` an. Schritt 4 (Schließen von `#16`, `#24`, `#39` und `#14`, `#30`, `#21`) bleibt auf Anweisung.
## Stand 2026-12-18 (Epik #40: Audit-Folgearbeit #41 bis #48 gemerged und in Produktion)

| Bereich | Stand |
| --- | --- |
| Umsetzung | Die acht Stories `#41` bis `#48` liegen als je ein Commit auf `fix/audit-folgearbeit`. `npm run verify` lief nach jedem Commit mit Exit `0`: Lint `0` Warnungen, Typecheck inklusive `tests/**` Exit `0`, Unit-Tests `224/224`, Build Exit `0`, Kontrast `50` Prüfungen / `0` Abweichungen, Chromium-E2E `48/48`. |
| Tooling | `tsconfig.tests.json` bindet `tests/**` an `tsc -b` an. Ein ESLint-Block prüft `*.js` und `*.mjs`; `scripts/sync-creator.mjs` bleibt als gesperrte Datei ausgenommen (`preserve-caught-error`). `scripts/check-creator-lock.mjs` läuft in `verify` nach `lint`. `smoke-production.mjs` verlangt den erwarteten Commit (`PIC_EXPECTED_COMMIT` oder drittes Argument). Playwright-`retries` stehen auf `0`. |
| A11y und i18n | Radiogruppen und 5×4-Matrix nutzen einen wandernden Tabstopp. Es bleibt höchstens ein modaler Dialog offen. Inhaltsseiten fokussieren ihre `h1` beim Mount. Statusmeldungen sind `StatusDescriptor`; Importfehler verfallen beim Sprachwechsel; das Remix-Ergebnis bleibt aus dem aktiven Katalog abgeleitet. |
| Zustand und Validierung | Das `storage`-Ereignis übernimmt Fremdstände mit geleertem Verlauf ohne Rückschreiben. Der Jahrgang wird gegen `gradeRange` geprüft. `resetProject` hinterlässt keinen Speichereintrag. |
| Pull Request und CI | Pull Request `#49` (`fix/audit-folgearbeit` → `main`): CI `verify` grün in `1m43s` (Node `22`, Lauf `50342472402`); Workers-Builds-Preview erfolgreich. |
| Merge nach `main` | `gh pr merge 49 --merge` Exit `0`; Merge-Commit `09e4a91` (`09e4a9138649561178fadd8d9ded2e98967a3564`). Der Merge trägt auch den zuvor nur lokalen Commit `850beac`. Die lokale `main` ist per Fast-Forward synchron und sauber. |
| Produktions-Deploy | Auto-Deploy der Cloudflare-Workers-Builds-Integration nach dem Merge. Version `1915be24-82a8-4524-bd92-1bc9ca9184a4` mit 100 % Traffic (`2026-12-18T17:09:18Z`, `wrangler deployments list`). Der Live-Stempel `09e4a9138649561178fadd8d9ded2e98967a3564` erschien etwa zwei Minuten nach dem Merge; der vorherige Stempel war `482b7fa`. |
| Live-Verifikation Produktion | `npm run smoke:production -- https://pic.haak3.de 09e4a9138649561178fadd8d9ded2e98967a3564` Exit `0`: alle Routen HTTP `200`, Stempel geprüft, Header inklusive HSTS, CORP und `connect-src 'none'` bestanden. `PLAYWRIGHT_BASE_URL=https://pic.haak3.de npx playwright test --project=chromium` Exit `0`, `48/48` Tests in `56,5 s`. Der Produktions-Host zeigt weiter nur `de` (Betreiber-Gate `#39`). |
| Offen | Betreiber-Gates `#16`, `#24` und `#39`. Die Version bleibt `0.1.0`. Die Issues `#41` bis `#48` sind nicht geschlossen. Der Zweig `fix/audit-folgearbeit` bleibt auf GitHub erhalten. |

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
| Sichtprüfung (Stage, live) | `https://stage.pic.haak3.de`, Commit `58b0b3e`, Version `a2c81f6a-686a-45d0-bc15-62ce68191bf3`, `2026-12-18`: `1280 × 800 px` und `390 × 844 px` gemessen. Kontextleiste nach dem Scrollen an `0 px`, Kartenraster `3`/`1` Spalten ohne Streckung (Höhenabweichung `22 px` in der ersten Reihe bei `1280 px`, Kartenhöhen `480`–`502 px`), Deckhöhe `1607 px` bei `1280 px`, keine horizontale Überlauf, `11` fokussierbare Elemente vor der ersten Karte (Grenzwert `15`), maximal `5` Glossarbegriffe je Karte. Lokale Preview-Messung am `2026-12-19` ergab dieselben Werte |
| Stage-Deploy | `BUILD_COMMIT=$(git rev-parse HEAD) npm run build` Exit `0`; `npx wrangler deploy --env stage --domains stage.pic.haak3.de --tag 58b0b3e --message "Deploy stage 58b0b3e UI/UX-Arbeitsflaeche"` Exit `0`, Worker `pruefungsideencreator-stage`, Version `a2c81f6a-686a-45d0-bc15-62ce68191bf3`, 100 % Traffic. Build-Stempel live: `58b0b3e45ba1081b71f675eb4812d7a2f1562e80`. Smoke-Test `npm run smoke:production -- https://stage.pic.haak3.de 58b0b3e45ba1081b71f675eb4812d7a2f1562e80` Exit `0` (18 Prüfungen). Chromium-E2E gegen den Stage-Stand `PLAYWRIGHT_BASE_URL=https://stage.pic.haak3.de npx playwright test --project=chromium`: `41/41` bestanden, Exit `0` |
| CI | Push auf `stage` löst den Verify-Gate aus. Der Lauf zu `b179f27` war rot, weil der Test `Karten einer Zeile werden nicht gestreckt` die Karthöhen verglich und auf dem Runner zwei Karten mit `501,7 px` und `502,5 px` gleich hoch sind. Der Test prüft jetzt die Rasterausrichtung (`align-items: start`). Lauf `50249840970` zu `58b0b3e`: erfolgreich |
| Geräteprüfungen | `B-1`–`B-7` am `2026-12-18` gegen `https://stage.pic.haak3.de` ausgeführt: Screenreader-Baum (Accessibility-Baum mit echten Tastaturereignissen), Fokusfalle und Fokusrückgabe, Live-Region, echter Firefox-Zoom `200 %` (`162.0.1`, `layout.css.devPixelsPerPx = 2`), Chromium-Bildschirmemulation (`640 x 400 px`, `390 x 844 px` mit Pinch-Zoom `200 %`), erzwungene Farben mit `prefers-contrast: more` (`21:1`), Dark Mode (`15.34:1` auf der Karte, Druckbild `16.01:1`). Offen bleiben die Sprachausgabe selbst sowie NVDA, VoiceOver auf iOS, Edge und die Betriebssystemebene. Die Prüfung auf echten Smartphones ist laut Betreiberentscheidung vom `2026-12-18` auf einen späteren Zeitpunkt verschoben. |
| Merge nach `main` | `stage` nach `main` gemergt als `d07499e` ("Merge von 'stage' nach 'main': UI/UX-Arbeitsflaeche, Geraetepruefungen B-1 bis B-7"), `12` Commits, `75` Dateien, `+4898`/`-1275`. Push auf `origin/main` am `2026-12-18`. |
| Produktions-Deploy | Die Cloudflare-Workers-Builds-Integration deployt bei jedem Push auf `main` automatisch; der Live-Stand am `2026-12-18` ist Version `5021bb27-a62e-41af-9e90-2d8a73a1ed1e` aus Commit `81606b9`, 100 % Traffic. Ein manueller `npx wrangler deploy --env="" --domains pic.haak3.de --tag <sha> --message "Deploy main <sha>"` mit `BUILD_COMMIT=$(git rev-parse HEAD)` wurde ebenfalls ausgeführt (Version `c29a9fec-e719-49fc-b8ff-07a4696028b0`, Tag `689d2f8`), wird aber vom nächsten Push überschrieben. |
| Deploy-Mechanismus Produktion | Die Cloudflare-Workers-Builds-Integration in Git ist aktiv. Jeder Push auf `main` erzeugt ein zusätzliches Deployment ohne Tag und ohne Nachricht (`Source: Unknown (deployment)`, `Message: -`), das den manuellen Deploy überschreibt. Zwei solche Deploys entstanden am `2026-12-18` um `09:22:05`, `09:30:16` und `09:31:52` nach den Pushes von `d07499e`, `689d2f8` und `2d9470c`. Der Auto-Deploy lieferte zunächst ein HTML ohne `meta name="build-commit"`, weil die Integration weder `BUILD_COMMIT` noch `CF_GIT_COMMIT_SHA` setzt. `vite.config.ts` wertet jetzt `BUILD_COMMIT`, `CF_GIT_COMMIT_SHA`, `GITHUB_SHA` und zuletzt `git rev-parse HEAD` aus; ein Auto-Deploy weist damit den belegenden Commit aus. |
| Live-Verifikation Produktion | `npm run smoke:production -- https://pic.haak3.de 81606b9be9a4575af637d89feff0c5f8143ef75e` Exit `0` (18 Prüfungen). Chromium-E2E `PLAYWRIGHT_BASE_URL=https://pic.haak3.de npx playwright test --project=chromium`: `41/41` bestanden, Exit `0`. Der erste Live-Lauf meldete `5` Fehlschläge: vier Sprachspezifikationen und die Größenprüfung des Sprachumschalters setzten ein Sprachmenü voraus, das der Produktions-Host wegen der Sprachfreigabe (#39) nicht rendert. Die Spezifikationen wurden hostabhängig gemacht (`689d2f8`, `tests/e2e/helpers/locale-host.ts`), danach besteht der Lauf vollständig. Live-Stempel `81606b9be9a4575af637d89feff0c5f8143ef75e` entspricht `origin/main`. |
| Einzelbefund beim Live-Lauf | Ein Lauf am `2026-12-18` nach dem Live-Deploy meldete `1` Fehlschlag (`Schrittnavigation meldet den aktiven Schritt`). Der Test bestand isoliert (`12/12`) sowie im unmittelbar folgenden Volllauf (`41/41`) und in drei Wiederholungen (`123/123`). Der Fehler trat während des Asset-Austauschs des frischen Auto-Deploys auf. Eine Ursache ist nicht belegt; der Test ist inhaltlich nicht geändert worden. |
| Sprache in Produktion | Der Produktions-Host gibt nur `de` frei: `html lang="de"`, kein `.lang-switch`, `?lang=` und gespeicherte Entwurfsprachen fallen auf `de` zurück (`tests/e2e/locale.spec.ts`, Fall „Produktions-Host sperrt Sprachentwürfe"). Das ist die dokumentierte Betreiberentscheidung vom `2026-12-17` (Commit `5d5da9f`). Die Freigaben für `en`, `fr`, `es` und `nl` bleiben Betreiber-Gates (#39). |
| Offen | Betreiber-Gates: Rechtstexte (#24), Katalog-Übersetzungen je Sprache (#39), Katalog- und Formatreview (#16), Versionssprung auf `1.0.0`, Prüfung auf echten Smartphones (verschoben). |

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
| Smoke-Produktion (`2026-12-17`) | `npm run smoke:production -- https://pic.haak3.de 798d6f20a2ccd0f2cafdc02c95365802cf1a51cd` Exit `0`: Startseite und alle sieben Routen HTTP `200`, alle geprüften Header inklusive `cross-origin-resource-policy`, `strict-transport-security` und `connect-src 'none'` bestanden. Die frühere DNS-Failure-Angabe ist nicht reproduzierbar |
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

## Release-Runbook 1.0.0

Dieses Runbook beschreibt den Weg von den offenen Betreiber-Gates zum Release `1.0.0`. Bis zur Freigabe bleibt `package.json` auf `0.1.0`, und die laufende Arbeit sammelt sich in `CHANGELOG.md` unter `[Unreleased]`.

### Voraussetzungen

- `#16` (fachliche Durchsicht der 33 Formate) ist durch den Betreiber freigegeben und in `docs/review-checklist.md` abgehakt; Arbeitsgrundlage ist `docs/review-synopsis-2026-12.md`.
- `#39` ist je Sprache in `docs/review-checklist.md` abgehakt und mit Prüfer, Datum und Freigabevermerk dokumentiert (Arbeitsgrundlage `docs/review-synopsis-2026-12.md`, Terminologie `docs/terminology-<lang>.md`).
- `#24` (Rechtstexte-Sign-off) ist in `docs/review-checklist.md` abgehakt und rechtlich freigegeben.

### Schritt 1: Freigegebene Sprachen freischalten (je Sprache)

Nur auf ausdrückliche Anweisung nach erfolgter Freigabe ausführen. Jede freigegebene Sprache einzeln:

1. `APPROVED_LOCALES` in `src/i18n/locales.ts` um den Sprachcode erweitern (Ausgangsstand: `['de']`).
2. Die Ausnahme „Catalogue and skill translations are AI drafts pending operator subject-matter review (#39)" in `docs/standard-conformance.md` auf die noch offenen Sprachen einkürzen; bei vollständiger Freigabe entfällt sie.
3. Die zugehörigen Checklisten-Punkte in `docs/review-checklist.md` abhaken (`#39` je Sprache sowie ggf. die Sammelzeile).
4. `npm run verify` ausführen (Node `22.23.3`, npm `10.9.9`): Lint, Creator-Lock, Typecheck, Unit-Tests, Build, Kontrast und Chromium-E2E müssen mit Exit `0` durchlaufen. Commit auf einem Arbeitszweig, kein Push ohne Anweisung.

### Schritt 2: Release-Zweig und Versions-Bump

1. Zweig `release/1.0.0-prep` anlegen.
2. `package.json`: `"version": "0.1.0"` → `"1.0.0"`.
3. `CHANGELOG.md`: `## [Unreleased]` → `## [1.0.0]` mit Release-Datum. Weitere Fixes nach diesem Zeitpunkt gehören nicht mehr in den Zweig.
4. Release-Metadaten in `docs/review-checklist.md` setzen: Version `1.0.0`, Prüfdatum, offene Punkte aktualisieren.
5. `npm run verify` ausführen; erforderlich ist Exit `0`. Der Build muss die Version `1.0.0` ausweisen.
6. Diff gegen `main` prüfen und den Betreiber um Freigabe bitten.

### Schritt 3: Merge, Push, Deploy und Live-Verifikation (nur auf Anweisung)

1. Freigabe des Betreibers abwarten.
2. `release/1.0.0-prep` nach `main` mergen und pushen. Ein Push auf `main` löst automatisch die Cloudflare-Workers-Builds-Integration aus (Workers Builds: `pruefungsideencreator`).
3. Warten, bis der Workers-Build abgeschlossen ist. Der Live-Stempel `meta name="build-commit"` muss dem Kopf von `origin/main` entsprechen (`git rev-parse origin/main`). Der Stempel erscheint typischerweise etwa zwei Minuten nach dem Merge.
4. Smoke-Test mit Commit-Argument:
   `npm run smoke:production -- https://pic.haak3.de "$(git rev-parse origin/main)"` — erforderlich Exit `0`, alle Routen HTTP `200`, Header inklusive `connect-src 'none'` bestanden.
5. Chromium-E2E gegen die Produktion:
   `PLAYWRIGHT_BASE_URL=https://pic.haak3.de npx playwright test --project=chromium` — erforderlich Exit `0`, alle Tests bestanden. Der Produktions-Host zeigt nur die freigegebenen Sprachen.
6. Ergebnis mit Commit, Cloudflare-Version und Datum in `docs/development.md` und `docs/review-checklist.md` festhalten.

### Schritt 4: Issues schließen (nur auf Anweisung)

Nach bestandener Live-Verifikation jeweils mit Nachweis-Kommentar (Commit, Smoke-Exit, E2E-Ergebnis, Sprachfreigaben): zuerst die Stories/Einzel-Gates `#16`, `#24`, `#39`, danach die Epics `#14`, `#30`, `#21`.

## Vorgehen bei Pruefungen

1. Prüfe `node -v` und `npm -v`. Dokumentiere Abweichungen von `.node-version` (Node.js 24 LTS). Der HTML-Metatag `build-node` zeigt die Node.js-Version des Builds.
2. Fuehre nach Codeaenderungen `npm run lint`, `npm run typecheck`, `npm run test` und `npm run build` aus.
3. Installiere fuer lokale Browser-Vertragstests einmalig `npx playwright install chromium` und fuehre `npm run test:e2e:chromium` aus.
4. Pruefe die Kontrastverhaeltnisse mit `npm run test:contrast`. Das Skript liest `src/styles/tokens.css` und veraendert nichts.
5. Stoppe laufende `vite preview`-Prozesse vor einem erneuten `npm run build`.
6. Dokumentiere nicht ausgefuehrte Pruefungen ausdruecklich.
