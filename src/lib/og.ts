// Deelafbeeldingen (Open Graph) per pagina: de kaart die WhatsApp, LinkedIn en Slack tonen.
// De afbeeldingen worden bij de build gemaakt door src/pages/og/[key].png.ts.
// Nieuwe pagina? Zet hem hieronder in `cards`. Kennisbankartikelen gaan vanzelf.
import { getCollection } from 'astro:content';
import { path, type Lang, type RouteKey } from '../i18n';

export interface OgCard { key: string; lang: Lang; kicker: string; title: string }

type Copy = { kicker: string; title: string };
const cards: Partial<Record<RouteKey, Record<Lang, Copy>>> = {
  home: {
    nl: { kicker: 'AI-training voor teams', title: 'Zet je team bij elkaar en praat over AI.' },
    en: { kicker: 'AI training for teams', title: 'Get your team together and talk about AI.' },
  },
  training: {
    nl: { kicker: 'de training', title: 'Een dagdeel over hoe AI denkt én hoe mensen denken.' },
    en: { kicker: 'the training', title: 'A half-day on how AI thinks and how people think.' },
  },
  copilot: {
    nl: { kicker: 'training', title: 'Copilot-training voor je team, met je eigen werk.' },
    en: { kicker: 'training', title: 'Copilot training for your team, on your own work.' },
  },
  literacy: {
    nl: { kicker: 'training', title: 'AI-geletterdheid en de AI Act, in gewone taal.' },
    en: { kicker: 'training', title: 'AI literacy and the AI Act in plain language.' },
  },
  workgroup: {
    nl: { kicker: 'werksessie', title: 'Start je AI-werkgroep, met AI-beleid op één A4.' },
    en: { kicker: 'working session', title: 'Start your AI working group, with a one-page policy.' },
  },
  council: {
    nl: { kicker: 'training', title: 'AI voor de ondernemingsraad: stel de goede vragen.' },
    en: { kicker: 'training', title: 'AI for the works council: ask the right questions.' },
  },
  seniors: {
    nl: { kicker: 'workshops', title: 'AI, internet en je telefoon, rustig uitgelegd.' },
    en: { kicker: 'workshops', title: 'AI, the internet and your phone, calmly explained.' },
  },
  masterclass: {
    nl: { kicker: 'masterclass', title: 'Effectief vergaderen: psychologie, praktijk en AI.' },
    en: { kicker: 'masterclass', title: 'Effective meetings: psychology, practice and AI.' },
  },
  experiences: {
    nl: { kicker: 'ervaringen', title: 'Wat deelnemers zeggen over de trainer.' },
    en: { kicker: 'reviews', title: 'What participants say about the trainer.' },
  },
  tools: {
    nl: { kicker: 'tools', title: 'Tools en werkbladen voor werken met AI.' },
    en: { kicker: 'tools', title: 'Tools and worksheets for working with AI.' },
  },
  toolCompass: {
    nl: { kicker: 'tool', title: 'AI-adoptiekompas: hoe sta jij tegenover AI?' },
    en: { kicker: 'tool', title: 'AI adoption compass: how do you feel about AI?' },
  },
  toolWeek: {
    nl: { kicker: 'tool', title: 'Weekmeter: houd je energie bij.' },
    en: { kicker: 'tool', title: 'Weekly check: keep track of your energy.' },
  },
  guides: {
    nl: { kicker: 'handleidingen', title: 'Handleidingen voor AI op je werk.' },
    en: { kicker: 'guides', title: 'Guides for using AI at work.' },
  },
  guideCopilot: {
    nl: { kicker: 'handleiding', title: 'Microsoft Copilot op je werk: zo begin je.' },
    en: { kicker: 'guide', title: 'Microsoft Copilot at work: how to start.' },
  },
  guideChatgpt: {
    nl: { kicker: 'handleiding', title: 'ChatGPT in je werkdag, stap voor stap.' },
    en: { kicker: 'guide', title: 'ChatGPT in your working day, a guide in Dutch.' },
  },
  guideClaude: {
    nl: { kicker: 'handleiding', title: 'Claude in je werkdag, stap voor stap.' },
    en: { kicker: 'guide', title: 'Claude in your working day, a guide in Dutch.' },
  },
  guideGemini: {
    nl: { kicker: 'handleiding', title: 'Gemini in je werkdag, stap voor stap.' },
    en: { kicker: 'guide', title: 'Gemini in your working day, a guide in Dutch.' },
  },
  guidePerplexity: {
    nl: { kicker: 'handleiding', title: 'Perplexity in je werkdag, stap voor stap.' },
    en: { kicker: 'guide', title: 'Perplexity in your working day, a guide in Dutch.' },
  },
  guideMistral: {
    nl: { kicker: 'handleiding', title: 'Mistral Vibe in je werkdag, stap voor stap.' },
    en: { kicker: 'guide', title: 'Mistral Vibe in your working day, a guide in Dutch.' },
  },
  guidePrompts: {
    nl: { kicker: 'handleiding', title: 'Een goede prompt schrijven, met zes voorbeelden.' },
    en: { kicker: 'guide', title: 'How to write a good prompt, with six examples.' },
  },
  guidePolicy: {
    nl: { kicker: 'handleiding', title: 'AI-beleid op één A4, met een voorbeeld om te kopiëren.' },
    en: { kicker: 'guide', title: 'A one-page AI policy, with a template to copy.' },
  },
  guideCheck: {
    nl: { kicker: 'handleiding', title: 'AI-antwoorden controleren in vijf stappen.' },
    en: { kicker: 'guide', title: 'How to check AI answers in five steps.' },
  },
  knowledge: {
    nl: { kicker: 'kennisbank', title: 'Onderzoek en artikelen over AI op het werk.' },
    en: { kicker: 'insights', title: 'Research and articles on AI at work.' },
  },
  trainer: {
    nl: { kicker: 'over de trainer', title: 'Jesse Venniker, trainer AI en gedrag.' },
    en: { kicker: 'about the trainer', title: 'Jesse Venniker, trainer in AI and behaviour.' },
  },
  contact: {
    nl: { kicker: 'contact', title: 'Plan een kennismaking.' },
    en: { kicker: 'contact', title: 'Book an intro call.' },
  },
  privacy: {
    nl: { kicker: 'privacy', title: 'Hoe Jesco Trainingen met je gegevens omgaat.' },
    en: { kicker: 'privacy', title: 'How Jesco Trainingen handles your data.' },
  },
};

/** Bestandsnaam van de kaart voor een pad: /kennisbank/x/ wordt kennisbank-x, / wordt home. */
export function ogKey(pathname: string): string {
  return pathname.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'home';
}

/** Welke kaart hoort bij dit pad? Onbekende pagina's krijgen de kaart van de homepage. */
export function ogKeyFor(pathname: string, lang: Lang): string {
  const kb = path('knowledge', lang);
  const known = Object.keys(cards).some((k) => path(k as RouteKey, lang) === pathname);
  if (known || (pathname.startsWith(kb) && pathname !== kb)) return ogKey(pathname);
  return ogKey(path('home', lang));
}

/** Alle kaarten die de build moet maken. */
export async function allOgCards(): Promise<OgCard[]> {
  const list: OgCard[] = [];
  for (const [route, perLang] of Object.entries(cards)) {
    for (const lang of ['nl', 'en'] as Lang[]) {
      list.push({ key: ogKey(path(route as RouteKey, lang)), lang, ...perLang![lang] });
    }
  }
  const articles = await getCollection('kennisbank', (e) => !e.data.draft);
  for (const a of articles) {
    const lang = a.data.lang as Lang;
    list.push({
      key: ogKey(`${path('knowledge', lang)}${a.id}/`),
      lang,
      kicker: `${lang === 'nl' ? 'kennisbank' : 'insights'}: ${a.data.cluster}`,
      title: a.data.title,
    });
  }
  return list;
}
