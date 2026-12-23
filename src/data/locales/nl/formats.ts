import type { FormatsOverlay } from '../overlayTypes';

/**
 * Format-Overlay nl (#32): vollstaendige niederlaendische Fachtexte fuer
 * alle 37 Formate des deutschen Kanon-Katalogs.
 */
export const formatsOverlay: FormatsOverlay = {
  rede: {
    title: 'Een toespraak schrijven',
    shortDescription:
      'Leerlingen schrijven een toespraak die past bij de situatie en het publiek (bijv. parlementaire toespraak, pleitrede, feestrede of impulsrede), onderbouwen haar met vakinhoudelijke argumenten en brengen haar vrij over.',
    mediaCompetence: 'Produceren en presenteren',
    taskDu:
      'Schrijf een toespraak over {T} voor een concreet publiek (bijv. schoolvergadering, gemeenteraad of jongerenparlement). Onderbouw je standpunt met minstens drie vakinhoudelijk gedekte argumenten, zet retorische middelen bewust in en breng de toespraak vrij over aan de hand van steekkaarten.',
    taskSie:
      'Schrijft u een toespraak over {T} voor een concreet publiek (bijv. gemeenteraad, vakcongres of parlementsdebat). Onderbouwt u uw standpunt met minstens drie vakinhoudelijk gedekte argumenten, zet u retorische middelen bewust in en brengt u de toespraak vrij over aan de hand van steekkaarten.',
    variants:
      'Pro- en contra-paren; historische rollentoespraak vanuit een bronperspectief; optioneel video-opname in plaats van live voordracht; AI hooguit voor criteriageleide feedback op het eigen concept.',
    steps: [
      'Redeaanleiding, rol, doelpubliek en beoordelingscriteria samen verhelderen.',
      'Zakelijke argumenten en bewijsstukken uitzoeken en mogelijke tegenargumenten verzamelen.',
      'Toespraakmanuscript ontwerpen met instap, argumentatieopbouw, retorische middelen en slotoproep.',
      'In kleine groepjes peerfeedback opvragen en het manuscript verdichten tot steekkaarten.',
      'De toespraak live brengen (of opnemen) en in een kort gesprek één vervolgvraag uit het publiek beantwoorden.',
    ],
    example:
      'Politiek-economie / Duits, jaargang 9: toespraak van drie minuten voor het fictieve gemeenteparlement over de herinrichting van de binnenstad – ingediend worden toespraakschetsen, bronnenlijst en herwerkingsnotitie; beoordeeld worden manuscript en vrije voordracht.',
    subjectHints: {
      de: 'Duits: een politieke of literaire toespraak vormgeven en retorische strategieën reflecteren.',
      fs: 'Moderne vreemde talen: Persuasive Speech (bijv. Debate Club / UN Youth Assembly) in de doeltaal.',
      gesch: 'Geschiedenis: historische beslissingstoespraak op basis van bronnen (met kritische duiding).',
      pol: 'Politiek: motietoespraak in de gemeente- of jongerenraad.',
      pw: 'Politiek-economie: standpuntbepaling tijdens een openbare hoorzitting.',
      we: 'Godsdienst / waarden en normen: ethische impulsrede over een maatschappelijk dilemma.',
    },
    tools: [
      'Steekkaarten (analoog)',
      'Tekstverwerking',
      'optioneel audio- of video-opname voor zelfcontrole',
    ],
    productCriteria: [
      'Vakinhoudelijke juistheid en draagkracht van de argumenten',
      'Duidelijke afstemming op publiek en situatie',
      'Logische opbouw en doeltreffende inzet van retorische middelen',
      'Vrije, betrokken voordracht met passende stemvoering',
      'Zelfverzekerd reageren op een vervolgvraag',
    ],
    fbgCustomCriteria: [
      { id: 'pic_rede_adressatenbezug', label: 'duidelijke afstemming op publiek en situatie' },
      { id: 'pic_rede_argumente', label: 'vakinhoudelijk belastbare argumenten en bewijsstukken' },
      { id: 'pic_rede_vortrag', label: 'kloppende, vrije voordracht aan de hand van steekkaarten' },
    ],
  },
  kip: {
    title: 'Fictieve dialogen met een AI-persona',
    shortDescription:
      'Leerlingen voeren een voorbereid vakinterview met een AI-persona (historische positie, literair personage of vakexpert) en toetsen de AI-antwoorden bronnenkritisch.',
    mediaCompetence: 'Analyseren en reflecteren',
    taskDu:
      'Bereid minstens vijf verdiepende leidvragen over {T} voor en voer een interview met een duidelijk omschreven AI-persona. Toets daarna elk AI-antwoord aan betrouwbare vakbronnen, markeer minstens twee vereenvoudigingen, anachronismen of fouten en verbeter ze met onderbouwing.',
    taskSie:
      'Bereidt u minstens vijf verdiepende leidvragen over {T} voor en houdt u een interview met een duidelijk omschreven AI-persona. Toetst u daarna elk AI-antwoord aan betrouwbare vakbronnen, markeert u minstens twee vereenvoudigingen, anachronismen of fouten en verbetert u deze met onderbouwing.',
    variants:
      'De systeemprompt van de persona wordt door de leerkracht gegeven of door de leerlingen zelf uit bronnen geconstrueerd; afsluitend een kort evaluatiegesprek van drie minuten.',
    steps: [
      'De vakinhoudelijke achtergrond verwerken en criteria voor goede leidvragen en bronnenkritiek afspreken.',
      'De rollenprompt doornemen (of zelf uit vakbronnen ontwerpen) en vijf gerichte interviewvragen formuleren.',
      'Het gesprek voeren met het privacyconforme school-AI-systeem en gericht doorvragen.',
      'Het chatverslag exporteren en elke uitspraak zin voor zin toetsen aan schoolboek, bronnen of vakliteratuur.',
      'Een feitencheck-commentaar schrijven plus reflectie op blinde vlekken en vertekeningen van het taalmodel.',
    ],
    example:
      'Geschiedenis, jaargang 9 (industrialisatie): interview met een door AI gesimuleerde fabriekseigenaar rond 1870 – de leerlingen leggen aan de hand van echte bronteksten bloot waar het taalmodel hedendaagse begrippen uit het arbeidsrecht anachronistisch gebruikt.',
    subjectHints: {
      de: 'Duits: een bijfiguur uit een roman bevragen over motieven en open plekken en dit tekstueel onderbouwen.',
      fs: 'Moderne vreemde talen: het interview in de doeltaal voeren en culturele stereotypen van de AI analyseren.',
      gesch: 'Geschiedenis: tijdgenootlijke perspectieven simuleren en anachronismen bronnenkritisch aantonen.',
      nw: 'Natuurwetenschappen: historische onderzoekers (bijv. Bohr, Curie) bevragen over modelopvattingen en hun grenzen.',
      we: 'Godsdienst / waarden en normen: filosofische posities (bijv. Kant versus utilitarisme) toetsen aan een concrete casus.',
    },
    tools: [
      'privacyconforme toegang tot school-AI (zonder volledige namen van leerlingen)',
      'tekstverwerking met commentaarmogelijkheid',
      'bronnen en vakliteratuur',
    ],
    sisterAppNote: 'Ondersteunt het gestructureerd voorbereiden van gespreksleidraden.',
    didacticWarning:
      'Geen persoonsgegevens invoeren. AI-persona’s geven waarschijnlijkheidsuitspraken, geen historische originele bronnen – de feitencheck is de eigenlijke prestatie-evidentie.',
    productCriteria: [
      'Vakinhoudelijke diepte en precisie van de leidvragen',
      'Grondige bronvergelijking en trefzekerheid bij het blootleggen van AI-onnauwkeurigheden',
      'Navolgbare documentatie van prompts en chatverloop',
      'Reflecterende duiding van mogelijkheden en grenzen van de AI-simulatie',
    ],
  },
  fig: {
    title: 'Literaire figuren en fictieve tijdgenoten genereren met AI',
    shortDescription:
      'Op basis van geanalyseerde primaire teksten of bronnen reconstrueren leerlingen een literair personage of een getypeerde historische sociale figuur, zetten die in een medium om en onderbouwen elke vormgevingskeuze.',
    mediaCompetence: 'Produceren en presenteren',
    taskDu:
      'Werk vanuit de teksten en bronnen over {T} een precies personageprofiel uit. Schrijf een innerlijke monoloog of perspectieftekst, genereer een passend personagebeeld (optioneel met ingesproken monoloog) en onderbouw elk inhoudelijk en visueel detail in een bronnencommentaar.',
    taskSie:
      'Werkt u vanuit de teksten en bronnen over {T} een precies personageprofiel uit. Schrijft u een innerlijke monoloog of perspectieftekst, genereert u een passend personagebeeld (optioneel met ingesproken monoloog) en onderbouwt u elk inhoudelijk en visueel detail in een bronnencommentaar.',
    variants:
      'Ook zonder video-animatie uitvoerbaar: AI-gegenereerd portret met zelf ingesproken audiospoor en kritische beeld-bronnenvergelijking (Wat heeft de beeldgenerator foutief of stereotype weergegeven?).',
    steps: [
      'Primaire teksten of historische bronnen uitwerken en kenmerken (taal, kleding, ruimte, conflict, houding) met bewijsplaatsen vastleggen.',
      'De monoloogtekst zelfstandig schrijven en in de peerreview toetsen op tekst- respectievelijk brontrouw.',
      'De beeldprompt onderbouwd ontwikkelen, het personagebeeld genereren en AI-beeldfouten (anachronismen, stereotypen) vastleggen.',
      'De monoloog zelf inspreken of mediaal samenvoegen en het resultaat duidelijk markeren als synthetische reconstructie.',
      'Het product met bewijsapparaat en bronnenethische reflectie presenteren.',
    ],
    example:
      'Duits, jaargang 10 (burgerlijk treurspel): monoloog van een bijfiguur bij een sleutelplaats – beeldprompt, afgekeurde foutieve AI-beelden en tekstcitaten worden in een begeleidend dossier tegenover elkaar gezet.',
    subjectHints: {
      de: 'Duits: de personagekarakteristiek vertalen naar beeldprompt, monoloog en tekstbewijzen.',
      fs: 'Moderne vreemde talen: Character Monologue bij een lectuur met onderbouwend commentaar in de doeltaal.',
      gesch: 'Geschiedenis: een getypeerde sociale figuur (bijv. handwerksgezel 1848) reconstrueren en AI-geschiedbeelden deconstrueren.',
      ku: 'Beeldende kunst: epoche-typische beeldkenmerken in prompts vertalen en afwijkingen van de beeld-AI analyseren.',
    },
    tools: [
      'Tekstverwerking',
      'privacyconforme beeldgenerator',
      'audio-opname (bij voorkeur de eigen stem)',
    ],
    didacticWarning:
      'Let op bronnenethiek: animeer geen echte slachtoffers van het nationaalsocialisme of bestaande vervolgde personen als AI-deepfakes. Synthetische media moeten zichtbaar als AI-reconstructie gemarkeerd worden.',
    productCriteria: [
      'Tekst- en brontrouw van alle personagedetails (bewijsapparaat)',
      'Diepte van de perspectiefinname in de zelf geschreven monoloog',
      'Onderbouwde promptontwikkeling en kritische analyse van AI-weergavefouten',
      'Transparante markering als synthetisch leerproduct',
    ],
  },
  kis: {
    title: 'AI-ondersteunde standpuntbepaling over een thema',
    shortDescription:
      'Leerlingen werken een gefundeerde argumentatieve standpuntbepaling uit, zetten AI gericht in als bron van ideeën of tegenargumenten en tonen hun eigen afwegingsbeslissingen aan.',
    mediaCompetence: 'Analyseren en reflecteren',
    taskDu:
      'Schrijf een onderbouwde standpuntbepaling over een strijdvraag uit {T}. Gebruik het vrijgegeven AI-instrument om argumenten of tegenposities te verzamelen, toets hun stevigheid aan het lesmateriaal en documenteer in het besluitenverslag welke AI-impulsen je hebt overgenomen, omgebouwd of verworpen – en waarom.',
    taskSie:
      'Schrijft u een onderbouwde standpuntbepaling over een strijdvraag uit {T}. Gebruikt u het vrijgegeven AI-instrument om argumenten of tegenposities te verzamelen, toetst u hun stevigheid aan het vakmateriaal en documenteert u in het besluitenverslag welke AI-impulsen u hebt overgenomen, omgebouwd of verworpen – en waarom.',
    variants:
      'In twee fasen in de klas: eerst een eigen ruwe schets zonder AI (15 min.), daarna een AI-sparringfase (20 min.) en een zelfstandige uitwerking met een lokaal voorbeeld.',
    steps: [
      'De strijdvraag analyseren en vooraf het eigen eerste standpunt schetsen.',
      'AI gericht bevragen over tegenargumenten, blinde vlekken of indelingsvarianten.',
      'AI-voorstellen feitelijk toetsen en verrijken met concrete verwijzingen naar de les of de lokale context.',
      'De standpuntbepaling zelfstandig uitschrijven (geen ongecommentieerd kopiëren van AI-alinea’s).',
      'Een kort besluitenverslag invullen: gebruikte prompts, verworpen AI-uitspraken en de onderbouwing van het eigen oordeel.',
    ],
    example:
      'Politiek-economie, jaargang 10 („kiesleeftijd 16 bij gemeenteraads- en deelstaatverkiezingen?”): na een eigen theseschets laten de leerlingen drie tegenargumenten genereren, weerleggen deze of wegen ze af met cijfers uit de les en documenteren hun keuze.',
    subjectHints: {
      de: 'Duits: materiaalgestuurd argumenteren met een gedocumenteerde AI-tegenleesstap.',
      fs: 'Moderne vreemde talen: Comment / Opinion Essay – woord- en argumentvoorstellen van AI kritisch filteren.',
      pol: 'Politiek / politiek-economie: controversiële wetsvoorstellen afwegen en lokale voorbeelden toevoegen.',
      gesch: 'Geschiedenis: het historische feiten- en waardeoordeel aanscherpen tegenover algemene AI-samenvattingen.',
      we: 'Godsdienst / waarden en normen: ethische oordeelsvorming met gecontroleerde perspectiefwissel.',
      inf: 'Informatica: maatschappelijke gevolgen van algoritmische systemen beoordelen.',
    },
    tools: [
      'vrijgegeven school-AI-assistent',
      'tekstverwerking',
      'gestructureerd prompt- en besluitenverslag',
    ],
    productCriteria: [
      'Logische samenhang, differentiatie en bewijsdichtheid van het eigen oordeel',
      'Zelfstandige overdracht naar lesmateriaal of concrete voorbeelden',
      'Kritische toetsing in plaats van ongecontroleerde overname van AI-voorstellen',
      'Volledig en navolgbaar besluitenverslag over het AI-gebruik',
    ],
  },
  diy: {
    title: 'DIY-klassenwerk',
    shortDescription:
      'Leerlingen ontwikkelen individueel of in tweetallen een eigen klassenwerk over alle drie de opdrachtniveaus (Anforderungsbereiche I–III), inclusief modeloplossing, verwachtingshorizon en didactische onderbouwing.',
    mediaCompetence: 'Problemen oplossen en handelen',
    taskDu:
      'Ontwerp (alleen of in duo) een klassenwerk over {T} met minstens drie deelopdrachten uit de niveaus I, II en III. Maak een volledige modeloplossing met puntenverdeling, onderbouw jullie opdrachtkeuze en test minstens één opdracht bij een proefronde met medeleerlingen.',
    taskSie:
      'Ontwerpt u (individueel of in duo) een klassenwerk respectievelijk toets over {T} met deelopdrachten uit de niveaus I, II en III. Maakt u een volledige verwachtingshorizont met modeloplossing, onderbouwt u uw opdrachtkeuze vakinhoudelijk en test u minstens één opdracht in een peer-proefronde.',
    variants:
      'Compacte variant in 90 minuten: twee opdrachten (AFB II en III) plus een van commentaar voorziene modeloplossing ontwerpen; uitgebreide variant: duo’s lossen elkaars opdracht op en geven feedback op de begrijpelijkheid.',
    steps: [
      'Themakader, competenties en het belang van de niveaus I–III samen verhelderen.',
      'Opdrachtontwerpen voor alle drie de niveaus opzetten, inclusief materiaalimpuls.',
      'Volledige modeloplossing, puntenverdeling en korte onderbouwing van de opdrachtkeuze uitwerken.',
      'Een steekproefsgewijze proefronde uitvoeren met een ander duo en de formulering van de opdrachten aanscherpen.',
      'Het herziene klassenwerk samen met modeloplossing en korte procesreflectie inleveren.',
    ],
    example:
      'Wiskunde, jaargang 8 (lineaire functies): duo’s construeren een basisopdracht, een modelleringsopdracht over mobiele abonnementen en een foutzoekopdracht (AFB III), testen elkaars bewerkingstijd en verbeteren onduidelijke opgaven.',
    subjectHints: {
      ma: 'Wiskunde: basisvaardigheden, contextmodellering en onderbouwingsopdracht combineren.',
      de: 'Duits: leesbegrip-, taalonderzoek- en schrijfopdracht plus beoordelingsraster opstellen.',
      fs: 'Moderne vreemde talen: Reading-, Mediation- en Writing-opdracht met verwachtingshorizont ontwerpen.',
      nw: 'Natuurwetenschappen: kennis-, gegevensverwerkings- en beoordelingsopdracht construeren.',
      gesch: 'Geschiedenis: bronnenwerk met getrapte operatoren (beschrijven – situeren – beoordelen).',
      inf: 'Informatica: code-navolgbaarheid, algoritmeontwerp en foutdiagnose-opdracht ontwikkelen.',
    },
    tools: [
      'Papier of samenwerkende tekstverwerking',
      'Operatorenoverzicht van het vak',
      'Feedbackformulier voor de peer-proefronde',
    ],
    productCriteria: [
      'Duidelijke, begrijpelijke opdrachtformuleringen met passende operatoren',
      'Evenwichtige dekking van de niveaus I tot III',
      'Vakinhoudelijk correcte, begrijpelijk toegelichte modeloplossing',
      'Onderbouwde koppeling aan de getoetste competenties',
      'Zichtbare verwerking van de terugkoppelingen uit de proefronde',
    ],
  },
  ob: {
    title: 'Open Media / Book-toets',
    shortDescription:
      'Toets onder toezicht met gericht toegestane hulpmiddelen (eigen map, vakboek, spiekbriefje of gedefinieerde digitale bronnen) – getoetst worden overdracht en oordelingskracht in plaats van uitwendig memoriseren.',
    mediaCompetence: 'Zoeken, verwerken en bewaren',
    taskDu:
      'Los in de klas een transfer- en probleemoplossende opdracht over {T} op. Je mag de afgesproken documenten gebruiken; geef bij je oplossingen navolgbaar aan op welke regel, formule of bron je je baseert en pas die toe op de nieuwe casus.',
    taskSie:
      'Maakt u in de klas een transfer- en probleemoplossende opdracht over {T}. U mag de afgesproken documenten gebruiken; geef bij uw oplossingen navolgbaar aan op welke regel, methode of bron u zich baseert en pas die toe op de nieuwe casus.',
    variants:
      'Laagdrempelige instap („spiekbriefje-klassenwerk”): één eigen handgeschreven DIN-A4-kennispagina is als enig hulpmiddel toegestaan en wordt mee ingeleverd; op de Duitse middelbare school met academische route (Gymnasium), de geïntegreerde middelbare school (IGS) of de coöperatieve middelbare school (KGS) te combineren met een kort mondeling toetsgesprek als vervangend onderdeel.',
    steps: [
      'Toegestane hulpmiddelen (bijv. eigen ordner, formulekaart, eenzijdig kennisoverzicht of offline bronnenpakket) vooraf bindend vastleggen.',
      'De opdrachten consequent op de niveaus II en III richten (casusanalyse, foutdiagnose, vergelijking, overdracht naar onbekend materiaal).',
      'Voorbereidingsles: leerlingen ordenen hun documenten (het louter overschrijven uit boeken kost tijdens de toets te veel tijd).',
      'Uitvoering in de klas met duidelijke bron-/vindplaatsplicht voor gebruikte hulpmiddelen.',
      'Nabespreking (respectievelijk kort colloquium): welke hulpmiddelen waren nuttig en hoe werd de overdracht gerealiseerd?',
    ],
    example:
      'Biologie, jaargang 9 (ecosysteem bos): met open lesordner verwerken de leerlingen nieuwe meetgegevens van een beschadigde beek, onderbouwen oorzaakketens en beoordelen twee herstelvoorstellen.',
    subjectHints: {
      ma: 'Wiskunde: open modelleringsopdracht met zelfgemaakt regelboek – oplossingsweg en modelaannames onderbouwen.',
      nw: 'Natuurwetenschappen: een onbekend proef- of gegevensblad interpreteren met de eigen lesmap.',
      gw: 'Geschiedenis / politiek / aardrijkskunde: een nieuwe bron of statistiek situeren met bekende analysenmodellen.',
      inf: 'Informatica: een programmeer- of modelleringsopdracht oplossen met vrijgegeven taaldocumentatie.',
      spr: 'Talen: tekstvergelijking of taalbemiddeling met woordenboek en eigen register van stijlmiddelen.',
    },
    tools: [
      'eigen lesmap of gestructureerde kennispagina (analoog)',
      'optioneel gedefinieerde offline materiaalpool of digitale vakbronnen',
    ],
    productCriteria: [
      'Zelfstandige overdracht van vakkennis naar onbekend materiaal',
      'Logische onderbouwing en precieze vaktaal',
      'Doelgerichte keuze en transparante markering van gebruikte hulpmiddelen',
      'Duidelijke structuur van de argumentatie respectievelijk de oplossingsweg',
    ],
    fbgCustomCriteria: [
      { id: 'pic_ob_quellenwahl', label: 'doelgerichte keuze en correcte vermelding van gebruikte materialen/bronnen' },
      { id: 'pic_ob_argumentation', label: 'zelfstandige verbinding, onderbouwing en precieze vaktaal' },
    ],
  },
  alc: {
    title: 'Klassenwerk à la Carte',
    shortDescription:
      'Uit een intern gedifferentieerd opdrachtmenu met transparante puntwaarden en opdrachtniveaus stellen leerlingen hun toetsopdrachten regelgeleidend zelf samen.',
    mediaCompetence: '—',
    taskDu:
      'Stel je uit het opdrachtmenu over {T} je werk samen: kies een voorgerecht (basiskennis, AFB I), twee hoofdgerechten (toepassing, AFB II) en een dessert (transfer of beoordeling, AFB III), zodat je keuze precies de gevraagde doelpuntenwaarde bereikt.',
    taskSie:
      'Stelt u zich uit het opdrachtmenu over {T} uw klassenwerk samen: kiest u een basisbouwsteen (AFB I), twee toepassingsbouwstenen (AFB II) en een transfer- respectievelijk oordeelsbouwsteen (AFB III), zodat uw keuze de gevraagde totale puntenwaarde bereikt.',
    variants:
      'Keuze niet alleen naar thematoegang, maar ook naar weergavevorm (bijv. doorlopende tekst, toegelichte schets, structuurschema of tabelverwerking) bij dezelfde doelcompetentie.',
    steps: [
      'De kerncompetenties van de eenheid vastleggen en per niveau (voorgerecht / hoofdgerecht / dessert) twee tot drie gelijkwaardige keuzeopdrachten ontwikkelen.',
      'De menuregel en puntenweging vooraf oefenen aan een werkblad in de les, zodat er in de toets geen keuzetijd verloren gaat.',
      'Begin van de toets: 5 minuten lees- en keuzetijd met aankruisen van het gekozen menu.',
      'Verwerking van de gekozen opdrachten in de klas onder toezicht.',
      'Korte zelfevaluatie op het einde: waarom heb ik deze combinatie gekozen en wat is mij bijzonder goed gelukt?',
    ],
    example:
      'Engels, jaargang 7: verplicht luisterdeel (kernprestatie) voor iedereen, daarna menukeuze bij Reading/Mediation en bij de Writing-impuls (dagboekfragment, e-mailadvies of dialogscène bij hetzelfde competentie- en puntenkader).',
    subjectHints: {
      all: 'In bijna alle vakken vanaf jaargang 3 inzetbaar als intern gedifferentieerde schriftelijke toets.',
      ma: 'Wiskunde: verplichte basisopdrachten plus keuze tussen wiskundige onderbouwing en contextmodellering.',
      de: 'Duits: keuze tussen verschillende tekstdoorgangen of schrijfvormen bij vergelijkbaar aansluitingsprofiel.',
    },
    tools: [
      'gestructureerd opdrachtmenu-blad met puntenrekening (analoog of digitaal)',
    ],
    productCriteria: [
      'Regelconforme samenstelling van de gevraagde opdrachtniveaus',
      'Vakinhoudelijke juistheid en diepte van de gekozen opdrachtoplossingen',
      'Logische weergave en vaktaal in de gekozen formaten',
      'Bedachte korte onderbouwing van de eigen opdrachtkeuze',
    ],
  },
  blog: {
    title: 'Procesbegeleidend blog',
    shortDescription:
      'Leerlingen documenteren en reflecteren hun verwerking van een lesthema continu over meerdere fasen in een beveiligd klasblog en geven op bijdragen commentaar.',
    mediaCompetence: 'Communiceren en samenwerken',
    taskDu:
      'Begeleid je werk aan {T} in minstens vier gedateerde blogbijdragen: (1) vraagstelling & voorkennis, (2) zoekactie/materiaalanalyse, (3) knelpunten & herwerking na feedback, (4) vakinhoudelijke slotbeschouwing. Schrijf daarnaast twee constructieve vakreacties op bijdragen van je medeleerlingen.',
    taskSie:
      'Begeleidt u uw werk aan {T} in minstens vier gedateerde blogbijdragen: (1) vraagstelling & uitgangssituatie, (2) bronnen- respectievelijk materiaalanalyse, (3) knelpunten & herwerking na feedback, (4) vakinhoudelijke slotbeschouwing. Schrijft u daarnaast twee criteriageleide vakreacties op bijdragen in de cursus.',
    variants:
      'Portfoliokeuze op het einde: uit vijf geschreven bijdragen kiezen de leerlingen hun twee sterkste plus de reflectiebijdrage voor de beoordeling en lichten ze toe in een kort slotgesprek.',
    steps: [
      'Een beveiligde klasruimte op het schoolleerplatform inrichten en netiquette voor reacties plus mijlpalen afspreken.',
      'De insteekbijdrage in de les schrijven (vraagstelling, hypothese of uitgangsobservatie).',
      'Tussentijdse bijdragen per lesfase publiceren met bronvermeldingen, eigen grafieken of meetgegevens.',
      'Een wederzijdse peerreactieronde uitvoeren aan de hand van leidvragen en minstens één bijdrage zichtbaar herwerken.',
      'De slotbijdrage met balans schrijven en de keuze presenteren in een korte presentatie of spreekuur.',
    ],
    example:
      'Aardrijkskunde / maatschappijleer, jaargang 9 („klimaataanpassing voor onze deur”): in drie weken ontstaan bijdragen met eigen plaatsfoto’s, microklimaatobservaties, peerreacties en een onderbouwd maatregelvoorstel.',
    subjectHints: {
      de: 'Duits: lezingbegeleidend leeslogboek met interpretatiehypotheses en peerdiscussie.',
      gw: 'Maatschappijwetenschappen: een actueel weekthema of gemeentelijke casus continu volgen.',
      nw: 'Natuurwetenschappen: langetermijnobservatie (bijv. plantengroei, weerdata) voortdurend verwerken.',
      sem: 'Seminair vak: onderzoeksdagboek op weg naar het vakverslag.',
    },
    tools: [
      'privacyconform schoolleerplatform (blog-/forummodule, geen openbaar web)',
      'tekstverwerking',
    ],
    didacticWarning:
      'Uitsluitend beveiligde schoolleerplatformen gebruiken – geen publicatie van persoonsgebonden leerlingenbijdragen op het open internet.',
    productCriteria: [
      'Continu en binnen de termijnen bijhouden over alle mijlpalen',
      'Vakinhoudelijke substantie, bronnenwerk en zelfstandige voorbeelden',
      'Navolgbare verdere ontwikkeling na moeilijkheden en terugkoppelingen',
      'Constructieve, zakelijke peerreacties',
    ],
    fbgCustomCriteria: [
      { id: 'pic_blog_regelmaessigkeit', label: 'regelmatige, gestructureerde documentatie van de leer- en werkstappen' },
      { id: 'pic_blog_fachlichkeit', label: 'vakinhoudelijke diepte, bronverbinding en precieze vakbegrippen in de bijdragen' },
      { id: 'pic_blog_reflexion', label: 'eerlijke analyse van drempels, mislukte pogingen en oplossingswegen' },
      { id: 'pic_blog_peer', label: 'constructieve, criteriageleide reacties op bijdragen van anderen' },
    ],
  },
  wiki: {
    title: 'Wiki',
    shortDescription:
      'De leergroep bouwt samen een netwerkachtig vaklexicon op; individuele prestaties en peerredactie blijven transparant via de versiegeschiedenis en een korte presentatie.',
    mediaCompetence: 'Zoeken, verwerken en bewaren',
    taskDu:
      'Bouw samen een klas-wiki over {T} op. Verantwoord persoonlijk minstens één hoofdartikel met bronvermeldingen, verwijs in de wiki naar passende naburige begrippen en werk het artikel van een ander vakinhoudelijk of taalmatig navolgbaar bij.',
    taskSie:
      'Bouwt u samen een klas-wiki over {T} op. Verantwoordt u persoonlijk minstens één hoofdartikel met bronvermeldingen, verwijst u systematisch naar passende naburige begrippen en redigeert u het artikel van een ander navolgbaar via de versiegeschiedenis.',
    variants:
      'Compacte variant: gemeenschappelijk vakglossarium vóór een toetsfase; AI-als-onderzoeksobject-variant (K 04): een ruwe AI-tekst op fouten toetsen en herschrijven tot een gedocumenteerd wiki-artikel.',
    steps: [
      'Themakaart en artikelstructuur in het plenum ontwerpen, verantwoordelijkheden verdelen en stijlregels afspreken.',
      'Bronnen opzoeken en het eigen eerste concept aanleggen met koppen, definities en voorbeelden.',
      'Verwijzingen naar verwante wiki-artikelen van de leergroep leggen en ontbrekende koppelingspunten verhelderen.',
      'Peerredactieronde: het artikel van een ander toetsen op juistheid, begrijpelijkheid en bronnen en verbeteren in de versiegeschiedenis.',
      'Het eigen artikel en de belangrijkste netwerkbeslissing kort in het plenum presenteren.',
    ],
    example:
      'Biologie, jaargang 8 („cel en stofwisseling”): elke persoon schrijft een artikel over een organel of proces, koppelt stofstromen aan de naburige artikelen en presenteert in twee minuten een keten van verbindingen.',
    subjectHints: {
      nw: 'Natuurwetenschappen: begrippennet rond lichaamssystemen, stofklassen of energievormen.',
      gesch: 'Geschiedenis: epochewiki met artikelen over gebeurtenissen, personen en bronnen.',
      inf: 'Informatica: naslagwerk over netwerkprotocollen, datastructuren of beveiligingsconcepten.',
      spr: 'Talen: epoche-, personage- of landkunde-wiki in de doeltaal.',
    },
    tools: [
      'Wiki-module van het schoolleerplatform (met versiegeschiedenis)',
      'samenwerkende tekstdocumenten',
    ],
    productCriteria: [
      'Vakinhoudelijke correctheid en publieksgerichte lexiconstijl',
      'Doordachte structurering en zinvolle interne koppelingen',
      'Keurige bron- en afbeeldingsvermeldingen',
      'Constructieve, in de versiegeschiedenis gedocumenteerde peerredactie',
    ],
    fbgCustomCriteria: [
      { id: 'pic_wiki_fachrichtigkeit', label: 'vakinhoudelijke juistheid, begrijpelijkheid en lexicale stijl van de eigen artikelen' },
      { id: 'pic_wiki_vernetzung', label: 'zinvolle interne verwijzingen, structurering en correcte bronvermeldingen' },
      { id: 'pic_wiki_kollaboration', label: 'navolgbare eigen bijdrage van de leerling en constructieve redactie van andermans artikel in de versiegeschiedenis' },
    ],
  },
  foto: {
    title: 'Fotoverhaal',
    shortDescription:
      'Een vakinhoudelijk verloop, conflict of verhaalstof wordt verteld in een geplande reeks zelf geënsceneerde foto’s met tekstballonnen of bijschriften en daarbij toegelicht.',
    mediaCompetence: 'Produceren en presenteren',
    taskDu:
      'Vertel {T} als fotoverhaal in 6 tot 10 zelf gemaakte beelden. Plan vooraf een kort storyboard, voeg treffende tekstballonnen of bijschriften toe en licht bij de presentatie twee bewuste keuzes rond perspectief en beelduitsnede toe.',
    taskSie:
      'Zet u {T} om in een fotoverhaal van 6 tot 10 zelf gemaakte beelden. Plant u vooraf een storyboard, voegt u precieze beeldteksten of dialogen toe en licht u in de presentatie uw beeldtaalkeuzes toe.',
    variants:
      'Privacyvriendelijk met zaakobjecten, papieren poppetjes, Lego-/kleimodellen of uitsneden (handen/rekwisieten) in plaats van herkenbare gezichten; analoog als posterreeks of digitaal als e-book/diapresentatie.',
    steps: [
      'De vakinhoudelijke kern of het handelingsverloop verhelderen en verdichten tot 6 tot 10 sleutelmomenten.',
      'Storyboard schetsen: beeldgrootte, cameraperspectief, rekwisieten en korte tekst per beeld vastleggen.',
      'Foto’s maken met in acht name van beeldrechten en licht/scherpte in het schoolgebouw.',
      'De beeldreeks samenstellen, tekstballonnen of zakelijke teksten taalnauwkeurig toevoegen en in de peercheck toetsen.',
      'Het fotoverhaal presenteren en de verbinding tussen vakinhoud en beeldvormgeving onderbouwen.',
    ],
    example:
      'Waarden en normen / godsdienst, jaargang 6 („burgermoed in de schoolsituatie”): groepen ensceneren een conflictsituatie met twee aflopen in 8 tableaus (zonder gezichten van onbetrokkenen) en onderbouwen hun perspectiefkeuze.',
    subjectHints: {
      spr: 'Duits / moderne vreemde talen: een sleutelscène uit een kort verhaal bewerken of een alledaagse dialoog in de doeltaal fotografisch ensceneren.',
      gesch: 'Geschiedenis: een historische alledaagse situatie met rekwisieten/symbolen naspelen en de bronverbinding toelichten.',
      we: 'Godsdienst / waarden en normen: een moreel dilemma met handelingsalternatieven visualiseren.',
      ku: 'Beeldende kunst: beeldgrootte, perspectief en lichtgeleiding bewust inzetten voor betekenissturing.',
      nw: 'Biologie / scheikunde: fasen van een kringloop of alledaags verschijnsel als van commentaar voorziene fotoreeks.',
    },
    tools: [
      'smartphone- of tabletcamera',
      'storyboardsjabloon (papier of digitaal)',
      'presentatie-, opmaak- of stripapplicatie',
    ],
    sisterAppNote: 'Ondersteunt het plannen van instellingen en beeldreeksen vóór het fotograferen.',
    didacticWarning:
      'Persoonlijkheidsrechten respecteren: geen onbetrokken personen fotograferen; op verzoek werken met figuren, modellen of detailopnames zonder gezichten.',
    productCriteria: [
      'Vakinhoudelijke samenhang en rode draad van de beeldreeks',
      'Bewust gebruik van beeldgroottes en cameraperspectieven',
      'Treffende wisselwerking tussen beeld en tekst / tekstballonnen',
      'Navolgbare onderbouwing van de vormgevingskeuzes',
    ],
  },
  post: {
    title: 'Sociale-mediapost',
    shortDescription:
      'Een complexe vakinhoud wordt in een beveiligde offline-simulatie als meerdelige infopost (carrousel) doelgroepgericht samengevat en mediacritisch gereflecteerd.',
    mediaCompetence: 'Produceren en presenteren',
    taskDu:
      'Ontwerp in een offline-sjabloon een infopost of een diacarrousel (3 tot 5 tegels) over {T} dat leeftijdsgenoten vakinhoudelijk correct informeert. Voeg begeleidende tekst en bronvermeldingen toe en beargumenteer in een kort commentaar wat je hebt vereenvoudigd – en waar vereenvoudiging op platforms problematisch wordt.',
    taskSie:
      'Ontwerpt u in een offline-simulatieomgeving een infocarrousel (3 tot 5 dia’s) over {T} dat complexe vakinhouden doelgroepgericht verwerkt. Voegt u begeleidende tekst en bronvermeldingen toe en reflecteert u schriftelijk respectievelijk in een kort gesprek over kansen en grenzen van mediaverdichting.',
    variants:
      'Feitencheck-variant (K 04): een foutieve (of door AI gegenereerde) beweringpost vakinhoudelijk weerleggen en verwerken als correctiecarrousel; analoog mogelijk op vierkante papieren tegels.',
    steps: [
      'De vakkern bepalen: welke drie tot vier kernuitspraken moeten ondanks de beperkte lengte vakinhoudelijk precies blijven?',
      'De dramaturgie van de tegels plannen (aanleiding/leidvraag → uitleg/grafiek → voorbeeld/plaatsing → bronnen).',
      'De postsimulatie lokaal maken (eigen tekening/grafiek, licentievrije of eigen foto’s, korte begeleidende tekst).',
      'Een galerijwandeling of korte presentatie in de leergroep uitvoeren.',
      'Mediacritische reflectie: welke details vielen ten offer aan de inkorting en hoe werken aandachtsmechanismen?',
    ],
    example:
      'Politiek / geschiedenis, jaargang 9: vijfdelig voorlichtingscarrousel over een historische bron of een statistiek over klimaatverandering – inclusief bronnen-dia en reflectie over populistische vereenvoudigingen.',
    subjectHints: {
      de: 'Duits: inkorting van zakelijke teksten, boektips of analyse van taalframingstrategieën.',
      gesch: 'Geschiedenis: bronplaatsing of feitencheck rond een geschiedmythe.',
      pol: 'Politiek / economie: een politiek besluitvormingsproces of consumenteninfo begrijpelijk visualiseren.',
      nw: 'Biologie / scheikunde / natuurkunde: een alledaagse mythe natuurwetenschappelijk toetsen (mythbuster-carrousel).',
      ku: 'Beeldende kunst: typografie, beeld-teksthiërarchie en kleurwerking bewust inzetten.',
    },
    tools: [
      'lokale sociale-mediasimulatieomgeving (zonder account)',
      'presentatie- of grafisch programma',
      'vierkante kartonnen tegels (analoog)',
    ],
    sisterAppNote: 'Maakt fictieve sociale-mediaposten lokaal in de browser, zonder echte platformaccounts.',
    didacticWarning:
      'Vraag nooit echte sociale netwerken of privéaccounts van leerlingen – gebruik uitsluitend lokale mock-ups of papieren vormen.',
    productCriteria: [
      'Vakinhoudelijke juistheid ondanks treffende inkorting',
      'Zinvolle dramaturgische opbouw van de tegels (beeld-tekstwisselwerking)',
      'Navolgbare bronvermeldingen',
      'Kritische reflectie op de gekozen vereenvoudigingen en de werking op de doelgroep',
    ],
  },
  prof: {
    title: 'Social-mediaprofiel',
    shortDescription:
      'Leerlingen ontwerpen een fictief profiel voor een literair personage, historische actrice of vakinhoudelijke entiteit (bijv. scheikundig element, orgaan) met biografie, reeks bijdragen en interacties.',
    mediaCompetence: 'Produceren en presenteren',
    taskDu:
      'Maak in een offline-sjabloon een fictief profiel over {T}: een veelzeggende korte biografie, minstens vier chronologisch geordende bijdragen over keerpunten plus drie vakinhoudelijk kloppende reacties van andere betrokken figuren of actoren. Beargumenteer elk element in het begeleidingsblad met tekst- of vakbronnen.',
    taskSie:
      'Maakt u in een offline-simulatiesjabloon een fictief profiel over {T}: een korte biografie, minstens vier chronologisch onderbouwde bijdragen over sleutelstadia plus drie vakinhoudelijk kloppende interacties van relevante actoren. Belegt u alle gegevens in een bronnencommentaar.',
    variants:
      'Verbonden klasopdracht: verschillende groepen ontwerpen profielen van verschillende actoren (bijv. personages uit een drama of conflictpartijen) en schrijven op papier/sjabloon onderbouwde reacties op elkaar.',
    steps: [
      'Een figuur, historische actor of vakobject kiezen en kernkenmerken met bewijsplaatsen verzamelen.',
      'De steekbrief/biografie en centrale stadia of eigenschappen chronologisch respectievelijk zakelijk-logisch indelen.',
      'Bijdragen, beeldmotieven en wederzijdse reacties van andere actoren uitwerken in de lokale sjabloon.',
      'Het bewijsblad aanvullen: welk detail steunt op welke tekstplaats, bron of vakinformatie?',
      'Het profiel presenteren en in een kort gesprek de grenzen van de moderne weergavevorm reflecteren (anachronismecheck).',
    ],
    example:
      'Scheikunde, jaargang 8 („profiel van de elementen”): steekbrief van een scheikundig element met „relaties” (reactiepartners), optredens in het dagelijks leven en veiligheidswaarschuwingen – of Duits, jaargang 9: personageprofiel bij „Der Besuch der alten Dame” met bewijsplaatsen.',
    subjectHints: {
      de: 'Duits: personagekarakteristiek en het relatieveld van een volledige lectuur zichtbaar maken.',
      fs: 'Moderne vreemde talen: een personage- of regioprofiel ontwerpen in de doeltaal.',
      gesch: 'Geschiedenis: historische actorgroepen weergeven met expliciete reflectie over anachronismen.',
      nw: 'Biologie / scheikunde: organen, diersoorten of scheikundige elementen portretteren met eigenschappen en wisselwerkingen.',
    },
    tools: [
      'lokale sociale-mediasimulator',
      'presentatiesoftware of postersjabloon (analoog)',
    ],
    sisterAppNote: 'Biedt lokale profiel- en bijdrageweergaven zonder online publicatie.',
    didacticWarning:
      'Geen echte accounts aanmaken. In de geschiedenisles het verschil tussen historische bron en hedendaags communicatieformaat uitdrukkelijk reflecteren.',
    productCriteria: [
      'Vakinhoudelijke juistheid en tekst-/bronvermeldingen van alle profielelementen',
      'Kloppende ontwikkeling over de chronologische reeks bijdragen',
      'Trefzekere weergave van relaties in de actorenreacties',
      'Bedachte duiding van kansen en grenzen van de profielmetafoor',
    ],
    fbgCustomCriteria: [
      { id: 'pic_prof_quellenbelege', label: 'vakinhoudelijke samenhang en aangetoonde tekst-/bronvermeldingen voor alle profielelementen' },
    ],
  },
  comic: {
    title: 'Stripverhaal',
    shortDescription:
      'Leerlingen ordenen beelden, kaders, tekstballonnen en bijschriften tot een heldere reeks om vakinhoud verhalend en visueel gecomprimeerd over te brengen.',
    mediaCompetence: 'Produceren en presenteren',
    taskDu:
      'Ontwerp een uitlegstrip over {T} in 8 tot 10 kaders. Maak vooraf een storyboard, verbind beeld en tekst (tekstballonnen, bijschriften) doelgericht voor je doelgroep en onderbouw je vormgevingskeuzes.',
    taskSie:
      'Ontwikkelt u een vakinhoudelijke strip over {T} in 8 tot 10 kaders. Plant u scènes, uitsneden en dialogen vooraf in een storyboard, zorgt u voor een samenhangend samenspel van beeld en tekst en onderbouwt u uw vormgevingskeuzes.',
    variants:
      'Analoog op papier of tekenkarton of digitaal in een stripmaker; als uitlegstrip voor jongere leerjaren of als controversieel verhaal vanuit meerdere perspectieven.',
    steps: [
      'Inhoud verhelderen, verdichten tot kernboodschappen en verhaal- of argumentatielijn vastleggen.',
      'Een storyboard met scènes, uitsneden, tekstballonnen en leesrichting ontwerpen.',
      'Personages, locaties en kaders analoog of digitaal uitwerken.',
      'Samenhang tussen beeld en tekst, contrasten, leesbaarheid en vakinhoudelijke juistheid in een peercheck toetsen.',
      'De strip presenteren en centrale vormgevingskeuzes én het werkproces onderbouwen.',
    ],
    example:
      'Biologie, jaargang 8 (“De weg van een stukje appel door de spijsvertering”): leerlingen maken een uitlegstrip van 8 tot 10 kaders voor een lager leerjaar met storyboard, vakbegrippen en onderbouwing van de kaderovergangen.',
    subjectHints: {
      de: 'Duits: verhalende of betogende verdichting en het samenspel van beeld en dialoog verkennen.',
      fs: 'Moderne vreemde talen: alledaagse of literaire dialogen visueel vertellen in de doeltaal.',
      gesch: 'Geschiedenis: historische samenhang of multiperspectiviteit verdichten in kaderreeksen.',
      bio: 'Biologie: processen (bijv. spijsvertering, stofwisseling) doelgroepgericht als uitlegstrip weergeven.',
      ku: 'Kunst: kaderopbouw, kadrering, contrasten en leesrichting bewust vormgeven.',
    },
    tools: [
      'papier en stiften (analoog)',
      'storyboard-sjabloon',
      'digitaal tekenprogramma of strip- / presentatietool',
    ],
    sisterAppNote: 'Ondersteunt het ontwerpen van kaders, uitsneden en dialogen vóór de uitvoering.',
    didacticWarning:
      'Let op een duidelijke leesrichting, voldoende contrast en leesbaarheid; houd bij groepswerk individuele bijdragen zichtbaar via storyboard en schetsen.',
    productCriteria: [
      'Vakinhoudelijke juistheid, volledigheid en begrijpelijkheid voor de doelgroep',
      'Leesbaarheid en duidelijke leesrichting',
      'Zinvol samenspel van beeld en tekst',
      'Onderbouwing van vormgevingskeuzes en navolgbaar werkproces (storyboard, schetsen)',
    ],
    fbgCustomCriteria: [
      { id: 'pic_comic_fachlichkeit', label: 'vakinhoudelijke juistheid, volledigheid en begrijpelijkheid voor de doelgroep' },
      { id: 'pic_comic_leserichtung', label: 'leesbaarheid, duidelijke leesrichting en zinvol samenspel van beeld en tekst' },
      { id: 'pic_comic_prozess', label: 'onderbouwing van vormgevingskeuzes en navolgbare procesdocumentatie (storyboard, schetsen)' },
    ],
  },
  pod: {
    title: 'Podcast',
    shortDescription:
      'Een gestructureerde audioaflevering (vakgesprek, expertinterview of feature) waarin leerlingen een thema vanuit meerdere perspectieven vrij sprekend hoorbaar maken.',
    mediaCompetence: 'Produceren en presenteren',
    taskDu:
      'Maak samen een podcastaflevering (4 tot 7 minuten) over {T} – bijv. als controversieel vakgesprek of expertinterview. Werk met een steekwoorden-redactieplan in plaats van een voorgelezen volledige tekst, let op evenwichtige spreekbeurten en lever jullie redactieplan samen met de bronnenlijst in.',
    taskSie:
      'Maakt u een podcastaflevering (5 tot 8 minuten) over {T} – bijvoorbeeld als analytisch vakgesprek of expertinterview. Spreekt u vrij aan de hand van een steekwoorden-redactieplan, let u op evenwichtige gespreksbeurten en levert u redactieplan plus bronnenlijst in.',
    variants:
      'Basisschool: kort hoorraadsel of feitelijk luisterbijdrage (2 min.); moderne vreemde talen: podcastaflevering in de doeltaal; individueel werk: audiocolumn; mogelijk als one-take-opname zonder montagesoftware.',
    steps: [
      'De leidvraag, het afleveringsformaat (interview, controverse, uitlegfeature) en de rollen in het redactieteam verhelderen.',
      'Vakrecherche uitvoeren en een steekwoorden-verloopplan maken (intro/luisterinstap, hoofdonderdelen, slotbeschouwing) – geen woord-voor-woord-voorscript.',
      'Een korte proefopname (30 sec.) om galm, microfoonafstand en vrij spreken te testen.',
      'De hoofdopname inspreken en indien nodig voorzichtig monteren (licentievrije jingles enkel spaarzaam gebruiken).',
      'Het audiobestand met redactieplan en bronnen inleveren en in de les gedeeltelijk presenteren.',
    ],
    example:
      'Aardrijkskunde, jaargang 8 („de zeeën van Europa onder druk”): driekoppige teams maken een schoolradio-aflevering over aquacultuur in Noorwegen vanuit het perspectief van visserij, mariene biologie en consumenten – vrij gesproken aan de hand van een eenzijdig verloopplan.',
    subjectHints: {
      all: 'Vakoverschrijdend inzetbaar – van de boekbespreking tot de technologiebeoordeling.',
      fs: 'Moderne vreemde talen: authentieke spreekaanleiding (bijv. teen-podcast over uitwisseling, cultuur of lectuur).',
      ma: 'Wiskunde: „wiskunde in het dagelijks leven” – hoe statistieken misleiden of algoritmen beslissingen nemen.',
      gw: 'Geschiedenis / politiek: controversiële perspectieven op een strijdvraag hoorbaar naast elkaar zetten.',
    },
    tools: [
      'dictafoons / audio-opname op tablet of smartphone',
      'eenvoudig audiomontageprogramma (optioneel bij one-take)',
      'steekwoorden-redactieplan',
    ],
    sisterAppNote: 'Helpt bij het structureren van gespreksfasen, rollen en steekkaarten.',
    productCriteria: [
      'Vakinhoudelijke diepte, differentiatie en correcte bronbasis',
      'Duidelijke spanningsboog van instap tot slotbeschouwing',
      'Vrij, natuurlijk spreken (geen voorlezen) en evenwichtige spreekbeurten',
      'Goed verstaanbare geluidsopname en kloppende montage',
    ],
  },
  hoer: {
    title: 'Hoorspel en luisterboek',
    shortDescription:
      'Literaire teksten, historische scènes of thema’s uit de vakinhoud worden door spreekvormgeving, rolverdeling en zelfgemaakte geluiden akoestisch geënsceneerd en geïnterpreteerd.',
    mediaCompetence: 'Produceren en presenteren',
    taskDu:
      'Maak samen een kort hoorspel (3 tot 6 minuten) over {T}. Schrijf een hoorspelmanuscript met regie- en geluidsaanwijzingen, maak passende klanken zelf en licht in een begeleidend commentaar toe welke interpretatie jullie akoestische enscenering benadrukt.',
    taskSie:
      'Ensceneert u een hoorspel (4 tot 7 minuten) over {T}. Maakt u een hoorspelscript met spreek- en klankregie, zet u geluiden en stemvoering gericht in en onderbouwt u uw interpretatiekeuzes in het regiecommentaar.',
    variants:
      'Basisschool en speciale school: expressieve luisterboeklezing van een tekstfragment met geluidskist, live in de klas; onder- en bovenbouw van de Duitse middelbare school: open plekken van een lectuur uitwerken als hoorspelscène.',
    steps: [
      'De basisanalyse: welke sfeer, welk conflict en welke personageschets moeten hoorbaar worden?',
      'Een hoorspelscript schrijven met dialogen, aanwijzingen voor tempo en nadruk en geluidssporen.',
      'Alledaagse geluiden (foley) zelf opwekken en de rollen spreektechnisch repeteren.',
      'Scènes opnemen en bij werk met meerdere sporen samenvoegen (auteursrecht bij muziek strikt respecteren).',
      'Luisterpresentatie in de klas met korte toelichting van de regie- en interpretatiekeuzes.',
    ],
    example:
      'Duits, jaargang 6 (balladen / verhalende teksten): kleine groepen zetten een ballade akoestisch om met zelfgemaakte alledaagse geluiden en contrasterende stemvoering en onderbouwen hoe tempo en pauzes het keerpunt markeren.',
    subjectHints: {
      de: 'Duits: literaire interpretatie hoorbaar maken via stemvoering, pauzes en klankdecor.',
      fs: 'Moderne vreemde talen: radio play voor uitspraak, intonatie en expressie in de doeltaal.',
      mu: 'Muziek: klankverhalen, geluidscompositie (foley) en muzikale leidmotieven verbinden.',
      we: 'Godsdienst / waarden en normen: gelijkenissen of dilemmaverhalen perspectivisch akoestisch uitwerken.',
    },
    tools: [
      'audio-opname op tablet/smartphone',
      'alledaagse voorwerpen / instrumenten voor live geluiden',
      'optioneel audiomontage-applicatie',
    ],
    productCriteria: [
      'Kloppende interpretatie respectievelijk vakinhoudelijke samenhang van de scène',
      'Expressieve, roljuiste stem- en spreekvormgeving',
      'Gerichte, auteursrechtelijk correcte inzet van zelfgemaakte geluiden',
      'Doordacht hoorspelscript en onderbouwde regiekeuzes',
    ],
  },
  mus: {
    title: 'Muzikaal creatief project',
    shortDescription:
      'Leerlingen zetten vakinhoudelijke respectievelijk literaire inhouden op muziek, componeren of rappen – met instrumenten, loopsoftware of bedachtzaam gedocumenteerde ondersteuning.',
    mediaCompetence: 'Produceren en presenteren',
    taskDu:
      'Ontwikkel een song, rap of klankcompositie over {T}. Let erop dat muzikale sfeer, ritme en tekst de vakinhoud treffend dragen, voer of speel jullie stuk voor en licht jullie compositorische keuzes toe.',
    taskSie:
      'Ontwikkelt u een muzikale compositie, vertolking of song-interpretatie over {T}. Verbindt u de vakinhoudelijke respectievelijk tekstelijke boodschap en muzikale parameters kloppend, presenteert u het resultaat en onderbouwt u uw vormgevingskeuzes.',
    variants:
      'Puur akoestisch met klasinstrumenten/bodypercussie, digitaal met loop-sequencers of in het vak muziek als kritische analyse en eigen verdere bewerking van een door AI gegenereerd begeleidingsnummer.',
    steps: [
      'De inhoudelijke kern (bijv. gedichtsfeer, historisch motief of vakbegrippen) en muzikale uitdrukkingsmiddelen vastleggen.',
      'De tekst respectievelijk verloopstructuur plus ritme, harmoniek of klankkleur ontwerpen.',
      'Het arrangement met instrumenten, stem of loopsoftware uitwerken en na tussentijdse feedback verfijnen.',
      'Live uitvoeren of netjes opnemen.',
      'Vormgevingskeuzes (tempo, instrumentatie, tekst-muziekverbinding, eventueel gereedschapsgebruik) in een kort gesprek reflecteren.',
    ],
    example:
      'Muziek / Duits, jaargang 8: muzikale omzetting van een grootstedelijk gedicht als spoken-word-track met zelf opgenomen ritmeloops – in het colloquium onderbouwt de groep de toonaard-, tempo- en structuurwissels.',
    subjectHints: {
      mu: 'Muziek: songwriting, filmmuziek bij een stomme filmscène of stijlkopie met parameteranalyse.',
      de: 'Duits: poëzie op muziek zetten of rapbewerking om metrum en sfeer zichtbaar te maken.',
      fs: 'Moderne vreemde talen: een songtekst in de doeltaal schrijven en ritmisch voordragen.',
    },
    tools: [
      'klasinstrumenten / stem / bodypercussie',
      'audio- en loopprogramma’s op tablets',
      'notatie- of tekstblad',
    ],
    productCriteria: [
      'Kloppende verbinding tussen vakinhoudelijke/tekstelijke boodschap en muziek',
      'Muzikale expressiviteit, ritme- en vormgevingszekerheid',
      'Zorgvuldige uitvoering respectievelijk opnamekwaliteit',
      'Navolgbare reflectie op de compositorische keuzes',
    ],
  },
  film: {
    title: 'Kortfilm',
    shortDescription:
      'Een thema, experiment of tekst wordt met bewuste filmische middelen (storyboard, beeldgroottes, montage, geluid) omgezet als kortfilm, documentaire of stop-motionfilm.',
    mediaCompetence: 'Produceren en presenteren',
    taskDu:
      'Draai een korte of stop-motionfilm (2 tot 4 minuten) over {T}. Plan vooraf met een storyboard, gebruik minstens vier verschillende beeldgroottes bewust en lever jullie storyboard met takenverdeling in bij de filmvertoning.',
    taskSie:
      'Realiseert u een korte of documentaire film (2 tot 4 minuten) over {T}. Plant u met een verbindend storyboard, zet u filmische vormgevingsmiddelen gericht in voor betekenissturing en licht u uw montagekeuzes toe bij de presentatie.',
    variants:
      'Legetrick of stop-motion (ideaal voor natuurwetenschappen en privacy zonder gezichten); one-shotfilm in één dubbele les als tijdbesparende variant.',
    steps: [
      'Kernboodschap, filmvorm (sceneerend, documentair, legetrick/stop-motion) en rollen in het filmteam vastleggen.',
      'Script en storyboard met beeldgroottes, camerabeweging en geluidsspoor uitwerken (tussentijdse controle door de leerkracht).',
      'Opnemen met in acht name van rust, licht, verstaanbaarheid en persoonlijkheidsrechten.',
      'Montage en nabewerking van geluid (uitsluitend licentievrije of eigen muziek/geluiden).',
      'De film presenteren en de beoogde werking toelichten aan de hand van gekozen instellingen.',
    ],
    example:
      'Beeldende kunst / Duits, jaargang 10: kortfilm van tweeënhalf minuten over een parabel met minstens vijf bewuste instelwissels – het storyboard wordt vóór de opnames kort goedgekeurd.',
    subjectHints: {
      ku: 'Beeldende kunst: filmtaal (perspectief, licht, montage, kadrering) gericht uitproberen.',
      de: 'Duits: een kort verhaal verfilmen of een innerlijk conflict filmisch vertalen.',
      fs: 'Moderne vreemde talen: alledaagse scène, journaaluitzending of korte reportage in de doeltaal.',
      nw: 'Natuurwetenschappen: stop-motionfilm over mitose, enzymwerking of plaattektoniek.',
      gesch: 'Geschiedenis: kritische minidocumentaire over een lokale herinneringsplek.',
    },
    tools: [
      'tablet- of smartphonecamera (eventueel eenvoudig statief)',
      'storyboardsjabloon',
      'videomontage- of stop-motionapp',
    ],
    sisterAppNote: 'Vereenvoudigt het aanleggen van instellingen, teksten en regie-aanwijzingen vóór de opnames.',
    didacticWarning:
      'Persoonlijkheids- en auteursrechten respecteren: alleen filmen met toestemming, geen onbetrokken personen op de achtergrond vastleggen en uitsluitend licentievrije of eigen muziek gebruiken.',
    productCriteria: [
      'Kloppende wisselwerking tussen vakinhoud en filmische vormgeving',
      'Bewust gebruik van beeldgroottes, perspectieven en montage',
      'Verstaanbaar geluid en keurige technische uitvoering',
      'Navolgbaar storyboard en eerlijke takenverdeling in het team',
    ],
  },
  kam: {
    title: 'Procesanalyse met de camera-app',
    shortDescription:
      'Reële bewegings- of procesverlopen worden zelf opgenomen met slow motion, time-lapse of seriefoto, in fasen ontleed en met vakbegrippen geïnterpreteerd.',
    mediaCompetence: 'Analyseren en reflecteren',
    taskDu:
      'Neem een reëel proces over {T} stabiel op met slow motion, time-lapse of seriefoto. Ontleed de opname in de beslissende fasen, markeer observatiekenmerken in het stilstaande beeld en leg het verloop vaktaalnauwkeurig uit.',
    taskSie:
      'Legt u een proces over {T} vast met slow motion, time-lapse of seriefoto. Haalt u de relevante procesfasen eruit aan de hand van gemarkeerde stilstaande beelden en interpreteert u observaties, oorzaken en optimaliseringsmogelijkheden vaktaalnauwkeurig.',
    variants:
      'Uitvoer als van toelichting voorziene stilbeeldplaat met kracht-/bewegingspijlen of als tweeminutige ingesproken analysescreencast; opnames na de verwerking privacyconform verwijderen.',
    steps: [
      'Onderzoeksvraag en observatiecriteria voor het proces vastleggen.',
      'Cameramodus (slow motion, time-lapse, seriefoto), vaste positie en maatstaf in beeld kiezen.',
      'Het proces uitvoeren en opnemen vanuit een stabiele zijdse positie.',
      'Sleutelbeelden selecteren, fasen/hoeken/veranderingen markeren en vakinhoudelijk interpreteren.',
      'De resultaten kort presenteren en meet- respectievelijk observatiegrenzen reflecteren.',
    ],
    example:
      'Lichamelijke opvoeding, jaargang 8 (verspringen of werpworp) respectievelijk natuurkunde, jaargang 8 (elastische stoot / pendelbeweging): duo’s analyseren drie fasen op hun eigen slow-motionvideo en leiden onderbouwde verbetertips respectievelijk wetmatigheden af.',
    subjectHints: {
      sp: 'Lichamelijke opvoeding: bewegingsanalyse (voorbereidings-, hoofd- en eindfase) met concreet techniekcoaching.',
      ph: 'Natuurkunde: versnelde beweging, worpparabool of trilling beeld voor beeld opmeten.',
      ch: 'Scheikunde: reactieverloop, kristallisatie of diffusie in time-lapse documenteren.',
      bio: 'Biologie: ontkieming in time-lapse of dierlijke/menselijke bewegingsverlopen onderzoeken.',
      ma: 'Wiskunde: functionele verbanden (bijv. vulcurves of worpparabolen) uit videodata modelleren.',
    },
    tools: [
      'tablet- of smartphonecamera (slow motion / time-lapse / seriefoto)',
      'beeldmarkerings- of presentatietool',
    ],
    didacticWarning:
      'In de lichamelijke opvoeding alleen filmen in afgesproken duo’s; opnames van medeleerlingen blijven lokaal op schoolapparatuur en worden na afloop verwijderd.',
    productCriteria: [
      'Stabiel, voor de vraagstelling veelzeggend cameraperspectief en moduskeuze',
      'Trefzekere selectie en markering van de relevante procesfasen',
      'Precieze vakinhoudelijke duiding met correct gebruik van vakbegrippen',
      'Navolgbare conclusies respectievelijk fout-/optimalisatieanalyse',
    ],
  },
  erkl: {
    title: 'Uitlegfilms maken, verbeteren en remixen',
    shortDescription:
      'Leerlingen produceren een eigen compacte uitlegvideo (bijv. legetrick/screencast) of onderwerpen een bestaande video aan een vakcheck en breiden die interactief uit.',
    mediaCompetence: 'Produceren en presenteren',
    taskDu:
      'Maak samen een eigen korte uitlegvideo (2 tot 3 minuten) over {T} met schetsen en eigen stem – of onderzoek een bestaande video kritisch op vakinhoudelijke onnauwkeurigheden en bouw die om tot een interactieve leervideo met begripsvragen, verbetertips en denkpauzes.',
    taskSie:
      'Ontwerpt u een compacte uitlegvideo over {T} – of analyseert u een bestaande uitlegvideo vakdidactisch op vereenvoudigingen en verrijkt u die met gerichte denkpauzes, correcties en controlevragen? Onderbouwt u uw didactische beslissingen.',
    variants:
      'Analoge papieren legetrick onder het tabletstatief (one take met eigen stem, E 04); H5P-remix van een bestaande video met foutenlog; AI als onderzoeksobject (K 04): een door AI gegenereerd uitlegscript vakinhoudelijk corrigeren.',
    steps: [
      'De doelgroep (bijv. een parallelle klas) en de meest voorkomende begripsvalkuil van het thema bepalen.',
      'Script/storyboard ontwerpen – respectievelijk bij de remix de basisvideo toetsen met een vakchecklist.',
      'Visualisaties (legekaarten, bordbeeld, dia’s) helder en gereduceerd vormgeven.',
      'De uitlegspoor vrij inspreken respectievelijk interactieve stappunten, uitlegtips en controleervragen inbouwen.',
      'De video in de peertest uitproberen en didactische beslissingen kort mondeling toelichten.',
    ],
    example:
      'Wiskunde, jaargang 7 („breuken uitbreiden en vereenvoudigen”): duo’s toetsen een korte online-uitlegvideo, benoemen een misleidende ezelsbrugregel en produceren een verbeterde tweeminutige papieren legetrick met denkpauze-opdracht.',
    subjectHints: {
      ma: 'Wiskunde: oplossingsmethoden met voorstellingsmateriaal uitleggen in plaats van louter recept.',
      nw: 'Natuurwetenschappen: een modelopvatting uitleggen en de grenzen van het model benoemen.',
      inf: 'Informatica: een algoritme (bijv. sorteerprocedure) stap voor stap aan een voorbeeld visualiseren.',
      spr: 'Talen: een grammaticaverschijnsel of tekstsoortkenmerk aanschouwelijk verwerken voor jongere leerlingen.',
    },
    tools: [
      'papieren legekaarten + tabletcamera of screencast-opname',
      'interactieve leervideo-tools (bijv. H5P op het schoolplatform)',
    ],
    productCriteria: [
      'Vakinhoudelijke precisie en navolgbare uitleg van typische valkuilen',
      'Duidelijke rode draad en gereduceerde, leervorderende visualisatie',
      'Begrijpelijk eigen inspreekspoor respectievelijk doordachte interactieve denkpauzes',
      'Onderbouwde reflectie op de didactische keuzes respectievelijk correcties',
    ],
    fbgCustomCriteria: [
      { id: 'pic_erkl_fachkorrektheit', label: 'vakinhoudelijke juistheid, begrijpelijkheid en onderbouwde didactische verbeteringen' },
    ],
  },
  stop: {
    title: 'Stop-motionfilm',
    shortDescription:
      'Losse stilstaande beelden worden stap voor stap met figuren, objecten of klei opgenomen en gemonteerd tot een korte film die vakprocessen of verhalen aanschouwelijk maakt.',
    mediaCompetence: 'Produceren en presenteren',
    taskDu:
      'Produceer een stop-motionfilm (ca. 60 seconden) over {T}. Ontwikkel vooraf een storyboard, maak losse opnamen vanaf een vaste camerapositie, voeg zo nodig geluid of ondertitels toe en documenteer je werkproces.',
    taskSie:
      'Ontwerpt en realiseert u een stop-motionfilm (ca. 60 seconden) over {T}. Maakt u vooraf een storyboard, zet u beeld-voor-beeldopnamen, beweging en geluid doelgericht in voor de vakuitleg en documenteert u uw werkproces.',
    variants:
      'Met klei, papier, figuren of alledaagse voorwerpen (privacyvriendelijk zonder gezichten); individueel als korte uitlegclip of in teamverband met gedocumenteerde deelbijdragen.',
    steps: [
      'De vakinhoudelijke vraag verhelderen, inhoud onderzoeken en verdichten tot een heldere verhaal- of uitlegreeks.',
      'Concept, draaiboek of storyboard ontwikkelen met scènes, materialen en tekst-/geluidslaag.',
      'Figuren en decors opbouwen, camera vast opstellen en bij constante belichting losse beelden opnemen.',
      'Losse beelden tot een film monteren en eventueel aanvullen met voice-over, muziek of ondertitels.',
      'De film toetsen op vakinhoudelijke juistheid en begrijpelijkheid, presenteren en reflecteren aan de hand van storyboard en ruw materiaal.',
    ],
    example:
      'Biologie, jaargang 6 (“De waterkringloop”): kleine groepen leggen met klei, papier en pijlen verdamping, wolkenvorming en neerslag uit, nemen met een tablet ca. 60 seconden stop-motion op en voegen een voice-over toe.',
    subjectHints: {
      nw: 'Natuurwetenschappen: onzichtbare of trage processen (waterkringloop, celdeling, aggregatietoestanden) stap voor stap zichtbaar maken.',
      gesch: 'Geschiedenis: historische ontwikkelingen, migraties of machtsverschuivingen modelmatig animeren.',
      de: 'Duits / Moderne vreemde talen: verhaalscènes of gedichten met figuren en voice-over ensceneren.',
      ku: 'Kunst: beweging, perspectief, beeldreeks en materiaalesthetiek bewust verkennen.',
    },
    tools: [
      'smartphone, tablet of camera met vaste houder',
      'stop-motion- / animatie-app',
      'figuren, papier, klei of decormateriaal',
    ],
    sisterAppNote: 'Helpt bij het plannen van scènes, beeldreeksen en voice-overteksten vóór de opname.',
    didacticWarning:
      'Zorg voor een vaste camerahouder en constante belichting; controleer tools op privacy, toegankelijkheid en exportopties en houd alternatieven paraat voor leerlingen zonder eigen apparaat.',
    productCriteria: [
      'Vakinhoudelijke juistheid, volledigheid en begrijpelijkheid van de uitleg',
      'Zinvolle verbinding van beeld en geluid',
      'Gerichte inzet van beweging, perspectief en beeldreeks',
      'Passende technische uitvoering en procesdocumentatie (storyboard, ruw materiaal)',
    ],
    fbgCustomCriteria: [
      { id: 'pic_stop_fachlichkeit', label: 'vakinhoudelijke juistheid, volledigheid en begrijpelijkheid van de uitleg' },
      { id: 'pic_stop_gestaltung', label: 'zinvolle verbinding van beeld en geluid en gerichte inzet van beweging, perspectief en beeldreeks' },
      { id: 'pic_stop_technik', label: 'passende technische uitvoering en navolgbare procesdocumentatie (storyboard, ruw materiaal)' },
    ],
  },
  fors: {
    title: 'Onderzoeksproject',
    shortDescription:
      'Leerlingen gaan een eigen onderzoeksbaar vraagstuk na met experiment, observatie of bevraging, verwerken eigen data en presenteren die in het wetenschapsposter-colloquium.',
    mediaCompetence: 'Problemen oplossen en handelen',
    taskDu:
      'Ontwikkel een controleerbare onderzoeksvraag over {T}, plan een eigen onderzoek (meetreeks, experiment, kartering of bevraging), houd ruwe data en tussenstappen vast in het onderzoeksdagboek en presenteer jullie resultaten met methodiekritiek op een onderzoeksposter.',
    taskSie:
      'Ontwikkelt u een precieze onderzoeksvraag met hypothese over {T}, voert u een eigen empirisch of experimenteel onderzoek uit, documenteert u ruwe data en methodiek in het onderzoeksdagboek en verdedigt u uw resultaten in het postercolloquium.',
    variants:
      'Mini-onderzoek over twee dubbele lessen met voorgeschreven meetinstrument; galerijcolloquium naar het voorbeeld van wetenschappelijke postersessies (per keer 5 min. presentatie + vervolgvragen).',
    steps: [
      'De observatie afbakenen, een controleerbare onderzoeksvraag en hypothese formuleren (mijlpaal-goedkeuring door de leerkracht).',
      'Het onderzoeksontwerp plannen (variabelecontrole, steekproef, privacy bij enquêtes).',
      'Eigen data verzamelen en ruwe data plus afwijkingen voortdurend in het onderzoeksdagboek vastleggen.',
      'Data grafisch/statistisch verwerken, de hypothese toetsen en foutenbronnen kritisch bespreken.',
      'Een wetenschapsposter maken en in het kort colloquium vervolgvragen over de methodiek beantwoorden.',
    ],
    example:
      'Aardrijkskunde / biologie, jaargang 9: kleine groepen karteren bestrating, oppervlaktetemperatuur en schaduwplekken op het schoolterrein, verwerken hun meetreeks en presenteren ontsteningsvoorstellen op de poster.',
    subjectHints: {
      nw: 'Natuurwetenschappen: hypothegesteerde meetreeks met variabelecontrole en foutenbeschouwing.',
      gw: 'Aardrijkskunde / politiek / economie: lokale kartering, verkeerstelling of geanonimiseerde korte bevraging.',
      ma: 'Wiskunde: een statistische opname plannen, kengetallen berekenen en weergaven kritisch toetsen.',
      sem: 'Seminair vak: propedeutisch onderzoeksontwerp als voorstadium of alternatief voor het vakverslag.',
    },
    tools: [
      'meetinstrumenten / observatieformulieren',
      'rekenblad',
      'onderzoeksdagboek (notitieboek of digitaal)',
      'postervorm of digitaal posterontwerp',
    ],
    didacticWarning:
      'Bij bevragingen vooraf anonimiteit, vrijwilligheid en toestemming binnen het schoolkader regelen – geen persoonsgebonden ruwe data verzamelen.',
    productCriteria: [
      'Precieze, onderzoeksbaar onderzoeksvraag en onderbouwde hypothese',
      'Methodische zorgvuldigheid bij dataverzameling en bijhouden van het onderzoeksdagboek',
      'Navolgbare verwerking, weergave en duiding van de eigen data',
      'Kritische bespreking van foutenbronnen en uitspraakgrenzen in het colloquium',
    ],
  },
  samm: {
    title: 'Verzamelproject',
    shortDescription:
      'Leerlingen verzamelen over een vastgestelde periode echte vondsten, eigen foto’s, alledaagse bewijzen of taalvoorbeelden, ordenen ze volgens criteria en voorzien ze van vakcommentaar.',
    mediaCompetence: 'Zoeken, verwerken en bewaren',
    taskDu:
      'Leg een van commentaar voorziene verzameling aan met 8 tot 10 eigen vondsten, foto’s of alledaagse bewijzen over {T}. Documenteer vindplaats en datum, orden de items volgens zelf gekozen vakcriteria en licht je ordening toe bij een korte verzamelpresentatie.',
    taskSie:
      'Stelt u een systematisch geordend en vakinhoudelijk van commentaar voorzien compendium samen uit 8 tot 12 authentieke bewijzen over {T}. Documenteert u herkomst en context van elk bewijs, onderbouwt u uw classificatiecriteria en presenteert u gekozen stukken mondeling.',
    variants:
      'Foto-herbarium in plaats van plukken van beschermde planten; geometrische vormenjacht op weg naar school; taal- en mediavondsten uit het eigen dagelijks leven; analoge map of digitaal e-book.',
    steps: [
      'Verzamelobject, omvang (bijv. 8–10 bewijzen), natuur- en auteursrechtregels en steekbriefraster afspreken.',
      'Bewijzen zelfstandig in de omgeving opsporen, met datum/plaats fotograferen of vastleggen.',
      'Tussentijdse bezichtiging in de les: de eerste 3 vondsten presenteren en de vakbepaling toetsen.',
      'De gehele verzameling ordenen naar vakinhoudelijke hoofdcategorieën en elk item zelfstandig van commentaar voorzien.',
      'De verzameling presenteren in een klasexpo of korte presentatie.',
    ],
    example:
      'Biologie, jaargang 6: foto-herbarium van inheemse loofbomen in de schoolomgeving (blad, bast, standplaats, determinatiesleutel) – beschermde soorten blijven ongeschonden op hun standplaats.',
    subjectHints: {
      bio: 'Biologie: foto-herbarium, protocol van bodemorganismen of bloeivormen door de seizoenen heen.',
      ek: 'Aardrijkskunde: verzameling van gesteenten, weersporen of ruimtesporen in de woonplaats.',
      ma: 'Wiskunde (vanaf de basisschool): symmetrieën, uitklapbare ruimtefiguren of misleidende alledaagse grafieken verzamelen en analyseren.',
      spr: 'Talen: verzameling anglicismen, advertentietaal, metaforen of meertaligheid uit het dagelijks leven.',
      ku: 'Beeldende kunst / muziek: oppervlaktestructuren, alledaags ontwerp of van commentaar voorziene klanklandschappen (soundscape).',
    },
    tools: [
      'verzamelmap / kaartenbak (analoog)',
      'camera voor eigen standplaatsfoto’s',
      'optioneel e-book- of prikbordapplicatie',
    ],
    productCriteria: [
      'Authenticiteit en volledige herkomstdocumentatie (plaats, tijd, context)',
      'Vakinhoudelijk zinvolle ordenings- en classificatiecriteria',
      'Zakelijke juistheid en zelfstandigheid van de objectcommentaren',
      'Overzichtelijke verwerking en aanschouwelijke korte presentatie',
    ],
  },
  vers: {
    title: 'Proefverslag',
    shortDescription:
      'Een open of half-open experiment wordt in het vaklokaal zelf gepland en uitgevoerd, precies vastgelegd en geïnterpreteerd met in acht name van meetafwijkingen.',
    mediaCompetence: '—',
    taskDu:
      'Plan bij een vraagstelling uit {T} een geschikt experiment, voer het na veiligheidsakkoord uit en maak een volledig proefverslag: vraagstelling, hypothese, opstellingsschets, observatie/meetwaarden, vakinhoudelijke duiding en kritische foutenbeschouwing.',
    taskSie:
      'Plant u bij een probleemstelling uit {T} een experiment met gecontroleerde variabelen, voert u het na veiligheidsakkoord uit en schrijft u een volledig proefverslag inclusief verwerking van meetdata, modelverbinding en systematische foutenbespreking.',
    variants:
      'In plaats van kookboekproef: mystery-box of probleemvraag met vrije materiaalkeuze van een voorbereid blad; voor een vervanging van het klassenwerk te koppelen aan een kort evaluatiegesprek bij de proefopstelling.',
    steps: [
      'De probleemvraag stellen en de veiligheidsvoorschriften voor apparatuur respectievelijk chemicaliën bespreken.',
      'Proefplan en vermoeden (hypothese) schetsen; kort veiligheidsakkoord van de leerkracht.',
      'Het experiment praktisch uitvoeren en echte meetwaarden respectievelijk observaties direct noteren (splitsing van observatie en duiding!).',
      'Verwerking, reactievergelijking/diagram en realistische foutenbespreking in aanwezigheid uitschrijven.',
      'Optioneel tweeminutig kort gesprek aan de werkplek over de onderbouwing van de opstelling.',
    ],
    example:
      'Scheikunde / natuurwetenschappen, jaargang 8: drie onbekende witte huishoudpoeders met zelf gekozen aantoonreacties ondubbelzinnig identificeren en volledig vastleggen.',
    subjectHints: {
      ch: 'Scheikunde: stofherkenning, reactiecondities of aantoonreacties zelfstandig plannen.',
      ph: 'Natuurkunde: kenlijnen opmeten, rendement bepalen en meetonzekerheden bespreken.',
      bio: 'Biologie: enzymactiviteit, fotosythesefactoren of zintuigsfysiologie experimenteel toetsen.',
      tec: 'Techniek: belastings- of materiaaltest plannen en systematisch verwerken.',
    },
    tools: [
      'proefmateriaal in het vaklokaal',
      'verslagformulier / labonotitieboek (analoog of tablet met meetfoto)',
    ],
    didacticWarning:
      'De risicobeoordeling en de veiligheidsregels van het vaklokaal respecteren: eigen proefplannen van leerlingen vrijgeven vóór de uitvoering begint.',
    productCriteria: [
      'Doelgericht proefontwerp (variabelecontrole) en onderbouwde hypothese',
      'Veilig, zorgvuldig praktisch experimenteren',
      'Keurige splitsing van observatie/meetwaarden en vakinhoudelijke duiding',
      'Vaktaalnauwkeurige verwerking en realistische foutenbeschouwing',
    ],
  },
  upc: {
    title: 'Upcycling met tutorials',
    shortDescription:
      'Een alledaags voorwerp of restmateriaal wordt gerepareerd respectievelijk functioneel opgewaardeerd (upcycling); gebruikte instructievideo’s worden kritisch getoetst en het eigen bouwproces gedocumenteerd.',
    mediaCompetence: 'Produceren en presenteren',
    taskDu:
      'Repareer of vorm uit beschikbaar oud- respectievelijk restmateriaal tot een functioneel product passend bij {T}. Toets gebruikte online-tutorials kritisch op uitvoerbaarheid, documenteer jullie bouwstappen (inclusief planwijzigingen) met foto’s en presenteer werkstuk en proces.',
    taskSie:
      'Ontwikkelt u door reparatie of functioneel upcycling uit bestaande materialen een voorwerp rond {T}. Beoordeelt u gebruikte tutorials vakinhoudelijk, documenteert u constructie- en aanpassingsbeslissingen in een werkplaatsdagboek en presenteert u werkstuk en duurzaamheidsbalans.',
    variants:
      'Omgekeerde variant: bij het zelf ontwikkelde upcycling-werkstuk een precieze, van beelden voorziene stap-voor-stap-instructie voor medeleerlingen maken.',
    steps: [
      'Het uitgangsmateriaal of defecte voorwerp onderzoeken en het functie- respectievelijk vormgevingsdoel vastleggen.',
      'Geschikte technieken (eventueel via videotutorials) eigen maken en gereedschaps- en veiligheidsbehoefte verhelderen.',
      'Een constructieschets maken en het werkstuk praktisch realiseren; knelpunten en planwijzigingen vastleggen met tussentijdse foto’s.',
      'Een functietest uitvoeren en gebruikte instructies beoordelen (wat ontbrak in de tutorial, wat werd verbeterd?).',
      'Het fysieke werkstuk demonstreren en de oplossingsweg plus het grondstoffengebruik reflecteren.',
    ],
    example:
      'Techniek / beeldende kunst, jaargang 7: uit elektronica-schrootbehuizingen, resthout of tetrapaks ontstaat een functionele bureau-organizer of zonnestroomdrager – gedocumenteerd met 5 procesfoto’s en een kritiek op de gebruikte videotutorial.',
    subjectHints: {
      tec: 'Techniek / handvaardigheid: reparatieproject, constructie uit restmaterialen en gereedschapskennis.',
      ku: 'Beeldende kunst: productontwerp en objectkunst uit alledaagse materialen met functie-eis.',
      nw: 'Natuurwetenschappen: kringloopeconomie, materiaaleigenschappen en grondstofbesparing praktisch uitproberen.',
      wi: 'Economie: ingebouwde veroudering, reparatiecultuur en waardecreatie bij een concreet object onderzoeken.',
    },
    tools: [
      'gereedschap in het vak-/werkplaatslokaal en restmaterialen',
      'camera voor procesfoto’s (werkplaatsdagboek)',
      'selectie van getoetste instructievideo’s',
    ],
    didacticWarning:
      'Werkplaats- en arbeidsveiligheidsregels volgen: alleen ongevaarlijke restmaterialen en vrijgegeven gereedschap onder kundig toezicht gebruiken.',
    productCriteria: [
      'Functionaliteit, stabiliteit en ambachtelijke zorg van het werkstuk',
      'Zelfstandige probleemoplossing bij materiaal- en constructieknelpunten',
      'Veelzeggende procesdocumentatie (schets, tussenstadia, aanpassingen)',
      'Kritische reflectie op gebruikte instructies en het duurzaamheidsaspect',
    ],
  },
  d3d: {
    title: '3D-printen',
    shortDescription:
      'Leerlingen ontwerpen op basis van een schets op schaal een digitaal 3D-model in CAD, bereiden het in een slicer voor op de print en reflecteren op werking en modelgrenzen.',
    mediaCompetence: 'Problemen oplossen en handelen',
    taskDu:
      'Ontwerp een digitaal 3D-model bij {T}, leg eisen en maten vast in een schets en bereid de print voor in de slicer. Controleer het geprinte object, verbeter het waar nodig en formuleer een modelkritiek.',
    taskSie:
      'Plant en ontwerpt u een digitaal 3D-model bij {T} op basis van een schets op schaal, bereidt u de print als STL-bestand voor in de slicer en documenteert u tussenstappen en optimalisaties. Sluit af met een vakinhoudelijke foutanalyse en modelkritiek.',
    variants:
      'Functioneel onderdeel (techniek/alledaags gebruik) met prototype-iteratie of vakinhoudelijk aanschouwingsmodel (biologie/aardrijkskunde); bij gebrek aan printer ter plaatse printen via mediacentrum of beoordeling van het digitale CAD-model.',
    steps: [
      'Vakinhoudelijke vraag verhelderen en eisen, schaal en maten in een schets vastleggen.',
      'Onderdelen in een CAD-toepassing construeren en als STL-bestand exporteren.',
      'Printparameters in de slicersoftware instellen (ondersteuning, vulling, printtijd) en een printlogboek bijhouden.',
      'Object printen (bijv. PLA met FDM), nabewerken, pasvorm controleren en zo nodig iteratief verbeteren.',
      'Model presenteren, ontwerpkeuzes aan de hand van schetsen en CAD-tussenstappen toelichten en modelkritiek geven.',
    ],
    example:
      'Biologie, jaargang 8 (“Menselijke cel op schaal 1 : 10 000”): leerlingen schetsen celorganellen met maten, ontwerpen een openklapbaar model in CAD, printen het passend uit en reflecteren op sterke punten en vereenvoudigingen van het model.',
    subjectHints: {
      bio: 'Biologie / Natuurwetenschappen: zeer kleine of moeilijk toegankelijke structuren ruimtelijk modelleren en modelgrenzen kritisch toetsen.',
      ma: 'Wiskunde: meetkundige lichamen, schalen, inhouden en toleranties praktisch berekenen en controleren.',
      tec: 'Techniek: werkbare prototypes ontwerpen, belastbaarheid testen en in een tweede printronde optimaliseren.',
      inf: 'Informatica: parametrisch ontwerpen en de digitale productieketen (CAD → STL → slicer → G-code) doorgronden.',
      ek: 'Aardrijkskunde / Geschiedenis: reliëfmodellen, nederzettingsstructuren of historische bouwwerken op schaal reconstrueren.',
    },
    tools: [
      'CAD-toepassing (browsergebaseerd of parametrisch)',
      'slicersoftware',
      'FDM-3D-printer en PLA-filament (of samenwerkingspartner / mediacentrum)',
    ],
    didacticWarning:
      'Printtijden tijdig inplannen, ruimte goed ventileren en hete onderdelen niet aanraken; bij online CAD-tools privacy en schoolaccounts bewaken en bij groepswerk eigen onderdelen duidelijk toewijzen.',
    productCriteria: [
      'Vakinhoudelijke juistheid, zeggingskracht van het model en schaal en maten',
      'Pasvorm, printbaarheid en functionaliteit voor doel en doelgroep',
      'Zorgvuldige uitvoering en nabewerking',
      'Navolgbare procesdocumentatie (schetsen, CAD-tussenstappen, printlogboeken) en modelkritiek',
    ],
    fbgCustomCriteria: [
      { id: 'pic_d3d_modell', label: 'vakinhoudelijke juistheid, zeggingskracht van het model en schaal, maten en pasvorm' },
      { id: 'pic_d3d_fertigung', label: 'printbaarheid, functionaliteit en zorgvuldige uitvoering of nabewerking' },
      { id: 'pic_d3d_reflexion', label: 'navolgbare planning (schetsen, CAD-tussenstappen, printlogboeken) en foutanalyse en modelkritiek' },
    ],
  },
  prak: {
    title: 'Digitaal stageverslag',
    shortDescription:
      'Leerlingen documenteren hun bedrijfsstages gestructureerd met tekst-, foto- of audio-elementen en reflecteren doorlopend op hun ervaringen voor de eigen loopbaanoriëntatie.',
    mediaCompetence: 'Analyseren en reflecteren',
    taskDu:
      'Documenteer je bedrijfsstage bij {T} in een afgesproken digitale structuur: leg vooraf je verwachtingen vast, noteer werkzaamheden en indrukken van het beroepenveld (bijv. met audio of privacyconforme foto’s) en reflecteer aan het eind op je loopbaanoriëntatie.',
    taskSie:
      'Documenteert u uw stage bij {T} in een gestructureerde digitale omgeving of een portfolio: formuleert u verwachtingen vooraf, legt u uitgevoerde werkzaamheden en het beroepenveld vast met inachtneming van de bedrijfsprivacy en reflecteert u op uw inzichten voor de loopbaanoriëntatie.',
    variants:
      'Als doorlopend leerjaaroverstijgend portfolio over meerdere stages heen; afzien van beoordeling van vormgevende of technische inspanning ten gunste van reflectiediepte.',
    steps: [
      'Structuur en beoordelingsrubriek verhelderen en persoonlijke verwachtingen en doelen vóór aanvang van de stage vastleggen.',
      'Werkzaamheden, werkprocessen en ervaringen tijdens de stage doorlopend vastleggen.',
      'Inzichten in het beroepenveld (taken, eisen, opleidingsroutes) privacyconform verwerken met tekst-, audio- of foto-elementen.',
      'Verwachtingen en praktijkervaringen vergelijken en consequenties voor de eigen loopbaanoriëntatie overdenken.',
      'Het digitale verslag via het leerplatform van de school inleveren en benutten in het begeleidings- of evaluatiegesprek.',
    ],
    example:
      'Loopbaanoriëntatie / Politiek-Economie, jaargang 9: vóór een tweeweekse bedrijfsstage leggen leerlingen verwachtingen vast in een kort audiofragment, maken dagverslagen met privacyconforme foto’s van werkplek of resultaat en sluiten af met een beroepenveldpagina, reflectie en vooruitblik.',
    subjectHints: {
      pw: 'Politiek-Economie / Economie: beroepenvelden, bedrijfsprocessen en opleidingsroutes degelijk plaatsen.',
      de: 'Duits: zakelijke activiteitsverslagen taalkundig zuiver scheiden van reflecterende passages.',
      gl: 'Maatschappijleer / Loopbaanoriëntatie: ervaringen over meerdere leerjaren vergelijken en ontwikkeling documenteren.',
    },
    tools: [
      'tekstverwerker of digitale portfoliotool (bijv. LibreOffice, Word, OneNote)',
      'elektronische leeromgeving van de school (bijv. Moodle) voor beschermd inleveren',
      'optioneel audio- of camerafunctie voor privacyconforme bewijsstukken',
    ],
    didacticWarning:
      'Privacyregels van het bedrijf strikt naleven (geen bedrijfsgeheimen, geen ongeautoriseerde foto’s van personen); vormgevende of technische inspanning niet boven de vakinhoudelijke reflectie plaatsen.',
    productCriteria: [
      'Volledigheid, zorgvuldigheid en heldere structuur van de documentatie',
      'Navolgbare beschrijving van de werkzaamheden en het beroepenveld',
      'Consequente naleving van gegevensbescherming (bedrijfsgegevens, foto’s van personen)',
      'Kwaliteit van de persoonlijke reflectie en koppeling met de loopbaanoriëntatie',
    ],
    fbgCustomCriteria: [
      { id: 'pic_prak_doku', label: 'volledigheid, zorgvuldigheid en heldere structuur van de documentatie' },
      { id: 'pic_prak_inhalt', label: 'navolgbare beschrijving van werkzaamheden en beroepenveld met inachtneming van gegevensbescherming' },
      { id: 'pic_prak_reflexion', label: 'kwaliteit van de persoonlijke reflectie en verbinding tussen stage-ervaringen en loopbaanoriëntatie' },
    ],
  },
  port: {
    title: 'Digitaal portfolio',
    shortDescription:
      'Leerlingen bundelen over een leerreeek geselecteerde werkproducten, tussentijdse ontwerpen en reflecties en lichten hun competentiegroei toe in een kort portfoliogesprek.',
    mediaCompetence: 'Analyseren en reflecteren',
    taskDu:
      'Stel over {T} een portfolio samen uit drie gekozen werkbewijzen (bijv. een herwerkt ontwerp, een geslaagd kernproduct en een verdieping). Onderbouw bij elk bewijs je leergroei en presenteer je portfolio in een kort leergesprek.',
    taskSie:
      'Maakt u over {T} een gecureerd portfolio met drie veelzeggende prestatiebewijzen inclusief een gedocumenteerde herwerkingsstap. Reflecteert u uw competentieverwerving criteriageleid en licht u uw keuze toe in het afsluitende portfoliogesprek.',
    variants:
      'In de basisschool ook als analoge portfoliomap met audio-QR-codes of foto-inlagen; in de lichamelijke opvoeding als trainings- en bewegingsportfolio.',
    steps: [
      'De competentiedoelen van de eenheid, verplichte en vrije bewijzen plus leidvragen voor de reflectie bij de start openstellen.',
      'Tijdens de leerreeek werkresultaten, schetsen en feedbacknotities continu verzamelen.',
      'Tussentijdse check-in met peer- of leerkrachtfeedback op een ontwerpbewijs.',
      'De beste bewijzen cureren, de herwerking zichtbaar maken (voor-na) en de slotreflectie schrijven.',
      'Een kort portfoliogesprek (5–8 minuten) voeren aan de hand van een zelf gekozen bewijs.',
    ],
    example:
      'Wiskunde, jaargang 6 („ruimtefiguren en uitklapvlakken – verpakkingsontwerp”): het portfolio verenigt de eerste schets, oppervlakteberekening met gecorrigeerde meetfout, foto’s van het gebouwde model en een vijfminutig slotgesprek.',
    subjectHints: {
      de: 'Duits: schrijf- of leesportfolio met ruw concept, peerfeedback en eindversie.',
      fs: 'Moderne vreemde talen: dossier in de zin van het Europees taalportfolio (audio + tekst + reflectie).',
      ma: 'Wiskunde: probleemoplossend portfolio met gedocumenteerde dwaalwegen en oplossingsstrategieën.',
      ku: 'Beeldende kunst: werkprocesmap van de eerste ideeschets tot het voltooide werk.',
      sp: 'Lichamelijke opvoeding: trainingsportfolio rond uithouding, turnelement of speltactiek.',
    },
    tools: [
      'e-portfolio-/notitieboekfunctie van het schoolplatform',
      'e-book- of presentatieapplicatie',
      'alternatief analoge verzamelmap',
    ],
    productCriteria: [
      'Veelzeggende, onderbouwde keuze van de werkbewijzen',
      'Zichtbare herwerkings- en leergroei (voor-na-vergelijking)',
      'Diepte en eerlijkheid van de vakinhoudelijke procesreflectie',
      'Overzichtelijke multimediale structuur en overtuigend portfoliogesprek',
    ],
    fbgCustomCriteria: [
      { id: 'pic_port_belegauswahl', label: 'onderbouwde keuze van veelzeggende werkbewijzen en zichtbare leergroei' },
      { id: 'pic_port_reflexion', label: 'gedifferentieerde procesreflectie en zelfverzekerd portfoliogesprek' },
    ],
  },
  mmp: {
    title: 'Multimediale presentatie',
    shortDescription:
      'Een probleemgerichte vaklezing met bewust gereduceerde visuele media, demonstratie of gegevensvisualisatie – gekoppeld aan een daaropvolgend vakgesprek (colloquium).',
    mediaCompetence: 'Produceren en presenteren',
    taskDu:
      'Houd (alleen of in de groep) een leidvraaggerichte presentatie (6 tot 10 minuten) over {T}. Gebruik aanschouwelijke, niet met tekst overladen media ter ondersteuning van je vrije voordracht en beantwoord in het daaropvolgende colloquium verdiepende vervolgvragen.',
    taskSie:
      'Houdt u een leidvraaggerichte presentatie (8 tot 12 minuten) over {T} met functioneel gereduceerde visuele media. Neemt u onderbouwd standpunt in rond de leidvraag en verdedigt u uw resultaten in het daaropvolgende vakcolloquium.',
    variants:
      'Pecha-Kucha-formaat (bijv. 12 beelden à 20 seconden voor strakke focus in plaats van tekstdia’s); in de Duitse bovenbouw (havo/vwo-niveau) als gerichte training voor de presentatietoets in het Abitur.',
    steps: [
      'Een probleemrijke leidvraag formuleren in plaats van louter overzichtsthema en laten goedkeuren.',
      'Vakinhouden opzoeken, bronnen toetsen en een duidelijke argumentatieboog ontwerpen.',
      'Media functioneel vormgeven (diagrammen, schetsen, sleutelbeelden in plaats van voorgelezen tekstwanden) en handout/bronnenblad vastleggen.',
      'De vrije voordracht repeteren met tijdsmeting; bij groepswerk individuele verantwoordingsdomeinen duidelijk toewijzen.',
      'De presentatie houden en een kort, voorbereid colloquium met overdrachtsvragen aansluiten.',
    ],
    example:
      'Geschiedenis / politiek, jaargang 10: leidvraagpresentatie (8 min. voordracht + 5 min. colloquium) met maximaal 6 visuele bronnen-dia’s – de eigen bijdrage van de leerling blijkt bijzonder uit de antwoorden in het colloquium.',
    subjectHints: {
      all: 'In alle vakken vanaf jaargang 4 inzetbaar – beslissend is een echte leidvraag plus colloquium in plaats van een puur Wikipedia-referaat.',
      gw: 'Maatschappijwetenschappen en seminair vak: voorbereiding op presentatietoets en colloquium.',
    },
    tools: [
      'presentatiesoftware, documentenkamera of bord/flipchart',
      'steekkaarten en bronnenblad',
    ],
    productCriteria: [
      'Duidelijke leidvraag, vakinhoudelijke doordringing en onderbouwde slotbeschouwing',
      'Zinvolle reductie en visuele zegkracht van de gebruikte media',
      'Vrije, publieksgerichte voordracht en kloppend tijdsbeheer',
      'Vakinhoudelijke zekerheid bij vervolg- en overdrachtsvragen in het colloquium',
    ],
  },
  mind: {
    title: 'Interactieve mindmaps',
    shortDescription:
      'Complexe verbanden worden in een digitale mindmap of conceptmap (met gelabelde werkingsrelaties en mediabewijzen) gestructureerd netwerkvormig opgebouwd en mondeling verdedigd.',
    mediaCompetence: 'Zoeken, verwerken en bewaren',
    taskDu:
      'Maak over {T} een gestructureerde concept- of mindmap met minstens 15 centrale vakbegrippen, duidelijk gelabelde verbindingspijlen („leidt tot”, „remt”, „onderbouwt”) en gekozen voorbeelden. Licht in een kort gesprek drie centrale werkingsverbanden toe.',
    taskSie:
      'Ontwikkelt u over {T} een multimediaal verrijkte conceptmap met precies benoemde relaties tussen de vakbegrippen. Lichten en verdedigt u in het aansluitende kort colloquium gekozen oorzaak-werkingsketens en systeemgrenzen.',
    variants:
      'Voor-na-map (kennisnetwerk bij de start van de eenheid aanleggen, op het einde kleurrijk uitbreiden en de leergroei reflecteren); analoog met moderatiekaarten op pakpapier.',
    steps: [
      'Het verschil verhelderen: hiërarchische mindmap (boven-/onderbegrippen) versus netwerkachtige conceptmap (gelabelde relatiepijlen).',
      'Kernbegrippen rond {T} verzamelen, wegen en in een overkoepelende structuur brengen.',
      'Koppelingslijnen trekken, relaties precies labelen en gericht mediabewijzen (grafiek, bron, kort geluid) toevoegen.',
      'De structuur toetsen op overzichtelijkheid en het bestand lokaal opslaan/exporteren.',
      'In een kort gesprek (3–5 min.) spontaan gekozen knooppunten en koppelingen vakinhoudelijk uitleggen.',
    ],
    example:
      'Biologie / aardrijkskunde, jaargang 8 („koolstofkringloop en klimaatverandering”): leerlingen verweven opslagplaatsen, stromen en menselijke ingrepen met gelabelde pijlen en leggen in een kort gesprek uit wat er verandert als een koolstofput uitvalt.',
    subjectHints: {
      nw: 'Natuurwetenschappen: stofkringen, regelkringen of energieomzettingsketens verweven.',
      gw: 'Geschiedenis / politiek / economie: oorzakenverwevenheden, staatsorganen of economische kringloop.',
      de: 'Duits / moderne vreemde talen: personageconstellatie (sociogram) met tekstcitaten bij de verbindingspijlen.',
      inf: 'Informatica: systeemarchitectuur of voorstadium van een klassendiagram visualiseren.',
    },
    tools: [
      'mindmap-/conceptmap-applicatie (met lokale export) of digitaal prikbord',
      'alternatief moderatiekaarten op posterkarton',
    ],
    productCriteria: [
      'Vakinhoudelijke juistheid en volledigheid van de gekozen kernbegrippen',
      'Zegkracht en precisie van de gelabelde koppelingen',
      'Overzichtelijke hiërarchie en functioneel gebruik van aanvullende media/bewijzen',
      'Zelfverzekerde mondelinge toelichting van spontaan opgevraagde verbanden',
    ],
    fbgCustomCriteria: [
      { id: 'pic_mind_erlaeuterung', label: 'vakinhoudelijk precies labelen van de relaties en logische mondelinge toelichting' },
    ],
  },
  scr: {
    title: 'Geanimeerde leerproducten met blokprogrammering',
    shortDescription:
      'Met visuele blokprogrammering (bijv. Scratch, Snap!) ontwerpen leerlingen een interactieve simulatie, een leerquiz of een geanimeerde scène rond vakinhoud en leggen hun code uit.',
    mediaCompetence: 'Problemen oplossen en handelen',
    taskDu:
      'Programmeer met een bloktaal een kleine interactieve simulatie, een quiz of een geanimeerde scène over {T}. Documenteer kort jullie programmeeridee en leg in een live demonstratie (of een korte screencast) zowel de vakinhoud als jullie codestructuur uit.',
    taskSie:
      'Ontwikkelt u in een blokgebaseerde programmeeromgeving een interactieve simulatie of visualisatie over {T}. Lichten u in een live demonstratie de vakinhoudelijke modellering toe plus de gebruikte algoritmische controlestructuren.',
    variants:
      'Halfopen remix: de leerkracht stelt een half af starterproject beschikbaar dat de leerlingen vakinhoudelijk uitbreiden en debuggen – verlaagt de instapdrempel buiten de informaticales aanzienlijk.',
    steps: [
      'Het vakinhoudelijke verloop of de dialoog ontleden in toestanden, gebeurtenissen en condities (papieren stroomdiagram).',
      'Figuren/decor ontwerpen of het starterproject openen.',
      'De besturing met lussen, vertakkingen, variabelen of berichten stap voor stap implementeren.',
      'Wederzijdse spel-/functietest door een buurduo (debugronde).',
      'Het projectbestand inleveren en bij de demonstratie een klein codedeel live uitleggen of aanpassen.',
    ],
    example:
      'Natuurkunde / informatica, jaargang 7: interactieve simulatie van een remweg op droog respectievelijk nat wegdek met snelheidsschuifregelaar – in het kort gesprek leggen de leerlingen de variabele en het formuleblok uit.',
    subjectHints: {
      inf: 'Informatica: gebeurtenisbesturing, lussen, condities en variabelen aantonen in een eigen project.',
      ma: 'Wiskunde: coördinatensysteem, simulator voor toevalsexperimenten of veelhoekentekenaar programmeren.',
      nw: 'Natuurwetenschappen: eenvoudige toestandssimulatie (aggregatietoestanden, rover-en-prooi, stroomkringquiz).',
      spr: 'Talen (vanaf jaargang 4): interactieve dialoog van twee figuren met keuzevertakkingen in de doeltaal.',
    },
    tools: [
      'blokprogrammeeromgeving (bijv. Scratch / Snap! in de browser of offline)',
      'papieren verloopschets',
    ],
    productCriteria: [
      'Vakinhoudelijk correcte weergave respectievelijk modellering van het thema',
      'Betrouwbare programmafunctie en overzichtelijke blokstructuur',
      'Passend gebruik van algoritmische bouwstenen (lussen, condities, variabelen)',
      'Zelfstandig uitleggen van de programmeerlogica bij de demonstratie',
    ],
  },
  vr: {
    title: 'Virtuele rondgangen',
    shortDescription:
      'Een echte ruimte, een historisch toneel of een begaanbaar model wordt gecureerd als interactieve stationsrondgang (klikbare expositie, kaart of 360°-aanzicht) met infopunten.',
    mediaCompetence: 'Produceren en presenteren',
    taskDu:
      'Maak (alleen of samen) een interactieve rondgang over {T} met 5 tot 8 gekoppelde stations (bijv. als klikbare ruimte-/kaartpresentatie of 360°-scène). Leg per station precieze zaakteksten, eigen audioguides of bronbeelden vast en loods het publiek live langs gekozen stations.',
    taskSie:
      'Ontwerpt u een virtuele expositie respectievelijk een interactieve rondgang over {T} met 6 tot 8 gecureerde stations. Verbindt u ruimtelijke oriëntatie met onderbouwde zaakteksten, bronnen en eigen audiocommentaren en loodst u exemplarisch langs de expositie.',
    variants:
      'Technisch eenvoudig en privacyvriendelijk: interactieve diapresentatie met gelinkte plattegrond/liggingskaart (helemaal zonder speciaal VR-account) of echte schoolgangenexpo met lokaal aangeboden audioguides.',
    steps: [
      'Het expositieconcept, de leidvraag en het ruimte-/stationsplan samen ontwerpen en in het team verdelen.',
      'Per station bronnen, beelden (eigen foto’s of publiek domein) en vakfeiten opzoeken.',
      'Korte, treffende expositieteksten schrijven en minstens twee eigen audiotoelichtingen opnemen.',
      'Stations koppelen, navigatie testen en de bronnenlijst aanvullen.',
      'Vernissage in de les: live rondleiding langs de rondgang met vervolgvragen.',
    ],
    example:
      'Geschiedenis / beeldende kunst, jaargang 9: virtuele expositie over bouwwerken of herinneringsplekken in de eigen stad – via een klikbaar stadsplan openen eigen foto’s, historische vergelijkingsinfo en ingesproken tweeminutige audioguides.',
    subjectHints: {
      gesch: 'Geschiedenis: virtuele herinneringsplek of museumruimte met van commentaar voorziene bronexposities.',
      ek: 'Aardrijkskunde: interactieve excursiekaart met standplaatsfoto’s en ruimteanalyses.',
      ku: 'Beeldende kunst: gecureerde werkenschouw over een epoche of eigen leerlingwerk met audiocommentaar.',
      bio: 'Biologie: „reis door de cel / het hart” als klikbare functierondgang.',
      fs: 'Moderne vreemde talen: stadsbezoek / audioguide door een doeltaalstad.',
    },
    tools: [
      'presentatieprogramma met interne dialinks (plattegrondnavigatie)',
      'interactieve beeld-/360°-tools (H5P Virtual Tour)',
      'audio-opname voor eigen guidesporen',
    ],
    productCriteria: [
      'Gefundeerde recherche, vakinhoudelijke diepte en correcte beeld-/bronvermeldingen',
      'Rode draad van het expositieconcept en intuïtieve navigatie',
      'Kloppende integratie van eigen teksten, grafieken of audioguides',
      'Competente live rondleiding en beantwoording van publieksvragen',
    ],
  },
  szen: {
    title: 'Scenische interpretatie',
    shortDescription:
      'Teksten, historische conflicten of sociale situaties worden via tableaus, rolbiografieën en scenisch spel lichamelijk geïnterpreteerd en daarna aan de tekst onderbouwd.',
    mediaCompetence: '—',
    taskDu:
      'Werk rond {T} een scenische duiding uit (bijv. een reeks scènes met ingevroren tableaus of innerlijke stemmen). Schrijf vooraf een korte rolbiografie met tekstbewijzen, voer jullie scène op en onderbouw in de nabespreking jullie houdings-, ruimte- en uitdrukkingskeuzes.',
    taskSie:
      'Ontwikkelt u rond {T} een scenische interpretatie met gerichte inzet van theatrale middelen (ruimteconstellatie, lichaamshouding, stemvoering, rekwisiet). Documenteert u uw duidingsbenaderingen in een korte regie-/rolschets en licht u die toe in het aansluitende evaluatiegesprek.',
    variants:
      'Voor een vervanging van het klassenwerk („gedocumenteerd en gepresenteerd”) in elk geval de schriftelijke rolbiografie respectievelijk regieschets met tekstbewijzen als documentatiedeel mee inleveren!',
    steps: [
      'De tekstplaats of conflictsituatie nauwkeurig lezen en open plekken, machtsverhoudingen en figurendoelen markeren.',
      'Een korte schriftelijke rolbiografie respectievelijk regieschets schrijven met ruimteopstelling en sleutelcitaten.',
      'Lichaamshoudingen, afstanden, blikrichtingen, overgangen en het gereduceerde rekwisiet oefenen.',
      'De scène live opvoeren voor de leergroep.',
      'Evaluatiegesprek (eventueel „befraging in de rol / hete stoel”): weergavekeuzes aan de tekst verantwoorden.',
    ],
    example:
      'Duits / dramatische vorming, jaargang 8: groepen spelen het keerpunt van een novelle in drie van commentaar voorziene tableaus met gesproken onderteksten en leveren hun eenzijdige regie- en citaatschets in.',
    subjectHints: {
      de: 'Duits: innerlijke conflicten en figurenrelaties in drama, epiek of ballade zichtbaar maken.',
      ds: 'Dramatische vorming: ruimte, lichaamsspanning, status en tempo als betekenisdragers inzetten.',
      fs: 'Moderne vreemde talen: scenische dialoogbewerking in de doeltaal.',
      we: 'Godsdienst / waarden en normen: ethische conflicten en perspectiefwissel verkennen via tableaus en de „hete stoel”.',
    },
    tools: [
      'vrije speelruimte in het klaslokaal',
      'spaarzame rekwisieten',
      'schriftelijke rol-/regieschets als documentatie',
    ],
    productCriteria: [
      'Vakinhoudelijke respectievelijk tekstnabije diepte van de uitgewerkte duiding',
      'Precies gebruik van lichaamshouding, mimiek, stem en ruimteafstanden',
      'Duidelijke dramaturgische structuur van de scène',
      'Overtuigende schriftelijke regieschets en onderbouwing in de nabespreking',
    ],
    fbgCustomCriteria: [
      { id: 'pic_szen_deutung', label: 'navolgbare onderbouwing van de tekst- respectievelijk zaakduiding in het reflectiegesprek' },
    ],
  },
  chal: {
    title: 'Challenges',
    shortDescription:
      'Getrapte, handelings- en probleemgeoriënteerde uitdagingsopdrachten in meerdere levels – van basisvaardigheid via creatieve toepassing tot het ontwerpen van een eigen challenge.',
    mediaCompetence: 'Problemen oplossen en handelen',
    taskDu:
      'Beheers (alleen of in het team) de drietraps-challenge over {T}: level 1 (basisvaardigheid zeker tonen), level 2 (toepassing onder gewijzigde conditie) en level 3 (een eigen uitvoerbare challenge met oplossingshint voor een ander team ontwerpen en laten afnemen).',
    taskSie:
      'Beheerst u de drietraps-probleemoplossende challenge over {T} (basisbewijs, transfer onder randvoorwaarden plus ontwerp en uitproberen van een eigen challenge-opdracht) en licht u kort uw oplossingsstrategie toe.',
    variants:
      'Lichamelijke opvoeding: coördinatie- of acrobatiek-challengekaarten; natuurkunde/techniek: constructiechallenge (bijv. papieren brug met minimale draagkracht); wiskunde/informatica: breinbreker- of debugging-estafette; talen: microspreekchallenges.',
    steps: [
      'Getrapte challengekaarten (level 1 tot 3) met duidelijke succescriteria en veiligheidsregels beschikbaar stellen.',
      'Leerlingen proberen level 1 en 2 in de klas en laten behaalde trappen kort aftekenen of aantonen via een kort clipje/schets.',
      'In level 3 ontwerpen de leerlingen een eigen vakinhoudelijk passende extra challenge inclusief oplossing.',
      'Teams wisselen hun level-3-challenges onderling uit en testen ze.',
      'Korte bliksemreflectie: welke strategie leidde tot het doel en waar lag de grootste drempel?',
    ],
    example:
      'Natuurkunde / techniek, jaargang 6 („statica”): met 10 vellen oudpapier en plakband in 45 minuten een brug bouwen over 40 cm overspanning (level 1: draagt 200 g, level 2: draagt 500 g, level 3: het krachtverloop op de schets vaktaalnauwkeurig uitleggen).',
    subjectHints: {
      sp: 'Lichamelijke opvoeding: getrapte bewegings-, turn- of teamchallenges met duidelijke uitvoeringskenmerken.',
      ma: 'Wiskunde: getrapte breinbreker-, schattings- en onderbouwingstations in de klas.',
      nw: 'Natuurwetenschappen / techniek: constructie- of experimentchallenge met beperkt materiaal.',
      inf: 'Informatica: getrapte coderadels (capture-the-bug / algoritmiek-levels).',
    },
    tools: [
      'getrapte challengekaarten met stempel-/afnameveld (analoog)',
      'vaklokaal- of sportmateriaal',
    ],
    productCriteria: [
      'Veilige beheersing van de vakinhoudelijke respectievelijk motorische eisen in de levels',
      'Systematische oplossingsweg en productieve omgang met mislukte pogingen',
      'Vakinhoudelijke kwaliteit en oplosbaarheid van de zelf ontworpen level-3-challenge',
      'Korte, treffende toelichting van de eigen strategie',
    ],
    fbgCustomCriteria: [
      { id: 'pic_chal_levels', label: 'vakinhoudelijke passendheid van de oplossingsaanpakken en navolgbare uitwerking van de getrapte challenge-opdrachten' },
      { id: 'pic_chal_strategie', label: 'navolgbare oplossingsweg en slimme aanpassing na mislukte pogingen' },
      { id: 'pic_chal_eigene_aufgabe', label: 'kwaliteit en oplosbaarheid van de zelf ontwikkelde transferchallenge' },
      { id: 'pic_chal_kooperation', label: 'eerlijk, coöperatief samenwerken in het team' },
    ],
  },
  deb: {
    title: 'Debat',
    shortDescription:
      'Gestructureerd mondeling meningsgeschil over een precieze beslissingsvraag met duidelijke spreektijden, rollen (pro / contra) en criteriageleide evaluatie.',
    mediaCompetence: 'Communiceren en samenwerken',
    taskDu:
      'Bereid je met argumentkaarten voor beide kanten (pro en contra) voor op een strijdvraag over {T}. De te verdedigen positie wordt kort voor de start toegewezen; breng je argumenten in de openingsronde, het vrije beraad en de slotronde in en lever je voorbereidingskaarten mee in.',
    taskSie:
      'Werkt u voor beide posities (pro en contra) van een strijdvraag over {T} een onderbouwd argumentatiedossier uit. Verdedigt u de toegewezen positie regelgeleidend in openingsrede, beraad en slotwoord en levert u uw dossier in als documentatiedeel.',
    variants:
      'Verloop naar het voorbeeld van „Jugend debattiert” (2 pro tegen 2 contra, 12–24 min.); fishbowl-debat met wisselstoel; Engels: Parliamentary Debate; bij een vervanging van het klassenwerk het tweezijdige argumentatieblad als schriftelijke documentatie inleveren.',
    steps: [
      'Een precieze maatregelstrijdvraag formuleren (bijv. „Zullen we … op onze school / in onze deelstaat invoeren?”).',
      'Beide kanten voorbereiden: vakfeiten, voorbeelden, belangen en mogelijke tegenwerpingen vastleggen op pro-/contrakaarten.',
      'Optioneel AI als sparringpartner (K 03) in de voorbereiding gebruiken om tegenargumenten op de proef te stellen.',
      'Posities kort vóór de aanvang van het debat toewijzen en het debat met vaste tijdvakken uitvoeren (opening – vrij beraad – slot).',
      'Observatieduo’s geven criteriageleide feedback (beoordeeld wordt de debatprestatie, niet de persoonlijke politieke mening!).',
    ],
    example:
      'Biologie / waarden en normen, jaargang 10 („Mag het gebruik van de genenschaar CRISPR/Cas in de Europese landbouw worden toegestaan?”) – voorbereid met tweezijdig feitenblad, gedebatteerd in viertallen.',
    subjectHints: {
      de: 'Duits: mondeling argumenteren, aansluiten bij eerdere sprekers en precies slotwoord.',
      pol: 'Politiek / politiek-economie: actuele wets- of gemeentevragen multiperspectivisch behandelen.',
      nw: 'Biologie / scheikunde / natuurkunde: beoordelingscompetentie rond energie-, milieu- of bio-ethische vragen.',
      we: 'Godsdienst / waarden en normen: ethische controverses eerlijk en onderbouwd uitvechten.',
      inf: 'Informatica: strijdvragen over privacy, AI-gebruik en platformregulering.',
      fs: 'Moderne vreemde talen: Structured Classroom Debate met scaffolding van spreekmiddelen.',
    },
    tools: [
      'pro-/contravoorbereidingskaarten (als schriftelijk documentatiebewijs)',
      'tijdkaart / timer',
      'observatieformulier voor medeleerlingen',
    ],
    productCriteria: [
      'Overtuigende vakdeskundigheid en concrete vakinhoudelijke bewijzen',
      'Duidelijke, publieksgerichte uitdrukkingsvaardigheid',
      'Gespreksvaardigheid: nauwkeurig luisteren en direct ingaan op tegenargumenten',
      'Overtuigingskracht door weging en afwegend slotwoord',
    ],
  },
  mod: {
    title: 'Moderatie',
    shortDescription:
      'Leerlingen bereiden met een leidraad een vakdiscussieronde, panelgesprekssimulatie of evaluatiefase voor, leiden het gesprek neutraal en bundelen resultaten.',
    mediaCompetence: 'Communiceren en samenwerken',
    taskDu:
      'Bereid een moderatieleidraad voor voor een vakgesprek van 12 tot 15 minuten over {T} (instapimpuls, open kernvragen, doorvraagimpulsen, tijdsplan). Leid de gespreksronde in de les activerend, houd centrale resultaten zichtbaar vast en vat overeenstemming plus strijdpunten samen.',
    taskSie:
      'Ontwerpt u een gestructureerde moderatieleidraad voor een paneel- of werkgroepdiscussie van 15 minuten over {T}. Leidt u het gesprek vakkundig en boven de partijen staand, verweeft u spreekbijdragen spontaan en borgt u een precies slotbesluit.',
    variants:
      'Combinatie met een rollenspel (één persoon modereert de talkronde, drie personen vertegenwoordigen acteursrollen); moderatie van een resultaat- en bordfase in de vakles.',
    steps: [
      'De themacontroverse en de betrokken perspectieven uitwerken.',
      'Een schriftelijk moderatieplan maken: aanmoderatie, open vragen, overgangen, tijdsbuffer en vastleggingsvorm.',
      'De gespreksronde live leiden: spreekbeurten balanceren, bij onduidelijkheden vakinhoudelijk doorvragen, afdwalingen vriendelijk begrenzen.',
      'Tussentijdse en eindresultaten op bord/whiteboard bundelen en open strijdpunten precies benoemen.',
      'Het moderatieplan inleveren en het verloop kort zelf reflecteren.',
    ],
    example:
      'Politiek-economie, jaargang 10: een leerling modereert een paneelronde van 15 minuten over de mobiliteitsomslag tussen stadsplanning, detailhandel, jongerenraad en milieuorganisatie aan de hand van de ingeleverde moderatieleidraad.',
    subjectHints: {
      de: 'Duits: gesprekken leiden, spreekbijdragen gestructureerd verbinden en samenvatten.',
      pol: 'Politiek / economie: een paneldiscussie of burgerdialoog over belangconflicten modereren.',
      fs: 'Moderne vreemde talen: Panel Discussion Host met gerichte gesprekssturende taalmiddelen.',
      sem: 'Seminair vak: colloquium- en discussieleiding bij wetenschappelijke presentaties.',
    },
    tools: [
      'schriftelijke moderatieleidraad / moderatiekaarten',
      'bord, flipchart of prikbord voor resultaatvastlegging',
    ],
    sisterAppNote: 'Ondersteunt het opbouwen van moderatieleidraden en tijdsblokken.',
    productCriteria: [
      'Doordachte schriftelijke moderatieleidraad met open leidvragen',
      'Vakkundige aanmoderatie en duidelijke gespreksstructurering',
      'Activerende, evenwichtige betrokkenheid van alle gespreksdeelnemers',
      'Spontaan vakinhoudelijk doorvragen en precies samenvatten van resultaten',
    ],
  },
  modl: {
    title: 'Modelpresentatie',
    shortDescription:
      'Leerlingen ontwikkelen een fysiek demonstratie-/functiemodel of een digitaal 3D-model rond een zaakverhouding, presenteren het en reflecteren expliciet op de modelgrenzen.',
    mediaCompetence: 'Produceren en presenteren',
    taskDu:
      'Ontwerp en bouw (alleen of in de groep) een aanschouwelijk structuur- of functiemodel over {T} op basis van een gelabelde bouwschets. Presenteer het model in vijf minuten en leg precies uit welke eigenschappen van het origineel het model goed weergeeft – en waar zijn modelgrenzen liggen.',
    taskSie:
      'Construeert u een fysiek of digitaal model over {T} op basis van een gedocumenteerde planningschets. Lichten u in een vijfminutige presentatie de functie- respectievelijk structuuranalogieën tot het origineel toe en beoordeelt u systematisch de modelgrenzen.',
    variants:
      'Eenvoudige alledaagse materialen in een schoendoos (geen dure hobbydozen beoordelen!); digitaal 3D-/CAD-model; in Duits/dramatische vorming als decormodel bij een dramascène.',
    steps: [
      'Het originele voorwerp analyseren: welke structuren of functies moet het model zichtbaar maken (en welke bewust weglaten)?',
      'Een bouwschets met legenda en materiaallijst maken.',
      'Het model construeren uit eenvoudige alledaagse materialen (of in de 3D-editor).',
      'De modelkritiek voorbereiden: wat klopt met de werkelijkheid (bijv. opbouw) en wat wijkt af (bijv. schaal, materiaal, snelheid)?',
      'Het model demonstreren, legenda/schets inleveren en overdrachtsvragen over de werking beantwoorden.',
    ],
    example:
      'Biologie, jaargang 7 („middenrifademhaling”): functiemodel van beker, ballonnen en rietje – in het kort gesprek legt de leerling de drukverhoudingen uit plus de grens van het model (starre beker in plaats van bewegelijke borstkas).',
    subjectHints: {
      bio: 'Biologie: functiemodel van gewricht, long, oog of celopbouw met expliciete modelkritiek.',
      ph: 'Natuurkunde / scheikunde: deeltjes-, stroomkring-, planeten- of molecuulmodel.',
      ma: 'Wiskunde: geometrische lichamen, schaalmodellen of verduidelijking van inhoudsformules.',
      ek: 'Aardrijkskunde: laagmodel van een vulkaan, grondwaterlaag of stadswijk.',
      ku: 'Beeldende kunst / Duits: architectuur- of decormodel bij een scène.',
    },
    tools: [
      'eenvoudige alledaagse materialen / karton (gelijke kansen borgen!)',
      'gelabelde bouw- en functieschets',
      'optioneel 3D-constructiesoftware',
    ],
    productCriteria: [
      'Vakinhoudelijk correcte vertaling van de centrale structuur- respectievelijk functiekenmerken',
      'Veelzeggende planningschets met duidelijke legenda',
      'Doelmatige, aanschouwelijke uitvoering (zonder beoordeling van dure kooponderdelen)',
      'Gedifferentieerde reflectie op de modelgrenzen in de presentatie',
    ],
    fbgCustomCriteria: [
      { id: 'pic_modl_modellkritik', label: 'kritische reflectie op de zegkracht en de grenzen van het eigen model' },
    ],
  },
  rol: {
    title: 'Rollenspelen en simulaties',
    shortDescription:
      'In een simulatiespel, onderhandeling of alledaagse simulatie verdedigen leerlingen acteurspecifieke belangen vakinhoudelijk gefundeerd en evalueren daarna verloop en compromissen.',
    mediaCompetence: 'Communiceren en samenwerken',
    taskDu:
      'Bereid je rol voor de simulatie over {T} voor op een schriftelijke rolkaart (doelen, vakinhoudelijke argumenten, rode lijnen, mogelijke compromissen). Verdedig je positie actief in de onderhandeling en reflecteer daarna schriftelijk of mondeling op het bereikte resultaat vergeleken met de realiteit.',
    taskSie:
      'Werkt u voor uw acteursrol in het simulatiespel over {T} een strategiedocument uit (belangensituatie, zakelijke argumenten, handelingsopties, compromislijnen). Handelt u in de onderhandelingsfase consistent met uw rol en analyseert u daarna verloop, machtsverhoudingen en realiteitsgehalte.',
    variants:
      'Gemeenteraadszitting, VN-klimaatconferentie, cao-onderhandeling, historische crisistop of rechtszitting; in moderne vreemde talen: communicatieve alledaagse situaties en conflictoplossingsgesprekken.',
    steps: [
      'Het uitgangsscenario, het conflictobject, de procedureregels en de acteursrollen introduceren.',
      'Rolvoorbereiding: belangen, gegevens/feiten en onderhandelingstrategie schriftelijk uitwerken op de rolkaart.',
      'Uitvoering van de simulatie met duidelijke fasen (inleidende statements – informele onderhandeling – stemming/besluit).',
      'Bewust „uit de rol stappen” (de rol verlaten!): scheiding van gespeelde positie en eigen persoon.',
      'Evaluatie en reflectie: waarom ontstond dit resultaat en waar verschilt de simulatie van de realiteit?',
    ],
    example:
      'Politiek-economie, jaargang 9: simulatiespel van een gemeenteraadszitting over de aanwijzing van een bedrijventerrein versus natuurgebied – ingeleverd worden strategieblad en korte reflectie; geobserveerd wordt de onderhandelingsvoering.',
    subjectHints: {
      pol: 'Politiek / economie: wetgevings-, cao- of gemeentesimulatiespel om belangconflicten zichtbaar te maken.',
      gesch: 'Geschiedenis: historische beslissingssituatie (met aansluitende vergelijking: hoe verliep het werkelijk?).',
      fs: 'Moderne vreemde talen: roldialogen (sollicitatiegesprek, klacht, interculturele onderhandeling) in de doeltaal.',
      we: 'Godsdienst / waarden en normen: ethiekrad-simulatie rond medisch- of techniekethische casussen.',
    },
    tools: [
      'scenariomateriaal en schriftelijke rol-/strategiekaart',
      'naam-/rolborden voor duidelijke scheiding van persoon en rol',
    ],
    productCriteria: [
      'Gefundeerde schriftelijke rolvoorbereiding met passende zakelijke argumenten',
      'Geloofwaardige, rolconsistente en respectvolle onderhandelingsvoering',
      'Reactievermogen op impulsen van andere actorgroepen',
      'Gedifferentieerde reflectie op het simulatieresultaat en zijn grenzen tot de realiteit',
    ],
  },
};
