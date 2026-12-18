# Abnahme-Fazit: Gates `#16` und `#39` (Entwurf)

Status: Entwurf für den Betreiber. Nicht committet. Prüfdatum: `2026-12-18`.
Basis: `main` @ `2b58fb0147a9ffc2f9aa8e38ac1139a68bd65529`, Arbeitsbaum sauber.

## Zweck und Grenzen

- Dieses Dokument bereitet die fachlichen Betreiberfreigaben von Gate `#16` (33 Formate und FBG 2.2) und Gate `#39` (Katalog-Übersetzungen in `en`, `fr`, `es`, `nl`) vor.
- Es ersetzt die fachliche Prüfung nicht. Die Freigabe bleibt Akt des Betreibers.
- Der Agent hat keine Checklistenpunkte abgehakt, keine Issues geschlossen und `APPROVED_LOCALES` in `src/i18n/locales.ts` nicht geändert.
- Gate `#24` (Rechtstexte) ist nicht Teil dieses Fazits.

## Geprüfte Unterlagen

- `docs/review-synopsis-2026-12.md` (3103 Zeilen), erzeugt mit `npm run review:tables -- --out docs/review-synopsis-2026-12.md` gegen FBG `2.2.0`.
- `docs/review-checklist.md` (Punkte zu `#16` und `#39`, je Sprache `en`, `fr`, `es`, `nl`).
- Issues `#16` und `#39` im Repository `ChristianHaake/PruefungsideenCreator`.

## Methode

Lesetiefe je Abschnitt der Synopse:

| Abschnitt | Inhalt | Lesetiefe |
| --- | --- | --- |
| 1 | FBG-Abgleich | Automatischer Abgleich, Ergebnis übernommen (33/33) |
| 2 | Kern-Terminologie | Volltext |
| 3 | 5 Beispielprojekte | Volltext |
| 4 | 33 Formate | Stichprobe 9/33: `rede`, `chal`, `deb`, `film`, `kam`, `mus`, `pod`, `vers`, `rol` |
| 5 | Curricula | Stichprobe: `ma`, `en`, `fs2` |
| 6 | Glossar | Volltext |
| 7 | Erlass- und Domänen-Texte | Volltext |
| 8 | KI-Skills und 4 Terminologie-Blöcke | Volltext |
| 9 | Betreiberfreigaben | Statusübernahme |

- Alle fünf Sprachspalten (`de`, `en`, `fr`, `es`, `nl`) wurden in den gelesenen Teilen verglichen.
- Geprüft: `{T}`-Platzhalter, Register (`du`/`Sie`, je Sprache), Eigennamen, IDs und Limits, Evidenz-Familie `E 00`–`E 04`, alle 20 Züge der 5×4-Matrix.
- Die fachliche Angemessenheit der Übersetzungen kann nur der Betreiber endgültig beurteilen. Der Befund hier ist sprachlich und strukturell.

## Befunde je Abschnitt

### 1. FBG-Abgleich (`#16`-Grundlage)

- 33/33 Format-IDs gegen FBG `2.2.0` gematcht; 0 fehlende IDs, 0 ungültige Kriterien-IDs. Kein Befund.

### 2. Kern-Terminologie

- 4K, drei Konstanten und alle 20 Züge vollständig. Kurznamen je Sprache konsistent. Kein Befund.

### 3. Beispielprojekte

- 5/5 Projekte konsistent (Schulform, Fach, Jahrgang, Stufe, KI-Stufe).
- `fr` bildet deutsche Schultypen als Länderäquivalent plus Kürzel ab (Zeile 108 und Zeile 128). Siehe Spot-Check 5.

### 4. Formate (Stichprobe 9/33)

- Struktur in allen 9 geprüften Formaten vollständig: Metadaten, 5-Sprachen-Felder, FBG-Kriterien-ID-Tabelle.
- `{T}` bleibt in allen Sprachen erhalten. Register stimmt je Sprache (de `du`/`Sie`; nl `je`/`u`; fr Tutoiement/Vouvoiement; es `tú`/`usted`).
- Eigennamen und Limits bleiben unübersetzt (gewollt).
- `fr` behält im Format `vers` das deutsche Wort im Titel („Protocole d’expérience (Versuchsprotokoll)“, Zeile 951). Siehe Spot-Check 6.
- `es`/`nl` führen „Legetrick“ unübersetzt (Zeile 772, Zeile 775, Zeile 844, Zeile 847). Siehe Spot-Check 3.
- `nl` schreibt „level 1“ klein (Zeile 1227), de „Level 1“ groß (Zeile 1227). Siehe Spot-Check 4.

### 5. Curricula (Stichprobe)

- `ma`, `en`, `fs2`: Fächer, Kompetenz-Tags und Klassenstufen je Sprache konsistent. Kein Befund.

### 6. Glossar

- Vollständig gelesen. `{T}`-Platzhalter erhalten, Register korrekt. Quellenzeilen bleiben bewusst unübersetzt (z. B. `cuvo.nibis.de`, Abschnitt 5, Zeile 1433). Kein Befund.

### 7. Erlass- und Domänen-Texte

- Vollständig gelesen. Guard rails, Kopplungsregeln und Quellen (Abschnitt 15) je Sprache inhaltsgleich.
- `Domäne.codec.k4Invalid` nutzt je Sprache konsequent „4K“ (`en`) bzw. „4C“ (`fr`/`es`/`nl`) und deckt sich mit Abschnitt 8. Siehe Spot-Check 7.
- `nl` mischt Anführungszeichen: ‘filters’ in Codec-Meldungen (Zeile 2108), „...“-Stil aus dem Deutschen in Formattexten (z. B. Zeile 651). Siehe Spot-Check 9.

### 8. KI-Skills und Terminologie

- Skills `pruefungsideen-config` und `pruefungsideen-ausarbeitung`: IDs, Limits und Abschnittsstruktur unverändert. Übersetzungen sprachlich sauber.
- Terminologie-Blöcke vollständig gelesen (Zeilen 2408, 2587, 2757 und 2927; je bis Abschnitt 9): Kernbegriffe, 4K/4C, Produktdimensionen, Rahmenoptionen, KI-Rollen, 20 Züge, 3 Konstanten, Schieberegler 0–9, agile Methoden, Zug-Beschreibungen.
- Überschriften: `en`/`fr`/`es` führen „4K“ (Zeile 2449, Zeile 2627, Zeile 2797), `nl` führt „4C“ (Zeile 2967). Inhaltlich nutzen `fr`/`es`/`nl` durchgehend „4C“, `en` hält „4K“.
- Details zu einzelnen Begriffen stehen in der Spot-Check-Tabelle.

### 9. Status Betreiberfreigaben

- 5 Freigabe-Punkte offen. `score.fitHigh` ist laut `docs/review-checklist.md` am `2026-12-18` bereits freigegeben.
- Dieser Bericht ändert diesen Stand nicht.

## Empfohlene Spot-Checks vor der Freigabe

Die Punkte sind Entscheidungsfragen, keine Fehler. Der Betreiber bestätigt oder korrigiert je Punkt. Eine Freigabe ist danach je Sprache möglich.

| Nr | Sprache | Befund | Synopse | Frage an den Betreiber |
| --- | --- | --- | --- | --- |
| 1 | `es` | „Evidencia encarnada“ (E 04) ist wörtlich; `en`/`fr`/`nl` nutzen etablierte Fachbegriffe | Zeile 98 und Zeile 2794 | Wörtliche Übersetzung behalten oder „evidencia incorporada“ prüfen? |
| 2 | `nl` | „AI als tutor“ (K 02) ist ein Anglizismus | Zeile 91 und Zeile 3006 | Anglizismus akzeptieren oder niederländische Form prüfen? |
| 3 | `es`/`nl` | „Legetrick“ bleibt unübersetzt (Format `film`, `erkl`); `en`/`fr` übersetzen | Zeile 772, Zeile 775, Zeile 844, Zeile 847 | Als Fachbegriff führen oder übersetzen? |
| 4 | `nl` | „level 1“ kleingeschrieben, de „Level 1“ groß | Zeile 1227 | Schreibweise angleichen? |
| 5 | `fr` | Deutsche Schultypen als Länderäquivalent plus Kürzel („Collège allemand (ObS)“, „Lycée allemand à filière générale (Gymnasium)“) | Zeile 108, Zeile 128 | Muster bestätigen? |
| 6 | `fr` | Titel von `vers` behält „(Versuchsprotokoll)“ in Klammern; andere Sprachen übersetzen ohne Zusatz | Zeile 951 | Klammerzusatz behalten oder streichen? |
| 7 | `en` | „4K“ statt der im Englischen üblichen Form „4Cs“; `fr`/`es`/`nl` nutzen „4C“ | Zeile 2449 | Konvention für `en` bestätigen? |
| 8 | `fr` | Schieberegler 2 heißt „Aides“, die rechte Seite spricht von „Outils numériques“ | Zeile 2712 | Begriff vereinheitlichen? |
| 9 | `es`/`nl` | `es`: „Jahrgang = curso (abrev. curso)“ (Zeile 2784) und „Kopplungs-Check = control de acoplamiento“ (Zeile 2773); `nl`: gemischte Anführungszeichen | Zeile 2108 | Begriffe und Zeichenkonvention prüfen? |

Hinweis: „Quelle“-Zeilen, „Jugend debattiert“ und Eigennamen bleiben bewusst deutsch. Das ist kein Befund.

## Vorschlag für die Freigabe-Reihenfolge

1. Entscheide die Spot-Checks 1–9 je Sprache.
2. Gib `#16` frei (Grundlage: Abschnitte 1, 3 und 4). Überfliege vor der Freigabe die 24 Formate außerhalb der Stichprobe.
3. Gib `#39` je Sprache frei (Grundlage: Abschnitte 2–8). Hake die vier Sprachzeilen und die Sammelzeile in `docs/review-checklist.md` ab. Dokumentiere Prüfer, Datum und Korrekturen je Freigabe.
4. Erweitere danach `APPROVED_LOCALES` in `src/i18n/locales.ts` je Sprache und folge dem Runbook in `docs/development.md`.

- Gate `#24` (Rechtstexte) bleibt eigenes Betreiber-Gate.
- Die Produktion zeigt derzeit nur Deutsch; Sprachentwürfe stehen auf Stage bereit.

## Abgrenzung: Was dieser Bericht nicht tut

- Keine Checklistenpunkte abgehakt.
- Keine Issues geschlossen (`#16` und `#39` bleiben offen).
- `APPROVED_LOCALES` in `src/i18n/locales.ts` unverändert (derzeit `de` allein).
- Keine Änderung an gesperrten Creator-Dateien (`src/creator/`, `tests/creator/`, `docs/creator/abnahme.md`).
- Kein Commit und kein Push. Dieses Dokument ist ein uncommitteter Entwurf.

## Protokoll

- Umgebung: macOS 27.3 (darwin 27.3.0, arm64), bash 3.2.57. Lokales Repository bei `2b58fb0147a9ffc2f9aa8e38ac1139a68bd65529`, Arbeitsbaum sauber.
- Nur Lesezugriffe auf `docs/review-synopsis-2026-12.md` und `docs/review-checklist.md` (gezielte Abschnittslesungen und Positions-Suchen). Exit-Code `0` bei allen Aufrufen.
- `npm run verify` besteht für den Prüfstand `2b58fb0` mit Exit `0` (PR #49, CI-Lauf `50342472402`, Node 22; siehe `docs/development.md`).
- Keine Code-Ausführung, keine Netzzugriffe, keine Schreibvorgänge außer dieser Datei.
