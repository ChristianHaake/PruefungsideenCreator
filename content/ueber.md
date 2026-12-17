# Über PruefungsideenCreator

## Zweck

`PruefungsideenCreator` ist ein freies Bildungswerkzeug aus der `haak3`-Webapp-Familie. Die Anwendung hilft Lehrkräften, Studienseminaren und Fachgruppen überregional und schulformübergreifend dabei, alternative Prüfungsformate didaktisch, rechtlich und bewertungsseitig fundiert zu planen (mit den niedersächsischen Erlassen als konkreter Referenz).

## Funktionsweise und Datenschutz

- **Ohne Anmeldung:** Alle Kernfunktionen stehen direkt im Browser ohne Benutzerkonto zur Verfügung.
- **Lokale Verarbeitung:** Deine Entwürfe werden lokal im Browser bearbeitet und zwischengespeichert. Es gibt keine serverseitige Projektdatenbank und keine direkte KI-API-Anbindung.
- **Offenes Projektformat, Dokumentexporte & FBG-Export:** Projekte lassen sich jederzeit als versionierte `.pruefungsideen`-Datei sowie als Markdown (`.md`), Druck-PDF, Word (`.docx`) oder LibreOffice (`.odt`) sichern; pro Prüfungsformat steht zusätzlich ein fertiger **Feedbackbogen-Generator-Export (Config v5 `.json`)** für [fbg.haak3.de](https://fbg.haak3.de/) bereit.
- **KI-Skills im Hilfe-Bereich:** Zwei statisch gebündelte Textdateien (`skill/pruefungsideen-ausarbeitung/SKILL.md` und `skill/pruefungsideen-config/SKILL.md`) lassen sich auf `/hilfe` kopieren oder als `.md`-Datei herunterladen. Sie funktionieren anbieterneutral in jeder Schul-KI; die App ruft keine KI-Schnittstelle auf.

## Open Source und Lizenzen (Dual Licensing)

- **Quellcode der Webapp:** **GNU General Public License v3.0 only (`GPL-3.0-only`)**.
  Quellcode-Repository: `https://github.com/ChristianHaake/PruefungsideenCreator`
- **Fachliche OER-Inhalte und Modelladaptionen:** **Creative Commons Namensnennung – Weitergabe unter gleichen Bedingungen 4.0 International (`CC BY-SA 4.0`)**. Dazu gehören auch die adaptierten OER-Anteile in den KI-Skills (Aufgaben-Remix 5×4); der App-Quellcode bleibt `GPL-3.0-only`.

### Quellen & Nachweise

- **Aufgaben-Remix 5×4 (v2.2):** Adaptiert nach Hauke Pölert (*unterrichten.digital*, `CC BY-SA 4.0`), aufbauend auf Manuel Flicks 3×3-Aufgaben-Remix (`CC BY 4.0`).
- **Didaktische Grundlagen & KI-Setzungen:** Haake, Christian & Hegermann, Sarah (2025): Open-Educational-Resources-Publikationen auf Zenodo (u. a. zeitgemäße Leistungsbewertung und KI-gestützte Prüfungskultur).
- **Rechtlicher Referenzrahmen:** Überregional nutzbar; als exemplarisches Referenzbeispiel dienen die allgemeinbildenden Grundsatz- und Arbeitserlasse des Niedersächsischen Kultusministeriums (VORIS-Stand).

## Verantwortlich

Ein Projekt von Christian Haake ([haak3.de](https://haak3.de/)).

Kontakt für Fragen und Hinweise: [apps@haak3.de](mailto:apps@haak3.de).
