# PruefungsideenCreator

Lokale browserbasierte Creator-Webapp für Lehrkräfte, Fachgruppen und Lernende zum Entwickeln, Strukturieren und Exportieren zeitgemäßer Prüfungsideen und Prüfungsformate.

[![CI](https://github.com/ChristianHaake/PruefungsideenCreator/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/ChristianHaake/PruefungsideenCreator/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/ChristianHaake/PruefungsideenCreator)](https://github.com/ChristianHaake/PruefungsideenCreator/releases)
[![Lizenz: GPL-3.0](https://img.shields.io/badge/Lizenz-GPL--3.0-blue.svg)](LICENSE)

| Feld | Wert |
| --- | --- |
| Produktion | <https://pic.haak3.de> |
| Stage | <https://stage.pic.haak3.de> |
| Version | `1.0.0` |
| Sprachen | `de`, `en`, `fr`, `es`, `nl` |
| Lizenz | `GPL-3.0-only` (Quellcode), `CC BY-SA 4.0` (adaptierte OER-Inhalte) |

## English summary

`PruefungsideenCreator` is a local, account-free browser app for teachers, subject groups and students. It supports the design of competence-oriented exam formats, the remix of existing tasks and the export of results. All project content stays in the browser; the app sends nothing to an application server. The interface is available in German, English, French, Spanish and Dutch. The German sections below are the authoritative documentation: [Purpose](#zweck), [Privacy and storage](#datenschutz-und-lokale-speicherung), [Known limitations](#bekannte-grenzen), [Development](#entwicklung).

## Zweck

`PruefungsideenCreator` unterstützt die Konzeption kompetenzorientierter Prüfungsformate und Prüfungsideen direkt im Browser.

- **Zielgruppe:** Lehrkräfte, Studienseminare und Fachgruppen an allgemeinbildenden Schulen (Fokus Niedersachsen).
- **Ablauf in vier Schritten:**
  1. `Rahmen setzen`: Schulform (9 allgemeinbildende Schulformen), Fach (25 Fächer), Jahrgang, Kerncurriculum-Kompetenzen, 4K, Zeit, Sozialform, Technik, KI-Rolle (`K01`–`K04`) und 10 Schieberegler wählen.
  2. `Formate wählen`: Aus **37 kuratierten Prüfungsformaten** auswählen. Jede Karte zeigt den Aufgabenimpuls, „Merken“, „Details“ und ein Aktionsmenü („Prompt für KI“, „Bewertungsbogen (.json) für fbg.haak3.de“). Dazu gehören VORIS-Erlasshinweis, Kopplungs-Check (`Eigenleistung` × `KI-Rolle`), `du`/`Sie`-Aufgabenimpuls und Bewertungsbaukasten.
  3. `Merkliste anlegen`: Auswahl sammeln, prüfen und exportieren.
  4. `Aufgabe remixen`: Bestehende Aufgaben im **Aufgaben-Remix 5×4** lokal testen und umbauen. Herstellerneutrale **Prompts für Schul-KI** (z. B. telli, Fobizz, ChatGPT, Claude) lassen sich kopieren.
- **KI-Skills:** Zwei mitgelieferte Skills (`skill/pruefungsideen-config/SKILL.md`, `skill/pruefungsideen-ausarbeitung/SKILL.md`) stehen in `/hilfe` zum Kopieren und Herunterladen bereit.
- **Abgrenzung:** Keine direkte KI-API-Anbindung, keine Benutzerkonten, keine Serverdatenbank und keine automatisierte Benotung.
- **Beispielprojekte:** Fünf kuratierte Startbeispiele (von der Grundschule bis zur Oberstufe) laden über `Projekt` → `Beispiel laden …`. Bestehende Eingaben sind vor dem Ersetzen geschützt.

### Exporte

| Export | Format |
| --- | --- |
| Projektdatei | `.pruefungsideen` (JSON) |
| Feedbackbogen-Generator | `.json` (Config v5 für `https://fbg.haak3.de`) |
| Markdown | `.md` |
| Word | `.docx` |
| LibreOffice | `.odt` |
| Druck | PDF über die Druckansicht |

## Datenschutz und lokale Speicherung

Der gesamte Kernablauf läuft ohne Anmeldung lokal im Browser.

| Schlüssel | Inhalt |
| --- | --- |
| `pic.project.v1` | Automatische lokale Arbeitskopie des aktuellen Projekts (`filters`, `remix`, `bookmarks`) |
| `pic.project.corrupt-backup.v1` | Sicherung eines nicht lesbaren lokalen Speicherstands vor einer Neuinitialisierung |
| `pic.intro-seen.v1` | Merkt sich, ob das Einführungsbanner geschlossen wurde |
| `pic.locale.v1` | Manuell gewählte Oberflächensprache |
| `pic.theme.v1` | Manuell gewählte Darstellung (`Hell` oder `Dunkel`) |

- **Dateien und Inhalte:** Eingegebene Texte und geöffnete Projektdateien verbleiben auf dem Endgerät. Die App überträgt sie an keinen Anwendungsserver.
- **Netzwerkverhalten:** Beim Abruf der Webapp verarbeitet der Hosting-Anbieter (Cloudflare) technisch erforderliche Verbindungsdaten (z. B. IP-Adresse, Zeitpunkt, angeforderte Ressource). Die restriktive Standard-CSP (`connect-src 'none'` in `public/_headers`) unterbindet ausgehende Laufzeitverbindungen aus der App.
- **Dauerhafte Sicherung:** `Projekt` → `Speichern` lädt eine versionierte `.pruefungsideen`-Datei lokal herunter.
- **Daten löschen:** `Projekt` → `Zurücksetzen` (mit Sicherheitsabfrage) setzt die Projektdaten im Browser zurück.

## Projektdateien

- **Format:** `.pruefungsideen` (JSON, `format: "haak3.pruefungsideen"`, `schemaVersion: 2`).
- **Migration:** Dateien der Schema-Version `1` bleiben lesbar und werden beim Öffnen migriert.
- **Grenzen:** Der Import prüft jede Datei und weist Dateien über `2 MB` ab. Ein ungültiger Import verändert den aktuellen Arbeitsstand nicht.

## App-Shell, Kontakt und Unterstützung

Die Anwendung nutzt die gemeinsame Creator-Oberfläche aus dem `haak3 Web App Standard` (`1.2.0-draft`, verwaltet über `creator-source.lock.json`).

- App-eigene Identität im Header mit sicherem Rückweg in den Arbeitsbereich.
- Header-Informationsmenü (`44×44` px, `Escape`-Fokusrückgabe) für `Hilfe`, `Über die App`, `Kontakt`, `Unterstützen`, `AGB`, `Datenschutz` und `Impressum`, dazu Glossar-Eintrag und Darstellungsumschalter.
- Projekt-Aktionsleiste (`Projekt`-Menü mit `Laden`, `Speichern`, getrenntem `Zurücksetzen`, Icon-only `Rückgängig`/`Wiederherstellen` sowie primärem `Exportieren`-Menü).
- Kompakter Footer mit `haak3`-Hinweis, lokaler Verarbeitungsnotiz, aktiv-orangem internem `Unterstützen`-Link, lokalisiertem Link `Weitere Apps` und Link zum öffentlichen Quellcode-Repository.
- Dark Mode nach der Systemvorgabe des Browsers (`prefers-color-scheme`). Im Burgermenü lässt sich `Hell` oder `Dunkel` manuell wählen.
- Die Arbeitsfläche führt mit einer sichtbaren Weiter-Schaltfläche durch die Schritte.
- Die kompakte Kontextleiste zeigt Kontext, Trefferzahl sowie Projekt- und Exportaktionen. Sie blendet sich beim Runterscrollen aus. Auf dem Telefon steht sie zweizeilig und misst rund 82 px.

Die Rechtstexte in `content/agb.md`, `content/datenschutz.md` und `content/impressum.md` sind freigegeben. Die nicht deutschen Fassungen tragen einen Verbindlichkeitshinweis mit Direktlink auf die deutsche Fassung.

## Bekannte Grenzen

Die folgenden Punkte sind automatisiert geprüft, aber nicht auf echter Hardware abgenommen.

- **Geräte:** Die Prüfung auf echten Smartphones steht aus.
- **Screenreader:** NVDA, VoiceOver auf iOS und Edge sind nicht durchlaufen.
- **Druck:** Die native Druckausgabe ist nicht geprüft.
- **Office:** DOCX- und ODT-Dateien sind nicht in Word oder LibreOffice geöffnet worden.
- **Dark Mode:** Der OLED-Kontrast ist am echten Gerät nicht abgenommen.

Protokolle stehen in [docs/accessibility-pruefung.md](docs/accessibility-pruefung.md) und [docs/contrast-dark-mode.md](docs/contrast-dark-mode.md).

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

`npm run verify` führt `lint`, `check:creator-lock`, `typecheck`, `test`, `build`, `test:contrast` und `test:e2e` aus.

Geprüfte Live-Instanz prüfen:

```bash
npm run smoke:production -- https://pic.haak3.de "$(git rev-parse origin/main)"
```

Creator-Referenzdateien aus `Agent-Memory` aktualisieren:

```bash
node scripts/sync-creator.mjs /Users/christianhaake/Gitea/Agent-Memory <VOLLSTAENDIGER_COMMIT>
```

## Deployment

| Feld | Wert |
| --- | --- |
| Ziel | Cloudflare Workers (Worker `pruefungsideencreator`) |
| Auslöser | Push auf `main` startet den Build über die Cloudflare-Workers-Builds-Integration |
| Stage | Push auf `stage` oder `npx wrangler deploy --env stage --domains stage.pic.haak3.de` |
| Konfiguration | `wrangler.jsonc` |
| Build-Stempel | `meta name="build-commit"` im Live-HTML |

Ein Push auf `main` deployt in die Produktion. Prüfe den Live-Stand nach jedem Push mit `npm run smoke:production`.

## Repository-Struktur

| Pfad | Inhalt |
| --- | --- |
| `src/` | Anwendung (React, TypeScript), Katalogdaten, Domänenlogik, Tests |
| `content/` | Inhalts- und Rechtsseiten in `de`, `en`, `fr`, `es`, `nl` |
| `skill/` | Zwei KI-Skills mit Sprachfassungen |
| `tests/` | Playwright-E2E- und Vertragstests |
| `scripts/` | Prüf- und Synchronisationsskripte |
| `docs/` | Projektdokumentation, Prüfprotokolle, Quellen und Prototyp |
| `public/` | Statische Assets und `_headers` |
| `variants/` | Inaktive Header-Variante für Cloudflare Web Analytics |
| `.github/` | CI-Workflow, Issue- und Pull-Request-Vorlagen |

## Dokumentation

- [Projektauftrag](docs/project.md)
- [Arbeits- und Nachweisregeln](docs/rules.md)
- [Interne technische Sprache (ASD-STE100)](docs/language.md)
- [Architektur](docs/architecture.md)
- [Entwicklung und Prüfstatus](docs/development.md)
- [haak3 Standard-Konformität](docs/standard-conformance.md)
- [Release-Checkliste](docs/review-checklist.md)
- [Creator-Oberflächenabnahme](docs/creator/abnahme.md)
- [Agent-Handoff](docs/handoff.md)
- [Quellen](docs/quellen) und [Prototyp der Arbeitsfläche](docs/prototyp/arbeitsflaeche.html)

## Mitwirken und Sicherheit

- [CONTRIBUTING.md](CONTRIBUTING.md) beschreibt Setup, Prüf-Gate, Commit-Konvention und Pull Requests.
- [SECURITY.md](SECURITY.md) beschreibt den Meldeweg für Sicherheitsprobleme.

## haak3 Standard

Diese Anwendung folgt dem [haak3 Web App Standard](https://git.2p4.org/Christian/Agent-Memory/src/branch/main/25_Development/standards/haak3-webapps) (`1.2.0-draft`). Der Standard liegt in einem privaten Repository und erfordert Zugriff über einen autorisierten `Agent-Memory`-Checkout. Konformitätsstand und Ausnahmen stehen in [docs/standard-conformance.md](docs/standard-conformance.md).

## Lizenz

- **Quellcode der Webapp:** GNU General Public License v3.0 only (`GPL-3.0-only`). Siehe [LICENSE](LICENSE).
- **Fachliche OER-Inhalte und Modelladaptionen:** `CC BY-SA 4.0` (u. a. Haake & Hegermann 2025, Hauke Pölert *Aufgaben-Remix 5×4* v2.2 nach Manuel Flick 3×3; Details siehe `/ueber`).