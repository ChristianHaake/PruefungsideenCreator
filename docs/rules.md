# Arbeitsregeln

## R1 — Auftrag und Befugnisse

1. Bearbeite ausschließlich den aktuellen Auftrag und unmittelbar erforderliche Anpassungen.
2. Nutzeranweisungen und die Verträge des `haak3 Web App Standard` (`1.2.0-draft`) bestimmen den Umfang.
3. Führe `git commit`, `git push` oder Deployments nur nach ausdrücklicher Anweisung aus.

## R2 — Kleine Änderungen und Creator-Referenzschutz

1. Vermeide ungefragte Nebenrefactorings.
2. Ändere keine durch `creator-source.lock.json` verwalteten Dateien manuell.
3. Kapsle produktspezifische Anpassungen in App-Komponenten und Adaptern außerhalb von `src/creator/`.
4. Dokumentiere begründete Abweichungen vom Standard in `docs/standard-conformance.md`.

## R3 — Prüfnachweise

1. Nenne bei Prüfberichten Befehl, Laufzeitumgebung, Exit-Code und Ergebnis.
2. Unterscheide strikt zwischen `erfolgreich`, `fehlgeschlagen`, `nicht ausgeführt` und `nicht prüfbar`.
3. Berichte einen `verify`- oder Unit-Test-Lauf niemals als bestandene Browser- oder Produktionsprüfung, wenn Playwright oder Live-Smoke nicht liefen.

## R4 — Sichere Tests

1. Prüfe nach neuen Tests, ob der Testrunner die Testfälle tatsächlich entdeckt und ausführt.
2. Ergänze für Sicherheits- und Datenverlustgrenzen (Import-Validierung, Schema-Version, Abbruch destruktiver Aktionen) jeweils mindestens einen negativen Testfall.
3. Halte Testartefakte (`test-results/`, `playwright-report/`, `coverage/`) außerhalb versionierter Quelldateien.

## R5 — Eine Wissensheimat

1. Verlinke den kanonischen Standard in `Agent-Memory` statt allgemeine Standarddokumente vollständig in dieses Repository zu kopieren.
2. Halte produktspezifische Architektur, Datenformate und Ausnahmen in `docs/` dieses Repositories.

## R6 — Erkenntnisse in die Agent-Memory-Inbox

1. Prüfe am Aufgabenende, ob eine übertragbare Entscheidung, ein Fallstrick oder ein wiederverwendbares Muster entstanden ist.
2. Reiche übertragbare Erkenntnisse ausschließlich über den `Agent-Memory`-Inbox-Pfad ein (`/Users/christianhaake/Gitea/Agent-Memory/50_Inbox/` bzw. `.scripts/dev_memory/memory_inbox.py` für `25_Development`).
3. Schreibe ohne neues dauerhaftes Wissen keinen Pflicht-Eintrag.

## R7 — Geheimnisse und Sprache

1. Schreibe keine Zugangsdaten, Tokens oder `.env`-Werte in Quellcode, Dokumentation oder Testprotokolle.
2. Wende für interne Dokumentation, Issues, PRs und Commits die Sprachregeln in `docs/language.md` an.
