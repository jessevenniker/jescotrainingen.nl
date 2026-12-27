import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { path, researchPath, type Lang } from '../i18n';
import { site } from '../data/site';
import { services, serviceKeys } from '../data/services';
import { guides, guideKeys, workdayPrices, workdayTeamMax } from '../data/guides';
import { euro } from '../data/werkbladen';

// llms.txt: een overzicht van de site voor AI-assistenten (ChatGPT, Claude, Perplexity).
// Wordt bij elke build opnieuw gemaakt, zodat nieuwe kennisbankartikelen er vanzelf in komen.

const abs = (p: string) => new URL(p, site.url).href;

async function articles(lang: Lang) {
  const list = await getCollection('kennisbank', (e) => e.data.lang === lang && !e.data.draft);
  return list
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .map((e) => `  - [${e.data.title}](${abs(`${path('knowledge', lang)}${e.id}/`)}): ${e.data.description}`)
    .join('\n');
}

const topics = (lang: Lang) => serviceKeys.map((k) => `- [${services[k][lang].h1}](${abs(path(k, lang))}): ${services[k][lang].description}`).join('\n');

const guideList = (lang: Lang) => guideKeys.map((k) => `  - [${guides[lang][k].h1}](${abs(path(k, lang))}): ${guides[lang][k].description}`).join('\n');

export const GET: APIRoute = async () => {
  const body = `# ${site.name}

> ${site.name} (part of ${site.legalName}, Chamber of Commerce no. ${site.kvk}) offers a hands-on, half-day in-house AI training for teams of ${site.groupMin} to ${site.groupMax} office staff in the Netherlands, in Dutch or English. The training combines prompting with participants' own work, understanding when AI output can be trusted, and agreeing on team-wide AI agreements, grounded in the psychology of behaviour and technology adoption. Trainer: ${site.trainer}. Price from €${site.priceFrom.toLocaleString('en-GB')} excl. VAT per group, including an intake and a four-week follow-up measurement. Teams can choose to practise in Microsoft Copilot (free or paid version). It is not a feature-by-feature tool course. Three newer offers have not been delivered before: starting an AI working group, AI for works councils (ondernemingsraad), and workshops on AI, internet and smartphones for seniors, booked by libraries, municipalities and welfare organisations; their price is agreed in advance. Participants receive a certificate of attendance and the organisation a one-page report for its AI literacy records (EU AI Act, Article 4). Materials come in the client's house style. Also available: a 2–3 hour masterclass on effective meetings (psychology of meetings, an agenda exercise, and AI for minutes and action points), price on request.

Full text of all articles and guides: ${abs('/llms-full.txt')}

## Nederlands
- [Home](${abs(path('home', 'nl'))}): AI-training op locatie, met de teamscan
- [Training: AI in je werk](${abs(path('training', 'nl'))}): AI-training vanuit de psychologie: opbouw, AI-geletterdheid, prijs en veelgestelde vragen
${topics('nl')}
- [Masterclass Effectief vergaderen](${abs(path('masterclass', 'nl'))}): psychologie, praktijk en AI voor vergaderingen, prijs op aanvraag
- [Handleidingen](${abs(path('guides', 'nl'))}): gratis uitleg over AI op het werk, en zes Nederlandse pdf’s (één per AI): ${euro(workdayPrices.single, 'nl')} per stuk, ${euro(workdayPrices.all, 'nl')} voor alle zes, ${euro(workdayPrices.team, 'nl')} voor een team tot ${workdayTeamMax} mensen, incl. btw
${guideList('nl')}
- [Tools en werkbladen](${abs(path('tools', 'nl'))}): gratis AI-adoptiekompas en weekmeter, en werkbladen voor medewerkers (€19,95) en leidinggevenden (€29,95), direct te downloaden
- [Ervaringen](${abs(path('experiences', 'nl'))}): scores en reacties van deelnemers
- [Kennisbank](${abs(path('knowledge', 'nl'))}): artikelen over AI, gedrag en werk, plus een overzicht van wat onderzoek zegt over AI op de werkvloer, met bronnen (${abs(researchPath('nl'))})
${await articles('nl')}
- [Over de trainer](${abs(path('trainer', 'nl'))}): ${site.trainer}
- [Contact](${abs(path('contact', 'nl'))})

## English
- [Home](${abs(path('home', 'en'))}): AI training for teams, with the team scan
- [Training: AI at work](${abs(path('training', 'en'))}): AI training grounded in psychology: structure, AI literacy, price and FAQ
${topics('en')}
- [Effective Meetings masterclass](${abs(path('masterclass', 'en'))}): psychology, practice and AI for meetings, price on request
- [Guides](${abs(path('guides', 'en'))}): free explanations of using AI at work, and six PDFs in Dutch (one per AI tool): ${euro(workdayPrices.single, 'en')} each, ${euro(workdayPrices.all, 'en')} for all six, ${euro(workdayPrices.team, 'en')} for a team of up to ${workdayTeamMax}, incl. VAT
${guideList('en')}
- [Tools and worksheets](${abs(path('tools', 'en'))}): free AI adoption compass and weekly check, plus worksheets for employees (€19.95) and managers (€29.95), instant download
- [Reviews](${abs(path('experiences', 'en'))}): participant scores and comments
- [Insights](${abs(path('knowledge', 'en'))}): articles on AI, behaviour and work, plus an overview of what research says about AI at work, fully sourced (${abs(researchPath('en'))})
${await articles('en')}
- [About the trainer](${abs(path('trainer', 'en'))}): ${site.trainer}
- [Contact](${abs(path('contact', 'en'))})

## Contact
- Email: ${site.email}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
