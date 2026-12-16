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
| `src/data/` | Niedersachsen-Schulformen, 25 Fächer, VORIS-Erlasshinweise (`curriculaNds.ts`), 33 Prüfungsformate (`formatsCatalog.ts`), 5×4-Remix, 10 Schieberegler und 31 Glossarbegriffe (`remixAndGlossary.ts`). |
| `src/domain/` | Reines Projektmodell (`projectCodec.ts`), Scoring & 5×4-Remix (`plannerEngine.ts`), Feedbackbogen-Generator-v5-Export (`fbgExport.ts`) und KI-Prompt-Generatoren (`promptGenerator.ts`). |
| `skill/` | KI-Skill (`skill/pruefungsideen-config/SKILL.md`) zur Erzeugung gültiger `.pruefungsideen`-Dateien in externen KI-Assistenten. |
| `src/state/` | Lokale Persistenz, Korruptionssicherung und Undo/Redo-Zustandsverwaltung (`useProjectState.ts`). |
| `src/content/` | Statisch gebündelte Markdown-Seiten und Routenzuordnung (`pages.ts`). |
| `src/components/` | App-spezifische Oberflächenadapter (Kontaktseite, Unterstützen-Seite, Markdown-Ansicht, Arbeitsbereich). |
| `src/styles/` | Semantische `haak3`-Design-Tokens (`tokens.css`) und App-Layout (`app.css`). |
| `content/` | Redaktionelle Markdown-Quellen für Hilfe, Über, Kontakt, Unterstützen, AGB, Datenschutz und Impressum. |
| `scripts/` | `sync-creator.mjs` (aus `Agent-Memory` synchronisiert) und `smoke-production.mjs`. |
| `tests/` | Synchronisierte Creator-Vertragsprüfungen (`tests/creator/`) und Playwright-E2E-Tests (`tests/e2e/`). |

## Zustand und Persistenz

- **In-Memory-State:** Ein zentraler History-State (`past`, `present`, `future`) hält das aktive Projekt und ermöglicht `Rückgängig` (`Undo`) sowie `Wiederholen` (`Redo`), auch während der Navigation auf interne Inhaltsseiten.
- **Persistierte Schlüssel in `localStorage`:**
  - `pic.project.v1`: JSON-Serialisierung des aktuellen Projekts (`schemaVersion: 1`).
  - `pic.project.corrupt-backup.v1`: Rohwert eines beim Start als ungültig erkannten `pic.project.v1`-Eintrags, bevor ein sauberes Ausgangsprojekt geladen wird.
  - `pic.intro-seen.v1`: Merkt sich lokal, ob das Einführungsbanner geschlossen wurde.
- **Blockierter Speicher:** Wirft `localStorage` einen Fehler (z. B. strikter Privatmodus), bleibt die App im Arbeitsspeicher voll bedienbar.
- **Zurücksetzen (`Reset`):** Öffnet bei vorhandenen Inhalten einen Bestätigungsdialog (`CreatorDialog`), leert nach Bestätigung den Projektzustand und entfernt `pic.project.v1`.

## Projektdateien

- **Dateiendung & Typ:** `.pruefungsideen` (`application/json`, Import akzeptiert `.pruefungsideen` und `.json`).
- **Formatkennung:** `format: "haak3.pruefungsideen"`, `schemaVersion: 1`.
- **Grenzwerte:**
  - Maximale Dateigröße beim Import: `2 * 1024 * 1024` Bytes (2 MB).
  - Maximale Zeichenlängen pro Feld sind in `src/domain/projectCodec.ts` explizit begrenzt.
- **Fehlerverhalten:** Zukünftige unbekannte Schema-Versionen, defektes JSON oder ungültige Feldtypen liefern eine handlungsorientierte Fehlermeldung über `CreatorStatus` (`urgent`) und lassen das geöffnete Projekt unverändert.

## Netzwerk und Datenschutz

- In der Standardkonfiguration (`public/_headers`) setzt die App `connect-src 'none'`. Es finden keine ausgehenden Laufzeitverbindungen aus dem Anwendungscode statt.
- Alle Schriften nutzen den lokalen System-Font-Stack.
- Externe Links (Atlassian-Feedbackformulare, Buy Me a Coffee, Social-Media-Profile, `haak3.de`) sind reine HTML-Links mit `target="_blank"` und `rel="noopener noreferrer"` ohne eingebettete Drittanbieter-Skripte oder Widgets.

## Deployment und Caching

- **Cloudflare Assets (`wrangler.jsonc`):** Ausgabeverzeichnis `./dist`, `not_found_handling: "single-page-application"` für direkte Aufrufe aller internen Routen (`/hilfe`, `/kontakt`, `/unterstuetzung`, `/agb`, `/datenschutz`, `/impressum`, `/ueber`).
- **Security Headers (`public/_headers`):** Restriktive CSP, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`.
- **Cache-Policy:** HTML-Routen revalidieren (`max-age=0, must-revalidate, no-transform`), gebündelte Dateien unter `/assets/*` nutzen `max-age=31536000, immutable`.

## Entscheidungen und Ausnahmen

Abweichungen und Konformitätsstatus sind in [docs/standard-conformance.md](standard-conformance.md) dokumentiert.
