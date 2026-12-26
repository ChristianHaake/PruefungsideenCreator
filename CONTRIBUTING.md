# Mitwirken

Danke für dein Interesse an `PruefungsideenCreator`. Dieses Dokument beschreibt den Weg von der Meldung bis zum Pull Request.

## Fehler melden und Funktionen vorschlagen

- Nutze die Issue-Vorlagen in [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE/).
- Sende keine personenbezogenen Daten von Lernenden und keine vertraulichen Prüfungsunterlagen mit.
- Die App bietet dieselben Wege auf der Seite `/kontakt` an.

## Entwicklungsumgebung

Voraussetzungen:

- Node.js 24 LTS (`>=24.11.0 <25`)
- npm `>=10`

```bash
npm ci
npm run dev
```

Installiere für Browserprüfungen einmalig die Playwright-Browser:

```bash
npx playwright install chromium
```

## Prüf-Gate

Führe vor jedem Pull Request das vollständige Gate aus:

```bash
npm run verify
```

`npm run verify` führt `lint`, `check:creator-lock`, `typecheck`, `test`, `build`, `test:contrast` und `test:e2e` aus. Melde im Pull Request nur Prüfungen, die du tatsächlich ausgeführt hast. Nenne Befehl, Umgebung und Exit-Code.

## Commit-Konvention

Nutze Conventional Commits mit imperativem Header von höchstens 50 Zeichen:

```text
<typ>(<scope>): <prägnante Beschreibung im Imperativ>
```

Erlaubte Typen: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`.

## Pull Requests

1. Arbeite auf einem Zweig und öffne einen Pull Request gegen `main`.
2. Fülle die Vorlage in [`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md) aus.
3. Warte auf das Ergebnis der CI. Die CI führt `npm run verify` aus.
4. Ein Push auf `main` löst automatisch den Produktions-Deploy aus. Merges brauchen die Freigabe des Betreibers.

## Verbindliche Regeln

- Ändere keine Datei in `src/creator/`, `tests/creator/` oder `docs/creator/abnahme.md`. Diese Dateien verwaltet `creator-source.lock.json`.
- Baue keine direkte KI-API-Anbindung ein. Behalte `connect-src 'none'` in `public/_headers` bei.
- Wahre das Dual-Licensing: `GPL-3.0-only` für Quellcode, `CC BY-SA 4.0` für adaptierte OER-Inhalte.
- Halte für Dokumentation, Issues, Pull Requests und Commits die Regeln aus [docs/language.md](docs/language.md) ein.
- Schreibe keine Zugangsdaten, Tokens oder `.env`-Werte in Quellcode, Dokumentation oder Testprotokolle.
- Dokumentiere begründete Abweichungen vom Standard in [docs/standard-conformance.md](docs/standard-conformance.md).

## Lizenz

Beiträge stehen unter der Lizenz des jeweiligen Pfads: `GPL-3.0-only` für Quellcode und `CC BY-SA 4.0` für adaptierte OER-Inhalte. Siehe [LICENSE](LICENSE).