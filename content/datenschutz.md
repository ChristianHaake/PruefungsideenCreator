# Datenschutz

Stand: `2026-12-16` (Entwurf)

> **Entwurfshinweis:** Diese Datenschutzerklärung beschreibt das technische Verhalten des Basis-Frameworks und muss vor der öffentlichen Bereitstellung mit den vollständigen Betreiber- und Hosting-Angaben durch Christian Haake geprüft und freigegeben werden.

## 1. Verantwortlicher

Christian Haake
*(Anschrift vor Veröffentlichung gemäß Impressum ergänzen)*

E-Mail: [apps@haak3.de](mailto:apps@haak3.de)

## 2. Hosting und technische Verbindungsdaten

Die Webanwendung ist für die statische Bereitstellung über Cloudflare ausgelegt. Beim Aufruf der Webseite verarbeitet der Hosting-Anbieter technisch notwendige Verbindungsdaten (insbesondere IP-Adresse, Datum und Uhrzeit des Abrufs, angeforderte Datei/URL, HTTP-Statuscode sowie Browser- und Betriebssystemangaben), um die Anwendung sicher auszuliefern und vor Missbrauch zu schützen.

*(Rechtsgrundlage, Speicherdauer und Angaben zum Auftragsverarbeitungsvertrag vor Veröffentlichung durch den Betreiber ergänzen.)*

## 3. Verarbeitung von Projektinhalten

Alle in `PruefungsideenCreator` eingegebenen Texte, Strukturen und geöffneten `.pruefungsideen`-Projektdateien werden ausschließlich lokal in deinem Webbrowser verarbeitet. Die Anwendung überträgt keine Projektinhalte an Server des Betreibers oder an Dritte.

## 4. Lokale Speicherung im Browser (`localStorage`)

Die Anwendung setzt keine Tracking-Cookies ein, nutzt jedoch den lokalen Browserspeicher (`localStorage`) auf deinem Endgerät für die unmittelbare Funktion der App:

- `pic.project.v1`: Speichert den aktuellen Arbeitsstand lokal im Browser, damit Eingaben beim Neuladen erhalten bleiben.
- `pic.project.corrupt-backup.v1`: Sichert einmalig einen beschädigten lokalen Speicherstand, falls Daten beim Start nicht gelesen werden konnten.
- `pic.intro-seen.v1`: Merkt sich, ob das Einführungsbanner bereits geschlossen wurde.
- `pic.locale.v1`: Speichert eine manuell gewählte Oberflächensprache (sobald mehrere Sprachen aktiviert sind).

## 5. Cookies und Analyse

In der Standardkonfiguration des Repositories (`public/_headers`, `connect-src 'none'`) sind weder Drittanbieter-Analysewerkzeuge noch Hosting-Analytics oder direkte KI-APIs aktiv. Wenn du kopierte KI-Prompts in eine externe Schul-KI (z. B. telli, Fobizz, ChatGPT oder Claude) einfügst, erfolgt dies außerhalb dieser Webapp in deiner eigenen Verantwortung – gib dabei niemals personenbezogene Schülerdaten ein. Sofern der Betreiber vor Veröffentlichung cookieloses *Cloudflare Web Analytics* aktiviert, wird dieser Abschnitt vor dem Livegang entsprechend angepasst und geprüft.

## 6. Externe Links

Auf den Seiten *Hilfe*, *Kontakt* und *Unterstützen* sowie im Footer befinden sich normale externe Links zu:

- `haak3.de` (Projektübersicht weiterer Schul-Apps),
- *Atlassian* (optionale Formulare für Fehlermeldungen und Funktionswünsche),
- *Buy Me a Coffee* (freiwillige Unterstützung),
- *LinkedIn*, *Instagram* und *Threads* (externe Profile).

Es sind keine externen Widgets, Zählpixel oder Skripte dieser Dienste in die App eingebettet. Eine Datenübermittlung an den jeweiligen Anbieter findet erst statt, wenn du einen externen Link aktiv anklickst.

## 7. Löschung lokaler Daten

Du kannst lokal gespeicherte Projektdaten jederzeit innerhalb der Anwendung über `Projekt` → `Zurücksetzen` oder über die Website-Daten-Einstellungen deines Browsers löschen.

## 8. Rechte betroffener Personen

Hinsichtlich technisch verarbeiteter personenbezogener Daten (z. B. Server-Verbindungsdaten oder E-Mail-Anfragen an `apps@haak3.de`) bestehen nach Maßgabe der DSGVO Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Widerspruch sowie Beschwerde bei einer Datenschutzaufsichtsbehörde.
