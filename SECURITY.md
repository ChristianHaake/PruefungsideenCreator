# Sicherheitsrichtlinie

## Meldeweg

Melde ein Sicherheitsproblem per E-Mail an [apps@haak3.de](mailto:apps@haak3.de). Verzichte auf ein öffentliches Issue, bis das Problem behoben ist.

Sende keine personenbezogenen Daten von Lernenden und keine vertraulichen Prüfungsunterlagen mit. Beschreibe den Fehler, den betroffenen Pfad und die Schritte zur Reproduktion.

## Unterstützte Versionen

| Version | Status |
| --- | --- |
| `1.0.0` | Unterstützt |
| ältere Versionen | Nicht unterstützt |

## Einordnung der App

- Die App hat keine Benutzerkonten, keine Serverdatenbank und keine serverseitige Projektspeicherung.
- Projektinhalte bleiben im Browser (`localStorage`) und in lokal heruntergeladenen `.pruefungsideen`-Dateien.
- Die Content Security Policy in `public/_headers` setzt `connect-src 'none'` und unterbindet ausgehende Laufzeitverbindungen aus der App.
- Der Hosting-Anbieter (Cloudflare) verarbeitet beim Abruf technisch erforderliche Verbindungsdaten.

## Verwandte Dokumente

- Datenschutzhinweise der App: [`content/datenschutz.md`](content/datenschutz.md)
- Architektur und Sicherheit: [`docs/architecture.md`](docs/architecture.md)