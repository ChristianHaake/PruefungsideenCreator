# Release Review Checklist

Normative Quelle:
https://git.2p4.org/Christian/Agent-Memory/src/branch/main/25_Development/standards/haak3-webapps/docs/review-checklist.md

## Release-Metadaten

- **Version:** `0.1.0` (Release `1.0.0` vorbereitet; Bump erst nach Erfüllung der Betreiber-Gates)
- **Prüfdatum:** `2026-12-18` (automatisierte Prüfung; Geräte- und Betreiber-Gates offen)
- **Prüfende Person:** `Christian Haake`
- **Stage-Revision / URL:** `https://stage.pic.haak3.de` (Commit `9d91979e4c27e09ddb3c186e93f9ea2ffcd4843e`, Version `117f144f-0ede-4830-abfb-dfbd9bf447fa`, live verifiziert am `2026-12-17`)
- **Produktions-Revision / URL:** `https://pic.haak3.de`; die Produktion wird von der Cloudflare-Workers-Builds-Integration bei jedem Push auf `main` automatisch deployt. Stand der Live-Verifikation am `2026-12-18`: Commit `81606b9be9a4575af637d89feff0c5f8143ef75e`, Version `5021bb27-a62e-41af-9e90-2d8a73a1ed1e`, 100 % Traffic. Der ausgelieferte Commit steht jederzeit im Live-HTML als `meta name="build-commit"`.
- **Rollback-Build / Datenpfad:** Produktionsstand `798d6f2` (Version `affa49f8-a33b-4beb-a84a-3e1b15e7bdd9`); ausgewählter Rollback-Build für `1.0.0`, Build-Stempel erneut geprüft am `2026-12-17`

## Produkt

- [x] Zielgruppe und Bildungszweck sind explizit dokumentiert. (`docs/project.md`)
- [x] Kernablauf funktioniert vollständig ohne Login. (kein Login im Code; `tests/e2e/workshop.spec.ts`, `tests/e2e/shell.spec.ts`)
- [x] Leerzustände und Wiederherstellungspfade sind klar verständlich. (`src/App.test.tsx`: Korruptionssicherung/Recovery-Hinweis, Zurücksetzen mit Bestätigung; `tests/e2e/workshop.spec.ts`)
- [x] Destruktive Aktionen schützen bestehende Eingaben durch Bestätigung. (`src/App.test.tsx`: Reset nur nach Bestätigung, Überschreibschutz beim Beispiel Laden)

## Design und Responsivität

- [x] Semantische Design-Tokens aus dem Standard werden genutzt. (`src/styles/tokens.css`, geprüft am `2026-12-16`)
- [x] Orange Aktions- und Markenrollen wahren sicheren Kontrast (`--on-brand` auf `--brand`, Weiß auf `--primary`). (50 Paarungen gemessen, 0 Abweichungen, siehe `docs/contrast-dark-mode.md`; erneut `npm run test:contrast` am `2026-12-17`)
- [x] Fokusring ist zweistufig und erreicht mindestens 3:1 gegen Primär- und Gefahrenfläche (helle und dunkle Mode). (`--focus` als äußerer Ring, `--focus-halo` als Innenlinie; `npm run test:contrast` prüft die neuen Paare)
- [x] App-Name/Logo führt im Header; Identitätslink erhält die aktuelle Arbeit. (`src/App.tsx` Brand-Link auf `/`; Zustand auf Inhaltsseiten erhalten in `src/App.test.tsx`)
- [x] Header, Footer und Inhaltsseiten folgen den gemeinsamen Mustern (`1.2.0-draft`). (`tests/e2e/shell.spec.ts`, `tests/e2e/locale.spec.ts`, Creator-Footer-Vertrag)
- [x] Kernablauf funktioniert bei `320px`, `360px`, `384px`, `390px`, `640px`, `720px`, `768px` und `1440px` sowie bei `200%` Zoom ohne horizontalen Seitenüberlauf. (automatisiert geprüft, `tests/e2e/responsive.spec.ts` und `tests/e2e/a11y.spec.ts`; Geräteprüfung bleibt offen)
- [x] Header-Informationsmenü (`≥ 44×44` px) exponiert `aria-expanded`, schließt mit `Escape` (inkl. Fokusrückgabe) sowie Außenklick und bündelt Informations- und Rechtsseiten. (`tests/e2e/shell.spec.ts`, `tests/e2e/a11y.spec.ts`)
- [x] Kompakter Footer enthält `haak3`-Attribution, wahre Lokal-Verarbeitungsnotiz, aktiv-orangen `Unterstützen`-Link (`≥ 44×44` px) und `Weitere Apps` (`≥ 44×44` px). (automatisiert geprüft am `2026-12-16`, erneut durch `tests/e2e/shell.spec.ts` am `2026-12-17`)
- [x] Die Freigabeliste begrenzt öffentliche Hosts auf freigegebene Sprachen (`APPROVED_LOCALES`, derzeit `de`). Stage und lokale Vorschauen markieren Sprachentwürfe. Unit-Tests prüfen die Freigabe und die Locale-Auflösung.
- [ ] Fachliche Betreiberprüfung der Katalog-Übersetzungen je Sprache (#39): Terminologie (`docs/terminology-en|fr|es|nl.md`), 33 Formate, Curricula, Glossar und KI-Skills gegen die deutsche Fassung prüfen und freigeben. Arbeitsgrundlage: `docs/review-synopsis-2026-12.md` (Abschnitte 2–8).
- [ ] Fachliche Betreiberprüfung der 33 deutschen Formate und Bewertungskriterien (#16). Arbeitsgrundlage: `docs/review-synopsis-2026-12.md` (Abschnitte 1, 3 und 4).
- [x] Betreiber hat die deutsche Formulierung für `score.fitHigh` am `2026-12-18` freigegeben: „Passt laut Katalog sehr gut zu {subject}“. Die übrige fachliche Prüfung der 33 Formate (#16) bleibt offen.
- [ ] `en` fachlich geprüft und freigegeben (#39; `docs/review-synopsis-2026-12.md`, Terminologie `docs/terminology-en.md`).
- [ ] `fr` fachlich geprüft und freigegeben (#39; `docs/review-synopsis-2026-12.md`, Terminologie `docs/terminology-fr.md`).
- [ ] `es` fachlich geprüft und freigegeben (#39; `docs/review-synopsis-2026-12.md`, Terminologie `docs/terminology-es.md`).
- [ ] `nl` fachlich geprüft und freigegeben (#39; `docs/review-synopsis-2026-12.md`, Terminologie `docs/terminology-nl.md`).

Die committete Prüfsynopse liegt unter `docs/review-synopsis-2026-12.md` (Erzeugung: `npm run review:tables -- --out docs/review-synopsis-2026-12.md`, 33/33 Formate, 0 fehlende Format-IDs, 0 ungültige Kriterien-IDs). Der Generator liest standardmäßig den FBG-Tag `2.2.0` aus dem benachbarten Checkout. Mit `--fbg <Datei>` ist ein expliziter Referenzabzug möglich. Dokumentiere Prüfer, Datum und Korrekturen je Freigabe.

## Barrierefreiheit

- [x] Primärer Arbeitsablauf ist vollständig per Tastatur bedienbar. (automatisiert geprüft am `2026-12-17`, siehe `docs/accessibility-pruefung.md` und `tests/e2e/a11y.spec.ts`)
- [x] Fokus ist jederzeit sichtbar und kehrt nach Dialogen/Menüs zum Auslöser zurück. Dialoge öffnen oben und halten den Fokus auf „Schließen“. (automatisiert geprüft; Menu-Escape in `tests/e2e/shell.spec.ts`, Dialog-Fokusrückgabe und Scrollposition in `tests/e2e/work-surface.spec.ts` und `src/components/AppDialog.test.tsx`; der mobile Filter-Drawer entfällt mit dem Umbau auf vier Schritte)
- [x] Alle Formularfelder haben dauerhaft sichtbare Labels und verknüpfte Fehlermeldungen. (`PlannerSidebar.tsx`/`RemixWorkshop.tsx`: Labels und `aria-describedby`/`role="alert"`; am `2026-12-17` geprüft)
- [x] Zentrale Interaktionsziele messen mindestens `44×44` CSS-Pixel. (automatisiert geprüft am `2026-12-16`; Sprachumschalter zusätzlich in `tests/e2e/locale.spec.ts` am `2026-12-17`, zentrale Ziele in `tests/e2e/a11y.spec.ts`)
- [x] Mitlaufende Kontextleiste bietet Icon-only `Rückgängig`/`Wiederherstellen` (`44×44` px, `aria-label`, Tooltip, Tastenkürzel), `Projekt`-Menü (`Laden`, `Speichern`, getrenntes bestätigtes `Zurücksetzen`) und primäres `Exportieren`-Menü (`print:hidden`). Die Leiste ersetzt die Aktionsleiste am Seitenende und bleibt an jedem Scrollstand sichtbar. (`tests/e2e/shell.spec.ts`, `tests/e2e/exports.spec.ts`, `tests/e2e/work-surface.spec.ts`, `src/App.test.tsx`)
- [x] Arbeitsbereich ist in vier Schritte gegliedert (`Rahmen`, `Formate`, `Remix`, `Merkliste`), per Tastatur bedienbar und über `?schritt=…` verlinkbar (Vor/Zurück funktionieren). Eine sichtbare Weiter-Schaltfläche führt durch die Schritte; die Kontextleiste zeigt die vier immer gesetzten Bedingungen. (`tests/e2e/work-surface.spec.ts`, `src/components/StepNav.tsx`, `src/components/StepFooter.tsx`)
- [x] Ergebniskarten zeigen höchstens einen Grund und eine Warnung, den Aufgabenimpuls, „Prompt für KI“ und „Bewertungsbogen (.json)“ direkt sichtbar. Die Begründung liegt im Dialog, das Überlaufmenü enthält nur den externen Link, und Kartenreihen werden nicht gestreckt. (`tests/e2e/work-surface.spec.ts`, `src/components/FormatDeck.test.tsx`, `src/components/FormatDeck.tsx`)
- [x] Statusmeldungen (`role="status"` / `role="alert"`) verschieben den Fokus nicht. (automatisiert geprüft am `2026-12-16`, `tests/e2e/a11y.spec.ts`)

## Daten und Datenschutz

- [x] `localStorage`-Schlüssel und Projektdateien sind versioniert (`schemaVersion: 2`, mit automatischer Lesemigration für `schemaVersion: 1`). (`docs/architecture.md`: `pic.project.v1`, `pic.locale.v1`, `pic.project.corrupt-backup.v1`, `pic.intro-seen.v1`; `src/domain/projectCodec.test.ts`, `src/domain/projectCodec.migration.test.ts`)
- [x] Importierte Dateien werden vor Zustandsersetzung laufzeitvalidiert. (`src/domain/projectCodec.test.ts`)
- [x] Dateigrößen- und Feldlimits sind aktiv; fehlerhafte Importe erhalten das aktuelle Projekt. (`src/domain/projectCodec.test.ts`: 2-MB-Limit, Feldgrenzen, Schema-Versionen)
- [x] Unlesbare lokale Speicherstände werden vor Neuinitialisierung gesichert (`pic.project.corrupt-backup.v1`). (`src/App.test.tsx`)
- [ ] Datenschutzerklärung stimmt exakt mit Netzwerkverhalten und CSP überein. (**Betreiber-Gate:** rechtliche Endprüfung und Freigabe offen; technisch belegt: `connect-src 'none'` in `public/_headers` und im Smoke-Test)

## Inhalte und Rechtliches

- [x] `/hilfe`, `/ueber`, `/kontakt`, `/unterstuetzung`, `/agb`, `/datenschutz` und `/impressum` funktionieren bei Direktaufruf und Browser-Zurück/Vorwärts. (`tests/e2e/shell.spec.ts`, `src/App.test.tsx`; `popstate`-Behandlung in `src/App.tsx`)
- [x] Kontakt- und Unterstützen-Seite nutzen die bestätigten Creator-Profile, die zugewiesenen Atlassian-Formulare und `apps@haak3.de` ohne Projektdaten im Mail-Link. (`src/content/pages.test.ts` prüft alle fünf Sprachen)
- [x] Externe Links öffnen mit `target="_blank"` und `rel="noopener noreferrer"` ohne Drittanbieter-Embeds. (`ContentPageView.tsx`, `src/App.test.tsx`, `public/_headers` mit `frame-ancestors 'none'`/`connect-src 'none'`)
- [x] GitHub-Repository-Icon wird erst nach bestätigter öffentlicher Sichtbarkeit aktiviert. (Sichtbarkeit am `2026-12-16` bestätigt, Icon aktiv)
- [x] Markdown-Rendering lässt kein unsicheres Roh-HTML zu. (`react-markdown` ohne `rehype-raw`, dokumentiert in `docs/architecture.md`)
- [ ] **Betreiber-Pflicht vor Release:** `AGB`, `Datenschutz` und `Impressum` (sowie alle KI-Übersetzungen inkl. Verbindlichkeitshinweis) sind durch Christian Haake rechtlich abgenommen. (**Vorbereitet auf Stage (`5816735`):** Alle 15 Dateien sind vollständig mit Anschrift und Cloudflare-Workers-Assets-Angaben ausgefüllt; nur deine Endfreigabe für `#24` steht noch aus)

## Offene Betreiber-Pruefungen

Die automatisierten Screenreader- und Zoom-Pruefungen sind in `docs/accessibility-pruefung.md` dokumentiert. Die folgenden Punkte bleiben offen:

- [ ] Screenreader-Durchlauf des Hauptworkflows (VoiceOver macOS und iOS, NVDA Windows) — `B-1` bis `B-3`. Am `2026-12-18` gegen `https://stage.pic.haak3.de` über den Accessibility-Baum geprüft: Bedienelemente, Live-Region, Dialogfokusfalle und Fokusrückgabe sind belegt, der vollständige Workflow läuft per Tastatur. Die Sprachausgabe selbst und die Geräte ohne Chromium-Baum (NVDA, VoiceOver auf iOS) bleiben offen.
- [ ] `200 %` Zoom im echten Browser (Firefox, Edge, Safari) und auf dem Smartphone — `B-4` und `B-5`. Am `2026-12-18` mit echtem Firefox-Zoom (`162.0.1`) und mit Chromium-Bildschirmemulation (`640 x 400 px`, `390 x 844 px` mit Pinch-Zoom `200 %`) geprüft: kein horizontaler Überlauf. Edge bleibt offen. Die Prüfung auf echten Smartphones ist laut Betreiberentscheidung vom `2026-12-18` auf einen späteren Zeitpunkt verschoben und blockiert das Release `1.0.0` nicht.
- [ ] Hochkontrastmodus und `prefers-contrast` — `B-6`. Am `2026-12-18` mit `forced-colors: active` und `prefers-contrast: more` geprüft: Verhältnis `21:1`, kein Überlauf. Die Betriebssystemebene bleibt offen.
- [ ] Dark Mode mit Screenreader durchlaufen — `B-7`. Am `2026-12-18` mit `prefers-color-scheme: dark` und Accessibility-Baum geprüft: Verhältnis `15.34:1` auf der Karte, Reiter benannt, Druckbild `16.01:1`. Die Geräteprüfungen mit VoiceOver und NVDA bleiben offen.
- [x] Stage-DNS und Stage-Deploy der Änderungen aus #16 und #39 prüfen. Commit `9d91979` läuft auf Version `117f144f-0ede-4830-abfb-dfbd9bf447fa` mit `100 %` Traffic. `npm run smoke:production -- https://stage.pic.haak3.de 9d91979e4c27e09ddb3c186e93f9ea2ffcd4843e` besteht auf macOS mit Node `22.23.3` und Exit `0`. Der zweite Lauf von `PLAYWRIGHT_BASE_URL=https://stage.pic.haak3.de npx playwright test tests/e2e/locale.spec.ts tests/e2e/shell.spec.ts tests/e2e/workshop.spec.ts` besteht mit Exit `0` und `9/9` Chromium-Tests. Der erste Lauf meldete zwei Fehler; beide Tests bestanden bei gezielter Wiederholung. Die Ursache ist nicht abschließend geklärt.
- [x] Cloudflare Workers Build für `9d91979` prüfen. Der [Preview-Build `edef5218`](https://dash.cloudflare.com/61b8f620d91231592cb7cded73f0dc46/workers/services/view/pruefungsideencreator/production/previews/stage/builds/edef5218-79ae-4d18-8913-94d7911bb290) ist `Ready`. Der Preview-Build hat keine aktive URL. Der separate Wrangler-Deploy bedient die Stage-Domain.
- Wiederholungsprüfung am `2026-12-17`: `PLAYWRIGHT_BASE_URL=https://stage.pic.haak3.de npx playwright test tests/e2e/locale.spec.ts tests/e2e/shell.spec.ts tests/e2e/workshop.spec.ts --repeat-each=5` auf macOS mit Node `26.8.1` und npm `11.19.0`: `44/45` Chromium-Tests bestanden, Exit `1`. Ein Shell-Test fand das Menü nicht. Der Trace meldet beim Laden mehrerer Dateien `net::ERR_NETWORK_CHANGED`; der Screenshot zeigt eine leere Seite. Der Zusammenhang mit den früheren Fehlern ist nicht belegt. Node `26` liegt außerhalb der unterstützten Projektversion `22`. Der ergänzende Aufruf `npm run smoke:production -- https://stage.pic.haak3.de` bestand in derselben Umgebung mit Exit `0`; der Stempel von `9d91979e4c27e09ddb3c186e93f9ea2ffcd4843e` wurde dabei nicht geprüft. Die aktuelle Skriptfassung verlangt den Commit als drittes Argument.
- Wiederholung desselben Playwright-Aufrufs auf macOS mit Node `22.23.3` und npm `10.9.9`: `44/45` Tests bestanden, Exit `1`. Ein Aufruf der Stage-Startseite scheiterte mit `net::ERR_NETWORK_CHANGED`; die vier anderen Wiederholungen des betroffenen Tests bestanden. Am `2026-12-17` um `22:48:16` CET meldete macOS auf WLAN-Interface `en0` eine erneute automatische IPv6- und DNS-Konfiguration sowie eine Netzwerkänderung, kurz vor dem Fehler im Playwright-Trace. Weitere Aktualisierungen traten im selben Zeitraum auf. Der Auslöser der Konfigurationsänderungen ist nicht nachgewiesen; ein Zusammenhang mit früheren Fehlern ist nicht belegt.
- Wiederholung am `2026-12-18`: Derselbe Playwright-Aufruf besteht auf macOS mit Node `22.23.3` und npm `10.9.9`. Alle `45/45` Chromium-Tests bestehen, Exit `0`. Der Testlauf zeigt keinen `ERR_NETWORK_CHANGED`-Fehler. Bei der Momentaufnahme vor dem Lauf gehören die IPv4-Adresse und die IPv6-Router-Ankündigung beide zu `MainNetwork`. Die Beobachtung belegt die Stabilität während des Testlaufs. Sie belegt nicht die Ursache der früheren Fehler oder die dauerhafte Netzwerktrennung.
- [x] Rollback-Build für `1.0.0` festlegen: bisheriger Produktionsstand `798d6f20a2ccd0f2cafdc02c95365802cf1a51cd`. Der Smoke-Test mit erwartetem Build-Stempel besteht am `2026-12-17` (macOS, Node `22.23.3`, Exit `0`). `wrangler deployments list` (Wrangler `4.174.0`, Exit `0`) bestätigt Version `affa49f8-a33b-4beb-a84a-3e1b15e7bdd9` mit 100 % Traffic.
- [x] Produktions-Deploy mit anschließender Live-Verifikation freigeben und ausgeführt (`2026-12-18`). Merge von `stage` nach `main` als `d07499e`, anschließend Testanpassung `689d2f8`; die Produktion wird seit dem Push auf `main` automatisch von der Cloudflare-Workers-Builds-Integration deployt. `npm run smoke:production -- https://pic.haak3.de 81606b9be9a4575af637d89feff0c5f8143ef75e` Exit `0` (18 Prüfungen). Chromium-E2E gegen den Live-Stand `41/41` bestanden, Exit `0`. Der erste Live-Lauf meldete fünf Fehlschläge: alle vier Sprachspezifikationen und die Größenprüfung des Sprachumschalters setzten ein Sprachmenü voraus, das der Produktions-Host wegen der Sprachfreigabe (#39) nicht rendert. Die Spezifikationen wurden hostabhängig gemacht (`689d2f8`), danach besteht der Lauf vollständig.
- [x] Deploy-Mechanismus der Produktion geklärt (`2026-12-18`). Die Cloudflare-Workers-Builds-Integration in Git ist aktiv: jeder Push auf `main` erzeugt automatisch ein Deployment ohne Tag und ohne Nachricht, das den vorherigen manuellen Deploy überschreibt. Ein manueller `wrangler deploy` mit Tag und `BUILD_COMMIT` ist damit nicht der dauerhafte Produktionsstand. Der Live-Stand muss nach jedem Push gegen `origin/main` geprüft werden; der Build-Stempel `meta name="build-commit"` war beim Auto-Deploy zunächst nicht gesetzt, weil die Integration weder `BUILD_COMMIT` noch `CF_GIT_COMMIT_SHA` mitgibt. `vite.config.ts` löst den Stempel jetzt über `BUILD_COMMIT`, `CF_GIT_COMMIT_SHA`, `GITHUB_SHA` und zuletzt über `git rev-parse HEAD` aus, damit auch automatische Deploys den belegenden Commit ausweisen.
- [x] Wiederholungsprüfung der Live-Suite (`2026-12-18`): `PLAYWRIGHT_BASE_URL=https://pic.haak3.de npx playwright test --project=chromium --repeat-each=3` besteht mit `123/123` Tests, Exit `0`. Ein einzelner vorheriger Lauf meldete einmalig `Schrittnavigation meldet den aktiven Schritt`; der Test bestand isoliert und im Folgevolllauf. Der Fehler fiel in den Asset-Austausch des frischen Auto-Deploys; eine Ursache ist nicht belegt.
- [x] Live-Stand zeigt auf dem Produktions-Host nur Deutsch. (`2026-12-18` gegen `https://pic.haak3.de` geprüft: `html lang="de"`, kein `.lang-switch`, `?lang=` und gespeicherte Entwurfsprachen fallen auf `de` zurück. Der Produktions-Host zeigt damit nur die freigegebene Sprache; die Freigaben für `en`, `fr`, `es` und `nl` bleiben Betreiber-Gates.)
- [ ] KI-Übersetzungen der Katalog-Fachinhalte und Skills fachlich freigeben (#39; vier Sprachen, siehe oben; Arbeitsgrundlage `docs/review-synopsis-2026-12.md`)

## Engineering und Creator-Sync

- [x] Playwright-Retries sind auf `0` gesetzt (`playwright.config.ts`); instabile Tests machen CI rot und liefern Trace und Screenshot über die Artefakte (`playwright-report/`, `test-results/`). Die früheren `ERR_NETWORK_CHANGED`-Beobachtungen betrafen Live-Läufe gegen Stage, nicht den lokalen Preview-Server in CI.
- [x] `npm run verify` besteht für den Prüfstand von `9d91979` lokal (macOS, Node `22.23.3`, npm `10.9.9`, `2026-12-17`, Exit `0`). Unit-Tests: `176/176`. Chromium-E2E: `31/31`. Kontrast: `44/44`.
- [x] `npm run verify` besteht nach der UI/UX-Überarbeitung (Branch `stage`, `2026-12-19`, Exit `0`). Unit-Tests: `179/179` (17 Dateien). Chromium-E2E: `41/41`. Kontrast: `50/50`, 0 Abweichungen. Größter Chunk `index` `326.87 kB` < `500 kB`.
- [x] Stage-Deploy und Live-Verifikation der UI/UX-Überarbeitung (`2026-12-18`): Commit `58b0b3e`, Stage `https://stage.pic.haak3.de`, Version `a2c81f6a-686a-45d0-bc15-62ce68191bf3`, 100 % Traffic. Build-Stempel live bestätigt. Smoke-Test Exit `0` (18 Prüfungen). Chromium-E2E gegen den Stage-Stand `41/41` bestanden, Exit `0`. CI-Lauf `50249840970` auf `stage` erfolgreich. Sichtprüfung live bei `1280 px` und `390 px`: Kontextleiste an `0 px`, Kartenreihe nicht gestreckt, keine horizontale Überlauf, `11` fokussierbare Elemente vor der ersten Karte, maximal `5` Glossarbegriffe je Karte.
- [x] `npm run verify` besteht für den Produktions-Stand lokal (macOS, Node `22.23.3`, Exit `0`). Unit-Tests: `179/179` (17 Dateien). Chromium-E2E: `41/41`. Kontrast: `50/50`, 0 Abweichungen.
- [x] `npm run verify` besteht nach der Arbeitsflächen-Überarbeitung am `2026-12-18` lokal (macOS, Node `26.8.1`, npm `11.19.0`, Exit `0`). Unit-Tests: `187/187` (19 Dateien). Chromium-E2E: `43/43`. Kontrast: `50/50`, 0 Abweichungen. Größter Chunk: `index` mit `330.96 kB` (< `500 kB`). Node `26.8.1` liegt außerhalb der Projektanforderung `22`.
- [x] Erneuter Aufruf von `node scripts/sync-creator.mjs` auf denselben Commit ergibt ein leeres Diff. (`2026-12-17`, Exit `0`, `Changed files including ledger: 0`)
- [x] `LICENSE`, `README.md` und `package.json` deklarieren einheitlich `GPL-3.0-only`. (`LICENSE` vorhanden, `README.md` und `package.json` geprüft)
- [x] Produktions-Header (`public/_headers`) und Cache-Regeln wurden gegen den gebauten Stand geprüft. (`dist/_headers` identisch mit `public/_headers`; `npm run smoke:production -- https://pic.haak3.de 798d6f20a2ccd0f2cafdc02c95365802cf1a51cd` am `2026-12-17` Exit `0` inklusive HSTS, CORP und `connect-src 'none'`)
