# Privacy

Deze Nederlandse vertaling is door AI gemaakt. Alleen de Duitse versie is juridisch bindend. [Duitse versie openen](/datenschutz?lang=de)

## 1. Verwerkingsverantwoordelijke

Verantwoordelijk voor de gegevensverwerking op deze website:

Christian Haake  
Alte Ziegelei 7  
26197 Großenkneten  
Duitsland

E-mail: [apps@haak3.de](mailto:apps@haak3.de)

## 2. Beschikbaarstelling van de website en hosting

Deze webapplicatie wordt als statisch webaanbod geleverd via **Cloudflare Workers Assets**.

Bij het oproepen van de website verwerkt de hostingaanbieder technisch noodzakelijke verbindingsgegevens (met name IP-adres, datum en tijdstip van toegang, opgevraagde bron/URL, HTTP-statuscode en browser- en besturingssysteemgegevens) om de applicatie veilig, stabiel en beschermd tegen misbruik uit te leveren.

De verwerking vindt plaats op grond van **art. 6 lid 1 sub f AVG**. Het gerechtvaardigd belang ligt in de veilige, stabiele en efficiënte levering van het webaanbod en de bescherming van de technische infrastructuur.

**Aanbieder van hosting, DNS en netwerkbeveiliging:**  
Cloudflare Inc.  
101 Townsend St.  
San Francisco, CA 94107  
VS  
Privacybeleid: [https://www.cloudflare.com/privacypolicy/](https://www.cloudflare.com/privacypolicy/)

## 3. Geen webanalyse en geen uitgaande runtimeverbindingen

Cloudflare Web Analytics en overige analyse- of trackingdiensten zijn voor `pic.haak3.de` uitgeschakeld. Het Content Security Policy (`public/_headers`) dwingt `connect-src 'none'` af en blokkeert uitgaande netwerkverbindingen vanuit de applicatiecode.

## 4. Lokale verwerking van projectinhoud en exports

Alle in `PruefungsideenCreator` ingevoerde teksten, gekozen filters, favorieten, geopende `.pruefungsideen`-projectbestanden en gegenereerde exportbestanden (`.pruefungsideen`, `.md`, print-PDF, `.docx`, `.odt` en Feedbackbogen-Generator-JSON) worden uitsluitend lokaal in je browser verwerkt. Projectinhoud wordt niet naar de beheerder of naar derden verzonden.

De applicatie roept geen AI-interfaces aan. De op `/hilfe` aangeboden AI-skills (`.md`) en kopieerbare prompts zijn puur lokale tekstsjablonen. Wanneer je gekopieerde prompts in een externe school-AI (bijv. telli, Fobizz, ChatGPT of Claude) plakt, gebeurt dit buiten deze webapplicatie onder je eigen verantwoordelijkheid – voer daar geen persoonsgegevens van leerlingen in.

## 5. Lokale opslag in de browser (`localStorage`)

De applicatie plaatst geen advertentie-, marketing- of trackingcookies, maar gebruikt lokale browseropslag (`localStorage`) op je apparaat voor de directe werking van de app:

- `pic.project.v1`: slaat de huidige werkstand (filters, opdrachtremix, favorieten) lokaal op zodat invoer bij herladen behouden blijft.
- `pic.project.corrupt-backup.v1`: bewaart eenmalig een onleesbare lokale opslagstand vóór herinitialisatie zodat ruwe gegevens niet ongemerkt verloren gaan.
- `pic.intro-seen.v1`: onthoudt lokaal of de introductiebanner is gesloten.
- `pic.locale.v1`: slaat de gekozen interfacetalen (`de`, `en`, `fr`, `es`, `nl`) op.

Deze lokale gegevens blijven zonder vaste vervaldatum op je apparaat bewaard totdat je ze reset of via de websitegegevens van je browser verwijdert. Via `Project` → `Resetten` (met bevestiging) verwijder je het huidige project in deze browser; gedownloade bestanden op je apparaat blijven onaangetast.

Voor zover door technische infrastructuurcomponenten technisch noodzakelijke cookies worden geplaatst, berust dit op het gerechtvaardigd belang conform art. 6 lid 1 sub f AVG.

## 6. Externe links en vrijwillige ondersteuning

Op de informatiepagina’s en in de footer staan gewone externe links naar:

- `haak3.de` en `fbg.haak3.de` (andere vrije onderwijsapps),
- `github.com` (openbare broncoderepository),
- *Atlassian* (optionele formulieren voor foutmeldingen en functiewensen),
- *Buy Me a Coffee* (vrijwillige ondersteuning),
- *LinkedIn*, *Instagram* en *Threads* (externe profielen).

Er zijn geen scripts, afbeeldingen, trackingpixels of widgets van deze derden in de applicatie ingebed. Vóór een actieve klik op een externe link worden geen gegevens naar de betreffende aanbieder verzonden; na het klikken geldt diens privacybeleid.

## 7. Doorgifte van gegevens naar derde landen

Bij levering via Cloudflare kan verwerking van technisch noodzakelijke verbindingsgegevens in de VS niet worden uitgesloten. Volgens Cloudflare berusten internationale doorgiften op passende waarborgen, met name modelcontractbepalingen van de Europese Commissie (art. 46 AVG) of het EU-US Data Privacy Framework voor zover van toepassing.

## 8. Rechten van betrokkenen

Met betrekking tot technisch verwerkte persoonsgegevens (bijv. verbindingsgegevens of e-mailvragen aan `apps@haak3.de`) heb je volgens de AVG de volgende rechten:

- Recht op inzage (art. 15 AVG)
- Recht op rectificatie (art. 16 AVG)
- Recht op gegevenswissing (art. 17 AVG)
- Recht op beperking van de verwerking (art. 18 AVG)
- Recht op overdraagbaarheid van gegevens (art. 20 AVG)
- Recht van bezwaar (art. 21 AVG)

Daarnaast heb je het recht een klacht in te dienen bij een toezichthoudende autoriteit (art. 77 AVG).

## 9. Stand en wijzigingen

Deze privacyverklaring wordt aangepast wanneer technische of juridische wijzigingen dat vereisen. De op deze website gepubliceerde actuele versie is van toepassing.

Stand: `17 december 2026`
