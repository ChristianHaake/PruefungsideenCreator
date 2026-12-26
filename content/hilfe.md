# Hilfe

## Was macht PruefungsideenCreator?

`PruefungsideenCreator` unterstützt Lehrkräfte, Fachgruppen und Lernende dabei, zeitgemäße Prüfungsideen und kompetenzorientierte Prüfungsformate strukturiert im Browser zu entwerfen, zu reflektieren und für die schulische Praxis aufzubereiten.

## Schnellstart

1. Wähle in der linken Planungsleiste **Schulform & Rahmen** (überregional oder Referenz Niedersachsen), **Fach**, **Jahrgang** und optional **Kerncurriculum-Kompetenzen**.
2. Lege **Zeitrahmen**, **Sozialform**, **Technik**, **KI-Rolle (`K01`–`K04`)**, **Ansprache für Lernende (`du` / `Sie`)** und die **Schieberegler** fest.
3. Prüfe den **Erlass-Hinweis** oben, öffne passende Karteikarten aus den **37 Prüfungsformaten** und exportiere bei Bedarf direkt eine fertige **Feedbackbogen-Generator Config v5 (`.json`)** für [fbg.haak3.de](https://fbg.haak3.de/).
4. Nutze den **Aufgaben-Remix 5×4** zum lokalen Umbau bestehender Aufgaben oder kopiere einen **Prompt für Schul-KI** (telli, Fobizz, ChatGPT, Claude – gib dabei keine personenbezogenen Schülerdaten ein!).
5. Sammle deine Auswahl in der **Merkliste**, exportiere sie über `Exportieren` (Markdown `.md`, Druck-PDF, Word `.docx`, LibreOffice `.odt`) oder sichere den gesamten Stand über `Projekt` → `Projekt speichern (.pruefungsideen)`.


## Schul-KI-Workflow

Im Abschnitt **KI-Skills für deine Schul-KI** (unterhalb dieser Seite) stehen zwei Skills zum Kopieren und Herunterladen bereit: der Ausarbeitungs-Skill für Aufgaben-Remix 5×4, Bewertungsraster und optionale `.pruefungsideen`-Entwürfe sowie der Config-Skill für gültige `.pruefungsideen`-Projektdateien.

1. Skill kopieren oder als `.md`-Datei herunterladen und in der Schul-KI laden.
2. Aufgabe mit Schulform, Fach, Jahrgang, Thema, KI-Rolle und Ansprache (`du`/`ihr` oder `Sie`) erarbeiten lassen.
3. Erzeugte `.pruefungsideen`-Datei über `Projekt` → `Projekt laden …` importieren.

Die Skills sind statische Textdateien; die App sendet keine Daten an KI-Dienste. Gib in externe KI-Tools keine personenbezogenen Schülerdaten ein.

## Projekte speichern und öffnen

- **Automatische Zwischenspeicherung:** Änderungen werden lokal im Browser (`localStorage`, Schlüssel `pic.project.v1`) gesichert, damit ein versehentliches Neuladen keine Eingaben verwirft.
- **Dauerhafte Sicherung (`Projekt` → `Speichern`):** Lädt das aktuelle Projekt als versionierte `.pruefungsideen`-Datei auf dein Gerät herunter. Nutze Projektdateien für dauerhafte Backups oder den Wechsel auf ein anderes Gerät.
- **Projekt öffnen (`Projekt` → `Laden`):** Liest eine zuvor gespeicherte `.pruefungsideen`- oder `.json`-Projektdatei ein. Die Datei wird vor dem Öffnen geprüft; ist sie beschädigt oder ungültig, bleibt deine aktuelle Arbeit unverändert erhalten. Wenn bereits Eingaben vorhanden sind, fragt die App vor dem Überschreiben nach.

## Daten löschen

Über `Projekt` → `Zurücksetzen` (mit Bestätigungsdialog) löschst du den aktuellen Entwurf sowie die lokale Zwischenspeicherung in diesem Browser. Heruntergeladene `.pruefungsideen`-Dateien auf deinem Gerät bleiben davon unberührt.

## Unterstützte Geräte und Dateien

- Aktuelle Versionen von Chromium/Chrome, Edge, Firefox und Safari (Desktop, Tablet und Smartphone ab `320` CSS-Pixeln Breite).
- Projektdateien im Format `.pruefungsideen` (JSON, Schema-Version `2`; ältere Dateien der Schema-Version `1` werden beim Öffnen automatisch migriert) bis maximal `2 MB` Dateigröße.
- Im privaten Browsermodus oder bei blockiertem Web-Storage funktioniert die Bearbeitung während der geöffneten Sitzung; sichere dein Ergebnis vor dem Schließen des Tabs über `Projekt` → `Speichern`.

## Feedback

- [Fehler melden (Atlassian-Formular)](https://haak3.atlassian.net/jira/software/form/69a50efc-0474-445e-8f01-66eb6b747cc1)
- [Funktion vorschlagen (Atlassian-Formular)](https://haak3.atlassian.net/jira/software/form/50d4fc51-bff4-4e21-b46e-8fd987b90d24)

Die Feedback-Links öffnen externe Atlassian-Formulare in einem neuen Tab. Bitte sende keine personenbezogenen Schülerdaten oder vertraulichen Projektdateien mit.

Für allgemeine Fragen und Datenschutzanfragen: [apps@haak3.de](mailto:apps@haak3.de).
