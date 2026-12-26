# Hulp

## Wat doet PruefungsideenCreator?

`PruefungsideenCreator` helpt docenten, vakgroepen en leerlingen om actuele examenideeën en competentiegerichte examenformaten direct in de browser te ontwerpen, te beoordelen en voor de schoolpraktijk voor te bereiden.

## Snelstart

1. Kies links het **schooltype**, het **vak**, de **jaargang** en optioneel de **curriculumcompetenties**.
2. Stel de **tijdsduur**, **sociale vorm**, **techniek**, **AI-rol (`K01`–`K04`)**, **aanspreekvorm voor leerlingen (`je` / `u`)** en de **schuifregelaars** in.
3. Controleer de **besluitindicatie** bovenaan, open passende kaarten uit de **37 examenformaten** en exporteer indien nodig een kant-en-klare **config v5 van de feedbackformulier-generator (`.json`)** voor [fbg.haak3.de](https://fbg.haak3.de/).
4. Gebruik de **opdrachtremix 5×4** om een bestaande opdracht lokaal om te bouwen of kopieer een **prompt voor de school-AI** (telli, Fobizz, ChatGPT, Claude – voer geen persoonsgegevens van leerlingen in).
5. Verzamel je keuze in **favorieten**, exporteer ze via `Exporteren` (Markdown `.md`, print-PDF, Word `.docx`, LibreOffice `.odt`) of bewaar de volledige stand via `Project` → `Project opslaan (.pruefungsideen)`.

## Werkwijze met de school-AI

In het gedeelte **AI-skills voor je school-AI** onder deze pagina staan twee skills om te kopiëren en te downloaden: de uitwerkingsskill voor opdrachtremix 5×4, beoordelingsraster en optionele `.pruefungsideen`-ontwerpen, en de configskill voor geldige `.pruefungsideen`-projectbestanden.

1. Kopieer de skill of download het `.md`-bestand en laad het in je school-AI.
2. Werk een opdracht uit met schooltype, vak, jaargang, thema, AI-rol en aanspreekvorm (`je` / `jullie` of `u`).
3. Importeer het gegenereerde `.pruefungsideen`-bestand via `Project` → `Project laden …`.

De skills zijn statische tekstbestanden; de app stuurt geen gegevens naar AI-diensten. Voer geen persoonsgegevens van leerlingen in externe AI-tools in.

## Projecten opslaan en openen

- **Automatische tussenopslag:** Wijzigingen worden lokaal in de browser opgeslagen (`localStorage`, sleutel `pic.project.v1`) zodat een onbedoelde herlaadactie geen invoer verliest.
- **Durabele back-up (`Project` → `Project opslaan`):** Downloadt het huidige project als versioned `.pruefungsideen`-bestand naar je apparaat. Gebruik projectbestanden voor blijvende back-ups of wisseling van apparaat.
- **Project openen (`Project` → `Project laden`):** Leest een eerder opgeslagen `.pruefungsideen`- of `.json`-projectbestand. De app controleert het bestand vóór het openen; als het beschadigd of ongeldig is, blijft je huidige werk ongewijzigd. Als er al invoer bestaat, vraagt de app om bevestiging voordat deze wordt overschreven.

## Gegevens verwijderen

Via `Project` → `Resetten` (met bevestigingsdialoog) verwijder je het huidige ontwerp en de lokale tussenopslag in deze browser. Gedownloade `.pruefungsideen`-bestanden op je apparaat blijven bestaan.

## Ondersteunde apparaten en bestanden

- Actuele versies van Chromium/Chrome, Edge, Firefox en Safari (desktop, tablet en smartphone vanaf `320` CSS-pixels breed).
- Projectbestanden in het formaat `.pruefungsideen` (JSON, schemaversie `2`; oudere bestanden van versie `1` worden bij het openen automatisch gemigreerd) tot `2 MB` bestandsgrootte.
- In privénavigatie of bij geblokkeerde webopslag werkt bewerken tijdens de geopende sessie; bewaar je resultaat vóór het sluiten van het tabblad via `Project` → `Project opslaan`.

## Feedback

- [Fout melden (Atlassian-formulier)](https://haak3.atlassian.net/jira/software/form/69a50efc-0474-445e-8f01-66eb6b747cc1)
- [Functie voorstellen (Atlassian-formulier)](https://haak3.atlassian.net/jira/software/form/50d4fc51-bff4-4e21-b46e-8fd987b90d24)

De feedbacklinks openen externe Atlassian-formulieren in een nieuw tabblad. Stuur geen persoonsgegevens van leerlingen of vertrouwelijke examenbestanden mee.

Voor algemene vragen en privacyvragen: [apps@haak3.de](mailto:apps@haak3.de).
