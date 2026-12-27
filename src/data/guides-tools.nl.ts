// Verkooppagina's bij de pdf's "… in je werkdag". Copilot staat in guides.nl.ts, omdat daar ook een gratis handleiding bij hoort.
import type { GuideCopy, ToolGuideKey } from './guides';

const pdfTaal: [string, string] = ['Hoe krijg ik de pdf?', 'Je rekent af via Stripe. Daarna staat de downloadknop meteen op je scherm. De factuur komt per mail. De downloadlink blijft 30 dagen werken.'];
const veranderd = (naam: string): [string, string] => ['Klopt de handleiding nog als er iets verandert?', `De handleiding is gemaakt in december 2026. ${naam} verandert vaak, dus een knop kan later anders heten of ergens anders staan. De uitleg over goed vragen, controleren en veilig werken blijft bruikbaar.`];

export const toolGuidesNl: Record<ToolGuideKey, GuideCopy> = {
  guideChatgpt: {
    name: 'ChatGPT',
    title: 'ChatGPT-handleiding in het Nederlands | Jesco Trainingen',
    description: 'ChatGPT gebruiken op je werk? Lees waar hij sterk in is en wat er met je chats gebeurt. Met een Nederlandse handleiding van 31 pagina’s als pdf.',
    h1: 'Handleiding: ChatGPT in je werkdag',
    lead: 'ChatGPT is sterk in teksten schrijven, ideeën bedenken en afbeeldingen maken. In deze Nederlandse handleiding leer je hem veilig instellen en gebruiken voor je mail, je overleg en je verslagen.',
    teaser: 'Voor wie veel schrijft, ideeën zoekt of beeld nodig heeft.',
    sections: [
      {
        id: 'sterk', h: 'Waar is ChatGPT sterk in?',
        blocks: [
          { t: 'p', v: 'ChatGPT is de AI-assistent van OpenAI. Je kunt hem breed inzetten, maar op kantoor heb je er vooral hier iets aan:' },
          { t: 'ul', v: [
            'Een eerste versie schrijven van een mail, nieuwsbericht of uitnodiging.',
            'Ideeën verzamelen als je vastzit, en daarna laten zeggen welke het zwakst zijn.',
            'Een afbeelding maken voor een presentatie of poster, vanuit een beschrijving.',
          ] },
        ],
      },
      {
        id: 'anders', h: 'Wanneer kies je beter iets anders?',
        blocks: [
          { t: 'link', v: 'Heb je vooral actuele informatie met bronnen nodig? Kijk dan naar', to: 'guidePerplexity', label: 'Perplexity' },
          { t: 'link', v: 'Zit je werk in Outlook, Teams en Word? Dan ligt dit meer voor de hand:', to: 'guideCopilot', label: 'Microsoft Copilot' },
        ],
      },
      {
        id: 'gegevens', h: 'Wordt er met je chats getraind?',
        blocks: [
          { t: 'dl', v: [
            ['Gratis, Go, Plus en Pro', 'Standaard wel. Je kunt het uitzetten in de instellingen en houdt dan gewoon je geschiedenis.'],
            ['Business, Enterprise en Edu', 'Standaard niet.'],
          ] },
          { t: 'p', v: 'Zet vertrouwelijke gegevens ook na het uitzetten niet in een persoonlijk account. In de pdf staat waar de knop zit, met een schermafbeelding.' },
        ],
      },
      {
        id: 'proberen', h: 'Probeer dit eerst',
        blocks: [{ t: 'copy', h: 'Ideeën bedenken en meteen kiezen', v: 'Bedenk tien titels voor een intern bericht over [onderwerp]. De lezers zijn collega’s die weinig tijd hebben. Zet daarna de drie beste bovenaan en leg in één zin per titel uit waarom.' }],
      },
    ],
    faq: [
      ['Waar zijn mijn eigen GPT’s gebleven?', 'OpenAI is op 11 december 2026 gestopt met eigen GPT’s. Sommige grote organisaties hebben uitstel tot 28 februari 2027. Een vaste hulp maak je nu met een project of een plug-in. De handleiding laat zien hoe, met een sjabloon.'],
      ['Heb ik een betaald ChatGPT-abonnement nodig?', 'Voor het grootste deel van de handleiding niet. Sommige onderdelen, zoals skills, hangen af van je versie. Dat staat er dan bij.'],
      pdfTaal, veranderd('ChatGPT'),
    ],
    sources: [
      ['OpenAI, wat ChatGPT kan (Engels)', 'https://help.openai.com/en/articles/9260256-chatgpt-capabilities-overview'],
      ['OpenAI, hoe je gegevens worden gebruikt (Engels)', 'https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance'],
      ['OpenAI, het einde van eigen GPT’s (Engels)', 'https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq'],
    ],
  },
  guideClaude: {
    name: 'Claude',
    title: 'Claude-handleiding in het Nederlands | Jesco Trainingen',
    description: 'Claude gebruiken op je werk? Lees waarom hij handig is bij lange documenten en complete bestanden. Met een Nederlandse handleiding als pdf.',
    h1: 'Handleiding: Claude in je werkdag',
    lead: 'Claude is sterk in lange documenten, zorgvuldig schrijven en complete bestanden maken. In deze Nederlandse handleiding leer je hem veilig instellen en gebruiken voor je mail, je overleg en je verslagen.',
    teaser: 'Voor wie met lange stukken werkt of een kant-en-klaar bestand wil.',
    sections: [
      {
        id: 'sterk', h: 'Waar is Claude sterk in?',
        blocks: [
          { t: 'p', v: 'Claude is de AI-assistent van Anthropic. Je merkt het verschil vooral als er een stapel tekst op je bureau ligt:' },
          { t: 'ul', v: [
            'Een lang rapport of beleidsstuk doornemen en er gerichte vragen over stellen.',
            'Een tekst herschrijven zonder dat de betekenis verschuift.',
            'Een Word-document, Excel-bestand, presentatie of pdf maken die je kunt downloaden.',
          ] },
        ],
      },
      {
        id: 'anders', h: 'Wanneer kies je beter iets anders?',
        blocks: [
          { t: 'link', v: 'Wil je vooral afbeeldingen maken of snel ideeën verzamelen? Kijk dan naar', to: 'guideChatgpt', label: 'ChatGPT' },
          { t: 'link', v: 'Werkt je organisatie met Gmail en Google Drive? Dan sluit dit beter aan:', to: 'guideGemini', label: 'Gemini' },
        ],
      },
      {
        id: 'gegevens', h: 'Wordt er met je chats getraind?',
        blocks: [
          { t: 'dl', v: [
            ['Free, Pro, Max en Ultra', 'Alleen als het schuifje daarvoor aan staat. Controleer dat zelf bij de privacy-instellingen.'],
            ['Team en Enterprise', 'Standaard niet.'],
          ] },
          { t: 'p', v: 'Een incognitogesprek wordt niet gebruikt om Claude te verbeteren. Vertrouwelijke gegevens horen toch niet in een persoonlijk account. In de pdf staat welk schuifje je moet hebben.' },
        ],
      },
      {
        id: 'proberen', h: 'Probeer dit eerst',
        blocks: [{ t: 'copy', h: 'Een lang document bevragen', v: 'Lees het bijgevoegde document. Maak een tabel met drie kolommen: het besluit, wie het moet uitvoeren en op welke pagina het staat. Staat er geen naam of pagina bij, schrijf dan “niet genoemd”.' }],
      },
    ],
    faq: [
      ['Is Claude er in het Nederlands?', 'Je kunt Claude in het Nederlands vragen stellen en krijgt dan Nederlands antwoord. De schermen in de handleiding zijn Engels. Achter elke knop staat wat hij betekent.'],
      ['Kan de gratis versie van Claude ook bestanden maken?', 'Ja. Volgens Anthropic kan dat met alle versies, ook met Free. Elke versie heeft wel een maximum aan gebruik.'],
      pdfTaal, veranderd('Claude'),
    ],
    sources: [
      ['Anthropic, bestanden maken en bewerken met Claude (Engels)', 'https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude'],
      ['Anthropic, bestanden uploaden (Engels)', 'https://support.claude.com/en/articles/8241126-upload-files-to-claude'],
      ['Anthropic, je privacy-instellingen (Engels)', 'https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings'],
    ],
  },
  guideGemini: {
    name: 'Gemini',
    title: 'Gemini-handleiding in het Nederlands | Jesco Trainingen',
    description: 'Google Gemini gebruiken op je werk? Lees hoe hij samenwerkt met Gmail, Drive en Documenten. Met een Nederlandse handleiding van 31 pagina’s.',
    h1: 'Handleiding: Gemini in je werkdag',
    lead: 'Gemini is sterk in zoeken op Google en werken met Gmail, Drive en Documenten. In deze Nederlandse handleiding leer je hem veilig instellen en gebruiken voor je mail, je overleg en je verslagen.',
    teaser: 'Voor wie met Gmail, Google Drive en Documenten werkt.',
    sections: [
      {
        id: 'sterk', h: 'Waar is Gemini sterk in?',
        blocks: [
          { t: 'p', v: 'Gemini is de AI-assistent van Google. Hij is het handigst als je werk al in Google staat:' },
          { t: 'ul', v: [
            'Mails over één onderwerp terugvinden en samenvatten in Gmail.',
            'Een bestand uit Google Drive meegeven zonder het eerst te downloaden.',
            'Iets opzoeken op Google en er meteen op doorvragen.',
          ] },
          { t: 'p', v: 'Hiervoor moet je Google Workspace aan Gemini koppelen. Je beheerder kan dat hebben uitgezet.' },
        ],
      },
      {
        id: 'anders', h: 'Wanneer kies je beter iets anders?',
        blocks: [
          { t: 'link', v: 'Werkt je organisatie met Outlook en Teams? Dan past dit beter:', to: 'guideCopilot', label: 'Microsoft Copilot' },
          { t: 'link', v: 'Wil je bij elk antwoord de bronnen zien? Kijk dan naar', to: 'guidePerplexity', label: 'Perplexity' },
        ],
      },
      {
        id: 'gegevens', h: 'Wat doet Google met je gesprekken?',
        blocks: [
          { t: 'dl', v: [
            ['Persoonlijk account, gratis of betaald', 'Google kan gesprekken gebruiken om zijn AI te verbeteren. Mensen kunnen een deel ervan bekijken. Je kunt dit beperken in de instellingen.'],
            ['Werkaccount via Google Workspace', 'Volgens Google worden je gesprekken niet zonder toestemming gebruikt om AI te trainen buiten je organisatie.'],
          ] },
          { t: 'p', v: 'Google vraagt zelf om geen vertrouwelijke informatie in te voeren in de persoonlijke versie. Gebruik voor je werk dus je werkaccount.' },
        ],
      },
      {
        id: 'proberen', h: 'Probeer dit eerst',
        blocks: [{ t: 'copy', h: 'Terugzoeken in je mail', v: 'Zoek in Gmail de mails van de afgelopen twee weken over [onderwerp]. Zet onder elkaar wat er is afgesproken, door wie en op welke datum. Noem apart welke vragen nog open staan.' }],
      },
    ],
    faq: [
      ['Waar zijn mijn Gems gebleven?', 'Google vervangt Gems door vaardigheden. Bij persoonlijke accounts zijn Gems op 17 december 2026 weggehaald. Werkaccounts volgen in 2027. De handleiding laat zien hoe je een vaardigheid maakt.'],
      ['Is Gemini Notebook hetzelfde als NotebookLM?', 'Ja, NotebookLM heet nu Gemini Notebook. In de handleiding lees je hoe je bronnen over één onderwerp bij elkaar zet.'],
      pdfTaal, veranderd('Gemini'),
    ],
    sources: [
      ['Google, Workspace koppelen aan Gemini (Engels)', 'https://support.google.com/gemini/answer/15229592?hl=en'],
      ['Google, privacy in de Gemini-apps (Engels)', 'https://support.google.com/gemini/answer/13594961?hl=en'],
      ['Google, privacy van AI in Workspace (Engels)', 'https://support.google.com/a/answer/15706919?hl=en'],
      ['Google, van Gems naar vaardigheden (Engels)', 'https://support.google.com/gemini/answer/18560919?hl=en'],
    ],
  },
  guideMistral: {
    name: 'Mistral Vibe',
    title: 'Mistral Vibe-handleiding (Le Chat) | Jesco Trainingen',
    description: 'Mistral Vibe, vroeger Le Chat, is een AI-assistent uit Frankrijk. Lees waar hij sterk in is en leer hem gebruiken met een Nederlandse pdf.',
    h1: 'Handleiding: Mistral Vibe in je werkdag',
    lead: 'Mistral Vibe is een Europees alternatief, sterk in koppelingen en vaste werkwijzen. Tot mei 2026 heette hij Le Chat. In deze Nederlandse handleiding leer je hem veilig instellen en gebruiken in je werk.',
    teaser: 'Voor wie een Europese aanbieder zoekt, met koppelingen en vaste werkwijzen.',
    sections: [
      {
        id: 'sterk', h: 'Waar is Mistral Vibe sterk in?',
        blocks: [
          { t: 'p', v: 'Vibe is de AI-assistent van het Franse bedrijf Mistral. Kies hem als je liever een aanbieder uit Europa gebruikt, en voor werk dat steeds terugkomt:' },
          { t: 'ul', v: [
            'Een vaste werkwijze vastleggen in een skill, bijvoorbeeld voor je notulen.',
            'Koppelen met onder andere Gmail, Google Drive, SharePoint en Slack.',
            'Een taak met meer stappen laten uitvoeren en tussendoor zelf goedkeuren.',
          ] },
        ],
      },
      {
        id: 'anders', h: 'Wanneer kies je beter iets anders?',
        blocks: [
          { t: 'link', v: 'Zit je werk vooral in lange documenten? Kijk dan naar', to: 'guideClaude', label: 'Claude' },
          { t: 'link', v: 'Heeft je organisatie al Microsoft 365? Dan is dit vaak de kortste weg:', to: 'guideCopilot', label: 'Microsoft Copilot' },
        ],
      },
      {
        id: 'gegevens', h: 'Wordt er met je chats getraind?',
        blocks: [
          { t: 'dl', v: [
            ['Free, Pro en Student', 'Dat kan aan staan. Zet het zelf uit in het beheerscherm of in de app.'],
            ['Team', 'Laat je beheerder controleren hoe het is ingesteld.'],
            ['Enterprise', 'Standaard niet.'],
          ] },
          { t: 'p', v: 'Een Europese aanbieder neemt je eigen verantwoordelijkheid niet over. Vertrouwelijke gegevens horen ook hier niet in een persoonlijk account.' },
        ],
      },
      {
        id: 'proberen', h: 'Probeer dit eerst',
        blocks: [{ t: 'copy', h: 'Een vaste werkwijze vastleggen', v: 'Ik maak elke week een overzicht van [onderwerp]. Stel me vijf vragen over hoe ik dat nu doe, één voor één. Schrijf daarna een vaste werkwijze op in maximaal acht stappen, met de kopjes die elke keer terugkomen.' }],
      },
    ],
    faq: [
      ['Is Mistral Vibe hetzelfde als Le Chat?', 'Ja. Mistral heeft Le Chat in mei 2026 omgedoopt tot Vibe. Je account, gesprekken en instellingen zijn meegegaan. Je logt nog steeds in op chat.mistral.ai.'],
      ['Waar zijn mijn Agents van Le Chat?', 'Mistral heeft ze vervangen door Skills. In de handleiding staat hoe je er een maakt, met een voorbeeld voor notulen.'],
      pdfTaal, veranderd('Vibe'),
    ],
    sources: [
      ['Mistral, over Vibe (Engels)', 'https://mistral.ai/products/vibe/'],
      ['Mistral, van Le Chat naar Vibe (Engels)', 'https://docs.mistral.ai/vibe/overview'],
      ['Mistral, trainen met je gegevens uitzetten (Engels)', 'https://help.mistral.ai/en/articles/455207-can-i-opt-out-of-my-input-or-output-data-being-used-for-training'],
    ],
  },
  guidePerplexity: {
    name: 'Perplexity',
    title: 'Perplexity-handleiding in het Nederlands | Jesco Trainingen',
    description: 'Perplexity zoekt actuele informatie en zet de bronnen erbij. Lees wanneer je hem kiest en leer hem gebruiken met een Nederlandse handleiding.',
    h1: 'Handleiding: Perplexity in je werkdag',
    lead: 'Perplexity is sterk in actuele informatie zoeken, met bronnen die je kunt aanklikken. In deze Nederlandse handleiding leer je hem veilig instellen, goede zoekvragen stellen en de bronnen controleren.',
    teaser: 'Voor wie veel uitzoekt en wil zien waar een antwoord vandaan komt.',
    sections: [
      {
        id: 'sterk', h: 'Waar is Perplexity sterk in?',
        blocks: [
          { t: 'p', v: 'Perplexity is een zoekmachine met AI. Je stelt een vraag, hij zoekt op het web en zet genummerde bronnen bij het antwoord. Dat helpt bij:' },
          { t: 'ul', v: [
            'Uitzoeken wat er kort geleden is veranderd, zoals een regel of een prijs.',
            'Producten of diensten vergelijken, met bij elk punt een bron.',
            'Een eerste overzicht maken van wat er over een onderwerp bekend is.',
          ] },
          { t: 'p', v: 'Klik de bronnen altijd aan. Een samenvatting kan iets anders zeggen dan de pagina waar hij naar verwijst.' },
        ],
      },
      {
        id: 'anders', h: 'Wanneer kies je beter iets anders?',
        blocks: [
          { t: 'link', v: 'Wil je vooral teksten schrijven of beeld maken? Kijk dan naar', to: 'guideChatgpt', label: 'ChatGPT' },
          { t: 'link', v: 'Heb je het document al en wil je er goed doorheen? Dan past dit beter:', to: 'guideClaude', label: 'Claude' },
        ],
      },
      {
        id: 'gegevens', h: 'Wordt er met je vragen getraind?',
        blocks: [
          { t: 'dl', v: [
            ['Gratis, Pro en Max', 'Standaard wel. Je kunt het uitzetten in de instellingen. Dat geldt alleen voor nieuwe vragen.'],
            ['Enterprise Pro en Enterprise Max', 'Nee.'],
          ] },
          { t: 'p', v: 'Ook een zoekvraag kan vertrouwelijk zijn, bijvoorbeeld met de naam van een klant erin. Laat die namen weg. In de pdf staat waar je de instelling vindt.' },
        ],
      },
      {
        id: 'proberen', h: 'Probeer dit eerst',
        blocks: [{ t: 'copy', h: 'Zoeken met bronnen die je vertrouwt', v: 'Welke regels gelden er nu in Nederland voor [onderwerp]? Gebruik alleen pagina’s van de overheid en toezichthouders. Zet bij elk punt de link en de datum van de pagina. Kun je iets niet vinden, zeg dat dan.' }],
      },
    ],
    faq: [
      ['Wat is het verschil tussen Perplexity en Google?', 'Google geeft je vooral een lijst met pagina’s. Perplexity schrijft een antwoord en zet erbij welke pagina’s daarvoor zijn gebruikt. Je moet die bronnen nog wel zelf openen.'],
      ['Kan ik een bron van Perplexity zomaar overnemen?', 'Nee, open hem eerst. Kijk of de pagina bestaat, of er staat wat Perplexity zegt en hoe oud de informatie is.'],
      pdfTaal, veranderd('Perplexity'),
    ],
    sources: [
      ['Perplexity, hoe het werkt (Engels)', 'https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work'],
      ['Perplexity, welke gegevens worden verzameld (Engels)', 'https://www.perplexity.ai/help-center/en/articles/11564572-data-collection-at-perplexity'],
    ],
  },
};
