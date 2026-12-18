# Barrierefreiheitspruefung: Screenreader und 200-Prozent-Zoom

Stand: `2026-12-16`

Pruefung gehoert zur Abnahme vor Release `1.0.0` und zum Gate des Meilensteins M4 (Issue `#23`).

## Pruefumgebung

| Merkmal | Wert |
| --- | --- |
| Browser | Chromium 160 (Playwright-Binary `chromium-headless-shell v1259`) |
| Playwright | `1.61.0`, Projekt `chromium` |
| Node | `v26.8.1` (damaliges CI-Ziel `22.13.0`) |
| Testdatei | `tests/e2e/a11y.spec.ts` (8 Screenreader-Tests, 4 Zoom-Tests), `tests/e2e/work-surface.spec.ts` (9 Tests zur Arbeitsflaeche) |
| Aufruf | `npm run test:e2e:chromium` |
| Ergebnis | `16/16` Tests bestanden (davon 11 neue Barrierefreiheitstests) |

## Screenreader-Pruefung: Methode

Ein echter Screenreader laeuft in dieser Umgebung nicht. Geprueft wurde deshalb der Accessibility-Baum von Chromium ueber das Chrome DevTools Protocol (`Accessibility.getFullAXTree`). Dieser Baum ist die Grundlage, die VoiceOver, NVDA und TalkBack auswerten.

Die Tests lesen Rollen, programmatische Namen, Zustandsattribute und den Text der Live-Region aus dem Baum.

## Screenreader-Pruefung: Ergebnisse

| Nr | Pruefung | Ergebnis |
| --- | --- | --- |
| A1 | Landmarken `banner`, `main`, `navigation`, `contentinfo` sind vorhanden | bestanden |
| A2 | Genau eine Suchregion (`role="search"`) im Glossar-Panel (aus dem Header geoeffnet) | bestanden |
| A3 | Suchfeld ist als `searchbox` mit Namen `Begriff suchen` benannt | bestanden |
| A4 | Keine Schaltflaeche ohne programmatischen Namen (Startseite, `390 px`) | bestanden, 0 Treffer |
| A5 | Ueberschriftenhierarchie mit einer Ebene-1-Ueberschrift ist vorhanden | bestanden |
| A6 | Schrittnavigation meldet den aktiven Schritt ueber `aria-selected` und ist per Pfeiltasten bedienbar | bestanden |
| A7 | `Escape` schliesst Dialoge und Menues und setzt den Fokus auf den Ausloeser zurueck | bestanden |
| A8 | Statusmeldung steht in einer Live-Region (`role="status"`) und wird als Text ausgegeben | bestanden |
| A9 | Die Live-Region zieht keinen Fokus an sich | bestanden |
| A10 | Dialog `Beispielprojekt laden` traegt einen zugaenglichen Namen | bestanden |
| A11 | Fokus liegt beim Oeffnen im Dialog | bestanden |
| A12 | Acht Tab-Durchlaeufe verlassen den Dialog nicht | bestanden |
| A13 | `Escape` schliesst den Dialog und gibt den Fokus zurueck | bestanden, nach Korrektur F-1 |
| A14 | Hauptworkflow ist per Tastatur bedienbar (Thema, Infomenue mit `Escape`) | bestanden |
| A15 | Bedienziele messen mindestens `44 × 44` CSS-Pixel | bestanden |
| A16 | `prefers-reduced-motion` schaltet Animationen und Uebergaenge ab | bestanden |

Gemessene Zielgroessen bei `390 px`: Kontextleiste (Schaltflaechen `≥ 44 × 44 px`), Projektmenue `104 × 44 px`, Infomenue `44 × 44 px`, GitHub-Link `44 × 44 px`, `Weitere Apps` `110 × 44 px`, `Unterstützen` `140 × 44 px`.

## Aenderung der Oberflaeche am 2026-12-19

- Die Arbeitsflaeche ist in vier Schritte gegliedert. Der mobile Filter-Drawer und die Aktionsleiste am Seitenende entfallen; die Filter stehen im Schritt `Rahmen`, die Aktionen in der mitlaufenden Kontextleiste.
- Die Pruefungen A2, A3, A6, A7 und die Zielgroessen beziehen sich deshalb auf das Glossar-Panel (Header), die Schrittnavigation und die Kontextleiste. Die Pruefungen A14 bis A16 bleiben unveraendert.
- Neu geprueft: Schrittwechsel per Tastatur, Deep-Link ueber `?schritt=…`, Detaildialog mit Fokusrueckgabe, Sichtbarkeit der Kontextleiste bei jedem Scrollstand, Zielgroessen der Regler und Glossarbegriffe sowie der Druck im Dark Mode. Ergebnisse in `tests/e2e/work-surface.spec.ts`.
- Gemessen am lokalen Preview-Build (`2026-12-19`, Chromium, `1280 x 800 px` und `390 x 844 px`): `11` fokussierbare Elemente vor der ersten Karte (Grenzwert `15`), maximal `5` Glossarbegriffe je Karte, Kontextleiste nach dem Scrollen an `0 px`, Kartenreihe ohne Streckung (Höhenabweichung `22 px` bei `1280 px`), kein horizontaler Seitenueberlauf.
- Live am Stage-Stand geprueft (`2026-12-18`, Commit `b179f27`, `https://stage.pic.haak3.de`): `1280 x 800 px` und `390 x 844 px` liefern dieselben Werte wie der lokale Preview-Build. Die Geraetepruefungen `B-1` bis `B-7` bleiben offen.

## 200-Prozent-Zoom: Methode

Der automatisierte Test halbiert Breite und Höhe des CSS-Viewports und setzt die Geräte-Pixel-Ratio auf `2`. Er prüft damit das Layout bei kleinerem Viewport. Er stellt keinen echten Browser-Zoom ein und ersetzt keine manuelle Zoomprüfung.

| Fenstergroesse | Effektive CSS-Breite | Horizontaler Ueberlauf | Bedienziele |
| --- | --- | --- | --- |
| `1280 × 800 px` | `640 px` | keiner (`scrollWidth = clientWidth`) | `≥ 44 px` |
| `1440 × 900 px` | `720 px` | keiner | `≥ 44 px` |
| `768 × 800 px` | `384 px` | keiner | `≥ 44 px` |
| `640 × 800 px` | `320 px` | keiner | `≥ 44 px` |

Zusaetzlich bleibt die Oberflaeche bei `200 %` bedienbar: Der Filter-Drawer ist entfallen, die Filter stehen im Schritt `Rahmen`; die Schrittnavigation bleibt sichtbar und bedienbar. `Escape` schliesst weiterhin Dialoge und Menues und gibt den Fokus zurueck.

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

## Teilprüfung am 2026-12-18

- Firefox `162.0.1` unter macOS: Stage-Startseite mit echtem Browser-Zoom von `200 %` geprüft. Die Oberfläche zeigte die englische Sprachfassung.
- Der sichtbare Kopfbereich und die Einführung waren lesbar. Die Prüfung deckte nur die sichtbaren Bereiche ab.
- `Adjust filters` öffnete die Filterleiste. `Escape` schloss die Filterleiste und gab den Fokus an `Adjust filters` zurück.
- In Firefox wurden außerdem das Thema `Klimawandel` eingegeben, ein Format vorgemerkt und das Beispiel Oberstufe/Geschichte über den Bestätigungsdialog geladen. Die Ergebniskarte übernahm das Thema; die Merkliste und die Statusmeldung zeigten die Aktionen an.
- Safari `27.3` unter macOS: Stage im privaten Fenster mit echtem Browser-Zoom von `200 %` und englischer Sprachfassung geprüft. Kopf und Einführung waren im sichtbaren Bereich lesbar. Die Filter ließen sich öffnen; die Eingabe `Klimawandel` erschien im Aufgabenimpuls. `Escape` schloss die Filter und gab den Fokus zurück. Ein Format wurde in der Merkliste angezeigt. Das Beispiel Oberstufe/Geschichte wurde über den Bestätigungsdialog geladen; die Statusmeldung bestätigte dies.
- In beiden Browsern wurden Speichern und Wiederherstellen eines Projekts sowie horizontaler Überlauf auf der gesamten Seite nicht geprüft. Die sichtbaren Bereiche und die genannten Aktionen ergaben keine festgestellte Zoom-Störung. Die vollständige Prüfung ist damit nicht abgeschlossen. B-4 bleibt offen; Edge und die Smartphone-Prüfung stehen ebenfalls aus.

### Automatisierte Layoutprüfung am 2026-12-18

- Umgebung: macOS, Node `22.23.3`, Playwright `1.61.0`, Firefox `162.0` und Playwright-WebKit `27.2`. Die App wurde lokal gebaut und über den Preview-Server geladen.
- Aufruf: `PLAYWRIGHT_BROWSERS_PATH=/private/tmp/pic-playwright PLAYWRIGHT_BROWSERS=all npx playwright test tests/e2e/a11y.spec.ts --project=firefox --project=webkit --grep '200 Prozent Zoom'` mit Node 22 im `PATH`.
- Ergebnis: `8/8` Tests bestanden, Exit `0`. Für vier Fenstergrößen pro Engine prüfen die Tests den horizontalen Seitenüberlauf beim Start und bei geöffneten Filtern, die Höhe des Filterknopfs und die Fokusrückgabe nach `Escape`.
- Grenze: Dies sind Viewport- und DPR-Tests, kein echter Browser-Zoom. Playwright-WebKit ist nicht Safari. Die Tests prüfen weder alle Dialoge und Projektaktionen noch mobile Geräte. B-4 und B-5 bleiben offen.

## Wiederholbarkeit

```bash
npm run test:e2e:chromium
```

Die Datei `tests/e2e/a11y.spec.ts` laeuft im Verifikations-Gate `npm run verify` mit. Fehlschlaege zeigen im Playwright-Report den Trace der Sitzung.
