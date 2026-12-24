# PruefungsideenCreator

Lokale browserbasierte Creator-Webapp für Lehrkräfte sowie Schülerinnen und Schüler zum Entwickeln, Strukturieren und Exportieren zeitgemäßer Prüfungsideen und Prüfungsformate.

Geplante Live-Anwendung: `https://pic.haak3.de`

## Zweck

`PruefungsideenCreator` unterstützt die Konzeption kompetenzorientierter Prüfungsformate und Prüfungsideen direkt im Browser:

- **Zielgruppe:** Lehrkräfte, Studienseminare und Fachgruppen an allgemeinbildenden Schulen (Fokus Niedersachsen).
- **Ablauf:**
  1. Schulform (9 allgemeinbildende Schulformen), Fach (25 Fächer), Jahrgang, Kerncurriculum-Kompetenzen, 4K, Zeit, Sozialform, Technik, KI-Rolle (`K01`–`K04`) und 10 Schieberegler wählen.
  2. Aus **37 kuratierten Prüfungsformaten** auswählen – inklusive VORIS-Erlasshinweis, Kopplungs-Check (`Eigenleistung` × `KI-Rolle`), `du`/`Sie`-Aufgabenimpuls für Lernende, Bewertungsbaukasten und direktem **Feedbackbogen-Generator Config v5 Export (`.json`)**. Die Karte zeigt den Aufgabenimpuls offen, „Merken“, „Details“ und ein kompaktes Aktionsmenü („Prompt für KI“, „Bewertungsbogen (.json) für fbg.haak3.de“, `fbg.haak3.de`).
  3. Bestehende Aufgaben im **Aufgaben-Remix 5×4** lokal testen und umbauen sowie herstellerneutrale **Prompts für Schul-KI** (z. B. telli, Fobizz, ChatGPT, Claude) kopieren – oder den mitgelieferten KI-Skill (`skill/pruefungsideen-config/SKILL.md`) nutzen.
- **Abgrenzung:** Keine direkte KI-API-Anbindung, keine Benutzerkonten, keine Serverdatenbank und keine automatisierte Benotung.
- **Beispielprojekte:** Fünf kuratierte Startbeispiele (von der Grundschule bis zur Oberstufe) lassen sich über `Projekt` → `Beispiel laden …` laden. Bestehende Eingaben werden vor dem Ersetzen geschützt.

## Lizenzmodell (Dual Licensing)

- **Quellcode der Webapp:** `GPL-3.0-only`
- **Fachliche OER-Inhalte und Modelladaptionen:** `CC BY-SA 4.0` (u. a. Haake & Hegermann 2025, Hauke Pölert *Aufgaben-Remix 5×4* v2.2 nach Manuel Flick 3×3; Details siehe `/ueber`).

## Datenschutz und lokale Speicherung

Der gesamte Kernablauf läuft ohne Anmeldung lokal im Browser:

- **Lokale Speicherung (`localStorage`):**
  - `pic.project.v1`: automatische lokale Arbeitskopie des aktuellen Projekts (`filters`, `remix`, `bookmarks`).
  - `pic.project.corrupt-backup.v1`: Sicherung eines nicht lesbaren lokalen Speicherstands vor einer Neuinitialisierung.
  - `pic.intro-seen.v1`: merkt sich, ob das Einführungsbanner bereits geschlossen wurde.
  - `pic.locale.v1`: manuell gewählte Oberflächensprache (sofern mehrere Sprachen freigeschaltet sind).
- **Dateien und Inhalte:** Eingegebene Texte und geöffnete Projektdateien verbleiben auf dem Endgerät und werden durch die App an keinen Anwendungsserver übertragen.
- **Netzwerkverhalten:** Beim Abruf der Webapp verarbeitet der Hosting-Anbieter (Cloudflare) technisch erforderliche Verbindungsdaten (z. B. IP-Adresse, Zeitpunkt, angeforderte Ressource). Die restriktive Standard-CSP (`connect-src 'none'` in `public/_headers`) unterbindet ausgehende Laufzeitverbindungen aus der App.
- **Dauerhafte Sicherung:** Über `Projekt` → `Speichern` wird eine versionierte `.pruefungsideen`-Datei lokal heruntergeladen.
- **Daten löschen:** Über `Projekt` → `Zurücksetzen` (mit Sicherheitsabfrage) werden Projektdaten im Browser zurückgesetzt.

## App-Shell, Kontakt und Unterstützung

Die Anwendung nutzt die gemeinsame Creator-Oberfläche aus dem `haak3 Web App Standard` (`1.2.0-draft`, verwaltet über `creator-source.lock.json`):

- App-eigene Identität im Header mit sicherem Rückweg in den Arbeitsbereich,
- Header-Informationsmenü (`44×44` px, `Escape`-Fokusrückgabe) für `Hilfe`, `Über die App`, `Kontakt`, `Unterstützen`, `AGB`, `Datenschutz` und `Impressum`, dazu der Glossar-Eintrag und der Darstellungsumschalter,
- Projekt-Aktionsleiste (`Projekt`-Menü mit `Laden`, `Speichern`, getrenntem `Zurücksetzen`, Icon-only `Rückgängig`/`Wiederholen` sowie primärem `Exportieren`-Menü),
- kompakter Footer mit `haak3`-Hinweis, lokaler Verarbeitungsnotiz, aktiv-orangem internem `Unterstützen`-Link, lokalisiertem Link `Weitere Apps` und Link zum öffentlichen Quellcode-Repository,
- Dark Mode nach der Systemvorgabe des Browsers (`prefers-color-scheme`); im Burgermenü lässt sich `Hell` oder `Dunkel` manuell wählen (lokal gespeichert unter `pic.theme.v1`).
- Die Arbeitsfläche führt mit einer sichtbaren Weiter-Schaltfläche durch die Schritte.
- Die kompakte Kontextleiste zeigt Kontext, Trefferzahl sowie Projekt- und Exportaktionen und blendet sich beim Runterscrollen dezent aus. Auf dem Telefon steht sie zweizeilig (Kontext und Trefferzahl oben, Aktionen darunter) und misst rund 82 px.

Die Rechtstexte in `content/agb.md`, `content/datenschutz.md` und `content/impressum.md` sind Entwürfe und müssen vor einer öffentlichen Freigabe durch den Betreiber geprüft werden.

## Entwicklung

Voraussetzungen:

- Node.js 24 LTS (`>=24.11.0 <25`). Die Datei `.node-version` legt `24.24.0` für CI und Cloudflare Builds fest.
- npm `>=10`

```bash
npm ci
npm run dev
```

## Verifikation

```bash
npm run test
npm run lint
npm run typecheck
npm run build
```

Vollständiges Gate inklusive Playwright-Browserprüfung (erfordert installierte Playwright-Browser, z. B. `npx playwright install chromium`):

```bash
npm run verify
```

Creator-Referenzdateien aus `Agent-Memory` aktualisieren:

```bash
node scripts/sync-creator.mjs /Users/christianhaake/Gitea/Agent-Memory <VOLLSTAENDIGER_COMMIT>
```

## Dokumentation

- [Projektauftrag](docs/project.md)
- [Arbeits- und Nachweisregeln](docs/rules.md)
- [Interne technische Sprache (ASD-STE100)](docs/language.md)
- [Architektur](docs/architecture.md)
- [Entwicklung und Prüfstatus](docs/development.md)
- [haak3 Standard-Konformität](docs/standard-conformance.md)
- [Release-Checkliste](docs/review-checklist.md)
- [Creator-Oberflächenabnahme](docs/creator/abnahme.md)

## haak3 Standard

Diese Anwendung folgt dem [haak3 Web App Standard](https://git.2p4.org/Christian/Agent-Memory/src/branch/main/25_Development/standards/haak3-webapps) (privates Repository; Zugriff über autorisierten `Agent-Memory`-Checkout). Konformitätsstand und Ausnahmen stehen in [docs/standard-conformance.md](docs/standard-conformance.md).

## Lizenz

GNU General Public License v3.0 only (`GPL-3.0-only`). Siehe [LICENSE](LICENSE).
