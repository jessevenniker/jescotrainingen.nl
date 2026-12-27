// Handleidingen: gratis uitleg op de site, en zes betaalde pdf's "… in je werkdag", één per AI.
// Teksten: guides.nl.ts, guides.en.ts, guides-tools.nl.ts en guides-tools.en.ts. Pas je de ene taal aan, pas dan ook de andere aan.
//
// De pdf's staan in private/handleidingen/ en gaan alleen naar mensen die betaald hebben (src/pages/api/).
// Prijzen: `workdayPrices` is wat de site toont, `stripePrices` verwijst naar de prijs in Stripe. Houd die twee gelijk.
import type { Lang, RouteKey } from '../i18n';
import { guidesNl } from './guides.nl';
import { guidesEn } from './guides.en';
import { toolGuidesNl } from './guides-tools.nl';
import { toolGuidesEn } from './guides-tools.en';

export type FreeGuideKey = Extract<RouteKey, 'guideCopilot' | 'guidePrompts' | 'guidePolicy' | 'guideCheck'>;
/** Pagina's die er zijn om de pdf te verkopen. Copilot heeft daarnaast een gratis handleiding. */
export type ToolGuideKey = Extract<RouteKey, 'guideChatgpt' | 'guideClaude' | 'guideGemini' | 'guideMistral' | 'guidePerplexity'>;
export type GuideKey = FreeGuideKey | ToolGuideKey;
export type WorkdayKey = ToolGuideKey | 'guideCopilot';

export const freeGuideKeys: FreeGuideKey[] = ['guideCopilot', 'guidePrompts', 'guidePolicy', 'guideCheck'];
export const workdayKeys: WorkdayKey[] = ['guideCopilot', 'guideChatgpt', 'guideClaude', 'guideGemini', 'guidePerplexity', 'guideMistral'];
export const guideKeys: GuideKey[] = [...workdayKeys, 'guidePrompts', 'guidePolicy', 'guideCheck'];

export type Block =
  | { t: 'p'; v: string }
  | { t: 'ul'; v: string[] }
  | { t: 'ol'; v: string[] }
  | { t: 'dl'; v: [string, string][] }
  | { t: 'quote'; h: string; v: string }
  /** Tekst met een kopieerknop: een prompt of een sjabloon. */
  | { t: 'copy'; h: string; v: string }
  | { t: 'link'; v: string; to: RouteKey; label: string };

export interface GuideCopy {
  /** Korte naam, voor lijstjes en het kruimelpad. */
  name: string;
  title: string;
  description: string;
  h1: string;
  /** Beantwoordt de zoekvraag meteen, in twee of drie zinnen. */
  lead: string;
  /** Eén zin voor het overzicht. */
  teaser: string;
  sections: { id: string; h: string; blocks: Block[] }[];
  faq: [string, string][];
  sources: [string, string][];
}

/** Bedragen in centen, inclusief btw. */
export const workdayPrices = { single: 1495, team: 9900, all: 3995 };
export const workdayTeamMax = 25;
export const workdayPages = 31;

export interface WorkdayGuide {
  tool: string;
  /** Deel van de bestandsnaam, het product-ID en de afbeelding van de kaft. */
  slug: string;
  /** Waar deze AI sterk in is. */
  specialty: Record<Lang, string>;
}

export const workdayGuides: Record<WorkdayKey, WorkdayGuide> = {
  guideCopilot: { tool: 'Copilot', slug: 'copilot', specialty: { nl: 'Werken met je mail, agenda en documenten in Microsoft 365', en: 'Working with your email, calendar and documents in Microsoft 365' } },
  guideChatgpt: { tool: 'ChatGPT', slug: 'chatgpt', specialty: { nl: 'Teksten schrijven, ideeën bedenken en afbeeldingen maken', en: 'Writing, coming up with ideas and making images' } },
  guideClaude: { tool: 'Claude', slug: 'claude', specialty: { nl: 'Lange documenten, zorgvuldig schrijven en complete bestanden maken', en: 'Long documents, careful writing and making complete files' } },
  guideGemini: { tool: 'Gemini', slug: 'gemini', specialty: { nl: 'Zoeken op Google en werken met Gmail, Drive en Documenten', en: 'Searching Google and working with Gmail, Drive and Docs' } },
  guidePerplexity: { tool: 'Perplexity', slug: 'perplexity', specialty: { nl: 'Actuele informatie zoeken, met bronnen die je kunt aanklikken', en: 'Finding current information, with sources you can click' } },
  guideMistral: { tool: 'Mistral Vibe', slug: 'mistral-vibe', specialty: { nl: 'Een Europees alternatief met koppelingen en vaste werkwijzen', en: 'A European alternative with connections and fixed ways of working' } },
};
export const isWorkday = (k: GuideKey): k is WorkdayKey => k in workdayGuides;
export const workdayFile = (slug: string) => `jesco-${slug}-in-je-werkdag.pdf`;

/** Prijs-ID's uit Stripe (live). Die zijn niet geheim. */
export const stripePrices: { all: string; guides: Record<WorkdayKey, { single: string; team: string }> } = {
  all: 'price_1UrE9DCveqRRJaJINvkfcCts',
  guides: {
    guideCopilot: { single: 'price_1UrE57CveqRRJaJIfGhym5yU', team: 'price_1UrE57CveqRRJaJIpu4MzxZs' },
    guideChatgpt: { single: 'price_1UrE66CveqRRJaJI1v2mx6TR', team: 'price_1UrE66CveqRRJaJI0qAmHBYN' },
    guideClaude: { single: 'price_1UrE6kCveqRRJaJIe0lHrwtw', team: 'price_1UrE6kCveqRRJaJI2IfSvOfT' },
    guideGemini: { single: 'price_1UrE7QCveqRRJaJIKsl85sPa', team: 'price_1UrE7QCveqRRJaJIzBTmfwqD' },
    guidePerplexity: { single: 'price_1UrE87CveqRRJaJIYbD9pGJj', team: 'price_1UrE87CveqRRJaJIFsqdTuu9' },
    guideMistral: { single: 'price_1UrE8kCveqRRJaJIWMRqCAGS', team: 'price_1UrE8kCveqRRJaJIc51ghhzS' },
  },
};

export const guides: Record<Lang, Record<GuideKey, GuideCopy>> = {
  nl: { ...guidesNl, ...toolGuidesNl },
  en: { ...guidesEn, ...toolGuidesEn },
};

export const published = '2026-12-24';
export const updated = '2026-12-24';

/** De volledige tekst van een handleiding, voor llms-full.txt en de woordentelling. */
export function guideText(g: GuideCopy): string {
  const block = (b: Block): string => {
    if (b.t === 'p') return b.v;
    if (b.t === 'ul') return b.v.map((x) => `- ${x}`).join('\n');
    if (b.t === 'ol') return b.v.map((x, i) => `${i + 1}. ${x}`).join('\n');
    if (b.t === 'dl') return b.v.map(([k, v]) => `- ${k}: ${v}`).join('\n');
    if (b.t === 'link') return `${b.v} ${b.label}.`;
    return `${b.h}:\n\n${b.v}`;
  };
  return [
    g.lead,
    ...g.sections.map((s) => `## ${s.h}\n\n${s.blocks.map(block).join('\n\n')}`),
    ...g.faq.map(([q, a]) => `### ${q}\n\n${a}`),
  ].join('\n\n');
}
