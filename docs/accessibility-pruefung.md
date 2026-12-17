# Barrierefreiheitspruefung: Screenreader und 200-Prozent-Zoom

Stand: `2026-12-16`

Pruefung gehoert zur Abnahme vor Release `1.0.0` und zum Gate des Meilensteins M4 (Issue `#23`).

## Pruefumgebung

| Merkmal | Wert |
| --- | --- |
| Browser | Chromium 160 (Playwright-Binary `chromium-headless-shell v1259`) |
| Playwright | `1.61.0`, Projekt `chromium` |
| Node | `v26.8.1` (damaliges CI-Ziel `22.13.0`) |
| Testdatei | `tests/e2e/a11y.spec.ts` (7 Screenreader-Tests, 4 Zoom-Tests) |
| Aufruf | `npm run test:e2e:chromium` |
| Ergebnis | `16/16` Tests bestanden (davon 11 neue Barrierefreiheitstests) |

## Screenreader-Pruefung: Methode

Ein echter Screenreader laeuft in dieser Umgebung nicht. Geprueft wurde deshalb der Accessibility-Baum von Chromium ueber das Chrome DevTools Protocol (`Accessibility.getFullAXTree`). Dieser Baum ist die Grundlage, die VoiceOver, NVDA und TalkBack auswerten.

Die Tests lesen Rollen, programmatische Namen, Zustandsattribute und den Text der Live-Region aus dem Baum.

## Screenreader-Pruefung: Ergebnisse

| Nr | Pruefung | Ergebnis |
| --- | --- | --- |
| A1 | Landmarken `banner`, `main`, `navigation`, `contentinfo` sind vorhanden | bestanden |
| A2 | Genau eine Suchregion (`role="search"`) in der Glossarsuche | bestanden |
| A3 | Suchfeld ist als `searchbox` mit Namen `Begriff suchen` benannt | bestanden |
| A4 | Keine Schaltflaeche ohne programmatischen Namen (Startseite, `390 px`) | bestanden, 0 Treffer |
| A5 | Ueberschriftenhierarchie mit einer Ebene-1-Ueberschrift ist vorhanden | bestanden |
| A6 | Filterleiste meldet ihren Zustand ueber `aria-expanded` (false und true) | bestanden |
| A7 | `Escape` schliesst die Filterleiste und setzt den Fokus auf den Ausloeser zurueck | bestanden |
| A8 | Statusmeldung steht in einer Live-Region (`role="status"`) und wird als Text ausgegeben | bestanden |
| A9 | Die Live-Region zieht keinen Fokus an sich | bestanden |
| A10 | Dialog `Beispielprojekt laden` traegt einen zugaenglichen Namen | bestanden |
| A11 | Fokus liegt beim Oeffnen im Dialog | bestanden |
| A12 | Acht Tab-Durchlaeufe verlassen den Dialog nicht | bestanden |
| A13 | `Escape` schliesst den Dialog und gibt den Fokus zurueck | bestanden, nach Korrektur F-1 |
| A14 | Hauptworkflow ist per Tastatur bedienbar (Thema, Infomenue mit `Escape`) | bestanden |
| A15 | Bedienziele messen mindestens `44 × 44` CSS-Pixel | bestanden |
| A16 | `prefers-reduced-motion` schaltet Animationen und Uebergaenge ab | bestanden |

Gemessene Zielgroessen bei `390 px`: Filterleiste `161 × 44 px`, Projektmenue `104 × 44 px`, Infomenue `44 × 44 px`, GitHub-Link `44 × 44 px`, `Weitere Apps` `110 × 44 px`, `Unterstützen` `140 × 44 px`.

## 200-Prozent-Zoom: Methode

Browser-Zoom emuliert Chromium, indem der CSS-Viewport auf die Haelfte der Fenstergroesse gesetzt und die Geraete-Pixel-Ratio auf `2` gesetzt wird. Der Inhalt rechnet dann wie bei `Strg + Plus` in `200 %`.

| Fenstergroesse | Effektive CSS-Breite | Horizontaler Ueberlauf | Bedienziele |
| --- | --- | --- | --- |
| `1280 × 800 px` | `640 px` | keiner (`scrollWidth = clientWidth`) | `≥ 44 px` |
| `1440 × 900 px` | `720 px` | keiner | `≥ 44 px` |
| `768 × 800 px` | `384 px` | keiner | `≥ 44 px` |
| `640 × 800 px` | `320 px` | keiner | `≥ 44 px` |

Zusaetzlich ist die Filterleiste bei `200 %` bedienbar: `Filter anpassen` bleibt sichtbar, meldet `aria-expanded`, `Escape` schliesst das Panel und gibt den Fokus zurueck.

## Befund F-1: Fokusverlust nach dem Dialog

Der erste Testlauf meldete einen Fehler: Nach dem Schliessen des Dialogs `Beispielprojekt laden` lag der Fokus nicht mehr auf einem Bedienelement.

Ursache: Der Menuepunkt `Beispiel laden …` liegt im Projektmenue. Das Menue schliesst beim Klick, damit verschwindet der Ausloeser aus dem DOM. Die Fokusrueckgabe des Dialogs fand kein Ziel.

Korrektur: `src/App.tsx` speichert vor dem Oeffnen den stabilen Ausloeser des Projektmenues (`findProjectTrigger`) als Rueckgabeziel. Der Fokus kehrt nun zum `Projekt`-Menue zurueck. Test A13 prueft das.

## Grenzen der automatisierten Pruefung

Die Tests belegen Struktur, Namen, Zustaende und Fokusverhalten. Sie belegen nicht:

- die Ansage-Reihenfolge und die Ausfuehrlichkeit eines echten Screenreaders,
- die Bedienung mit Screenreader-Gesten (VoiceOver-Rotor, NVDA-Navigation),
- das Verhalten bei Screenreader-Sprachwechsel (Deutsch und Englisch),
- Zoom und Layout in Firefox, Edge und Safari sowie in mobilen Browsern,
- die Lesbarkeit bei OLED-Displays und bei hohem Kontrast,
- die Zertifizierung nach WCAG (die Pruefung deckt nur einen Teil der WCAG-2.2-AA-Kriterien ab).

## Offene Betreiber-Pruefungen

| Nr | Pruefung | Geraet oder Browser | Status |
| --- | --- | --- | --- |
| B-1 | Screenreader-Durchlauf des Hauptworkflows: Schulform waehlen, Format merken, Beispiel laden, Projekt speichern | VoiceOver auf macOS und iOS, NVDA auf Windows | offen |
| B-2 | Ansage der Live-Region nach Aktionen pruefen (Statusmeldungen, Fehlerdialog) | dieselben Screenreader | offen |
| B-3 | Dialog `Beispielprojekt laden` mit Screenreader oeffnen, schliessen und den Fokus verfolgen | dieselben Screenreader | offen |
| B-4 | `200 %` Zoom ueber `Strg + Plus` im Browser testen | Firefox, Edge, Safari | offen |
| B-5 | `200 %` Zoom auf dem Smartphone testen | iOS Safari, Android Chrome | offen |
| B-6 | Hochkontrastmodus und `prefers-contrast` pruefen | Betriebssystemebene | offen |
| B-7 | Dark Mode mit Screenreader durchlaufen | VoiceOver, NVDA | offen |

Diese Punkte bleiben vor dem Release `1.0.0` offen und sind in `docs/review-checklist.md` vermerkt.

## Teilprüfung am 2026-12-17

- Safari unter macOS: Stage-Startseite geöffnet und Accessibility-Baum des englischen Arbeitsbereichs gelesen. Der Aufgabenimpuls enthielt bei leerem Thema einen deutschen Platzhalter. Die lokale Korrektur nutzt sprachabhängige Standardtexte.
- Die visuelle Safari-Zoomprüfung blieb unvollständig. Die Computer-Schnittstelle lieferte keinen Screenshot. Die anderen Geräte- und Screenreader-Prüfungen B-1 bis B-7 stehen weiter aus.

## Wiederholbarkeit

```bash
npm run test:e2e:chromium
```

Die Datei `tests/e2e/a11y.spec.ts` laeuft im Verifikations-Gate `npm run verify` mit. Fehlschlaege zeigen im Playwright-Report den Trace der Sitzung.
