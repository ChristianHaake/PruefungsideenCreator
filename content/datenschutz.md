# Datenschutz

## 1. Verantwortlicher

Verantwortlich für die Datenverarbeitung auf dieser Website:

Christian Haake  
Alte Ziegelei 7  
26197 Großenkneten  
Deutschland

E-Mail: [apps@haak3.de](mailto:apps@haak3.de)

## 2. Bereitstellung der Website und Hosting

Diese Webanwendung wird als statisches Webangebot über **Cloudflare Workers Assets** bereitgestellt.

Beim Aufruf der Website verarbeitet der Hosting-Anbieter technisch notwendige Verbindungsdaten (insbesondere IP-Adresse, Datum und Uhrzeit des Zugriffs, angeforderte Ressource/URL, HTTP-Statuscode sowie Browser- und Betriebssysteminformationen), um die Anwendung sicher, stabil und vor Missbrauch geschützt auszuliefern.

Die Verarbeitung erfolgt auf Grundlage von **Art. 6 Abs. 1 lit. f DSGVO**. Das berechtigte Interesse liegt in der sicheren, stabilen und effizienten Bereitstellung des Webangebots sowie im Schutz der technischen Infrastruktur.

**Anbieter des Hostings, DNS und Netzwerkschutzes:**  
Cloudflare Inc.  
101 Townsend St.  
San Francisco, CA 94107  
USA  
Datenschutzinformationen: [https://www.cloudflare.com/privacypolicy/](https://www.cloudflare.com/privacypolicy/)

## 3. Keine Web-Analyse und keine ausgehenden Laufzeitverbindungen

Cloudflare Web Analytics sowie sonstige Analyse- oder Trackingdienste sind für `pic.haak3.de` deaktiviert. Die Content-Security-Policy (`public/_headers`) unterbindet mit `connect-src 'none'` ausgehende Laufzeitverbindungen aus dem Anwendungscode.

## 4. Lokale Verarbeitung von Projektinhalten und Exporten

Alle in `PruefungsideenCreator` eingegebenen Texte, gewählten Filter, Merklisten-Einträge, geöffneten `.pruefungsideen`-Projektdateien sowie erzeugten Exportdateien (`.pruefungsideen`, `.md`, Druck-PDF, `.docx`, `.odt` und Feedbackbogen-Generator-JSON) werden ausschließlich lokal in deinem Browser verarbeitet. Projektinhalte werden nicht an den Betreiber oder an Dritte übermittelt.

Die Anwendung ruft keine KI-Schnittstellen auf. Auf `/hilfe` bereitgestellte KI-Skills (`.md`) und in der Werkstatt kopierbare Prompts sind rein lokale Textvorlagen. Wenn du kopierte Prompts in eine externe Schul-KI (z. B. telli, Fobizz, ChatGPT oder Claude) einfügst, geschieht dies außerhalb dieser Webanwendung in deiner eigenen Verantwortung – gib dort keine personenbezogenen Schülerdaten ein.

## 5. Lokale Speicherung im Browser (`localStorage`)

Die Anwendung setzt keine Werbe-, Marketing- oder Tracking-Cookies ein, nutzt jedoch den lokalen Browserspeicher (`localStorage`) auf deinem Endgerät für die unmittelbare Funktion der App:

- `pic.project.v1`: Speichert den aktuellen Arbeitsstand (Filter, Aufgaben-Remix, Merkliste) lokal im Browser, damit Eingaben beim Neuladen erhalten bleiben.
- `pic.project.corrupt-backup.v1`: Sichert einmalig einen nicht lesbaren lokalen Speicherstand vor einer Neuinitialisierung, damit keine Rohdaten unbemerkt verloren gehen.
- `pic.intro-seen.v1`: Merkt sich lokal, ob das Einführungsbanner geschlossen wurde.
- `pic.locale.v1`: Speichert die gewählte Oberflächensprache (`de`, `en`, `fr`, `es`, `nl`).

Diese lokalen Einträge bleiben ohne feste Ablauffrist auf deinem Endgerät gespeichert, bis du sie zurücksetzt oder über die Website-Daten deines Browsers löschst. Über `Projekt` → `Zurücksetzen` (mit Bestätigungsdialog) löschst du das aktuelle Projekt in diesem Browser; heruntergeladene Dateien auf deinem Gerät bleiben davon unberührt.

Soweit durch technische Infrastrukturkomponenten technisch notwendige Cookies gesetzt werden, erfolgt dies auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.

## 6. Externe Links und freiwillige Unterstützung

Auf den Informationsseiten sowie im Footer befinden sich normale externe Links zu:

- `haak3.de` und `fbg.haak3.de` (weitere freie Bildungsanwendungen),
- `github.com` (öffentliches Quellcode-Repository),
- *Atlassian* (optionale Formulare für Fehlermeldungen und Funktionsvorschläge),
- *Buy Me a Coffee* (freiwillige Unterstützung),
- *LinkedIn*, *Instagram* und *Threads* (externe Profile).

Es sind keine Skripte, Bilder, Zählpixel oder Widgets dieser Drittanbieter in die Anwendung eingebettet. Vor dem aktiven Anklicken eines externen Links werden über diese Website keine Daten an den jeweiligen Anbieter übertragen; nach dem Anklicken gelten dessen Datenschutzbestimmungen.

## 7. Datenübermittlung in Drittländer

Bei der Auslieferung über Cloudflare kann eine Verarbeitung technisch notwendiger Verbindungsdaten in den USA nicht ausgeschlossen werden. Cloudflare stützt internationale Datenübermittlungen nach eigenen Angaben auf geeignete Garantien, insbesondere Standardvertragsklauseln der Europäischen Kommission (Art. 46 DSGVO) bzw. das EU-US Data Privacy Framework, soweit anwendbar.

## 8. Rechte betroffener Personen

Hinsichtlich technisch verarbeiteter personenbezogener Daten (z. B. Verbindungsdaten beim Seitenaufruf oder E-Mail-Anfragen an `apps@haak3.de`) hast du im Rahmen der gesetzlichen Bestimmungen folgende Rechte:

- Recht auf Auskunft (Art. 15 DSGVO)
- Recht auf Berichtigung (Art. 16 DSGVO)
- Recht auf Löschung (Art. 17 DSGVO)
- Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)
- Recht auf Datenübertragbarkeit (Art. 20 DSGVO)
- Recht auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)

Zudem besteht ein Beschwerderecht bei einer Datenschutzaufsichtsbehörde (Art. 77 DSGVO).

## 9. Stand und Änderungen

Diese Datenschutzerklärung wird angepasst, wenn technische oder rechtliche Änderungen dies erfordern. Es gilt die jeweils auf dieser Website veröffentlichte Fassung.

Stand: `17. Dezember 2026`
