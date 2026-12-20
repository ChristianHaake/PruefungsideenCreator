# Projektauftrag: PruefungsideenCreator

## Zweck und Zielgruppe

`PruefungsideenCreator` ist eine browserbasierte Creator-Webapp der `haak3`-Familie für den Bildungsbereich. Lehrkräfte, Fachgruppen, Ausbildende und Lernende entwickeln, strukturieren und dokumentieren damit Prüfungsideen und Prüfungsformate ohne Benutzerkonto.

## Umfang

### Vollständig umgesetzter Funktionsumfang

1. Vollständige Creator-App-Shell (`CreatorShell`, `CreatorHeader`, `CreatorInfoMenu`, `CreatorActionBar`, `CreatorActionMenu`, `CreatorDialog`, `CreatorStatus`, `CreatorFooter`) aus der synchronisierten Referenz.
2. Semantisches `haak3`-Design-Token-System (`1.2.0-draft`, orange Aktions- und Markenrollen mit geprüftem Kontrast).
3. Direkt aufrufbare Informations- und Rechtsseiten (`/hilfe`, `/ueber`, `/kontakt`, `/unterstuetzung`, `/agb`, `/datenschutz`, `/impressum`) ohne Verlust des aktuellen Arbeitsstands.
4. Versioniertes lokales Projektmodell (`schemaVersion: 2` für `filters`, `remix`, `bookmarks`), validierter Datei-Import (`.pruefungsideen` / `.json`), Datei-Export, Druckansicht, Undo/Redo-Verlauf und geschütztes Zurücksetzen.
5. Fachmodell für Niedersachsen: 9 allgemeinbildende Schulformen (`GS`, `HS`, `RS`, `OBS`, `GYM`, `IGS`, `KGS`, `GO`, `FL`), 25 Fächer mit Kerncurriculum-Kompetenzchips und VORIS-geprüften Erlasshinweisen.
6. Katalog mit **33 Prüfungsformaten**, Kopplungs-Check (`Eigenleistung` × `KI-Rolle`), `du`/`Sie`-Aufgabenimpulsen, Bewertungsbaukasten und direktem **Feedbackbogen-Generator Config v5 Export (`.json`)**.
7. Lokaler **Aufgaben-Remix 5×4** mit Stresstest, herstellerneutrale **Prompts für Schul-KI** (telli, Fobizz, ChatGPT, Claude) und Repository-Skill (`skill/pruefungsideen-config/SKILL.md`).
8. Automatisierte Unit-/Komponententests (Vitest) und Browser-Vertragstests (Playwright).

### Ausgeschlossen

- Benutzerkonten, Logins oder serverseitige Projektspeicherung.
- Verhaltens-Tracking, Drittanbieter-Werbung oder Social-Media-Embeds.
- Automatisierte Bewertung realer Schülerleistungen oder Verarbeitung personenbezogener Prüfungsdaten auf Servern.

## Akzeptanzkriterien für das Basisgerüst

1. Alle Informations- und Rechtsrouten sind per Menü und per Direktaufruf erreichbar und führen verlustfrei zurück in den Arbeitsbereich.
2. Ungültige oder zu große Importdateien (> 2 MB) werden mit verständlicher Fehlermeldung abgewiesen und verändern den bestehenden Arbeitsstand nicht.
3. Destruktive Aktionen (`Zurücksetzen`, Überschreiben vorhandener Eingaben beim Laden) öffnen `CreatorDialog` mit sicherem Abbruch per `Escape` und korrekter Fokusrückgabe.
4. Footer, Informationsmenü und Aktionsleiste bleiben von `320` CSS-Pixeln bis Desktop ohne horizontalen Seitenüberlauf bedienbar; zentrale Bedienelemente messen mindestens `44 × 44` CSS-Pixel.
5. `npm run lint`, `npm run typecheck`, `npm run test` und `npm run build` laufen fehlerfrei durch.

## Kritische Anforderungen

- Synchronisierte Referenzdateien aus `creator-source.lock.json` bleiben lokal unverändert.
- Unlesbare `localStorage`-Einträge werden vor dem Zurücksetzen unter `pic.project.corrupt-backup.v1` gesichert, statt stillschweigend überschrieben zu werden.
- Rechtstexte (`AGB`, `Datenschutz`, `Impressum`) sind als Entwürfe gekennzeichnet und erfordern vor Produktionsfreigabe die Prüfung und Freigabe durch den Betreiber.
