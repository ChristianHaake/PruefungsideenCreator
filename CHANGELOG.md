# Changelog

Alle wesentlichen Änderungen an `PruefungsideenCreator`.

## [Nicht veröffentlicht]

### Geändert

- **Arbeitsfläche auf dem Telefon:** Die Kontextleiste steht unterhalb von `40rem` zweizeilig (Kontext und Trefferzahl oben, die vier Aktionen darunter) und misst rund 82 px statt 193 px; die Schrittkacheln stehen ohne Statuszeile in einer Zeile; Marke, Titel und Bedienelemente teilen sich eine Kopfzeile. Das erste Eingabefeld, die erste Karte, das Remix-Eingabefeld und die Einstiegsbuttons liegen auf dem Telefon oberhalb der Falte.
- **Kontextleiste:** Die Ausblendung beim Runterscrollen läuft über eine richtungsbasierte JS-Logik in `ContextBar.tsx` statt über die CSS-Regel `@container scroll-state`, die nur am Seitenende griff.
- **Zahlen:** Kontextleiste, Schritt-Tab und Deck-Überschrift nennen jetzt dieselbe empfohlene Zahl aus demselben Katalogstand; die Formulierung lautet überall „empfohlen“.
- **Karten:** Der Aufgabenimpuls ist standardmäßig geöffnet; Passungsgrund und Eigenleistung stehen im Aufklappelement „Warum passt das?“, die Warnung bleibt sichtbar. Alle Aufklappelemente zeigen eine eigene Markierung.
- **Schritte:** Die Schrittnamen benennen Tätigkeiten („Rahmen setzen“, „Formate wählen“, „Merkliste anlegen“, „Aufgabe remixen“); die Kachel zeigt den Zweck des Schritts, die Zustandszahl steht unter der Schrittüberschrift.
- **Remix:** Die 5×4-Matrix ist als Detailansicht der Auswahlfelder eingeklappt, der Live-Kopplungs-Check bleibt sichtbar; der Aktionsknopf steht direkt unter dem Eingabefeld.

### Hinzugefügt

- **Sprachhinweis:** Wurde die Sprache automatisch aus der Browsersprache übernommen und weicht sie von Deutsch ab, zeigt die Statusleiste einen einmaligen Hinweis mit der Aktion „Zu Deutsch wechseln“.
- **Glossar:** Der Begriff „WPK“ aus den Erlasstexten ist als Glossareintrag verlinkbar.

- Die CI prüft bei Änderungen und wöchentlich, ob der Override für `formdata-node` noch nötig ist.

- Die CI prüft die Freigaben für npm-Installationsskripte. Die Wrangler-Abhängigkeiten benötigen kein `node-domexception` mehr.

- Build, Tests und CI verwenden Node.js 24 LTS. Der HTML-Metatag `build-node` dokumentiert die verwendete Version.
- **Header:** Der Knopf `So geht's` zeigt nur noch das Fragezeichen ohne Rahmen. Der Glossar-Knopf ist aus dem Header in das Burgermenü gewandert. Der Sprachumschalter zeigt nur noch die Fahne, ohne zusätzliches Globus-Icon.
- **Footer:** `Unterstützen` und `Weitere Apps` sind 44 px hoch und damit bündig zum GitHub-Knopf.

### Hinzugefügt

- **Darstellungsumschalter:** Das Burgermenü bietet `Hell` und `Dunkel` als manuelle Wahl (`aria-pressed`, Gruppenname mit aktivem Modus, je mindestens `44` CSS px). Die Wahl setzt `data-theme` auf `<html>`, bleibt unter `pic.theme.v1` lokal gespeichert und wird von einem Vorab-Skript in `index.html` vor dem ersten Paint angewendet (Hash in `public/_headers`, `script-src`). Ohne gespeicherte Wahl folgt die App weiterhin der Systemvorgabe. `npm run test:contrast` vergleicht den manuellen Dunkelblock mit dem System-Dunkelblock und meldet Abweichungen.

## [1.0.0] – 2026-12-19

> Status: Betreiber-Freigaben `#16`, `#24` und `#39` am `2026-12-19` (per Anweisung); Sprachfreischaltung `en|fr|es|nl`, Versions-Bump auf `1.0.0`, Merge und Produktion live verifiziert.

### Behobene Fehler

- **CI:** Playwright wiederholte jeden Fehlschlag in CI einmalig (`retries: 1`) und konnte Flakiness verschleiern; jetzt läuft jeder Test genau einmal. Ein instabiler Test macht CI rot und liefert Trace und Screenshot in den Artefakten.
- **Import-Validierung:** Der Jahrgang wurde nur gegen `1`–`13` geprüft; jetzt weist der Codec Noten außerhalb der `gradeRange` der gewählten Schulform ab, statt sie beim Lesen still zu klemmen. `resetProject` hinterlässt keinen `pic.project.v1`-Eintrag mehr; der Persist-Effekt schrieb das Leerprojekt unmittelbar nach dem Zurücksetzen wieder in den Speicher.
- **Mehrere Tabs:** Ein zweiter Tab überschrieb `pic.project.v1` unbemerkt; ein `storage`-Ereignis übernimmt den Fremdstand jetzt mit geleertem Undo-/Redo-Verlauf, ein Löschen im anderen Tab setzt auf das Leerprojekt zurück, und der Persist-Effekt überspringt das Rückschreiben der Übernahme. Ungültige Fremdstände und die eigene Korruptions-Quarantäne bleiben unangetastet.
- **Sprachwechsel:** Transiente Statusmeldungen und das Remix-Ergebnis hielten den übersetzten Text des Aktionsmoments fest; `App` hält Statusmeldungen jetzt als Schlüsseldeskriptor und übersetzt sie beim Rendern, eine Importfehlermeldung trägt ihre Sprache und verfällt beim Sprachwechsel, und `RemixWorkshop` berechnet das Ergebnis aus dem aktiven Katalog neu statt als Schnappschuss.
- **Fokusführung:** Der Wechsel auf eine Inhaltsseite setzte den Fokus über einen 300-ms-Timer, der gegen das Nachladen des Lazy-Chunks lief; `ContentPageView` trägt den Fokus jetzt selbst beim Mount auf seine Überschrift. `navigate()` behält nur den synchronen Frame-Versuch für `/` und die unbekannte Route.
- **Modale Dialoge:** Ein Glossarbegriff im Detaildialog legte den Definitionsdialog über den offenen Dialog; jetzt schließt er den Detaildialog mit Fokusrückgabe auf den Details-Knopf der Karte, und das Glossar-Panel schließt einen offenen Definitionsdialog. Es bleibt höchstens ein modaler Dialog offen.
- **Tastaturbedienung:** Die fünf Radiogruppen in Schritt `Rahmen` und die 5×4-Matrix gaben jede Option als eigenen Tabstopp frei; jetzt liegt je Gruppe und je Matrixzeile genau ein Tabstopp, und Pfeiltasten, `Home` und `End` führen die Bedienung (Radiogruppen: Auswahl folgt dem Fokus; Matrix: Fokus wandert, Auswahl per `Enter` oder Klick).
- **Prüflücken im Tooling:** Der Typecheck übersprang `tests/**`; `tsconfig.tests.json` bindet den Testbaum an `tsc -b` an. ESLint prüfte kein JavaScript; ein eigener Block prüft `*.js` und `*.mjs`, die gesperrte `scripts/sync-creator.mjs` bleibt ausgenommen. `check-creator-lock` gleicht `creator-source.lock.json` Prüfsumme für Prüfsumme ab und weist ungelockte Dateien in `src/creator/`, `tests/creator/` und `docs/creator/abnahme.md` zurück; `verify` ruft es nach `lint` auf. `smoke-production` bricht ohne erwarteten Commit ab, statt den Stempel still zu überspringen.
- **Datenverlust im State-Layer:** Der Persistenz-Effekt überschrieb einen nicht gesicherten Korruptions-Rohwert mit dem Leerprojekt, wenn das Backup an der Quota scheiterte; Quarantäne sichert jetzt zuerst (mit Rotation nach `pic.project.corrupt-backup.prev.v1`) und fasst `pic.project.v1` erst nach erfolgreichem Backup an. Gescheiterte Schreibvorgänge werden als `storageWriteFailed` dauerhaft gemeldet statt still verworfen.
- **Noten-Auswahl:** Der Jahrgangs-Select bot nur die Vereinigung aller Fach-Mindestnoten (`[1,3,6,7,8]`); jetzt die volle `gradeRange` der gewählten Schulform.
- **DOCX/ODT:** Steuerzeichen aus importierten Projekten machten Exporte für Word/LibreOffice unlesbar; gemeinsames `xmlEscape.ts` entfernt XML-1.0-unzulässige Zeichen.
- **Exporte:** Merklisten-Einträge mit nicht mehr auflösbarer `formatId` verschwanden lautlos aus dem Formate-Abschnitt; Freitext in `updatedAt` erschien als „Stand:"-Datum.
- **FBG-Payload:** Sanitize-Kollisionen bei Kompetenz-IDs konnten doppelte `customItems`-IDs erzeugen (eindeutige Suffixe).
- **Import:** Doppelte Merklisten-IDs werden abgelehnt (`bookmarkDuplicateId`, alle fünf Sprachen) statt still zu deduplizieren.
- **UI/A11y:** Sprachwechsel übersetzt dauerhafte Statusmeldungen jetzt sofort; kollisionsfreie Merklisten-IDs; Fokus-Fallback beim Löschen des letzten Eintrags; vollständiges Menü-Pattern im Karten-Überlaufmenü (Fokus, Pfeiltasten, Tab/Escape); Glossar-Liste als gültiges `dl`-Markup mit aufgeräumtem Highlight-Timer; `aria-controls` nur bei geöffnetem Intro; Fokus-Wiederholung nach Lazy-Load in `navigate()`; Druckklappen überschreiben den manuellen Auf/Zu-Zustand nicht mehr.
- **Skripte:** `contrast-check` meldet nicht parierbare Farben als „n/a" statt TypeError; `smoke-production` hat 15-s-Timeout und bucht Netzwerkfehler als Prüffehlschlag; `generate-review-tables` gibt eine handlungsorientierte Fehlermeldung statt eines rohen Stacks.
- **Überschreib-Schutz:** `isProjectNonEmpty` prüfte Zeitrahmen, Sozialform, Technik, KI-Rolle, Kategoriefilter, „Alle zeigen", Ansprache und die Remix-Züge nicht; ein Import oder Beispielprojekt überschrieb diese Angaben ohne Rückfrage.
- **State-Layer:** Scheitert das Lesen von `pic.project.v1`, schrieb der Persistenz-Effekt das Leerprojekt über einen unbekannten Stand; nach erfolgreicher Quarantäne bleibt `storageAvailable` nicht mehr dauerhaft falsch.
- **Import-Validierung:** Doppelte Kompetenz-, 4K- und Agile-IDs werden entdoppelt (vorher zählten sie im Scoring mehrfach); `showAllFormats` wird nur bei echtem `true` gesetzt.
- **i18n:** Die Prompt-Bedingungen enthielten deutsche Literalwörter; das Exportdatum folgte in Markdown, DOCX und ODT immer `de`, obwohl der Katalog die Sprache vorgibt.
- **Markdown-Export:** Zeilenumbrüche aus Thema und Merkliste brachen Überschriften und Listen auf.
- **Fokusführung:** Beispielstart, „Direkt loslegen", Projektmenü-Dialoge, Dialogwechsel (Beispiele → Überschreiben), Rückkehr aus Inhaltsseiten und das KI-Einfügepanel ließen den Fokus auf dem Body landen; Undo/Redo wirkt nicht mehr hinter einem offenen Dialog.
- **Merkliste und Glossar:** Ein Sprachwechsel markierte jeden Eintrag als veralteten Kontext; eine alte Glossarsuche konnte den gezielt geöffneten Begriff ausblenden.
- **Dateinamen:** Kürzung auf 48 bzw. 64 Zeichen konnte einen abschließenden Bindestrich hinterlassen.
- **CI:** Workflow läuft mit `permissions: contents: read` und ohne persistierte Zugangsdaten; der HTML-Reporter erzeugt das Artefakt, das der Upload bisher ins Leere schrieb.

### Refactoring

- Validierung und Schema-Migration in `src/domain/projectValidate.ts` ausgegliedert (`projectCodec.ts` re-exportiert die Bestands-API); 5×4-Remix in `src/domain/remixEngine.ts`; Undo/Redo-Verlauf als reine Funktionen in `src/state/projectHistory.ts`; Download-Helper in `App.tsx` zusammengeführt.
- 46 ungenutzte Exporte entfernt (u. a. `countActiveFilters`, `findExamFormatById`, `SUBJECT_GROUP_ORDER`, `RemixMove`) und vier Testlücken geschlossen: `useProjectState` (Korruption, Quota, Verlaufstiefe, Normalisierung), `exportDocument` (Orphan-Bookmarks, Datum-Guard), plannerEngine-Grenzfälle, strikte i18n-Schlüssel- und Placeholder-Parität (`ui-parity.test.ts`).

### Release-Vorbereitung (2026-12-17, Betreiber-Gates offen; historisch)

> Status: Alle Meilensteine M1–M5 sowie alle 15 ausgefüllten Rechtstexte (`de|en|fr|es|nl`) und der 5-Sprachen-Prüfgenerator (`npm run review:tables`) sind als Commit `5816735` umgesetzt, in GitHub Actions (`50055604400`, Node 22) grün verifiziert und auf `https://stage.pic.haak3.de` (Version `7e822841-081e-4c5f-9b38-56aa70d04800`) live geprüft. Bis zu deiner Endfreigabe der Betreiber-Gates (`#16`, `#24`, `#39` sowie Gerätechecks `B-1`–`B-7`) bleibt `package.json` auf `0.1.0` und Produktion (`https://pic.haak3.de`) auf `798d6f2`.

#### M5 – Katalog-Lokalisierung & Projektdatei Schema 2 (Arbeitszweig `feat/m5-katalog-lokalisierung`; Betreiber-Review #39 offen)

- Fachinhalte in allen fünf Sprachen: 33 Formate, Curricula mit Kompetenz-Labels und Erlasshinweisen, 5×4-Remix, Glossar mit Sprach-Aliasen, Beispielprojekte, Domänen-/Prompt-/Exporttexte und beide KI-Skills als Text-Overlays unter `src/data/locales/<locale>/` bzw. `skill/<id>/locales/<locale>/`; Deutsch bleibt kanonische Struktur- und Fallback-Quelle (`deCatalog`), der Sprachwechsel lädt Overlay-Chunks nach (`catalog-en/fr/es/nl`, jeder unter `500 kB`).
- Projektdatei Schema 2: Kompetenzen als sprachneutrale IDs (`<subject>:<stage>:<index>`, Snapshot-Test), Migration von v1 mit Zählbericht verworfener Labels, Merkliste mit Sprachmarkierung (`locale`/`contextLocale`), gespeicherte Texte werden nie übersetzt.
- Exporte, Prompts, FBG-Payload und Validierungsfehler folgen der aktiven Sprache; FBG `language` nutzt die Locale, Kategorie- und Item-IDs bleiben identisch zu `de`.
- Terminologielisten je Sprache in `docs/terminology-en|fr|es|nl.md`; alle Übersetzungen sind KI-Entwürfe bis zur fachlichen Betreiberprüfung (#39).
#### M1 – Design-Audit, Mobile-UX & KI-Skills

- Dark Mode über `prefers-color-scheme`, mobiler Filter-Drawer mit Escape/Fokusrückgabe, kuratierte Beispielbibliothek mit Überschreibschutz.
- Zwei portable KI-Skills (`skill/pruefungsideen-config/SKILL.md`, `skill/pruefungsideen-ausarbeitung/SKILL.md`) und Skill-Bibliothek auf `/hilfe` mit Kopieren, Download und Vorschau.

#### M2 – Export-Suite, 5×4-Remix & 33 Formate

- Lokale Exporte als Markdown, Druck-PDF (Merkliste/Gesamt), DOCX und ODT (`fflate@0.8.4`, dynamischer Import) sowie `.pruefungsideen`-Projektdatei.
- Merklisten-Kontext-Update mit `updatedAt`, 5×4-Remix-Matrix mit Live-Kopplungs-Ampel und vollständiger 33-Format-Katalog.

#### M3 – Mehrsprachigkeit & Überregionalität

- Schulform `allgemein` als überregionale Rahmenoption ohne NDS-Paragrafenpflicht.
- W3/Stufe 1: i18n-Grundlage und `content/en/`.
- W5/Stufe 2 (`#17`, `#19`, `#20`): vollständige UI- und Komponententexte für `de|en|fr|es|nl` über `LocaleProvider`/`useT()`, alle sieben Inhalts- und Rechtsseiten in allen fünf Sprachen (`content/{fr,es,nl}/` mit 21 neuen Dateien), exakte Verbindlichkeitshinweise der KI-übersetzten Rechtstexte mit Direktlink (`?lang=de`), standardkonformer Sprachumschalter (Flaggen, `lang` je `<option>`, volle Sprachnamen als `aria-label`, `44×44` CSS px), locale-abhängiges Exportdatum und vollständig Markdown-getriebene Kontakt-/Unterstützungsseiten. Formatkatalog, Curricula, Glossar und Skill-Texte bleiben dokumentiert deutsch.

#### M4 – QA, Performance, Rechtliches & Release-Vorbereitung

- W4 (`#22`–`#24`): Code-Splitting mit Chunks unter `500 kB`, Playwright-Vertragstests und Produktionsroute `pic.haak3.de`.
- W6 (`#21`, `#24`): `npm run verify` enthält `test:contrast`; `smoke-production.mjs` prüft zusätzlich `cross-origin-resource-policy`, `strict-transport-security` und `connect-src 'none'`; `wrangler.jsonc` definiert unter `env.stage` einen eigenen `assets`-Block und `compatibility_date`; Dokumentation, Review-Checkliste und dieser Changelog aktualisiert.

#### Prüfstand und Referenzen

- Lokale Prüfung `2026-12-17`: `npm run verify` Exit `0` (Lint `0` Warnungen, Typecheck, `80` Unit-Tests, Build, Kontrast `44` Prüfungen/`0` Abweichungen, `29` E2E-Tests inklusive `tests/e2e/locale.spec.ts`).
- `npm run smoke:production -- https://pic.haak3.de` Exit `0` gegen die zuletzt deployte Produktion (`798d6f2`).
- Stage `https://stage.pic.haak3.de` am `2026-12-17` mit Commit `5816735` deployt (Version `7e822841-081e-4c5f-9b38-56aa70d04800`, Build-Commit-Stempel `58167354acb223dbb0b97a05a76316a35e7fde53`): Stage-Smoke Exit `0` (Routen, Header, Stempel) und Live-Playwright (`locale.spec.ts` + `shell.spec.ts`) `5/5` bestanden. GitHub Actions CI-Lauf `50055604400` auf `main` (Node 22) erfolgreich.
- Commit-Referenzen: M1 über PR `#25` (`5a9e842`), KI-Skills über PR `#28` (`426d31f`), W0–W4/M2 über PR `#29` (`798d6f2`, live). W5/W6: Commit `3db229d` (Stage `c6eabb40-b254-4c4c-a757-1431aa0a691b`, Produktion unverändert).
