# Over PruefungsideenCreator

## Doel

`PruefungsideenCreator` is een gratis onderwijsapp uit de `haak3`-webappfamilie. De app helpt docenten, opleidingsinstituten en vakgroepen in alle regio’s en schooltypen om alternatieve examenformaten didactisch, juridisch en qua beoordeling goed onderbouwd te plannen (met de Nedersaksische besluiten als concreet referentievoorbeeld).

## Werking en privacy

- **Zonder aanmelding:** Alle kernfuncties zijn direct in de browser zonder account beschikbaar.
- **Lokale verwerking:** Je ontwerpen worden lokaal in de browser bewerkt en tussenopslagen. Er is geen serverdatabase voor projecten en geen directe AI-API-koppeling.
- **Open projectformaat, documentexports & FBG-export:** Projecten kunnen altijd als versioned `.pruefungsideen`-bestand en als Markdown (`.md`), print-PDF, Word (`.docx`) of LibreOffice (`.odt`) worden bewaard; elk examenformaat biedt daarnaast een kant-en-klare **Feedbackbogen-Generator-export (config v5 `.json`)** voor [fbg.haak3.de](https://fbg.haak3.de/).
- **AI-skills in het hulpgedeelte:** Twee statisch gebundelde tekstbestanden (`skill/pruefungsideen-ausarbeitung/SKILL.md` en `skill/pruefungsideen-config/SKILL.md`) kunnen op `/hilfe` worden gekopieerd of als `.md` gedownload. Ze werken aanbiederneutraal in elke school-AI; de app roept geen AI-interface aan.

## Open source en licenties (dubbele licentie)

- **Broncode van de webapp:** **GNU General Public License v3.0 only (`GPL-3.0-only`)**.
  Bronrepository: `https://github.com/ChristianHaake/PruefungsideenCreator`
- **Vakinhoudelijke OER-inhoud en modeladaptaties:** **Creative Commons Attribution-ShareAlike 4.0 International (`CC BY-SA 4.0`)**. Daartoe behoren ook de aangepaste OER-delen in de AI-skills (opdrachtremix 5×4); de app-broncode blijft `GPL-3.0-only`.

### Bronnen & verwijzingen

- **Opdrachtremix 5×4 (v2.2):** Aangepast naar Hauke Pölert (*unterrichten.digital*, `CC BY-SA 4.0`), gebaseerd op Manuel Flicks 3×3-opdrachtremix (`CC BY 4.0`).
- **Didactische grondslagen & AI-instellingen:** Haake, Christian & Hegermann, Sarah (2025): Open Educational Resources-publicaties op Zenodo (onder meer actuele toetsing en AI-ondersteunde examencultuur).
- **Juridisch referentiekader:** Overregionaal en internationaal bruikbaar; de algemene en uitvoeringsbesluiten van het Nedersaksische ministerie van Onderwijs (VORIS-stand) dienen als concreet referentievoorbeeld.

## Verantwoordelijk

Een project van Christian Haake ([haak3.de](https://haak3.de/)).

Contact voor vragen en opmerkingen: [apps@haak3.de](mailto:apps@haak3.de).
