# Interne technische Sprache

Diese Regeln adaptieren den kanonischen Sprachstandard aus `Agent-Memory` (`00_About_Me/03b_Interne_Dokumentation_STE100.md` und `25_Development/00_Harness_Specs/language_rules.md`). Sie erheben keinen Anspruch auf formale ASD-STE100-Zertifizierung.

## Verbindliche Regeln für Doku, Commits, PRs und Handoffs

1. Begrenze beschreibende Sätze auf höchstens 25 Wörter.
2. Begrenze Handlungsanweisungen auf höchstens 20 Wörter.
3. Formuliere genau einen Gedanken, eine Bedingung oder eine Aktion pro Satz.
4. Schreibe Handlungsanweisungen im Imperativ (`Prüfe das Schema`, nicht `Das Schema sollte geprüft werden`).
5. Schreibe Zustandsbeschreibungen im Aktiv (`Der Validator weist Datei X ab`, nicht `Datei X wird abgewiesen`).
6. Verwende für jedes technische Konzept einen festen Begriff ohne stilistische Synonyme.
7. Setze Dateipfade, Schlüssel, Typen, Routen und Befehle unverändert in Backticks.
8. Stelle Bedingungen vor die Aktion (`Wenn die Validierung fehlschlägt, brich den Import ab`).
9. Ersetze unklare Pronomen (`dies`, `das`) durch das konkrete Nomen.
10. Nutze Tabellen für Zuordnungen und nummerierte Listen für sequentielle Abläufe.

## Commit-Konvention

Nutze Conventional Commits mit imperativem Header (höchstens 50 Zeichen):

```text
<typ>(<scope>): <prägnante Beschreibung im Imperativ>
```

Erlaubte Typen: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`.

## Abgrenzung für Oberflächentexte

Für sichtbare UI-Texte, Hilfeseiten und didaktische Hinweise gelten klare, nutzerfreundliche Formulierungen ohne KI-Floskeln sowie präzise Aussagen zu Datenschutz und lokaler Speicherung.
