import type { GuideCopy, FreeGuideKey } from './guides';

const msVersies = 'https://learn.microsoft.com/en-us/copilot/plan/copilot-overview';
const msData = 'https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection';
const msPersoonlijk = 'https://support.microsoft.com/en-us/microsoft-365-copilot/customize-how-microsoft-365-copilot-responds-to-you';
const msPrompts = 'https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-writing-prompts-in-microsoft-365-copilot';
const ap = 'https://www.autoriteitpersoonsgegevens.nl/en/current/caution-use-of-ai-chatbot-may-lead-to-data-breaches';
const act = 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX%3A32026R1744';
const faqEu = 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers';

export const guidesNl: Record<FreeGuideKey, GuideCopy> = {
  guideCopilot: {
    name: 'Copilot op je werk',
    title: 'Copilot-handleiding: beginnen op je werk | Jesco Trainingen',
    description: 'Handleiding Microsoft Copilot in het Nederlands. Welke versie heb je, hoe stel je een goede vraag en wat mag erin? Met prompts om te kopiëren.',
    h1: 'Handleiding Microsoft Copilot voor je werk',
    lead: 'Ga naar copilot.cloud.microsoft, log in met je werkaccount en geef Copilot één taak die je vandaag toch al moet doen. Hier lees je welke versie je hebt, hoe je de vraag stelt en wat je zelf controleert.',
    teaser: 'Welke versie heb je, hoe begin je en wat mag erin? Met vier prompts om te kopiëren.',
    sections: [
      {
        id: 'sterk', h: 'Waar is Copilot sterk in?',
        blocks: [
          { t: 'p', v: 'Copilot is sterk in werken met je mail, agenda en documenten in Microsoft 365. Hij zit in programma’s die je misschien al gebruikt, zoals Outlook, Teams en Word. Gebruikt je organisatie geen Microsoft 365, dan ligt een andere AI meer voor de hand.' },
          { t: 'link', v: 'Alle zes naast elkaar staan bij', to: 'guides', label: 'de handleidingen' },
        ],
      },
      {
        id: 'versie', h: 'Welke versie van Copilot heb ik?',
        blocks: [
          { t: 'p', v: 'Microsoft heeft drie versies voor organisaties. In de apps staat een label, zodat je ziet welke je gebruikt.' },
          { t: 'dl', v: [
            ['Copilot Chat (Basic)', 'Een chat die informatie van het web gebruikt. Wat er in jouw bestanden staat, weet hij pas als je het plakt of uploadt. In Outlook en Teams kan hij ook gebruiken wat je open hebt staan.'],
            ['Microsoft 365 Copilot (Basic)', 'Hetzelfde, en je kunt Copilot ook openen in Word, Excel, PowerPoint en OneNote.'],
            ['Microsoft 365 Copilot (Premium)', 'De betaalde licentie. Copilot kan ook zoeken in je mail, agenda, vergaderingen en bestanden waar jij toegang toe hebt.'],
          ] },
          { t: 'p', v: 'Twijfel je, vraag het dan aan IT. Microsoft verandert de namen vaak en je organisatie kan onderdelen uitzetten.' },
        ],
      },
      {
        id: 'beginnen', h: 'Zo stel je je eerste vraag',
        blocks: [
          { t: 'ol', v: [
            'Kies iets wat je vandaag moet doen en zelf kunt beoordelen, zoals een lange tekst inkorten.',
            'Open Copilot en controleer of je bent ingelogd met je werkaccount.',
            'Plak de tekst of voeg het bestand toe. Doe dat alleen als het bij jullie mag.',
            'Schrijf erbij wat je wilt, voor wie het is en hoe het eruit moet zien.',
            'Lees het antwoord na. Klopt er iets niet, zeg dan precies wat er anders moet.',
          ] },
          { t: 'copy', h: 'Een eerste prompt', v: 'Kort de tekst hieronder in tot 150 woorden. De lezer is een collega die er niets van weet. Laat alle datums en bedragen staan en voeg niets toe wat niet in de tekst staat.\n\n[plak hier je tekst]' },
        ],
      },
      {
        id: 'prompts', h: 'Vier prompts voor een gewone werkweek',
        blocks: [
          { t: 'copy', h: 'Twee voorstellen vergelijken', v: 'Vergelijk de twee voorstellen in een tabel met prijs, looptijd, wat erin zit en wat niet. Staat iets er niet in, schrijf dan “niet genoemd”. Noem daarna drie vragen die ik aan beide partijen moet stellen.' },
          { t: 'copy', h: 'Een moeilijke tekst begrijpen', v: 'Leg deze tekst uit aan iemand zonder voorkennis. Gebruik korte zinnen. Noem apart welke woorden vaktaal zijn en wat ze betekenen.' },
          { t: 'copy', h: 'Een formule in Excel', v: 'Ik heb in Excel in kolom A een datum en in kolom B een bedrag. Geef een formule voor het totaal per maand en leg in twee zinnen uit wat elk deel doet.' },
          { t: 'copy', h: 'Je eigen plan laten bevragen', v: 'Lees dit plan als een kritische collega. Geef de vijf lastigste vragen die ik in het overleg kan krijgen. Schrijf het plan niet opnieuw.' },
          { t: 'link', v: 'Wil je zelf zulke vragen leren maken? Lees dan', to: 'guidePrompts', label: 'hoe je een goede prompt schrijft' },
        ],
      },
      {
        id: 'instructies', h: 'Leg één keer uit hoe jij werkt',
        blocks: [
          { t: 'p', v: 'Met persoonlijke instructies hoef je niet elke keer hetzelfde te vertellen. Open in Copilot de instellingen, kies Personalisatie (Personalization) en zoek de tegel voor aangepaste instructies (Custom instructions). Je beheerder kan dit hebben uitgezet.' },
          { t: 'copy', h: 'Voorbeeld van een instructie', v: 'Antwoord in het Nederlands, in korte zinnen en met je en jij. Begin met het antwoord en geef daarna pas uitleg. Weet je iets niet zeker, zeg dat dan. Verzin geen namen, cijfers of bronnen.' },
        ],
      },
      {
        id: 'gegevens', h: 'Wat mag je in Copilot zetten?',
        blocks: [
          { t: 'p', v: 'Dat bepaalt je eigen organisatie. Log je in met een werkaccount, dan gelden de zakelijke voorwaarden van Microsoft. Daarin staat dat je vragen en de antwoorden niet worden gebruikt om de basismodellen te trainen.' },
          { t: 'p', v: 'Dat maakt nog niet alles toegestaan. Voor gegevens over gezondheid, personeel of klanten gelden ook de privacyregels en jullie eigen afspraken. Zoekt Copilot iets op via het web, dan gelden daarvoor weer andere voorwaarden.' },
          { t: 'link', v: 'Zijn er bij jullie nog geen afspraken? Begin met', to: 'guidePolicy', label: 'dit voorbeeld van AI-beleid op één A4' },
        ],
      },
      {
        id: 'controleren', h: 'Wat controleer je zelf?',
        blocks: [
          { t: 'p', v: 'Kijk altijd naar namen, bedragen, datums en citaten. Een samenvatting kan ook iets weglaten wat voor jou belangrijk is. Zoek daarom één punt op waarvan je weet dat het in de tekst staat.' },
          { t: 'link', v: 'Meer hierover staat in', to: 'guideCheck', label: 'AI-antwoorden controleren in vijf stappen' },
        ],
      },
    ],
    faq: [
      ['Is Microsoft Copilot gratis?', 'Copilot Chat zit bij de zakelijke Microsoft 365-abonnementen die ervoor in aanmerking komen. Voor de versie die in je mail en bestanden zoekt, is een extra betaalde licentie nodig.'],
      ['Kan Copilot al mijn mail lezen?', 'Met de betaalde licentie kan Copilot gebruiken waar jij zelf toegang toe hebt, ook je mail. Zonder die licentie gebruikt hij alleen wat je zelf plakt, uploadt of open hebt staan.'],
      ['Wat is het verschil tussen Copilot en ChatGPT?', 'Allebei schrijven ze antwoorden met een taalmodel. Copilot is van Microsoft en zit in programma’s als Outlook, Teams en Word. ChatGPT is van OpenAI en staat daar los van. Gebruik op je werk de tool die je organisatie heeft goedgekeurd.'],
      ['Waarom ziet mijn Copilot er anders uit?', 'Je versie, de instellingen van je organisatie en nieuwe updates maken verschil. Deze handleiding is gecontroleerd op 24 december 2026.'],
    ],
    sources: [
      ['Microsoft Learn, overzicht van Copilot en de licenties (Engels)', msVersies],
      ['Microsoft Learn, gegevensbescherming in Copilot (Engels)', msData],
      ['Microsoft Support, persoonlijke instructies instellen (Engels)', msPersoonlijk],
    ],
  },
  guidePrompts: {
    name: 'Prompts schrijven',
    title: 'Prompts schrijven: uitleg en voorbeelden | Jesco Trainingen',
    description: 'Hoe schrijf je een goede prompt? Vier onderdelen, een voorbeeld voor en na, en zes prompts voor kantoorwerk om te kopiëren. Voor Copilot en ChatGPT.',
    h1: 'Een goede prompt schrijven',
    lead: 'Een prompt is de vraag of opdracht die je aan AI geeft. Een goede prompt vertelt vier dingen: wat je wilt, waarom, welke informatie AI moet gebruiken en hoe het antwoord eruit moet zien.',
    teaser: 'De vier onderdelen van een goede vraag aan AI, met zes voorbeelden voor kantoorwerk.',
    sections: [
      {
        id: 'onderdelen', h: 'De vier onderdelen van een prompt',
        blocks: [
          { t: 'dl', v: [
            ['Doel', 'Wat moet AI doen? “Schrijf een uitnodiging” is duidelijker dan “iets over de teamdag”.'],
            ['Context', 'Voor wie is het en waarom nu? Vertel wat een nieuwe collega ook zou moeten weten.'],
            ['Bron', 'Welke tekst, cijfers of voorbeelden moet AI gebruiken? Plak ze erbij als dat mag.'],
            ['Vorm', 'Hoe lang, welke toon, een tabel of een mail? Zeg ook wat je niet wilt.'],
          ] },
          { t: 'p', v: 'Microsoft gebruikt voor Copilot dezelfde vier onderdelen. Ze werken ook in ChatGPT, Claude en Gemini. Alleen het doel is altijd nodig. De rest voeg je toe als het antwoord te algemeen blijft.' },
        ],
      },
      {
        id: 'voorbeeld', h: 'Dezelfde vraag, twee keer gesteld',
        blocks: [
          { t: 'quote', h: 'Te weinig om mee te werken', v: 'Schrijf een mail over de nieuwe planning.' },
          { t: 'copy', h: 'Hier kan AI iets mee', v: 'Schrijf een mail aan mijn team van acht mensen. Vanaf maandag plannen we diensten twee weken vooruit in plaats van één. De reden: mensen willen eerder weten wanneer ze vrij zijn. Twee collega’s zijn bang dat ruilen lastiger wordt, dus zeg dat ruilen mogelijk blijft. Maximaal 120 woorden, vriendelijk en zonder vergadertaal.' },
          { t: 'p', v: 'De tweede vraag is langer, omdat er dingen in staan die alleen jij weet. Daar zit het verschil.' },
        ],
      },
      {
        id: 'voorbeelden', h: 'Zes prompts om te kopiëren',
        blocks: [
          { t: 'p', v: 'Vervang wat tussen haken staat. Laat persoonsgegevens weg als je niet zeker weet of ze in de tool mogen.' },
          { t: 'copy', h: 'Een mail vriendelijker maken', v: 'Herschrijf deze mail zodat hij vriendelijk en duidelijk is. De boodschap mag niet veranderen. Houd hem korter dan het origineel.\n\n[plak hier je mail]' },
          { t: 'copy', h: 'Een agenda maken', v: 'Maak een agenda voor een overleg van [45 minuten] over [onderwerp]. Aan het eind moet er een besluit liggen over [besluit]. Geef per punt een vraag en een tijd.' },
          { t: 'copy', h: 'Actiepunten uit notities halen', v: 'Haal de acties uit deze notities. Zet ze in een tabel met wie, wat en wanneer. Staat een naam of datum er niet bij, zet er dan een vraagteken neer.\n\n[plak hier je notities]' },
          { t: 'copy', h: 'Ideeën verzamelen', v: 'Geef tien ideeën voor [doel]. We hebben [budget] en [tijd]. Maak ze verschillend van elkaar en zet bij elk idee één nadeel.' },
          { t: 'copy', h: 'Een gesprek oefenen', v: 'Speel een collega die twijfelt over [onderwerp]. Reageer steeds in een paar zinnen en geef niet te snel toe. Ik oefen het gesprek. Als ik “stop” schrijf, vertel je wat goed ging en wat beter kan.' },
          { t: 'copy', h: 'Eerst vragen laten stellen', v: 'Ik wil [taak]. Stel me eerst vijf vragen die je nodig hebt om dit goed te doen. Wacht op mijn antwoorden voordat je begint.' },
        ],
      },
      {
        id: 'verbeteren', h: 'Wat als het antwoord tegenvalt?',
        blocks: [
          { t: 'p', v: 'Reageer op het antwoord zoals je dat bij een collega zou doen. Zeg wat er anders moet.' },
          { t: 'ul', v: [
            'Te lang: “Maak dit half zo lang en houd de voorbeelden.”',
            'Te algemeen: “Gebruik alleen wat er in mijn tekst staat.”',
            'Verkeerde toon: “Dit klinkt als reclame. Schrijf het zoals je het aan een collega vertelt.”',
            'Verkeerde richting: begin een nieuw gesprek. Dan neemt AI de eerdere poging niet mee.',
          ] },
          { t: 'link', v: 'Klinkt het antwoord goed, dan kan het nog steeds fout zijn. Lees', to: 'guideCheck', label: 'hoe je een AI-antwoord controleert' },
        ],
      },
      {
        id: 'sjabloon', h: 'Een leeg sjabloon',
        blocks: [
          { t: 'copy', h: 'Sjabloon', v: 'Doel: [wat moet je doen?]\nContext: [voor wie is het en waarom?]\nBron: [gebruik alleen deze informatie]\nVorm: [lengte, toon, tabel of tekst]\nNiet doen: [wat wil ik niet zien?]\nWeet je iets niet zeker, zeg dat dan.' },
        ],
      },
    ],
    faq: [
      ['Moet ik AI een rol geven, zoals “je bent een expert”?', 'Dat mag, maar het hoeft niet. Vertel liever voor wie de tekst is en wat die persoon al weet. Daar kan AI meer mee.'],
      ['Moet ik prompts in het Engels schrijven?', 'Nee. Je kunt gewoon Nederlands gebruiken in Copilot, ChatGPT, Claude en Gemini. Schrijf erbij in welke taal je het antwoord wilt.'],
      ['Hoe lang moet een prompt zijn?', 'Zo lang als nodig is om uit te leggen wat je bedoelt. Voor een synoniem is één regel genoeg. Voor een voorstel aan een klant schrijf je er een paar zinnen bij.'],
      ['Mag ik bedrijfsinformatie in een prompt zetten?', 'Alleen als dat past bij de afspraken van je organisatie. Zijn die er niet, zet er dan geen persoonsgegevens of vertrouwelijke stukken in en vraag het na.'],
    ],
    sources: [['Microsoft Support, beginnen met prompts in Copilot (Engels)', msPrompts]],
  },
  guidePolicy: {
    name: 'AI-beleid op één A4',
    title: 'AI-beleid opstellen: voorbeeld op één A4 | Jesco Trainingen',
    description: 'Een voorbeeld van AI-beleid dat je kunt kopiëren en invullen. Met uitleg per onderdeel, wat de AI Act en de privacytoezichthouder zeggen, en tips.',
    h1: 'AI-beleid opstellen op één A4',
    lead: 'In AI-beleid staat welke tools je gebruikt, wat er niet in mag, wie controleert en wie beslist. Hieronder staat een voorbeeld dat je kunt kopiëren en met een paar collega’s kunt invullen.',
    teaser: 'Een voorbeeld om te kopiëren en in te vullen, met uitleg over de regels.',
    sections: [
      {
        id: 'voorbeeld', h: 'Voorbeeld van AI-beleid',
        blocks: [
          { t: 'p', v: 'Vervang alles tussen haken. Schrap wat niet bij jullie past. Een kort stuk dat klopt, werkt beter dan een lang stuk dat niemand leest.' },
          { t: 'copy', h: 'AI-afspraken van [organisatie]', v: 'AI-afspraken van [organisatie]\nVersie [datum]. We kijken er weer naar op [datum]. Vragen? Ga naar [naam].\n\n1. Welke tools gebruiken we?\nVoor werk gebruiken we [tool] met ons werkaccount. Andere AI-tools gebruik je pas als [naam] akkoord heeft gegeven. Je krijgt binnen [aantal] werkdagen antwoord.\n\n2. Wat mag erin?\nWel: openbare teksten, algemene vragen, eigen ideeën.\nEerst overleggen: interne stukken en verslagen. Haal namen weg.\nNiet: gegevens over gezondheid, personeelsdossiers, wachtwoorden en [voorbeeld uit ons werk].\n\n3. Wie controleert?\nWie iets verstuurt, is ervoor verantwoordelijk. Controleer namen, bedragen, datums en bronnen. Bij [soort stukken] leest altijd een tweede collega mee.\n\n4. Wanneer vertellen we dat we AI gebruikten?\nBij [situatie, bijvoorbeeld een rapport voor een klant]. Bij een spellingcontrole hoeft het niet.\n\n5. Waarvoor gebruiken we AI niet?\nAI beslist niet over mensen, zoals bij sollicitaties, beoordelingen of klachten.\n\n6. Wat als het misgaat?\nHeb je iets ingevoerd wat er niet in mocht, of ging er een fout de deur uit? Meld het dezelfde dag bij [naam]. We zoeken samen een oplossing.' },
        ],
      },
      {
        id: 'invullen', h: 'Zo vul je het in',
        blocks: [
          { t: 'ol', v: [
            'Vraag het team welke AI ze nu al gebruiken, ook privéaccounts en gratis tools. Spreek af dat niemand daar last mee krijgt.',
            'Kies met een kleine groep de tools die je toestaat. Neem iemand van IT of privacy mee.',
            'Zoek bij punt 2 voorbeelden uit jullie eigen werk. “Geen gevoelige informatie” is voor de meeste mensen te vaag.',
            'Laat een privacyfunctionaris of jurist meelezen, zeker als je met klant- of patiëntgegevens werkt.',
            'Bespreek het in een teamoverleg met twee twijfelgevallen. Pas de tekst daarna aan.',
          ] },
          { t: 'link', v: 'Wil je dit met een groep doen? Bekijk', to: 'workgroup', label: 'de werksessie voor een AI-werkgroep' },
        ],
      },
      {
        id: 'regels', h: 'Wat zeggen de regels?',
        blocks: [
          { t: 'p', v: 'Gebruik je AI in je organisatie, dan vraagt artikel 4 van de Europese AI-verordening dat je maatregelen neemt om de AI-kennis van je mensen te ondersteunen. Een vaste vorm schrijft de Europese Commissie daar niet voor.' },
          { t: 'p', v: 'De Autoriteit Persoonsgegevens vindt het belangrijk dat organisaties duidelijke afspraken maken over AI-chatbots en vertellen welke gegevens er wel en niet in mogen. Voert iemand tegen de afspraken in persoonsgegevens in, dan is dat een datalek. Dat moet je in veel gevallen melden.' },
          { t: 'link', v: 'Meer over de wet staat bij', to: 'literacy', label: 'AI-geletterdheid en de AI Act' },
          { t: 'p', v: 'Dit voorbeeld is geen juridisch advies. Gebruik je AI bijvoorbeeld voor werving of beoordeling van personeel, dan gelden er meer regels.' },
        ],
      },
      {
        id: 'levend', h: 'Hoe zorg je dat mensen het gebruiken?',
        blocks: [
          { t: 'ul', v: [
            'Zet het op de plek waar mensen al kijken, zoals de startpagina van het intranet.',
            'Noem één persoon bij wie je met vragen terechtkunt.',
            'Bespreek elke paar maanden een voorbeeld dat goed ging en een dat misging.',
            'Zet een datum in de agenda om de afspraken na te lopen. Tools veranderen snel.',
          ] },
        ],
      },
    ],
    faq: [
      ['Is AI-beleid verplicht?', 'De AI Act vraagt maatregelen voor AI-geletterdheid, maar schrijft daar geen beleidsdocument voor voor. Voor persoonsgegevens gelden de privacyregels altijd. Beleid op papier maakt het makkelijker om je daaraan te houden.'],
      ['Moet de ondernemingsraad meekijken?', 'Dat kan nodig zijn, bijvoorbeeld als een AI-systeem geschikt is om gedrag of prestaties van medewerkers te volgen. Betrek de OR vroeg en vraag bij twijfel een jurist.'],
      ['Moeten we ChatGPT verbieden?', 'Dat bepaal je zelf. Verbied je een tool, bied dan een alternatief dat wel mag. Anders gebruiken mensen misschien hun eigen account en zie je het niet meer.'],
      ['Mag ik dit voorbeeld gebruiken voor mijn organisatie?', 'Ja. Kopieer het, pas het aan en gebruik het binnen je eigen organisatie.'],
    ],
    sources: [
      ['Verordening (EU) 2026/1744, met de nieuwe tekst van artikel 4', act],
      ['Europese Commissie, vragen en antwoorden over AI-geletterdheid (Engels)', faqEu],
      ['Autoriteit Persoonsgegevens, AI-chatbots en datalekken (Engels)', ap],
    ],
  },
  guideCheck: {
    name: 'AI-antwoorden controleren',
    title: 'AI-antwoorden controleren in 5 stappen | Jesco Trainingen',
    description: 'Hoe weet je of een antwoord van ChatGPT of Copilot klopt? Vijf stappen om fouten te vinden, en hoeveel controle past bij welke taak.',
    h1: 'AI-antwoorden controleren in vijf stappen',
    lead: 'Controleer eerst wat het meeste kwaad kan als het fout is: namen, bedragen, datums, citaten en bronnen. Met de vijf stappen hieronder weet je waar je moet kijken en wanneer je mag stoppen.',
    teaser: 'Waar kijk je naar, en hoeveel controle past bij welke taak?',
    sections: [
      {
        id: 'waarom', h: 'Waarom klinkt een fout antwoord zo goed?',
        blocks: [
          { t: 'p', v: 'Een taalmodel voorspelt welke woorden waarschijnlijk volgen. Daardoor leest een antwoord prettig, ook als de inhoud niet klopt. Aan de toon hoor je dus niet of het waar is.' },
          { t: 'p', v: 'Mensen gaan ook minder goed opletten als een systeem het meestal goed doet. Onderzoekers noemen dat automation bias (Parasuraman en Manzey, 2010). Een vaste manier van controleren helpt daartegen.' },
        ],
      },
      {
        id: 'stappen', h: 'De vijf stappen',
        blocks: [
          { t: 'ol', v: [
            'Bedenk wat er gebeurt als het fout is. Een idee voor een teamuitje hoef je niet na te trekken, een bedrag in een offerte wel.',
            'Markeer alles wat je kunt nazoeken: namen, cijfers, datums, citaten, wetten en bronnen.',
            'Zoek die punten op buiten de AI, in het oorspronkelijke document of op de officiële website.',
            'Open elke bron. Bestaat hij, en staat er echt wat AI beweert?',
            'Kijk wat er ontbreekt. Leg het antwoord naast je eigen kennis of vraag een collega die het onderwerp kent.',
          ] },
        ],
      },
      {
        id: 'hoeveel', h: 'Hoeveel controle is genoeg?',
        blocks: [
          { t: 'dl', v: [
            ['Ideeën en eerste versies', 'Doorlezen is genoeg. Je kiest toch zelf wat je gebruikt.'],
            ['Een samenvatting', 'Zoek drie punten terug in het origineel. Kijk ook of het belangrijkste besluit erin staat.'],
            ['Een mail of brief naar buiten', 'Controleer elke naam, datum en toezegging. Lees de tekst een keer hardop.'],
            ['Cijfers en formules', 'Reken een paar regels zelf na, ook een lege en een vreemde waarde.'],
            ['Juridisch, medisch of financieel', 'Gebruik AI hooguit om je vraag voor te bereiden. Laat een deskundige het antwoord beoordelen.'],
          ] },
          { t: 'p', v: 'Weet je zelf te weinig van het onderwerp om een fout te zien, dan heb je iemand nodig die dat wel kan. In een experiment met consultants kwamen mensen met AI vaker op een fout antwoord uit bij een taak die buiten het bereik van AI viel (Dell’Acqua en collega’s, 2023).' },
        ],
      },
      {
        id: 'prompts', h: 'Prompts die controleren makkelijker maken',
        blocks: [
          { t: 'copy', h: 'Laat zien waar het staat', v: 'Geef bij elk punt het letterlijke citaat uit het document waarop je je baseert, met het paginanummer of het kopje erbij. Kun je het niet terugvinden, schrijf dan “niet gevonden”.' },
          { t: 'copy', h: 'Maak een controlelijst', v: 'Zet alle namen, cijfers, datums en verwijzingen uit je antwoord onder elkaar in een lijst, zodat ik ze zelf kan nazoeken. Beoordeel ze niet.' },
          { t: 'copy', h: 'Vraag naar de zwakke plekken', v: 'Welke delen van je antwoord zijn een aanname? Welke informatie zou je nodig hebben om het zeker te weten?' },
          { t: 'p', v: 'Deze vragen helpen je zoeken. Het controleren zelf blijft jouw werk, want ook op deze vragen kan AI een fout antwoord geven.' },
        ],
      },
      {
        id: 'fout', h: 'Je vindt een fout. Wat nu?',
        blocks: [
          { t: 'p', v: 'Verbeter het zelf of vraag om een nieuwe versie, en controleer die opnieuw. Vertel het ook aan je collega’s, want zij gebruiken waarschijnlijk dezelfde tool. Is de fout al verstuurd, zet hem dan meteen recht.' },
          { t: 'link', v: 'Spreek vooraf af waar je een fout meldt. Dat staat in', to: 'guidePolicy', label: 'het voorbeeld van AI-beleid op één A4' },
        ],
      },
    ],
    faq: [
      ['Kan ik AI vragen om zijn eigen antwoord te controleren?', 'Je kunt het vragen en soms vindt hij een fout. Reken er niet op. Hij kan een goed antwoord afkeuren of een fout antwoord nog een keer bevestigen. Zoek belangrijke punten zelf op.'],
      ['Zijn de bronnen die AI noemt betrouwbaar?', 'Niet vanzelf. Een bron kan verzonnen zijn, of bestaan en iets anders zeggen. Open de link en zoek de zin waar het om gaat.'],
      ['Wat is een hallucinatie van AI?', 'Een hallucinatie is een antwoord dat overtuigend klinkt en toch verzonnen is. AI noemt dan bijvoorbeeld een boek, wet of cijfer dat niet bestaat.'],
      ['Kost controleren niet meer tijd dan het zelf doen?', 'Soms wel. Merk je dat bij een taak, doe hem dan zelf. Gebruik AI vooral voor werk dat je snel kunt beoordelen.'],
    ],
    sources: [
      ['Parasuraman en Manzey (2010), over te veel vertrouwen in automatisering (Engels)', 'https://doi.org/10.1177/0018720810376055'],
      ['Dell’Acqua en collega’s (2023), onderzoek onder consultants (Engels)', 'https://doi.org/10.2139/ssrn.4573321'],
    ],
  },
};
