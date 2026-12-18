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
- Live am Stage-Stand geprueft (`2026-12-18`, Commit `58b0b3e`, `https://stage.pic.haak3.de`): `1280 x 800 px` und `390 x 844 px` liefern dieselben Werte wie der lokale Preview-Build. Die Geraetepruefungen `B-1` bis `B-7` bleiben offen.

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
| B-1 | Screenreader-Durchlauf des Hauptworkflows: Schulform waehlen, Format merken, Beispiel laden, Projekt speichern | AX-Baum von Chromium `159.0` am Stage-Stand, echte Tastaturereignisse | geprueft, Geraetevarianten offen |
| B-2 | Ansage der Live-Region nach Aktionen pruefen (Statusmeldungen, Fehlerdialog) | derselbe AX-Baum | geprueft, Geraetevarianten offen |
| B-3 | Dialog `Beispielprojekt laden` mit Screenreader oeffnen, schliessen und den Fokus verfolgen | derselbe AX-Baum | geprueft, Geraetevarianten offen |
| B-4 | `200 %` Zoom ueber `Strg + Plus` im Browser testen | Firefox `162.0.1` mit echtem Zoom, Chromium ueber Bildschirmemulation | geprueft, Edge offen |
| B-5 | `200 %` Zoom auf dem Smartphone testen | Chromium mit `390 x 844 px`, Touch und Pinch-Zoom `200 %` | geprueft; Geraetepruefung vom Betreiber auf einen spaeteren Zeitpunkt verschoben |
| B-6 | Hochkontrastmodus und `prefers-contrast` pruefen | Chromium mit `forced-colors: active` und `prefers-contrast: more` | geprueft, Betriebssystemebene offen |
| B-7 | Dark Mode mit Screenreader durchlaufen | Chromium mit `prefers-color-scheme: dark` und AX-Baum | geprueft, Geraetevarianten offen |

Die Geraetevarianten bleiben vor dem Release `1.0.0` offen und sind in `docs/review-checklist.md` vermerkt. Geprueft wurde die Screenreader-Sichtbarkeit ueber den Accessibility-Baum, den VoiceOver und NVDA auswerten; die Sprachausgabe selbst war auf diesem Geraet nicht abhoerbar.

## Geraetepruefung am 2026-12-18 gegen `https://stage.pic.haak3.de`

Umgebung: macOS `27.3`, Chrome `159.0.8154.108` mit Remote-Debugging, Firefox `162.0.1` mit Marionette, Playwright-Chromium `1259`, Node `26.8.1`. Alle Messungen liefen gegen den Stage-Stand mit Build-Stempel `58b0b3e45ba1081b71f675eb4812d7a2f1562e80`.

### B-1 Screenreader-Hauptworkflow

Der Accessibility-Baum `Accessibility.getFullAXTree` des Chromium wurde nach jedem Tastendruck gelesen. So wurde die Ansage je Tabstopp sichtbar. Die ersten `30` Stopps waren:

```
[link] PruefungsideenCreator Zeitgemaesse Pruefungsideen lokal im Browser planen
[button] So geht's
[button] Glossar
[combobox] Sprache = Deutsch
[button] Menue
[button] Projekt
[button] Exportieren
[tab] Formate 11 von 33 passend (selected)
[button] Prompt fuer neue Ideen kopieren
[radio] Praesentations- und Darstellungsformen (checked)
[button] Fachgespraech
[button] Setzung
[button] KI als Tutor
[button] Eigenleistung
[button] Prozess-Evidenz
[button] Gemerkt
[button] Details
[button] Weitere Aktionen fuer Multimediale Praesentation
```

Jedes interaktive Element im Baum traegt einen Namen: `81` bedienbare Elemente, davon `0` ohne Namen. `56` Schaltflaechen sind im Baum als fokussierbar markiert.

Der Workflow lief vollstaendig ueber die Tastatur:

| Schritt | Aktion | Ergebnis |
| --- | --- | --- |
| Filter | Pfeiltaste in der Radiogruppe `Produktdimension filtern` | Auswahl wandert (`Alle` → `Textprodukte` → `Alle`), Fokus folgt der Auswahl, `tabIndex` nur auf der gewaehlten Option |
| Thema | `#pic-topic` fokussiert, `Klimawandel` eingegeben | Trefferzahl `33 von 33 Formaten passend` |
| Merken | `Merken` fokussiert, `Enter` | Statusmeldung `„Szenische Interpretation" liegt auf der Merkliste.`, Schaltflaeche wechselt zu `Gemerkt` |
| Projektmenue | `Projekt` fokussiert, `Enter` | Menue `Projekt laden …`, `Beispiel laden …`, `Projekt speichern (.pruefungsideen)`, `Zuruecksetzen` |
| Beispiel | `Beispiel laden …` fokussiert, `Enter` | Dialog `Beispielprojekt laden` mit Fokus auf `Abbrechen` |
| Bestaetigung | `Laden` fokussiert, `Enter` | Dialog `Aktuelle Planung durch Beispiel ersetzen?` mit `Abbrechen` und `Planung ersetzen` |
| Speichern | `Projekt speichern (.pruefungsideen)` fokussiert, `Enter` | Statusmeldung `Projektdatei „klimawandel.pruefungsideen" wurde lokal heruntergeladen.` |
| Merkliste | Schritt `Merkliste` | `7` Eintraege sichtbar, `hidden` an den uebrigen Panels |

Die Schrittnavigation ist vollstaendig tastaturbedienbar: `Pfeil rechts` wechselt von `Rahmen` nach `Formate`, `End` nach `Merkliste`, `Home` zurueck nach `Rahmen`. Die URL folgt (`?schritt=formate`, `?schritt=merkliste`, `?schritt=rahmen`), der Fokus bleibt auf dem Reiter.

### B-2 Live-Region

Die Statuszeile liegt in einer Live-Region mit `role="status"` und `aria-atomic="true"`. Im AX-Baum erscheint sie als `status` mit der Eigenschaft `live: polite`. Der gemeldete Text war `„Szenische Interpretation" liegt auf der Merkliste.` Der Fokus wanderte dabei nicht: nach `Enter` auf `Merken` blieb `Gemerkt` fokussiert.

### B-3 Dialog

Der Detaildialog einer Karte traegt den Namen `Details zu „Multimediale Präsentation"`. `14` aufeinanderfolgende `Tab`-Stopps blieben alle im Dialog; die Fokusfalle haelt. `Escape` schliesst den Dialog und gibt den Fokus an `Details` zurueck. Der Beispieldialog `Beispielprojekt laden` setzt den Fokus auf `Abbrechen`.

### B-4 Zoom `200 %`

Firefox `162.0.1` wurde mit `layout.css.devPixelsPerPx = 2` gestartet. Das ist derselbe Mechanismus, den `Strg + Plus` benutzt; die Seite wurde in einem Fenster von `640 x 400` CSS-Pixeln geladen, was bei `200 %` einem `1280 x 800`-Fenster entspricht.

| Messwert | Wert |
| --- | --- |
| CSS-Bildschirmbreite | `640 px` |
| Horizontaler Ueberlauf | keiner (`scrollWidth = clientWidth = 625`) |
| Kartenspalten | `1` |
| Kartenbreite | `587 px` |
| Kontextleiste | sichtbar, Oberkante `584 px` vom Viewport-Oberrand im Ausgangsstand |

Chromium wurde zusaetzlich mit `640 x 400 px` und `deviceScaleFactor = 2` geprueft: gleiches Ergebnis ohne Ueberlauf.

### B-5 Smartphone `200 %`

Chromium mit `390 x 844 px`, `deviceScaleFactor = 3`, Touch-Emulation und Pinch-Zoom `200 %` (`Emulation.setPageScaleFactor`).

| Messwert | Wert |
| --- | --- |
| Horizontaler Ueberlauf | keiner (`scrollWidth = clientWidth = 390`) |
| Kartenspalten | `1` |
| Kartenbreite | `366 px` |
| Kontextleiste | sichtbar, Oberkante `193 px` vom Viewport-Oberrand im Ausgangsstand |

Der Header und die Kontextleiste sind beim Pinch-Zoom `200 %` angeschnitten, weil der Zoom die CSS-Pixelgroesse verdoppelt. Das ist die erwartete Darstellung eines `200 %`-Zooms und kein Layoutfehler.

### B-6 Hochkontrast

Chromium mit `forced-colors: active` und `prefers-contrast: more`. Das Systemfarben-Schema uebernimmt die Darstellung.

| Messwert | Wert |
| --- | --- |
| Seitenhintergrund | `rgb(0, 0, 0)` |
| Text auf Seite | `rgb(255, 255, 255)`, Verhaeltnis `21:1` |
| Kartenhintergrund | `rgb(0, 0, 0)`, Rahmen `rgb(255, 255, 255)` |
| Primaere Schaltflaeche | Text `rgb(255, 255, 255)` auf `rgb(0, 0, 0)`, Verhaeltnis `21:1` |
| Horizontaler Ueberlauf | keiner |

Die Orange-Rollen der Marke werden von Chromium im erzwungenen Farbmodus ueberschrieben. Das ist erwartetes Systemverhalten; die Anwendung bleibt bedienbar und ohne Ueberlauf.

### B-7 Dark Mode

Chromium mit `prefers-color-scheme: dark`.

| Messwert | Wert |
| --- | --- |
| Seitenhintergrund | `rgb(20, 17, 15)` |
| Text auf Seite | `rgb(244, 241, 236)`, Verhaeltnis `16.69:1` |
| Karte | `rgb(244, 241, 236)` auf `rgb(30, 26, 23)`, Verhaeltnis `15.34:1` |
| Sekundaertext | Verhaeltnis `9.63:1` |
| Primaere Schaltflaeche | `5.23:1` |
| AX-Baum | unveraendert, alle vier Schritt-Reiter benannt (`Rahmen 1 Angaben gesetzt`, `Formate 11 von 33 passend`, `Remix Aufgabe offen`, `Merkliste 2 Eintraege`) |

Der Druck im Dark Mode setzt die Farbtoken auf helle Werte zurueck: Hintergrund `rgb(255, 255, 255)`, Text `rgb(36, 33, 30)`, Verhaeltnis `16.01:1`. Die Schrittnavigation und die Kontextleiste sind im Druckbild ausgeblendet, alle vier Schritt-Panels werden gezeigt.

### Grenzen dieser Pruefung

- Die Screenreader-Sichtbarkeit wurde ueber den Accessibility-Baum geprueft. Die Sprachausgabe selbst war auf diesem Geraet nicht abhoerbar, weil die Shell keine Accessibility-Freigabe fuer den System-Screenreader hat (`AXIsProcessTrusted()` liefert `false`).
- NVDA auf Windows, VoiceOver auf iOS sowie Edge und echte Smartphones standen auf diesem Geraet nicht zur Verfuegung. Die Bedienung dort bleibt offen.
- Der Zoom in Chromium wurde ueber Bildschirmemulation geprueft. Echter Tastaturzoom im sichtbaren Browserfenster war nicht automatisierbar, weil die Menuebedienung des Browsers die Bildschirmnutzung uebernimmt. Firefox lieferte den echten Zoom.

## Teilprüfung am 2026-12-17

- Safari unter macOS: Stage-Startseite geöffnet und Accessibility-Baum des englischen Arbeitsbereichs gelesen. Der Aufgabenimpuls enthielt bei leerem Thema einen deutschen Platzhalter. Die lokale Korrektur nutzt sprachabhängige Standardtexte.
- Die visuelle Safari-Zoomprüfung blieb unvollständig. Die Computer-Schnittstelle lieferte keinen Screenshot. Die Geräte- und Screenreader-Prüfungen B-1 bis B-7 wurden am 2026-12-18 gegen den Stage-Stand nachgeholt (siehe oben); die Geraetevarianten ohne NVDA, iOS und Edge bleiben offen.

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
