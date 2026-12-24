# Architektur

## Produkt

- **App:** `PruefungsideenCreator`
- **Geplante Live-URL:** `https://pic.haak3.de`
- **Geplante Stage-URL:** `https://stage.pic.haak3.de`
- **Repository:** `https://github.com/ChristianHaake/PruefungsideenCreator`
- **Zielgruppe:** Lehrkräfte, Studienseminare, Fachgruppen sowie Schülerinnen und Schüler

## Technischer Stack

- **UI & Sprache:** React 19, TypeScript (strict), JSX (`react-jsx`)
- **Build & Dev-Server:** Vite 8 mit `@vitejs/plugin-react` und `app-version`-Metatag-Injektion
- **Markdown-Inhaltsseiten:** `react-markdown` mit `remark-gfm` (ohne `rehype-raw`, kein unsicheres Roh-HTML)
- **Icons:** `lucide-react` (lokal gebündelte dekorative SVG-Icons mit `aria-hidden="true"`)
- **Tests:** Vitest + Testing Library (`jsdom`) für Domain/UI sowie Playwright für Browser- und Shell-Verträge
- **Hosting-Ziel:** Statisches Asset-Deployment auf Cloudflare (`wrangler.jsonc`)

## Verzeichnisstruktur

| Pfad | Verantwortung |
| --- | --- |
| `src/creator/` | Synchronisierte gemeinsame Creator-Komponenten (`CreatorShell`, `CreatorFooter`, `creator-copy`, `creator.css`). Nicht lokal editieren. |
| `src/data/` | Kanonische deutsche Fachbasis (`curriculaNds.ts`, `formatsCatalog.ts`, `remixAndGlossary.ts`, `exampleProjects.ts`, `catalogTexts.de.ts`), Katalog-Loader (`catalog.ts`) und nachladbare Sprach-Overlays (`src/data/locales/{en,fr,es,nl}/`). |
| `src/domain/` | Projektmodell, Schema-2-Migration & Validierung (`projectCodec.ts`, `projectValidate.ts`), Scoring (`plannerEngine.ts`), 5×4-Remix (`remixEngine.ts`), Exportmodell & Writer (`exportDocument.ts`, `markdownExport.ts`, `docxExport.ts`, `odtExport.ts`, `fbgExport.ts`, gemeinsames `xmlEscape.ts`) sowie KI-Prompt-Generatoren (`promptGenerator.ts`). |
| `skill/` | Zwei KI-Skills (`pruefungsideen-config`, `pruefungsideen-ausarbeitung`) in `de` (`SKILL.md`) sowie `locales/{en,fr,es,nl}/SKILL.md`, statisch gebündelt über `src/content/skills.ts`. |
| `src/state/` | Lokale Persistenz, Korruptionssicherung (Quarantäne mit Backup-Rotation) und Undo/Redo-Zustandsverwaltung (`useProjectState.ts`, reiner Verlauf in `projectHistory.ts`, Navigation in `useWorkspaceNavigation.ts`). |
| `src/i18n/` | Zentrale UI-Strings für `de|en|fr|es|nl` (`ui.ts`), Locale-Metadaten und Auflösung (`locales.ts`), Sprachzustand (`useLocale.ts`), React-Context (`context.ts`, `LocaleContext.tsx`) und Header-Sprachumschalter (`LanguageSwitch.tsx`). |
| `src/content/` | Statisch gebündelte Markdown-Seiten und Routenzuordnung (`pages.ts`) mit Locale-Auflösung und deutschem Fallback. |
| `src/components/` | App-spezifische Oberflächenadapter (Markdown-Ansicht, Arbeitsbereich mit Schritt-Navigation `StepNav.tsx` und Kontextleiste `ContextBar.tsx`, Planner, Formatkarten, Remix, Merkliste, Glossar-Panel `GlossaryPanel.tsx`, PDCA-Block `PdcaSection.tsx`, Karten-Ueberlaufmenue `CardOverflowMenu.tsx`, Skill-Bibliothek); sichtbare Texte über `useT()`. |
| `src/styles/` | Semantische `haak3`-Design-Tokens (`tokens.css`) und App-Layout (`app.css`). |
| `content/` | Redaktionelle Markdown-Quellen für Hilfe, Über, Kontakt, Unterstützen, AGB, Datenschutz und Impressum (deutsche Wurzel) sowie `content/{en,fr,es,nl}/` mit je sieben lokalisierten Seiten. |
| `scripts/` | `sync-creator.mjs` (aus `Agent-Memory` synchronisiert), `contrast-check.mjs` und `smoke-production.mjs` (Header-, Stempel- und Routenprüfung, Basis-URL über `PIC_BASE_URL`). |
| `tests/` | Synchronisierte Creator-Vertragsprüfungen (`tests/creator/`) und Playwright-E2E-Tests (`tests/e2e/`). |

## Arbeitsflaeche: vier Schritte

Die Arbeitsflaeche ist in vier Schritte gegliedert, die als `role="tablist"` mit Pfeiltasten, `Home` und `End` bedienbar sind:

| Schritt | ID | Inhalt |
| --- | --- | --- |
| Rahmen | `rahmen` | Filterformular (zweispaltig), Erlassrahmen als aufklappbarer Block |
| Formate | `formate` | Kategoriefilter, Ergebniskarten, „Alle zeigen“ |
| Remix | `remix` | Aufgabe, Kernleistung, 5×4-Matrix, Ergebnis, KI-Einfuegung |
| Merkliste | `merkliste` | Merklisteneintraege, PDCA als aufklappbarer Info-Block |

- **Schritt im URL:** Der aktive Schritt steht als `?schritt=rahmen|formate|remix|merkliste` in der Adresse, wird per `pushState` gesetzt und ueber `popstate` wiederhergestellt. Er ist reiner UI-Zustand in `src/state/useWorkspaceNavigation.ts`: nicht Teil des Undo-Verlaufs und nicht Teil von `pic.project.v1` oder `pic.project.v2`.
- **Weiter-Fuehrung:** `StepFooter.tsx` fuehrt im 3-Schritt-Planer linear von `1. Rahmen` zu `2. Formate` und direkt zu `3. Merkliste`; `Aufgaben-Remix 5×4` steht als visuell abgesetzter Werkzeug-Tab rechts daneben und fuehrt ebenfalls zur Merkliste.
- **Kontextleiste:** `ContextBar.tsx` haelt Kontext, Trefferzahl, Rueckgaengig/Wiederherstellen, Projekt- und Exportmenue kompakt zusammen und blendet sich beim Runterscrollen aus (richtungsbasierte JS-Logik in `ContextBar.tsx`, `transform` statt `display`); beim Hochscrollen oder Fokus erscheint sie sofort wieder. Unterhalb von `40rem` steht die Leiste zweizeilig: Kontext und Trefferzahl oben, die vier Aktionen darunter (rund 82 px hoch).
- **Zahlen:** Der Reiterstatus zaehlt mit `countSetFilters` alle gesetzten Angaben; sieben Felder sind immer gesetzt. Deck-Ueberschrift und Reiter nennen dieselbe Trefferzahl. Die Empfehlungszahl ist ausdruecklich als Empfehlung benannt.
- **Karten:** Die Ergebniskarte zeigt Kategorie, Titel, Kurzbeschreibung, den Aufgabenimpuls in einem standardmaessig geoeffneten `details`-Element, die Warnung (falls vorhanden) und ein Aufklappelement „Warum passt das?“ mit Passungsgrund und Kopplungszeile. „Merken“ und „Details“ stehen sichtbar auf der Karte; das Aktionsmenue (`CardOverflowMenu`) buendelt „Prompt für KI“, „Bewertungsbogen (.json) für fbg.haak3.de“ und `fbg.haak3.de`. Der Balken der Passung erscheint nur bei einer Spanne von mindestens fuenf Prozentpunkten zwischen den sichtbaren Karten. Das Raster nutzt `align-items: start`, damit keine Kartenreihe gestreckt wird.
- **Remix:** Die 5×4-Matrix ist eine Detailansicht der beiden Auswahlfelder und liegt eingeklappt in einem `<details>`-Element; der Live-Kopplungs-Check bleibt sichtbar. Der Aktionsknopf „Stresstest & Remix lokal erzeugen“ steht direkt unter dem Eingabefeld.
- **Dialoge:** `AppDialog.tsx` kapselt den synchronisierten `CreatorDialog` als App-Adapter. Nach dem Oeffnen setzt der Adapter `scrollTop = 0`; der Fokus bleibt auf „Schliessen“. Ein gesetztes Glossarziel uebergibt `preserveScroll`, damit das gezielte Scrollen gewinnt.
- **Glossar:** Das Glossar liegt als Panel mit Suche im Burgermenü, nicht mehr als Abschnitt am Seitenende. Der Eintrag öffnet das Panel; den Fokus nimmt nach dem Schließen der Menüknopf wieder auf. Inline-Begriffe im Text oeffnen weiterhin den Definitionsdialog; „Im Glossar öffnen“ positioniert das Panel auf dem Begriff. Je Karte wird ein Begriff nur an seinem ersten Vorkommen verlinkt (maximal fuenf Verweise).

## Bewertung und Export

- `scoreFormats` zählt nur Reglerpole mit Bewertungsregel für die prozentuale Passung. Die Arbeitsumgebung bleibt eine Kontextangabe.
- `src/downloads.ts` lädt den gewählten Renderer bei Bedarf. Die App erstellt das Exportdokument erst beim Export.
- Die Druckansicht verwendet denselben Titel wie der Dateiexport. Nach `afterprint` schließen sich nur die für den Druck geöffneten Bereiche.

## Zustand und Persistenz

- **KI-Entwurf:** Der Arbeitsbereich hält den eingefügten Text bis zur Übernahme in die Merkliste im Arbeitsspeicher. Ein Neuladen verwirft den ungespeicherten Text.
- **Tabwechsel:** Bei einem Speicherfehler behält der Tab seine ungesicherten Änderungen. Sonst übernimmt er die externe Änderung ohne Rückschreiben.
- **In-Memory-State:** Ein zentraler History-State (`past`, `present`, `future`) hält das aktive Projekt und ermöglicht `Rückgängig` (`Undo`) sowie `Wiederholen` (`Redo`), auch während der Navigation auf interne Inhaltsseiten.
- **Persistierte Schlüssel in `localStorage`:**
  - `pic.project.v1`: JSON-Serialisierung des aktuellen Projekts (`schemaVersion: 2`; bestehende `schemaVersion: 1`-Stände werden beim Lesen automatisch migriert).
  - `pic.project.corrupt-backup.v1`: Rohwert eines beim Start als ungültig erkannten `pic.project.v1`-Eintrags, bevor ein sauberes Ausgangsprojekt geladen wird.
  - `pic.intro-seen.v1`: Merkt sich lokal, ob das Einführungsbanner geschlossen wurde.
  - `pic.locale.v1`: Persistiert die gewählte Sprache (`de`, `en`, `fr`, `es`, `nl`); ein Link-Parameter `?lang=<code>` wird beim Start angewendet und danach aus der URL entfernt.
  - `pic.theme.v1`: Persistiert die manuelle Darstellungswahl (`light` oder `dark`) aus dem Burgermenü. Ohne Eintrag folgt die App der Systemvorgabe (`prefers-color-scheme`); ein Vorab-Skript in `index.html` wendet den gespeicherten Wert vor dem ersten Paint an.
- **Blockierter Speicher:** Wirft `localStorage` einen Fehler (z. B. strikter Privatmodus), bleibt die App im Arbeitsspeicher voll bedienbar. Scheitert ein Schreibvorgang während der Sitzung (z. B. Quota erschöpft), warnt `CreatorStatus` dauerhaft über `storageWriteFailed` (`statusStorageWriteFailed`), bis ein Schreiben wieder gelingt.
- **Korruptions-Quarantäne:** Ein beim Start als ungültig erkannter Stand wird zuerst in `pic.project.corrupt-backup.v1` gesichert (vorheriger Backup-Inhalt rotiert nach `pic.project.corrupt-backup.prev.v1`), bevor `pic.project.v1` entfernt wird. Scheitert das Backup (z. B. Quota), bleibt der Rohwert unangetastet im Speicher und wird nicht durch das Leerprojekt überschrieben.
- **Zurücksetzen (`Reset`):** Öffnet bei vorhandenen Inhalten einen Bestätigungsdialog (`CreatorDialog`), leert nach Bestätigung den Projektzustand und entfernt `pic.project.v1`.

## Projektdateien

- **Dateiendung & Typ:** `.pruefungsideen` (`application/json`, Import akzeptiert `.pruefungsideen` und `.json`).
- **Formatkennung:** `format: "haak3.pruefungsideen"`, `schemaVersion: 2` (Dateien mit `schemaVersion: 1` bleiben lesbar und werden beim Import automatisch auf `schemaVersion: 2` migriert; nicht zuordenbare Kompetenz-Labels werden gezählt und über `CreatorStatus` gemeldet).
- **Sprachneutrale Datenhaltung:**
  - Gewählte Kompetenzen werden als deterministische IDs (`selectedCompetencyIds` im Format `<subject>:<stage>:<index>`) gespeichert statt als sprachabhängige Label-Strings.
  - Beim Einlesen von Geschichtsprojekten der Schulform `go` ordnet der Validator die bisherigen IDs `gesch:sek1:0` bis `gesch:sek1:3` den gleichnamigen IDs `gesch:go:0` bis `gesch:go:3` zu. Ältere App-Versionen kennen die neuen IDs nicht. Sichere daher vor einem Rollback die ursprüngliche Projektdatei.
  - Merklisten-Einträge (`bookmarks`) speichern ihre Nutzer-/Snapshot-Texte (`title`, `context`, `text`) unverändert und kennzeichnen die Erzeugungssprache separat über `locale` und `contextLocale`. Beim Sprachwechsel werden bestehende Merklisten-Texte niemals automatisch übersetzt.
- **Grenzwerte:**
  - Maximale Dateigröße beim Import: `2 * 1024 * 1024` Bytes (2 MB).
  - Der Validator und die Eingabefelder verwenden `FIELD_LIMITS` aus `src/domain/projectValidate.ts`.
  - Die Merkliste enthält maximal 50 Einträge. Jeder Eintrag erlaubt 512 Zeichen für den Kontext und 12000 Zeichen für den Text.
  - Ältere Versionen akzeptieren nur 240 Kontextzeichen. Sichere vor einem Rollback die Projektdatei.
  - Der Aufgaben-Remix erlaubt 4000 Zeichen für die Aufgabe und 500 Zeichen für die Kernleistung.
- **Fehlerverhalten:** Zukünftige unbekannte Schema-Versionen, defektes JSON oder ungültige Feldtypen liefern eine handlungsorientierte Fehlermeldung über `CreatorStatus` (`urgent`) und lassen das geöffnete Projekt unverändert.

## Mehrsprachigkeit

- **Ziel-Locales:** `de`, `en`, `fr`, `es`, `nl`. Die Freigabeliste `APPROVED_LOCALES` enthält alle fünf Sprachen. Unzulässige URL-Parameter und Speicherwerte fallen auf eine zulässige Browsersprache oder `de` zurück. Die Sprachauswahl fehlt, wenn nur eine Sprache verfügbar ist.
- **UI und Komponenten:** Alle sichtbaren Texte, Fehler- und Statusmeldungen laufen über `t(key)` aus dem Locale-Context; der Header-Sprachumschalter zeigt Flaggen, setzt `lang` je `<option>` und volle Sprachnamen als `aria-label`.
- **Inhaltsseiten:** Alle sieben Seiten liegen in allen fünf Locales vor; fehlt eine Datei, greift die deutsche Fassung. Rechtstexte in `en|fr|es|nl` tragen den Verbindlichkeitshinweis mit Direktlink (`?lang=de`) auf die deutsche Fassung.
- **Formatierung:** Exportdaten werden über `Intl.DateTimeFormat(locale)` formatiert (`formatExportDate`), mit `de` als Default.
- **Katalog- und Skill-Overlays (`#31`–`#36`):**
  - **(a) Datenmodell für Katalogtexte:** Die deutschen Module bilden die kanonische Struktur- und Synchron-Fallback-Quelle (`deCatalog`). Für `en`, `fr`, `es` und `nl` lädt `loadCatalog(locale)` in `src/data/catalog.ts` dynamische Text-Overlays aus `src/data/locales/<locale>/` (`formats`, `curricula`, `remix`, `examples`, `texts`) sowie die lokalisierten Skills aus `skill/<id>/locales/<locale>/SKILL.md` in eigenen Chunks (`catalog-<locale>`, jeweils `< 500 kB`).
  - **(b) Kompetenz-IDs:** Projektzustand und `.pruefungsideen`-Dateien referenzieren Kompetenzen ausschließlich über sprachneutrale IDs (`<subject>:<stage>:<index>`).
  - **(c) Merklisten-Snapshots:** Gespeicherte Merklisten-Einträge bleiben beim Sprachwechsel unübersetzt erhalten und zeigen über `locale` / `contextLocale` ein Sprach-Badge, sobald Eintrags- und Oberflächensprache abweichen. Über die manuelle Kontext-Aktualisierung (`#13`) kann ein Format-Eintrag bewusst auf den aktuellen Katalogkontext aktualisiert werden.
  - **(d) Prompts, Exporte und FBG-Payload (`#37`):** `promptGenerator.ts`, `exportDocument.ts`, `markdownExport.ts`, `docxExport.ts`, `odtExport.ts`, `fbgExport.ts` (Feld `language` folgt der aktiven Locale bei identischen FBG-Kategorie-/Item-IDs) sowie Validierungsfehler aus `projectCodec.ts` erzeugen ihre Ausgaben in der aktiven Sprache.
- **Freigaben:** `docs/development.md` dokumentiert die Betreiberfreigaben vom 19. Dezember 2026 für `#16`, `#24` und `#39`.

## Netzwerk und Datenschutz

- In der Standardkonfiguration (`public/_headers`) setzt die App `connect-src 'none'`. Es finden keine ausgehenden Laufzeitverbindungen aus dem Anwendungscode statt.
- Alle Schriften nutzen den lokalen System-Font-Stack.
- Externe Links (Atlassian-Feedbackformulare, Buy Me a Coffee, Social-Media-Profile, `haak3.de`) sind reine HTML-Links mit `target="_blank"` und `rel="noopener noreferrer"` ohne eingebettete Drittanbieter-Skripte oder Widgets.

## Deployment und Caching

- **Cloudflare Assets (`wrangler.jsonc`):** Ausgabeverzeichnis `./dist`, `not_found_handling: "single-page-application"` für direkte Aufrufe aller internen Routen (`/hilfe`, `/kontakt`, `/unterstuetzung`, `/agb`, `/datenschutz`, `/impressum`, `/ueber`). `env.stage` definiert `assets` und `compatibility_date` explizit, weil Wrangler diese Werte nicht in Environments vererbt; Aktivierung von `stage.pic.haak3.de` bleibt Betreiber-Gate.
- **Security Headers (`public/_headers`):** Restriktive CSP inklusive `connect-src 'none'`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, `Strict-Transport-Security: max-age=31536000`.
- **Cache-Policy:** HTML-Routen revalidieren (`max-age=0, must-revalidate, no-transform`), gebündelte Dateien unter `/assets/*` nutzen `max-age=31536000, immutable`.

## Entscheidungen und Ausnahmen

Abweichungen und Konformitätsstatus sind in [docs/standard-conformance.md](standard-conformance.md) dokumentiert.
