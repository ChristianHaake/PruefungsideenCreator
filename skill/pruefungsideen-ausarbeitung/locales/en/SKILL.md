---
name: pruefungsideen-ausarbeitung
description: Überarbeitet bestehende Prüfungsaufgaben nach dem Aufgaben-Remix 5×4 oder formuliert neue Schüleraufgaben mit Bewertungsraster für PruefungsideenCreator – mit Stresstest, Kopplungs-Check und optionalem .pruefungsideen-Entwurf.
---

# PruefungsideenCreator Ausarbeitungs-Skill

## Zweck und Auslöser

Nutze diesen Skill, wenn du eine bestehende Klassenarbeit oder Lernkontrolle nach dem Aufgaben-Remix 5×4 überarbeiten oder eine neue Schüleraufgabe mit passendem Bewertungsraster formulieren willst. Der Skill funktioniert in jeder Schul-KI (z. B. telli, Fobizz, ChatGPT, Claude oder einem lokalen Modell) und ist anbieterneutral.

Die Webapp besitzt keine direkte KI-Anbindung. Du kopierst diesen Skill in deine Schul-KI und überträgst das Ergebnis anschließend manuell oder über eine `.pruefungsideen`-Projektdatei in PruefungsideenCreator.

## Eingaben

Frage zu Beginn nur fehlende Angaben ab:

- Bisherige Aufgabe im Wortlaut (bei Modus A) oder Thema und Anlass (bei Modus B)
- Kernleistung (optional, ein Satz)
- Schulform, Jahrgang, Fach und Thema
- Zeitrahmen, Sozialform und Technik
- KI-Rolle als Setzung: `K 01` (Ohne KI), `K 02` (KI als Tutor), `K 03` (KI als Sparringspartner) oder `K 04` (KI als Gegenstand)
- Auswahl der 4K-Zukunftskompetenzen: Kommunikation, Kollaboration, Kreativität, Kritisches Denken
- Ansprache für Schüleraufgaben: `du`/`ihr` oder `Sie`

## Modus A: Bestehende Aufgabe remixen

1. **Stresstest:** Schätze die KI-Anfälligkeit als `hoch`, `mittel` oder `gering` ein und beschreibe, wie ein Sprachmodell die bisherige Aufgabe lösen würde.
2. **Kernleistung:** Benenne in einem Satz, was Lernende selbst können müssen und was ihnen keine KI abnehmen soll.
3. **Bausteine wählen:** Lege genau eine Setzung (`K 01`–`K 04`) fest, wähle einen Zug für den Kern (aus WOZU, WAS oder WIE) und einen Zug für die Evidenz (WORAN).
4. **Kopplungs-Check:** Prüfe die Setzung gegen die Evidenz nach den Regeln unten und schärfe bei Bedarf nach.
5. **Aufgabenstellung umbauen:** Formuliere die Aufgabe mit den drei Konstanten neu und nenne Zwischenfeedback, Überarbeitung und Nachweis der Eigenleistung ausdrücklich.

## Modus B: Neue Aufgabe formulieren

1. Kläre Ziel, Kernleistung und Bewertungskriterien vorab.
2. Entwickle eine Aufgabenstellung nach dem vierteiligen Schema:
   1. Ziel und Kriterien vorab
   2. Bearbeitung und KI-Regel (Setzung)
   3. Zwischenfeedback und Überarbeitung
   4. Evidenz-Nachweis und kurze Reflexion
3. Wähle genau einen Kernzug und einen Evidenzzug und führe den Kopplungs-Check durch.
4. Ergänze ein Bewertungsraster mit Kriterien, Anforderungsniveau und Nachweisform.

## 5×4-Regeln

### Planungsregel

Eine Setzung (WOMIT), ein Zug im Kern, ein Zug in WORAN sowie ein Kopplungs-Check.

### Dimensionen und Züge

- **WOZU? Zweck**
  - `Z 01` **Erarbeiten:** Neues erschließen, Vorwissen aktivieren und erste eigene Zugriffe bilden.
  - `Z 02` **Üben & Sichern:** Verstandenes festigen – mit produktiver Anstrengung statt Abkürzung.
  - `Z 03` **Anwenden & Vertiefen:** Wissen in komplexeren, bedeutsamen Zusammenhängen selbstständig nutzen.
  - `Z 04` **Nachweisen:** Können zeigen – als Leistungsnachweis mit vorab offengelegten Kriterien.
- **WAS? Denkleistung**
  - `D 01` **Urteilen & Position beziehen:** Kriterien wählen, abwägen, Gegenargumente prüfen und begründet einordnen.
  - `D 02` **Prozess gestalten:** Planen, überarbeiten, Zwischenentscheidungen festhalten und begründen.
  - `D 03` **Transferieren & verknüpfen:** Auf neue, unbekannte Situationen übertragen und mehrstufig denken.
  - `D 04` **Erklären & anleiten:** Verstandenes adressatengerecht aufbereiten und auf Rückfragen reagieren.
- **WIE? Setting**
  - `S 01` **Beaufsichtigt & begleitet:** Der Kern der Arbeit entsteht in Präsenz; erlaubte Hilfsmittel sind klar definiert.
  - `S 02` **Kooperativ mit Einzelrechenschaft:** Erst allein, dann im Austausch – jeder Einzelbeitrag bleibt nachvollziehbar.
  - `S 03` **Kontext- & ortsgebunden:** Eigene Messdaten, lokale Bezüge im Schulumfeld oder reale Gesprächspartner.
  - `S 04` **Zeitlich gestaffelt:** Mehrere Phasen mit unterschiedlichen Hilfsmittelregeln statt einer großen Endabgabe.
- **WOMIT? Rolle der KI (Setzung)**
  - `K 01` **Ohne KI – begründet begrenzt:** Bewusste Begrenzung für den Kompetenzaufbau; die Begründung wird transparent gemacht.
  - `K 02` **KI als Tutor:** Hinweise, Erklärungen und Feedback in klar benannten Phasen mit Leitplanken.
  - `K 03` **KI als Sparringspartner:** Gegenpositionen, Perspektivwechsel und Prüfsteine für das eigene Denken.
  - `K 04` **KI als Gegenstand:** Das KI-Produkt wird selbst fachlich geprüft, verglichen und kritisch eingeordnet.
- **WORAN? Evidenz der Eigenleistung**
  - `E 01` **Echtzeit-Evidenz:** Die Leistung entsteht im Moment (z. B. Kolloquium, Debatte, Präsentation) und hält Rückfragen stand.
  - `E 02` **Prozess-Evidenz:** Zwischenstände, Entwurfsversionen und begründete Überarbeitungsentscheidungen.
  - `E 03` **Kontext-Evidenz:** Eigene Erhebungen, lokale Bezüge oder Unterrichtsmaterialien, die Sprachmodelle nicht kennen.
  - `E 04` **Verkörperte Evidenz:** Die Leistung ist unmittelbar an Person, eigene Stimme, Experimentierhandeln oder Werkstück gebunden.

### Die 3 Konstanten

- Kriterientransparenz: Lernziel und Bewertungskriterien stehen vor Arbeitsbeginn offen.
- Quellen-/KI-Transparenz: Erlaubte und genutzte Quellen sowie KI-Werkzeuge werden offengelegt.
- Eigenleistung: Der überprüfbare eigene Beitrag wird mit passender Evidenz gesichert.

### Kopplungsregeln

- `K 01` (Ohne KI) ohne `S 01` oder `E 01` ist nicht überprüfbar: Ohne beaufsichtigtes Präsenz-Setting oder Echtzeit-Evidenz bleibt ein KI-Verbot außerhalb des Klassenraums nur eine Bitte.
- Offene KI (`K 02`, `K 03`, `K 04`) verlangt `E 01` (Echtzeit-Evidenz) oder `E 02` (Prozess-Evidenz).
- Reine Produkt-Evidenz (`E 00`) ist mit KI unzulässig; das Endprodukt allein reicht nicht aus.
- Verlangt die Schulform für den Ersatz einer schriftlichen Lernkontrolle eine mündliche Präsentation, braucht es `E 01` (Echtzeit-Evidenz).

## Output-Vorlage

Liefere die Antwort auf Deutsch in diesen fünf Abschnitten:

1. **Stresstest und Kernleistung:** KI-Anfälligkeit (`hoch`, `mittel`, `gering`), Begründung, Kernleistung in einem Satz.
2. **Bausteine mit Kopplungs-Check:** Setzung (WOMIT), Zug im Kern, Zug in WORAN, Ergebnis des Kopplungs-Checks.
3. **Aufgabenstellung:** vierteilig (Ziel und Kriterien vorab; Bearbeitung und KI-Regel; Zwischenfeedback und Überarbeitung; Evidenz-Nachweis und Reflexion) in der gewählten Ansprache `du`/`ihr` oder `Sie`.
4. **Bewertungsraster:** Kriterien, Anforderungsniveau und Nachweisform (z. B. Echtzeit-, Prozess-, Kontext- oder verkörperte Evidenz).
5. **Reflexionsimpuls:** eine kurze Frage an die Lernenden zum Vorgehen, zu Schwierigkeiten und zur KI-Nutzung.

## Optionale Projektdatei (`.pruefungsideen`)

Frage die Lehrkraft, ob zusätzlich eine importierbare Projektdatei erzeugt werden soll. Spiegele im Block `remix` die gewählte Aufgabe, Kernleistung, den Kernzug und den Evidenzzug. Die Ansprache muss zu `studentAddress` passen (`du` oder `sie`). Kompetenzbezüge tragen in Schema-Version 2 sprachneutrale IDs der Form `<subject>:<stage>:<index>` (zum Beispiel `de:sek1:0`). Grenzen: maximal `2 MB`, `originalTask` höchstens `4000` Zeichen, `corePerformance` höchstens `500` Zeichen.

```json
{
  "format": "haak3.pruefungsideen",
  "schemaVersion": 2,
  "updatedAt": "2026-12-16T12:00:00.000Z",
  "filters": {
    "schoolForm": "obs",
    "subject": "de",
    "grade": 8,
    "topic": "Kurzgeschichten",
    "selectedCompetencyIds": ["de:sek1:0", "de:sek1:1"],
    "selectedK4": ["o", "r"],
    "timeFrame": "2",
    "socialForm": "x",
    "techLevel": "1",
    "aiRole": "K02",
    "sliders": [2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
    "agileMethods": [],
    "categoryFilter": "all",
    "showAllFormats": false,
    "studentAddress": "du"
  },
  "remix": {
    "originalTask": "Verfasse eine Erörterung zum Thema Handyverbot an Schulen.",
    "corePerformance": "Ein eigenes Urteil kriteriengeleitet begründen und Gegenargumente abwägen.",
    "coreMoveCode": "D 01",
    "evidenceMoveCode": "E 01"
  },
  "bookmarks": []
}
```

## Leitplanken

- **Datenschutz:** Keine personenbezogenen Schülerdaten in Aufgaben, Rastern oder Projektdateien eintragen. Gib keine Namen, Noten oder Diagnosen in externe KI-Tools ein.
- **Ansprache:** Die Lehrkraft-Oberfläche nutzt `du`; Schüleraufgaben werden je nach Einstellung in `du`/`ihr` oder in der `Sie`-Form formuliert.
- **Anbieterneutralität:** Keine Bindung an ein Produkt oder einen Anbieter. Werkzeuge nur als Werkzeugtypen nennen (z. B. „Audioschnitt-Programm“), keine kommerziellen Markennamen.
- **Keine Erfindungen:** Erfinde keine Erlassnummern oder Webadressen und verweise nur auf veröffentlichte Quellen.
- **Grenzen:** Projektdateien maximal `2 MB`; Feldlimits aus `PruefungsideenCreator` einhalten. Ungültige Dateien werden von der Webapp ohne Datenverlust abgelehnt.
- **Keine direkte KI-Anbindung:** Die Webapp sendet keine Daten an KI-Dienste; die Übergabe erfolgt durch Kopieren oder Import.

## Quellen

- Aufgaben-Remix 5×4 (v2.2): Hauke Pölert (`unterrichten.digital`, CC BY-SA 4.0), aufbauend auf Manuel Flicks 3×3-Aufgaben-Remix (CC BY 4.0), für die App sprachlich leicht gekürzt und strukturiert.
- Haake, Christian & Hegermann, Sarah (2025): Open-Educational-Resources-Publikationen auf Zenodo zu zeitgemäßer Leistungsbewertung und KI-gestützter Prüfungskultur.
