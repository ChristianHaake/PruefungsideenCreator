## Zweck

<!-- Beschreibe in ein bis drei Sätzen, warum dieser Pull Request existiert. -->

## Änderungen

<!-- Nenne die wichtigsten Änderungen. Verweise auf Issues mit `Schließt #<Nummer>`. -->

## Prüfung

| Befehl | Exit | Ergebnis |
| --- | --- | --- |
| `npm run verify` | | |

<!-- Nenne nur ausgeführte Prüfungen mit Befehl, Umgebung und Exit-Code. -->

## Checkliste

- [ ] `npm run verify` läuft mit Exit `0`.
- [ ] Keine Datei aus `creator-source.lock.json` ist manuell geändert.
- [ ] `CHANGELOG.md` ist ergänzt, wenn sich das Verhalten ändert.
- [ ] Die betroffene Dokumentation ist aktualisiert.
- [ ] Der Pull Request enthält keine Zugangsdaten, Tokens oder `.env`-Werte.
- [ ] Der Diff enthält keine personenbezogenen Daten von Lernenden.

## Hinweis

Ein Push auf `main` löst automatisch den Produktions-Deploy nach `https://pic.haak3.de` aus.