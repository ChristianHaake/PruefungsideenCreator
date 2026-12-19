# Kontrastprotokoll Dark Mode

Stand: `2026-12-16`

Quelle: `npm run test:contrast`. Das Skript `scripts/contrast-check.mjs` liest `src/styles/tokens.css` und veraendert nichts.

Schwellen: `4.5:1` fuer normalen Text, `3:1` fuer grosse Schrift, Kontrollraender und Fokusringe.

Ergebnis: 44 Pruefungen, 0 Abweichungen.

## Light Mode

| Paarung | Verhältnis | Schwelle | Ergebnis |
| --- | --- | --- | --- |
| Text auf Flaeche | 16.01:1 | 4.5:1 | erfüllt |
| Text auf Arbeitsflaeche | 14.33:1 | 4.5:1 | erfüllt |
| Text auf dezenter Flaeche | 14.85:1 | 4.5:1 | erfüllt |
| Text auf warmer Flaeche | 15.20:1 | 4.5:1 | erfüllt |
| Gedaempfter Text auf Flaeche | 7.66:1 | 4.5:1 | erfüllt |
| Gedaempfter Text auf Arbeitsflaeche | 6.86:1 | 4.5:1 | erfüllt |
| Link auf Flaeche | 5.23:1 | 4.5:1 | erfüllt |
| Link auf Arbeitsflaeche | 4.68:1 | 4.5:1 | erfüllt |
| Akzenttext auf weicher Flaeche | 6.60:1 | 4.5:1 | erfüllt |
| Beschriftung auf Primaerflaeche | 5.23:1 | 4.5:1 | erfüllt |
| Beschriftung auf Primaerflaeche (Hover) | 7.38:1 | 4.5:1 | erfüllt |
| Beschriftung auf Fehlerflaeche | 6.57:1 | 4.5:1 | erfüllt |
| Beschriftung auf Textflaeche | 16.01:1 | 4.5:1 | erfüllt |
| Marke auf Markenflaeche | 7.05:1 | 4.5:1 | erfüllt |
| Erfolgsfarbe auf Flaeche | 6.56:1 | 4.5:1 | erfüllt |
| Warnfarbe auf Warnflaeche | 8.31:1 | 4.5:1 | erfüllt |
| Fehlerfarbe auf Fehlerflaeche | 6.05:1 | 4.5:1 | erfüllt |
| Fehlerfarbe auf Flaeche | 6.57:1 | 4.5:1 | erfüllt |
| Primaerflaeche gegen Flaeche | 5.23:1 | 3:1 | erfüllt |
| Fokusring gegen Flaeche | 7.38:1 | 3:1 | erfüllt |
| Fokusring gegen Arbeitsflaeche | 6.61:1 | 3:1 | erfüllt |
| Kontrollrand gegen Flaeche | 5.20:1 | 3:1 | erfüllt |

## Dark Mode

| Paarung | Verhältnis | Schwelle | Ergebnis |
| --- | --- | --- | --- |
| Text auf Flaeche | 15.34:1 | 4.5:1 | erfüllt |
| Text auf Arbeitsflaeche | 16.69:1 | 4.5:1 | erfüllt |
| Text auf dezenter Flaeche | 14.11:1 | 4.5:1 | erfüllt |
| Text auf warmer Flaeche | 13.42:1 | 4.5:1 | erfüllt |
| Gedaempfter Text auf Flaeche | 9.63:1 | 4.5:1 | erfüllt |
| Gedaempfter Text auf Arbeitsflaeche | 10.48:1 | 4.5:1 | erfüllt |
| Link auf Flaeche | 9.80:1 | 4.5:1 | erfüllt |
| Link auf Arbeitsflaeche | 10.67:1 | 4.5:1 | erfüllt |
| Akzenttext auf weicher Flaeche | 8.80:1 | 4.5:1 | erfüllt |
| Beschriftung auf Primaerflaeche | 5.23:1 | 4.5:1 | erfüllt |
| Beschriftung auf Primaerflaeche (Hover) | 4.72:1 | 4.5:1 | erfüllt |
| Beschriftung auf Fehlerflaeche | 8.09:1 | 4.5:1 | erfüllt |
| Beschriftung auf Textflaeche | 16.69:1 | 4.5:1 | erfüllt |
| Marke auf Markenflaeche | 7.34:1 | 4.5:1 | erfüllt |
| Erfolgsfarbe auf Flaeche | 10.32:1 | 4.5:1 | erfüllt |
| Warnfarbe auf Warnflaeche | 9.73:1 | 4.5:1 | erfüllt |
| Fehlerfarbe auf Fehlerflaeche | 7.35:1 | 4.5:1 | erfüllt |
| Fehlerfarbe auf Flaeche | 7.83:1 | 4.5:1 | erfüllt |
| Primaerflaeche gegen Flaeche | 3.31:1 | 3:1 | erfüllt |
| Fokusring gegen Flaeche | 9.80:1 | 3:1 | erfüllt |
| Fokusring gegen Arbeitsflaeche | 10.67:1 | 3:1 | erfüllt |
| Kontrollrand gegen Flaeche | 4.68:1 | 3:1 | erfüllt |

## Hinweise

- Die Dark-Mode-Werte stehen unter `@media (prefers-color-scheme: dark)` in `src/styles/tokens.css`.
- Der manuelle Umschalter im Burgermenü (`Hell`/`Dunkel`) setzt `data-theme` auf `<html>`. `:root:where([data-theme='dark'])` trägt dieselben Werte wie der System-Block; `npm run test:contrast` vergleicht beide Blöcke und meldet jede Abweichung. `:where()` hält die Spezifität auf `:root`, damit der Druckblock in `app.css` weiterhin gewinnt.
- Ohne gespeicherte Wahl (`pic.theme.v1`) steuert die Systemvorgabe des Browsers den Modus.
- `src/creator/creator.css` nutzt Systemfarben und folgt der Vorgabe des Browsers automatisch.
