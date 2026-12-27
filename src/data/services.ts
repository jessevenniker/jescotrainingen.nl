// De trainingen die elk een eigen zoekpagina hebben. Eén view (src/views/Service.astro) toont ze.
// Elke tekst staat er in twee talen. Pas je de ene aan, pas dan ook de andere aan.
// Juridische feiten: gecontroleerd op 24 december 2026, zie `sources` per pagina.
import type { Lang, RouteKey } from '../i18n';

export type ServiceKey = Extract<RouteKey, 'copilot' | 'literacy' | 'workgroup' | 'council' | 'seniors'>;
export interface ServiceCopy {
  name: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** Openingsblok: beantwoordt meteen de vraag waarmee iemand hier komt. */
  introH: string;
  intro: string[];
  /** Het onderdeel waar deze pagina om draait. `quote` is een letterlijk te gebruiken vraag of prompt. */
  coreH: string;
  coreP: string;
  core: { h: string; p: string; quote?: string }[];
  traffic?: boolean;
  doH: string;
  do: string[];
  proof?: { h: string; p: string[] };
  facts: [string, string][];
  /** Alleen bij aanbod dat nog niet eerder is gegeven. */
  isNew?: string;
  faq: [string, string][];
  sources?: [string, string][];
  /** Wanneer de bronnen zijn nagekeken, als dat niet 24 december 2026 was. */
  checked?: string;
}

const act = 'https://eur-lex.europa.eu/legal-content/NL/TXT/HTML/?uri=CELEX%3A32026R1744';
const actEn = 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A32026R1744';
const faqEu = 'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers';
const cbsOnline = 'https://www.cbs.nl/nl-nl/longread/rapportages/2026/digitalisering-en-kenniseconomie-2025/4-ict-gebruik-personen';
const cbsAi = 'https://www.cbs.nl/nl-nl/nieuws/2026/49/meer-mensen-gebruiken-ai-ook-populariteit-slimme-apparaten-gegroeid';
const seniorWeb = 'https://www.rodi.nl/heemskerk/nieuws/509430/senioren-willen-leren-omgaan-met-ai-niet-bang-maken-maar-wegwijs-maken';
const welkom = 'https://www.ouderenfonds.nl/activiteiten/welkom-online/';
const wor = 'https://wetten.overheid.nl/BWBR0002747/';

export const serviceKeys: ServiceKey[] = ['copilot', 'literacy', 'workgroup', 'council', 'seniors'];

export const services: Record<ServiceKey, Record<Lang, ServiceCopy>> = {
  copilot: {
    nl: {
      name: 'Copilot op de werkvloer',
      title: 'Copilot-training op locatie voor teams | Jesco Trainingen',
      description: 'Training Microsoft Copilot voor kantoorteams, bij jullie op locatie. Oefenen met je eigen mail, overleg en verslagen, met de gratis of de betaalde versie.',
      h1: 'Copilot-training voor je team',
      lead: 'Je team oefent met Microsoft Copilot in het eigen werk: de mail, het overleg en het verslag. Het kan met de gratis en met de betaalde versie.',
      introH: 'Een licentie verandert nog geen werkdag',
      intro: [
        'Veel mensen proberen Copilot een paar keer, krijgen een matig antwoord en gaan terug naar hoe ze het altijd deden. Een ander neemt juist alles over zonder het na te lezen.',
        'In de training beginnen we daarom bij het werk dat er die week ligt. Daarna kijken we welke vraag aan Copilot daarbij helpt en wat je zelf moet blijven controleren.',
      ],
      coreH: 'Vier momenten uit een gewone werkdag',
      coreP: 'Met dit soort vragen oefenen we. Je kunt ze nu al uitproberen in Copilot. Gebruik geen persoonsgegevens als je niet zeker weet of dat mag.',
      core: [
        { h: 'Een lange mailwisseling', p: 'Je komt terug van vakantie en er staan dertig berichten over één onderwerp.', quote: 'Vat deze mailwisseling samen in vijf zinnen. Zet daaronder wat er is besloten, wat nog openstaat en wat er van mij wordt verwacht. Noem bij elk punt uit welke mail het komt.' },
        { h: 'Een lastig antwoord', p: 'Iemand is boos en jij moet nee zeggen.', quote: 'Schrijf een antwoord van hooguit 120 woorden. Ik kan dit verzoek niet toezeggen. Benoem eerst wat vervelend is voor de ander, leg de reden uit en noem één ding dat wel kan. Doe geen beloftes.' },
        { h: 'Een overleg voorbereiden', p: 'Over een uur zit je aan tafel en de agenda is te vol.', quote: 'Dit is de agenda voor een overleg van een uur. Welke drie punten vragen een besluit? Geef per punt de vraag die we moeten beantwoorden en stel een tijd voor.' },
        { h: 'Het verslag', p: 'Je hebt losse aantekeningen en iedereen wacht op de actiepunten.', quote: 'Maak van deze aantekeningen een kort verslag met besluiten en acties. Staat er bij een actie geen naam of datum? Zet er dan een vraagteken bij en vul niets zelf in.' },
      ],
      traffic: true,
      doH: 'Wat er verder aan bod komt',
      do: [
        'Hoe een taalmodel aan een antwoord komt, en waarom controleren erbij hoort',
        'Persoonlijke instructies, zodat je niet elke keer hetzelfde hoeft uit te leggen',
        'Notebooks en agents: wat je ermee kunt en voor wie het zin heeft',
        'Het verschil tussen de gratis en de betaalde versie in jullie organisatie',
      ],
      proof: {
        h: 'Zo ging het bij een zorgorganisatie',
        p: [
          'Vanuit mijn stage gaf ik Copilot-trainingen aan stafmedewerkers van een zorgorganisatie. In december 2026 zaten er negen mensen in de groep, met grote verschillen in niveau. We begonnen bij hun mail, overleg en verslagen en oefenden anderhalf uur.',
          'Alle negen snappen nu beter waarom ze AI-antwoorden moeten controleren, en alle negen gingen weg met een concreet voornemen. Ze gaven me als trainer gemiddeld een 9,4. De vraag of ze weten hoe ze Copilot goed inzetten, kreeg een 7,8.',
          'Hun belangrijkste tip was om meer live in Copilot te laten zien.',
        ],
      },
      facts: [['Duur', '2 à 3 uur'], ['Groep', '8 tot 16 mensen'], ['Waar', 'Bij jullie op locatie'], ['Taal', 'Nederlands of Engels'], ['Nodig', 'Een laptop en toegang tot Copilot'], ['Prijs', 'Vanaf €1.250 excl. btw per groep']],
      faq: [
        ['Hebben we een betaalde Copilot-licentie nodig?', 'Nee. We kunnen oefenen met de gratis versie die bij jullie werkaccount hoort. Heeft een deel van de groep een betaalde licentie, dan laat ik zien wat daar anders is.'],
        ['Is de training geschikt voor beginners?', 'Ja. In de meeste groepen zitten beginners en dagelijkse gebruikers door elkaar. Iedereen werkt aan een eigen taak, dus het niveau mag verschillen.'],
        ['Leren we alle functies in Word, Excel en PowerPoint?', 'Nee. We kiezen een paar momenten uit jullie werk en oefenen die goed. Zoek je een uitleg van elke knop, dan past een toolcursus beter.'],
        ['Wat mag er wel en niet in Copilot?', 'Dat hangt af van jullie versie, instellingen en eigen beleid. In het intakegesprek vraag ik wat er bij jullie is afgesproken. In de training vertalen we dat naar een stoplicht met voorbeelden uit jullie werk.'],
        ['Wat kost een Copilot-training?', 'Vanaf €1.250 excl. btw per groep. De intake, een korte meting na vier weken, deelnamebewijzen en een verslag zitten daarbij in.'],
      ],
    },
    en: {
      name: 'Copilot at work',
      title: 'In-house Copilot training for teams | Jesco Trainingen',
      description: 'Microsoft Copilot training for office teams, at your office in the Netherlands. Practise with your own email, meetings and minutes, on the free or paid version.',
      h1: 'Copilot training for your team',
      lead: 'Your team practises with Microsoft Copilot on its own work: email, meetings and minutes. It works with both the free and the paid version.',
      introH: 'A licence doesn’t change a working day',
      intro: [
        'Many people try Copilot a few times, get a mediocre answer and go back to how they always did it. Others copy everything without reading it through.',
        'So we start with the work that’s on people’s desks that week. Then we look at which question to Copilot helps, and what you still need to check yourself.',
      ],
      coreH: 'Four moments from an ordinary working day',
      coreP: 'These are the kinds of prompts we practise with. You can try them in Copilot right now. Leave out personal data if you aren’t sure it’s allowed.',
      core: [
        { h: 'A long email thread', p: 'You’re back from holiday and there are thirty messages about one topic.', quote: 'Summarise this email thread in five sentences. Below that, list what was decided, what is still open and what is expected of me. For each point, say which email it comes from.' },
        { h: 'A difficult reply', p: 'Someone is angry and you have to say no.', quote: 'Write a reply of no more than 120 words. I can’t agree to this request. First acknowledge what is frustrating for them, explain the reason and name one thing that is possible. Make no promises.' },
        { h: 'Preparing a meeting', p: 'The meeting starts in an hour and the agenda is too full.', quote: 'This is the agenda for a one-hour meeting. Which three items need a decision? For each, give the question we have to answer and suggest a time slot.' },
        { h: 'The minutes', p: 'You have loose notes and everyone is waiting for the action points.', quote: 'Turn these notes into short minutes with decisions and actions. If an action has no name or date, add a question mark and don’t fill anything in yourself.' },
      ],
      traffic: true,
      doH: 'What else we cover',
      do: [
        'How a language model arrives at an answer, and why checking is part of the job',
        'Personal instructions, so you don’t have to explain the same thing every time',
        'Notebooks and agents: what they do and who they’re useful for',
        'The difference between the free and the paid version in your organisation',
      ],
      proof: {
        h: 'How it went at a care organisation',
        p: [
          'During my internship I gave Copilot training to office staff at a Dutch care organisation. In December 2026 there were nine people in the group, at very different levels. We started with their email, meetings and minutes and practised for an hour and a half.',
          'All nine now better understand why they need to check AI answers, and all nine left with a concrete plan. They gave me an average of 9.4 out of 10 as a trainer. Knowing how to use Copilot well in their work scored 7.8.',
          'Their main tip was to show more live in Copilot.',
        ],
      },
      facts: [['Length', '2 to 3 hours'], ['Group', '8 to 16 people'], ['Where', 'At your office'], ['Language', 'English or Dutch'], ['You need', 'A laptop and access to Copilot'], ['Price', 'From €1,250 excl. VAT per group']],
      faq: [
        ['Do we need a paid Copilot licence?', 'No. We can practise with the free version that comes with your work account. If some of the group have a paid licence, I’ll show what’s different there.'],
        ['Is the training suitable for beginners?', 'Yes. Most groups mix beginners and daily users. Everyone works on a task of their own, so levels can differ.'],
        ['Do we learn every feature in Word, Excel and PowerPoint?', 'No. We pick a few moments from your work and practise those well. If you want every button explained, a tool course is a better fit.'],
        ['What can and can’t go into Copilot?', 'That depends on your version, settings and policy. I ask about your rules during the intake. In the session we turn them into a traffic light with examples from your own work.'],
        ['What does Copilot training cost?', 'From €1,250 excl. VAT per group. That includes the intake, a short check-in after four weeks, certificates of attendance and a report.'],
      ],
    },
  },

  literacy: {
    nl: {
      name: 'AI-geletterdheid en de AI Act',
      title: 'Training AI-geletterdheid en AI Act | Jesco Trainingen',
      description: 'Wat vraagt de AI Act over AI-geletterdheid en wat kun je doen? Uitleg in gewone taal en een training van een dagdeel, met een verslag voor je dossier.',
      h1: 'AI-geletterdheid, in gewone taal',
      lead: 'De AI Act vraagt organisaties die AI gebruiken om de AI-kennis van hun mensen te ondersteunen. Hier lees je wat dat betekent en hoe een training daarbij helpt.',
      introH: 'Wat vraagt de wet?',
      intro: [
        'Gebruik je AI in je organisatie, dan neem je maatregelen om de AI-geletterdheid van je personeel te ondersteunen. Dat staat in artikel 4 van de Europese AI-verordening. Het geldt sinds 2 februari 2025, ook als je team alleen teksten schrijft met ChatGPT of Copilot.',
        'De tekst van artikel 4 is in 2026 aangepast. Er staat nu bij dat je niet hoeft te garanderen dat iedereen een bepaald niveau haalt. Een certificaat of een speciale commissie is volgens de Europese Commissie ook niet nodig. Zelf bijhouden wat je doet, kan wel.',
        'Welke maatregelen passen, hangt af van wat je mensen al weten, welke AI jullie gebruiken en waarvoor. Een training is één manier. Alleen een handleiding laten lezen is volgens de Commissie vaak te weinig.',
      ],
      coreH: 'Vier vragen om mee te beginnen',
      coreP: 'Je kunt hier vandaag mee aan de slag, ook zonder training.',
      core: [
        { h: 'Welke AI gebruiken we?', p: 'Vraag het je team en tel ook de gratis tools mee. Vaak staat er meer aan dan je denkt, zoals AI in de vergadersoftware.' },
        { h: 'Wie werkt ermee, en waarvoor?', p: 'Een nieuwsbericht herschrijven vraagt andere kennis dan sollicitanten beoordelen.' },
        { h: 'Wat kan er misgaan?', p: 'Denk aan een verzonnen feit in een brief, of aan persoonsgegevens in een gratis tool.' },
        { h: 'Wat doen we eraan, en waar staat dat?', p: 'Eén pagina is genoeg: wat je afspreekt, wie er getraind is en wanneer je er weer naar kijkt.' },
      ],
      traffic: true,
      doH: 'Wat je team in een dagdeel doet',
      do: [
        'Zelf ervaren waarom AI overtuigend klinkt, ook als het antwoord niet klopt',
        'Oefenen met controleren, op taken uit het eigen werk',
        'Een stoplicht maken voor wat er wel en niet in een AI-tool mag',
        'Een eerste versie van jullie AI-afspraken opschrijven',
        'Na afloop: een deelnamebewijs per persoon en een verslag van één pagina voor je eigen administratie',
      ],
      facts: [['Duur', '2 à 3 uur'], ['Groep', '8 tot 16 mensen'], ['Waar', 'Bij jullie op locatie'], ['Taal', 'Nederlands of Engels'], ['Prijs', 'Vanaf €1.250 excl. btw per groep']],
      faq: [
        ['Is een AI-training wettelijk verplicht?', 'Nee, een training zelf is niet verplicht. De wet vraagt dat je maatregelen neemt om de AI-geletterdheid van je mensen te ondersteunen. Hoe je dat doet, bepaal je zelf.'],
        ['Hebben we een certificaat nodig?', 'Nee. De Europese Commissie schrijft dat een certificaat niet nodig is. Je kunt wel zelf bijhouden welke trainingen en andere stappen je hebt gedaan.'],
        ['Geldt dit ook als we alleen ChatGPT of Copilot gebruiken?', 'Ja. De Commissie noemt het schrijven of vertalen van teksten met ChatGPT zelf als voorbeeld. Je mensen moeten bijvoorbeeld weten dat zo’n tool dingen kan verzinnen.'],
        ['Zijn we na deze training klaar met de AI Act?', 'Dat kan ik niet beloven. De training helpt bij AI-geletterdheid. Gebruik je AI voor bijvoorbeeld werving of beoordeling van personeel, dan gelden er meer regels. Vraag daarvoor een jurist.'],
        ['Is dit juridisch advies?', 'Nee. Ik ben trainer en geen jurist. De bronnen staan onderaan deze pagina, zodat je zelf kunt nalezen wat er staat.'],
      ],
      sources: [['Verordening (EU) 2026/1744, met de nieuwe tekst van artikel 4', act], ['Europese Commissie, vragen en antwoorden over AI-geletterdheid (Engels)', faqEu]],
    },
    en: {
      name: 'AI literacy and the AI Act',
      title: 'AI literacy training and the AI Act | Jesco Trainingen',
      description: 'What does the EU AI Act ask about AI literacy, and what can you do? A plain-language explanation and a half-day training, with a report for your files.',
      h1: 'AI literacy in plain language',
      lead: 'The EU AI Act asks organisations that use AI to support their people’s knowledge of AI. Here’s what that means and how training helps.',
      introH: 'What does the law ask?',
      intro: [
        'If your organisation uses AI, you take measures to support the AI literacy of your staff. That’s Article 4 of the EU AI Act. It has applied since 2 February 2025, even if your team only writes texts with ChatGPT or Copilot.',
        'Article 4 was amended in 2026. It now says you don’t have to guarantee that everyone reaches a particular level. According to the European Commission you don’t need a certificate or a special board either. You can keep your own record of what you do.',
        'Which measures fit depends on what your people already know, which AI you use and what for. Training is one way. According to the Commission, only asking people to read the manual is often not enough.',
      ],
      coreH: 'Four questions to start with',
      coreP: 'You can start on these today, with or without training.',
      core: [
        { h: 'Which AI do we use?', p: 'Ask your team, and count the free tools too. There’s often more switched on than you think, such as AI in your meeting software.' },
        { h: 'Who works with it, and for what?', p: 'Rewriting a news item takes different knowledge than assessing job applicants.' },
        { h: 'What can go wrong?', p: 'Think of a made-up fact in a letter, or personal data in a free tool.' },
        { h: 'What do we do about it, and where is that written down?', p: 'One page is enough: what you agree, who has been trained and when you’ll look at it again.' },
      ],
      traffic: true,
      doH: 'What your team does in half a day',
      do: [
        'Experience why AI sounds convincing, even when the answer is wrong',
        'Practise checking, on tasks from their own work',
        'Make a traffic light for what can and can’t go into an AI tool',
        'Write a first version of your AI agreements',
        'Afterwards: a certificate of attendance for each person and a one-page report for your own records',
      ],
      facts: [['Length', '2 to 3 hours'], ['Group', '8 to 16 people'], ['Where', 'At your office'], ['Language', 'English or Dutch'], ['Price', 'From €1,250 excl. VAT per group']],
      faq: [
        ['Is AI training required by law?', 'No, training itself isn’t mandatory. The law asks you to take measures that support your people’s AI literacy. How you do that is up to you.'],
        ['Do we need a certificate?', 'No. The European Commission says a certificate isn’t needed. You can keep your own record of training and other steps you’ve taken.'],
        ['Does this apply if we only use ChatGPT or Copilot?', 'Yes. The Commission itself uses writing or translating text with ChatGPT as an example. Your people should know, for instance, that a tool like that can make things up.'],
        ['Are we done with the AI Act after this training?', 'I can’t promise that. The training helps with AI literacy. If you use AI for things like recruitment or assessing staff, more rules apply. Ask a lawyer about those.'],
        ['Is this legal advice?', 'No. I’m a trainer, not a lawyer. The sources are at the bottom of this page so you can read the text yourself.'],
      ],
      sources: [['Regulation (EU) 2026/1744, with the new text of Article 4', actEn], ['European Commission, questions and answers on AI literacy', faqEu]],
    },
  },

  workgroup: {
    nl: {
      name: 'Een AI-werkgroep starten',
      title: 'AI-werkgroep starten met je team | Jesco Trainingen',
      description: 'Een AI-werkgroep of AI-commissie opzetten? Zes vragen voor je AI-beleid op één A4, en een werksessie waarin je groep rollen en afspraken vastlegt.',
      h1: 'Start je AI-werkgroep',
      lead: 'Voor de vier tot acht mensen die bij jullie over AI gaan meedenken. In één sessie leggen jullie vast wie beslist, wat mag en wie collega’s helpt.',
      introH: 'Wat doet een AI-werkgroep?',
      intro: [
        'Een AI-werkgroep, ook wel AI-commissie genoemd, houdt bij welke AI er wordt gebruikt, maakt afspraken en is het aanspreekpunt voor collega’s. Je bent er niet toe verplicht. De Europese Commissie schrijft dat de AI Act voor AI-geletterdheid geen vaste bestuursvorm voorschrijft.',
        'Het helpt vooral als vragen nu blijven liggen. Mag deze tool? Wie betaalt de licentie? Wat doen we als iemand een fout van AI heeft doorgestuurd?',
        'Kies niet alleen de enthousiaste mensen. Een collega die twijfelt, stelt vaak de vraag die de rest van de organisatie ook heeft.',
      ],
      coreH: 'Zes vragen voor AI-beleid op één A4',
      coreP: 'Kun je deze beantwoorden, dan heb je een eerste versie die mensen ook lezen.',
      core: [
        { h: 'Welke tools gebruiken we?', p: 'Noem ze bij naam, met wie ze mag gebruiken.' },
        { h: 'Wat mag er niet in?', p: 'Geef voorbeelden uit jullie eigen werk. “Geen gevoelige gegevens” is te vaag.' },
        { h: 'Wie controleert wat AI maakt?', p: 'De afzender blijft verantwoordelijk. Spreek af wanneer een tweede paar ogen nodig is.' },
        { h: 'Wanneer vertellen we dat we AI gebruikten?', p: 'Aan een klant, aan een collega, of allebei?' },
        { h: 'Wie beslist over een nieuwe tool?', p: 'Eén naam, en een termijn waarbinnen je antwoord krijgt.' },
        { h: 'Wat doen we als het misgaat?', p: 'Bij wie meld je een fout, en hoe zorg je dat mensen dat durven?' },
      ],
      doH: 'Wat we in de sessie doen',
      do: [
        'Op een rij zetten welke AI er nu al wordt gebruikt',
        'Rollen verdelen: wie beslist, wie zoekt uit, wie helpt collega’s',
        'De zes vragen beantwoorden met voorbeelden uit jullie werk',
        'Oefenen met een gesprek met een collega die niet wil, of juist te hard gaat',
        'Een vast overleg en drie eerste acties plannen',
      ],
      isNew: 'Deze sessie is nieuw. Ik heb hem nog niet eerder gegeven. We stemmen de inhoud daarom vooraf samen af.',
      facts: [['Duur', 'Een dagdeel'], ['Groep', '4 tot 8 mensen'], ['Waar', 'Bij jullie op locatie'], ['Taal', 'Nederlands of Engels'], ['Prijs', 'In overleg']],
      faq: [
        ['Is een AI-commissie verplicht?', 'Nee, niet voor AI-geletterdheid. De Europese Commissie schrijft dat er geen vaste bestuursvorm nodig is. Een kleine werkgroep kan wel handig zijn om afspraken bij te houden.'],
        ['Wie moeten er in een AI-werkgroep?', 'Mensen uit het gewone werk, iemand van IT of informatiebeveiliging en iemand die mag beslissen. Neem ook een collega mee die kritisch is. Vier tot acht mensen werkt prettig.'],
        ['Schrijf jij ons AI-beleid?', 'Nee. Jullie schrijven het zelf in de sessie en ik begeleid dat. Zo passen de regels bij jullie werk. Laat een jurist of privacyfunctionaris meekijken voordat je het vaststelt.'],
        ['Moet de rest van het team daarna ook getraind worden?', 'Dat hoeft niet meteen. Het kan wel helpen om de afspraken met iedereen te oefenen. Daarvoor is de training AI in je werk bedoeld.'],
      ],
      sources: [['Europese Commissie, vragen en antwoorden over AI-geletterdheid (Engels)', faqEu]],
    },
    en: {
      name: 'Starting an AI working group',
      title: 'Start an AI working group | Jesco Trainingen',
      description: 'Setting up an AI working group or committee? Six questions for a one-page AI policy, and a working session where your group agrees on roles and rules.',
      h1: 'Start your AI working group',
      lead: 'For the four to eight people who will be thinking about AI in your organisation. In one session you agree who decides, what’s allowed and who helps colleagues.',
      introH: 'What does an AI working group do?',
      intro: [
        'An AI working group, or AI committee, keeps track of which AI is used, makes agreements and is the point of contact for colleagues. You aren’t obliged to have one. The European Commission says the AI Act doesn’t prescribe a governance structure for AI literacy.',
        'It mainly helps when questions are being left unanswered. Is this tool allowed? Who pays for the licence? What do we do if someone has passed on an AI mistake?',
        'Don’t only pick the enthusiasts. A colleague with doubts often asks the question the rest of the organisation has too.',
      ],
      coreH: 'Six questions for a one-page AI policy',
      coreP: 'If you can answer these, you have a first version that people will read.',
      core: [
        { h: 'Which tools do we use?', p: 'Name them, and say who can use them.' },
        { h: 'What can’t go in?', p: 'Give examples from your own work. “No sensitive data” is too vague.' },
        { h: 'Who checks what AI makes?', p: 'The sender stays responsible. Agree when a second pair of eyes is needed.' },
        { h: 'When do we say that we used AI?', p: 'To a client, to a colleague, or both?' },
        { h: 'Who decides about a new tool?', p: 'One name, and how soon people get an answer.' },
        { h: 'What do we do when it goes wrong?', p: 'Who do you report a mistake to, and how do you make sure people dare to?' },
      ],
      doH: 'What we do in the session',
      do: [
        'List which AI is already in use',
        'Divide roles: who decides, who looks things up, who helps colleagues',
        'Answer the six questions with examples from your work',
        'Practise a conversation with a colleague who won’t, or who goes too fast',
        'Plan a regular meeting and three first actions',
      ],
      isNew: 'This session is new. I haven’t given it before, so we’ll agree on the content together beforehand.',
      facts: [['Length', 'Half a day'], ['Group', '4 to 8 people'], ['Where', 'At your office'], ['Language', 'English or Dutch'], ['Price', 'To be agreed']],
      faq: [
        ['Is an AI committee mandatory?', 'No, not for AI literacy. The European Commission says no particular governance structure is needed. A small working group can still be a handy way to keep agreements up to date.'],
        ['Who should be in an AI working group?', 'People from day-to-day work, someone from IT or information security and someone who can decide. Include a critical colleague too. Four to eight people works well.'],
        ['Do you write our AI policy?', 'No. You write it yourselves in the session and I guide you. That way the rules fit your work. Have a lawyer or privacy officer look at it before you adopt it.'],
        ['Does the rest of the team need training afterwards?', 'Not right away. It can help to practise the agreements with everyone. That’s what the AI at work training is for.'],
      ],
      sources: [['European Commission, questions and answers on AI literacy', faqEu]],
    },
  },

  council: {
    nl: {
      name: 'AI voor de ondernemingsraad',
      title: 'AI-training voor de ondernemingsraad | Jesco Trainingen',
      description: 'Ligt er een AI-plan bij de OR? Vragen om aan de bestuurder te stellen, wat de WOR zegt over advies en instemming, en een training voor je ondernemingsraad.',
      h1: 'AI voor de ondernemingsraad',
      lead: 'Je bestuurder wil met AI aan de slag en vraagt wat de OR ervan vindt. In deze training leren jullie genoeg over AI om de goede vragen te stellen.',
      introH: 'Heeft de OR iets te zeggen over AI?',
      intro: [
        'Vaak wel. Volgens de Wet op de ondernemingsraden vraagt de ondernemer advies bij de invoering of wijziging van een belangrijke technologische voorziening (artikel 25).',
        'Instemming is nodig voor een regeling over persoonsgegevens van medewerkers, en voor voorzieningen die geschikt zijn om aanwezigheid, gedrag of prestaties van mensen te volgen (artikel 27). Bij AI-tools is dat laatste een belangrijke vraag, want een systeem kan daar geschikt voor zijn zonder dat het zo bedoeld is.',
        'Of het in jullie geval geldt, hangt af van het plan. Twijfel je, vraag het dan aan een jurist of je vakbond.',
      ],
      coreH: 'Vragen voor de bestuurder',
      coreP: 'Neem ze mee naar de volgende overlegvergadering.',
      core: [
        { h: 'Over het doel', p: 'Welk probleem lost dit op, en hoe weten we over een half jaar of dat is gelukt?' },
        { h: 'Over het werk', p: 'Welke taken veranderen? Wat gebeurt er met de tijd die vrijkomt?' },
        { h: 'Over werkdruk', p: 'Wie controleert wat AI maakt, en telt dat mee in de planning?' },
        { h: 'Over meekijken', p: 'Wat legt het systeem vast over medewerkers? Wie kan dat zien, en waarvoor mag het niet worden gebruikt?' },
        { h: 'Over meekomen', p: 'Wie krijgt er training, en wat doen we voor mensen die het lastig vinden?' },
        { h: 'Over fouten', p: 'Wie is verantwoordelijk als AI ernaast zit, en waar kun je dat melden?' },
      ],
      doH: 'Wat we in de training doen',
      do: [
        'Uitleg over hoe AI werkt, zonder jargon en met voorbeelden die je zelf uitprobeert',
        'Wat AI doet met werkdruk, vertrouwen en vakmanschap, op basis van onderzoek',
        'Een AI-plan uit jullie organisatie doornemen, of een voorbeeld als er nog niets ligt',
        'Een eigen vragenlijst maken voor de bestuurder',
        'Oefenen met het gesprek',
      ],
      isNew: 'Deze training is nieuw. Ik heb hem nog niet eerder aan een ondernemingsraad gegeven. Ik ken medezeggenschap wel van binnenuit: ik was in 2024 en 2025 voorzitter van een opleidingscommissie aan de HAN.',
      facts: [['Duur', 'Een dagdeel'], ['Groep', 'De hele OR of een commissie'], ['Waar', 'Bij jullie op locatie'], ['Taal', 'Nederlands of Engels'], ['Prijs', 'In overleg']],
      faq: [
        ['Kan dit onder onze scholingsdagen vallen?', 'Een OR-lid heeft recht op scholing in werktijd, met behoud van loon. De ondernemingsraad en de ondernemer spreken het aantal dagen af. De wet noemt minstens vijf per jaar, en minstens acht als je ook in een commissie zit. De kosten zijn voor de ondernemer. Stem de aanvraag wel van tevoren af.'],
        ['Moeten we al veel van AI weten?', 'Nee. We beginnen bij hoe het werkt en wat het met werk doet. Gebruikt iemand het dagelijks, dan is dat handig voor de voorbeelden.'],
        ['Geef je ook juridisch advies over de WOR?', 'Nee. Ik leg uit waar AI de wet raakt en welke vragen daarbij horen. Voor een oordeel over jullie situatie heb je een jurist nodig.'],
        ['Kan de bestuurder erbij zijn?', 'Dat kan, bijvoorbeeld het laatste uur. Dan leggen jullie de vragen meteen op tafel. Het eerste deel is meestal prettiger met alleen de OR.'],
      ],
      sources: [['Wet op de ondernemingsraden, artikel 18, 22, 25 en 27', wor]],
    },
    en: {
      name: 'AI for the works council',
      title: 'AI training for Dutch works councils | Jesco Trainingen',
      description: 'Is there an AI plan on your works council’s table? Questions to ask management, what the Dutch Works Councils Act says, and a training for your council.',
      h1: 'AI for the works council',
      lead: 'Management wants to start using AI and asks what the works council thinks. In this training you learn enough about AI to ask the right questions.',
      introH: 'Does the works council have a say on AI?',
      intro: [
        'Often it does. Under the Dutch Works Councils Act (WOR), the employer asks for advice when introducing or changing an important technological facility (Article 25).',
        'Consent is needed for rules on employees’ personal data, and for facilities that are suitable for monitoring people’s attendance, behaviour or performance (Article 27). With AI tools that last one matters, because a system can be suitable for monitoring without being meant for it.',
        'Whether it applies to you depends on the plan. If you’re in doubt, ask a lawyer or your trade union.',
      ],
      coreH: 'Questions for management',
      coreP: 'Take them to your next consultation meeting.',
      core: [
        { h: 'On the goal', p: 'Which problem does this solve, and how will we know in six months whether it worked?' },
        { h: 'On the work', p: 'Which tasks change? What happens with the time that’s freed up?' },
        { h: 'On workload', p: 'Who checks what AI makes, and does that count in the planning?' },
        { h: 'On monitoring', p: 'What does the system record about employees? Who can see it, and what can it not be used for?' },
        { h: 'On keeping up', p: 'Who gets training, and what do we do for people who find it hard?' },
        { h: 'On mistakes', p: 'Who is responsible when AI gets it wrong, and where can you report that?' },
      ],
      doH: 'What we do in the training',
      do: [
        'How AI works, without jargon and with examples you try yourself',
        'What AI does to workload, trust and craftsmanship, based on research',
        'Go through an AI plan from your organisation, or an example if there isn’t one yet',
        'Make your own list of questions for management',
        'Practise the conversation',
      ],
      isNew: 'This training is new. I haven’t given it to a works council before. I do know employee and student representation from the inside: I chaired a programme committee at HAN University in 2024 and 2025.',
      facts: [['Length', 'Half a day'], ['Group', 'The whole council or a committee'], ['Where', 'At your office'], ['Language', 'English or Dutch'], ['Price', 'To be agreed']],
      faq: [
        ['Can this count towards our training days?', 'Works council members are entitled to training during working hours, on full pay. The council and the employer agree on the number of days. The law sets a minimum of five a year, or eight if you’re also on a committee. The employer pays the costs. Do agree on the request beforehand.'],
        ['Do we need to know much about AI?', 'No. We start with how it works and what it does to work. If someone uses it daily, that’s handy for the examples.'],
        ['Do you give legal advice on the WOR?', 'No. I explain where AI touches the law and which questions go with that. For a judgement on your situation you need a lawyer.'],
        ['Can management join?', 'Yes, for example for the last hour. Then you can put your questions on the table right away. The first part usually works better with just the council.'],
      ],
      sources: [['Dutch Works Councils Act, Articles 18, 22, 25 and 27 (in Dutch)', wor]],
    },
  },
  seniors: {
    nl: {
      name: 'AI en internet voor senioren',
      title: 'Workshop AI en internet voor senioren | Jesco Trainingen',
      description: 'Workshops voor ouderen over AI, internet, de telefoon en oplichting herkennen. Voor bibliotheken, gemeenten, welzijnsorganisaties en seniorenverenigingen.',
      h1: 'AI en internet voor senioren',
      lead: 'Workshops over de telefoon, internet en AI, in een kleine groep en in een rustig tempo. Voor bibliotheken, gemeenten, welzijnsorganisaties en verenigingen die iets voor ouderen willen organiseren.',
      introH: 'Online zijn ze al. AI is nieuw.',
      intro: [
        'Van de 65- tot 75-jarigen is 94 procent elke dag online, en van de 75-plussers 73 procent (CBS, 2025). AI gebruiken er nog weinig: ongeveer één op de vijf mensen van 65 tot 75, en één op de tien 75-plussers (CBS, 2026).',
        'Ze krijgen er wel mee te maken. Een zoekmachine geeft een antwoord dat AI heeft geschreven, en nepberichten zien er steeds echter uit. In onderzoek van SeniorWeb zegt 80 procent van de ouderen zich zorgen te maken of ze zien wat door AI is gemaakt.',
        'In deze workshops proberen mensen het zelf uit, op hun eigen telefoon of tablet. Vragen stellen mag altijd, ook drie keer dezelfde.',
      ],
      coreH: 'Vijf onderwerpen om uit te kiezen',
      coreP: 'Eén onderwerp per bijeenkomst. Boek er een los, of maak er een reeks van.',
      core: [
        { h: 'Je telefoon naar je hand zetten', p: 'Grotere letters, minder meldingen, foto’s terugvinden en doorsturen, en videobellen met de familie.' },
        { h: 'Dingen vinden en regelen', p: 'Zoeken op internet, een reclame herkennen tussen de resultaten, een route opzoeken en een QR-code scannen. Inloggen met DigiD leggen we uit, maar niemand hoeft in de groep in te loggen.' },
        { h: 'Een gesprek met AI', p: 'Wat is ChatGPT, en wat heb je eraan? We beginnen met iets van alledag, zoals koken, een brief of een uitje met de kleinkinderen.', quote: 'Ik heb courgette, rijst en twee eieren in huis. Geef me een makkelijk recept voor twee personen, zonder ui.' },
        { h: 'Echt of nep', p: 'We bekijken nepberichten, valse telefoontjes en beelden die met AI zijn gemaakt. De belangrijkste gewoonte: hang op, en bel zelf terug op een nummer dat je al kende.', quote: 'Hoi mam, mijn telefoon is stuk. Dit is mijn nieuwe nummer. Kun je vandaag iets voor me betalen?' },
        { h: 'Wat je AI beter niet vertelt', p: 'Je burgerservicenummer, je bankgegevens en je wachtwoorden houd je voor jezelf. En AI maakt fouten, dus met vragen over je gezondheid ga je naar je huisarts of apotheek.' },
      ],
      doH: 'Zo gaat een bijeenkomst',
      do: [
        'Een kleine groep, zodat ik bij iedereen langs kan lopen',
        'Oefenen op je eigen telefoon of tablet, stap voor stap en in gewone woorden',
        'Eén ding per keer, met tijd om het nog eens te doen',
        'Een pauze met koffie, want van elkaar leer je ook veel',
        'De stappen op papier mee naar huis, in grote letters',
      ],
      isNew: 'Deze workshops zijn nieuw. Ik heb ze nog niet eerder gegeven en zoek een bibliotheek of vereniging om mee te beginnen. Mijn studie Toegepaste Psychologie en mijn AI-trainingen voor teams zijn het vertrekpunt.',
      facts: [['Duur', 'Anderhalf uur per bijeenkomst'], ['Groep', 'Tot 12 mensen'], ['Waar', 'Bij jullie op locatie'], ['Vorm', 'Losse workshop, reeks, of training voor vrijwilligers'], ['Prijs', 'In overleg, per bijeenkomst']],
      faq: [
        ['Ik wil zelf een cursus volgen. Kan dat?', 'Deze workshops worden geboekt door organisaties. Zoek je iets voor jezelf, vraag dan bij de bibliotheek in je buurt wat er is. Het Nationaal Ouderenfonds geeft gratis workshops onder de naam Welkom Online, en SeniorWeb heeft leslocaties door het hele land.'],
        ['Wat voegt dit toe aan het gratis aanbod?', 'Voor de eerste stappen op internet is er al veel goeds. Deze workshops zijn vooral een aanvulling op het gebied van AI en nepberichten, want dat verandert snel. Heb je zelf al een aanbod, dan stemmen we het daarop af.'],
        ['Kun je ook onze vrijwilligers trainen?', 'Ja. Zij oefenen dan met dezelfde onderwerpen, en met uitleggen zonder het over te nemen. Daarna kunnen ze zelf bijeenkomsten geven.'],
        ['Moeten deelnemers al iets kunnen?', 'Nee. Vooraf vraag ik wat voor telefoon mensen hebben en wat ze willen leren. Is het verschil in de groep groot, dan maken we liever twee groepen.'],
        ['Wat moeten wij regelen?', 'Een rustige ruimte, wifi, een scherm en koffie. Fijn is ook iemand van jullie die de deelnemers kent en kan helpen.'],
        ['Kunnen familieleden meekomen?', 'Graag zelfs. Een kind of kleinkind dat meekijkt, kan thuis verder helpen.'],
      ],
      sources: [
        ['CBS: dagelijks online, naar leeftijd (2025)', cbsOnline],
        ['CBS: meer mensen gebruiken AI (2026)', cbsAi],
        ['Rodi: onderzoek van SeniorWeb over AI (oktober 2026)', seniorWeb],
        ['Nationaal Ouderenfonds: Welkom Online', welkom],
      ],
      checked: '27 december 2026',
    },
    en: {
      name: 'AI and internet for seniors',
      title: 'AI and internet workshops for seniors | Jesco Trainingen',
      description: 'Workshops for older adults in the Netherlands on AI, the internet, smartphones and spotting scams. For libraries, municipalities and community groups.',
      h1: 'AI and internet for seniors',
      lead: 'Workshops on smartphones, the internet and AI, in a small group and at a calm pace. For libraries, municipalities, welfare organisations and associations that want to organise something for older adults.',
      introH: 'They’re already online. AI is new.',
      intro: [
        'In the Netherlands, 94 per cent of people aged 65 to 75 are online every day, and 73 per cent of those over 75 (Statistics Netherlands, 2025). Few of them use AI: about one in five people aged 65 to 75, and one in ten over 75 (Statistics Netherlands, 2026).',
        'They do come across it. A search engine shows an answer written by AI, and fake messages look more and more real. In a survey by SeniorWeb, 80 per cent of older adults said they worry about recognising what AI has made.',
        'In these workshops people try it themselves, on their own phone or tablet. Questions are always welcome, even the same one three times.',
      ],
      coreH: 'Five topics to choose from',
      coreP: 'One topic per session. Book one, or turn them into a series.',
      core: [
        { h: 'Making your phone work for you', p: 'Larger letters, fewer notifications, finding and sending photos, and video calls with family.' },
        { h: 'Finding and arranging things', p: 'Searching the internet, spotting an ad among the results, looking up a route and scanning a QR code. We explain how to log in with DigiD, but nobody has to log in during the session.' },
        { h: 'A conversation with AI', p: 'What is ChatGPT, and what can you do with it? We start with something from daily life, such as cooking, a letter or a day out with the grandchildren.', quote: 'I have a courgette, rice and two eggs at home. Give me an easy recipe for two people, without onion.' },
        { h: 'Real or fake', p: 'We look at fake messages, false phone calls and images made with AI. The most important habit: hang up, and call back yourself on a number you already had.', quote: 'Hi mum, my phone is broken. This is my new number. Could you pay something for me today?' },
        { h: 'What not to tell AI', p: 'Keep your citizen service number, bank details and passwords to yourself. AI also makes mistakes, so take questions about your health to your doctor or pharmacist.' },
      ],
      doH: 'What a session looks like',
      do: [
        'A small group, so I can stop by everyone',
        'Practising on your own phone or tablet, step by step and in plain words',
        'One thing at a time, with room to do it again',
        'A coffee break, because people learn a lot from each other too',
        'The steps on paper to take home, in large print',
      ],
      isNew: 'These workshops are new. I haven’t given them before, and I’m looking for a library or association to start with. My degree in Applied Psychology and my AI training for teams are the starting point.',
      facts: [['Length', 'An hour and a half per session'], ['Group', 'Up to 12 people'], ['Where', 'At your location'], ['Format', 'Single workshop, series, or training for volunteers'], ['Language', 'Dutch or English'], ['Price', 'To be agreed, per session']],
      faq: [
        ['I’d like to take a course myself. Can I?', 'These workshops are booked by organisations. If you’re looking for something for yourself, ask your local library what’s on. The Nationaal Ouderenfonds runs free workshops called Welkom Online, and SeniorWeb has teaching locations across the Netherlands.'],
        ['What does this add to the free courses?', 'There’s already plenty of good help with first steps online. These workshops mainly add AI and fake messages, because that changes quickly. If you already offer courses, we’ll plan around them.'],
        ['Can you train our volunteers too?', 'Yes. They practise with the same topics, and with explaining without taking over. After that they can run sessions themselves.'],
        ['Do participants need any experience?', 'No. Beforehand I ask what kind of phone people have and what they want to learn. If the group varies a lot, two groups work better.'],
        ['What do we need to arrange?', 'A quiet room, wifi, a screen and coffee. It also helps to have someone there who knows the participants.'],
        ['Can relatives come along?', 'Please do. A child or grandchild who joins in can carry on helping at home.'],
      ],
      sources: [
        ['Statistics Netherlands: online daily, by age (2025, in Dutch)', cbsOnline],
        ['Statistics Netherlands: more people use AI (2026, in Dutch)', cbsAi],
        ['Rodi: SeniorWeb survey on AI (October 2026, in Dutch)', seniorWeb],
        ['Nationaal Ouderenfonds: Welkom Online (in Dutch)', welkom],
      ],
      checked: '27 December 2026',
    },
  },
};
