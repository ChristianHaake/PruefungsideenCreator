# Agent Handoff: `PruefungsideenCreator`

Stand: `2026-12-16`

## 1. Projektkontext und Arbeitsbereich

| Feld | Wert |
| --- | --- |
| Arbeitsverzeichnis | `/Users/christianhaake/Git-Repos/PruefungsideenCreator` |
| GitHub-Repository | `https://github.com/ChristianHaake/PruefungsideenCreator` (`PUBLIC`) |
| Geplante Live-URL | `https://pic.haak3.de` |
| Geplante Stage-URL | `https://stage.pic.haak3.de` |
| Standard-Referenz | `/Users/christianhaake/Gitea/Agent-Memory/25_Development/standards/haak3-webapps` (`1.2.0-draft`) |
| Creator-Lock-Commit | `599dc4d59dfb52785d986decc53235a838a15af5` (`creator-source.lock.json`) |
| Git-Arbeitszustand | Uncommitted Working Tree (kein `git commit` oder `git push` ohne ausdrückliche Freigabe ausführen) |

## 2. Verbindliche Leitplanken

1. Lies vor Codeänderungen `AGENTS.md`, `README.md`, `docs/project.md`, `docs/rules.md`, `docs/architecture.md` und `docs/language.md`.
2. Ändere keine Dateien in `src/creator/`, `tests/creator/` oder `docs/creator/abnahme.md`.
3. Baue keine direkte KI-API-Anbindung ein; behalte `connect-src 'none'` in `public/_headers` bei.
4. Verweise nicht auf unveröffentlichte interne NLQ-Entwürfe; zitiere ausschließlich veröffentlichte OER-Quellen (Haake & Hegermann 2025, Hauke Pölert 5×4 v2.2, Manuel Flick 3×3).
5. Wahre das Dual-Licensing-Modell: `GPL-3.0-only` für Quellcode und `CC BY-SA 4.0` für adaptierte OER-Inhalte.
6. Nutze in der App-Oberfläche `du`; biete für erzeugte Schüleraufgaben eine Umschaltung zwischen `du / ihr` und `Sie`.
7. Halte für Doku, Issues, PRs, Commits und Handoffs die Regeln aus `docs/language.md` ein.
8. Melde ausschließlich tatsächlich ausgeführte Prüfungen mit Befehl, Umgebung, Exit-Code und Prüfgrenzen.

## 3. Verifizierter Ist-Stand

Das MVP der Anwendung läuft vollständig lokal im Browser und umfasst folgende Module:

| Pfad | Inhalt |
| --- | --- |
| `src/data/curriculaNds.ts` | 9 allgemeinbildende Schulformen Niedersachsen, 25 Fächer, getaggte KC-Kompetenzen, VORIS-Erlasshinweise |
| `src/data/formatsCatalog.ts` | 33 Prüfungsformate mit `taskDu`, `taskSie`, 5 Schritten, Beispiel, Fachhinweisen, FBG-Kriterien |
| `src/data/exampleProjects.ts` | 5 kuratierte Beispielprojekte (OBS, GS, Gym, IGS, Oberstufe) mit Überschreibschutz über `Projekt` → `Beispiel laden …` |
| `src/data/remixAndGlossary.ts` | 4K, 6 Kategorien, 5×4-Dimensionen, 3 Konstanten, 10 Schieberegler, PDCA, 31 Glossarbegriffe |
| `src/domain/plannerEngine.ts` | Scoring (`fitPercent`), Kopplungs-Check (`Eigenleistung` × `KI-Rolle`), lokaler 5×4-Remix |
| `src/domain/fbgExport.ts` | Schema-v5-konformer JSON-Export für `https://fbg.haak3.de/` (`schemaVersion: 5`) |
| `src/domain/promptGenerator.ts` | Herstellerneutrale Prompts für Schul-KI (telli, Fobizz, ChatGPT, Claude) |
| `src/domain/projectCodec.ts` | Versioniertes `.pruefungsideen`-Format (`schemaVersion: 1`), Laufzeitvalidierung, 2-MB-Limit |
| `src/state/useProjectState.ts` | `localStorage` (`pic.project.v1`, `pic.project.corrupt-backup.v1`), Undo/Redo |
| `src/components/` | `PlannerSidebar`, `LegalBanner`, `RemixWorkshop`, `FormatDeck`, `BookmarkSection`, `GlossaryText`, `SkillLibrary`, `ContentPageView` |
| `src/styles/tokens.css` | Semantische Tokens für Light und Dark Mode (`prefers-color-scheme`), Kontrastprotokoll in `docs/contrast-dark-mode.md` |
| `skill/pruefungsideen-config/SKILL.md` | KI-Skill zum Erzeugen und Prüfen gültiger `.pruefungsideen`-Dateien |
| `skill/pruefungsideen-ausarbeitung/SKILL.md` | Zweiter KI-Skill für Aufgaben-Remix 5×4, neue Aufgaben, Bewertungsraster und optionalen `.pruefungsideen`-Entwurf |
| `src/content/skills.ts` | Statische Bündelung beider Skill-Dateien über Vite-`?raw`-Importe |
| `src/components/SkillLibrary.tsx` | Skill-Bibliothek in `/hilfe` mit Kopieren, Download (`.md`), 3-Schritte-Anleitung und Aufklappvorschau |

### Zuletzt ausgeführte Prüfungen (`2026-12-16`)

Lokale Umgebung: Node `v26.8.1`, npm `11.19.0` (CI-Ziel in `.node-version`: Node `22.13.0`).

| Befehl | Umgebung | Ergebnis |
| --- | --- | --- |
| `npm run typecheck` | Lokale Sitzung | Exit `0` |
| `npm run lint` | Lokale Sitzung | Exit `0`, `0` Warnungen |
| `npm run build` | Lokale Sitzung | Exit `0` (`dist/assets/index-*.js` ist `666.73 kB`, Chunk-Warnung > `500 kB`) |
| `npm run test` | Lokale Sitzung | Exit `0`, `6` Testdateien, `40/40` Tests bestanden |
| `npm run test:contrast` | Sandbox | Exit `0`, `44` Prüfungen, `0` Abweichungen |
| `node scripts/sync-creator.mjs /Users/christianhaake/Gitea/Agent-Memory 599dc4d59dfb52785d986decc53235a838a15af5` | Außerhalb Sandbox | Exit `0`, `Changed files including ledger: 0` |
| `npm run test:e2e:chromium` | Lokale Sitzung, Chromium lokal installiert | Exit `0`, `18` Tests bestanden (u. a. Skill-Bibliothek in `/hilfe`: Kopieren, Download, Vorschau, `320 px` ohne Ueberlauf) |
| `npm run smoke:production` | Nicht ausgeführt | Stage und Produktion noch nicht veröffentlicht |

## 4. Bestätigte Produktentscheidungen

1. **KI-Skills (`#7`, `#8`):** Erstelle einen zweiten Skill (Fachkonferenz-Ausarbeitung / Aufgaben-Remix) und stelle beide Skills zuerst im `/hilfe`-Bereich zum Kopieren und Herunterladen bereit.
2. **Startreihenfolge:** Beginne direkt mit den App-Features; führe die fachliche Überarbeitung der 33 Formate parallel in `#16` fort.
3. **Export-Suite (`#10`–`#12`):** Implementiere lokale Exporte für Markdown (`.md`), PDF (Drucklayout), DOCX (`.docx`), ODT (`.odt`) und Projektdatei (`.pruefungsideen`) zusätzlich zum FBG-v5-Export.
4. **Merklisten-Aktualisierung (`#13`):** Zeige bei geändertem Kontext einen Hinweis samt Aktualisieren-Button und speichere den aktualisierten Stand (Text, Kontext, Zeitstempel) auch in der `.pruefungsideen`-Projektdatei.
5. **5×4-Matrix (`#15`):** Setze eine erste visuelle Iteration um; prüfe danach gemeinsam mit dem Nutzer die Weiterentwicklung.
6. **Mehrsprachigkeit & Überregionalität (`#18`–`#20`):** Öffne die App für Lehrkräfte außerhalb Niedersachsens (NDS-Erlass als Referenz) und setze alle 5 `haak3`-Zielsprachen (`de`, `en`, `fr`, `es`, `nl`) um.

## 5. GitHub-Projektplanung (`#1` bis `#24`)

Alle Epics, User Stories, Labels und Milestones liegen in `ChristianHaake/PruefungsideenCreator`:

| Milestone | Epic | User Stories |
| --- | --- | --- |
| `M1: Design-Audit, Mobile-UX & KI-Skills` | `#1` Design-Audit, Darstellung & Mobile-UX | `#2` Dark Mode, `#3` Mobile-Filter-Drawer, `#4` Beispielbibliothek, `#5` GitHub-Footer-Icon & `<search>`-Fix |
| `M1: Design-Audit, Mobile-UX & KI-Skills` | `#6` KI-Skills & Schul-KI-Workflow im Hilfe-Bereich | `#7` Zweiter KI-Skill, `#8` KI-Skills in `/hilfe` |
| `M2: Export-Suite (MD/PDF/DOCX/ODT) & 5×4-Remix` | `#9` Export-Suite & Merklisten-Aktualisierung | `#10` Markdown, `#11` DOCX/ODT, `#12` PDF-Druckmodus, `#13` Merklisten-Aktualisierung inkl. `.pruefungsideen` |
| `M2: Export-Suite (MD/PDF/DOCX/ODT) & 5×4-Remix` | `#14` Aufgaben-Remix 5×4 & 33 Formate | `#15` Visuelle 5×4-Matrix (Iteration 1), `#16` Fachliche Durchsicht der 33 Formate |
| `M3: Mehrsprachigkeit (5 Sprachen) & Überregionalität` | `#17` Mehrsprachigkeit & Überregionalität | `#18` Überregionale Rahmenoption, `#19` i18n (`de/en/fr/es/nl`), `#20` Lokalisierte Inhalts-/Rechtsseiten |
| `M4: QA, Performance, Rechtliches & Release 1.0.0` | `#21` Performance, E2E-QA & Release 1.0.0 | `#22` Code-Splitting (`< 500 kB`), `#23` Playwright-E2E & WCAG, `#24` Rechtstexte, Stage & Live-Smoke |

## 6. Empfohlener Start für den übernehmenden Agenten

Epic `#1` ist umgesetzt: `#5`, `#2`, `#3` und `#4` sind implementiert und geprüft. Der Stand ist über Pull Request `#25` in `main` gemergt (Merge-Commit `5a9e842`). Der CI-Lauf auf `main` ist erfolgreich.

Epic `#6` ist im Working Tree umgesetzt: `#7` (zweiter KI-Skill `pruefungsideen-ausarbeitung`) und `#8` (Skill-Bibliothek in `/hilfe`) sind implementiert und geprüft, aber nicht committet. Commit, Push, Pull Request, Merge und Deploy benötigen eine ausdrückliche Freigabe.

1. Prüfe den offenen Git-Stand mit `git status` und gib Epic `#6` nach Freigabe frei (Commit, Push, PR).
2. Setze danach die M1-Themen fort oder beginne mit M2 (`#9`–`#16`), sofern der Nutzer dies freigibt.
3. Führe nach jeder Änderung `npm run typecheck`, `npm run lint`, `npm run test`, `npm run build`, `npm run test:contrast` und `npm run test:e2e:chromium` aus.
4. Dark Mode folgt bewusst nur der Systemvorgabe. Ein manueller Umschalter mit `localStorage`-Persistenz ist für M3 (`#19`/`#20`) vorgesehen.
5. Wenn der Nutzer die 33 Formate kommentiert, arbeite die Korrekturen in `src/data/formatsCatalog.ts` (`#16`) ein.
6. Aktualisiere `docs/development.md` nach jeder abgeschlossenen Meilenstein-Prüfung.

## 7. Offene Punkte nach Epic #1 und #6

- Screenreader und 200-%-Zoom sind automatisiert geprüft. Das Protokoll liegt in `docs/accessibility-pruefung.md`. Die Geräteprüfung mit VoiceOver, NVDA, Safari und Smartphone bleibt offen (`B-1` bis `B-7`).
- Der Dark Mode ist gemessen, aber visuell am echten Gerät noch nicht abgenommen (OLED-Kontrast).
- Die Beispieldaten sind fachliche Inhalte. Der Betreiber prüft die Curricula-Zuordnung der fünf Beispiele vor der Veröffentlichung.
- Der Bundle-Baustein liegt bei `666.73 kB`. Code-Splitting bleibt Issue `#22` in M4.
- Pull Request `#25` ist gemergt. Deploy und weitere Commits benötigen eine ausdrückliche Freigabe; Epic `#6` ist im Working Tree umgesetzt, aber nicht committet.
- Die Domains `pic.haak3.de` und `stage.pic.haak3.de` sind noch nicht veröffentlicht (DNS liefert keinen Eintrag). Der Live-Smoke bleibt bis dahin offen.
- Ob eine konkrete Schul-KI (telli, Fobizz, ChatGPT, Claude, lokales Modell) die beiden Skills ohne Nacharbeit einbindet, prüft der Betreiber. Die Oberfläche bleibt bis M3 deutschsprachig (Exception 1 in `docs/standard-conformance.md`).
