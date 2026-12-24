// Handleidingen: gratis uitleg op de site, met later een uitgebreide pdf die je kunt kopen.
// Teksten: guides.nl.ts en guides.en.ts. Pas je de ene taal aan, pas dan ook de andere aan.
//
// EEN HANDLEIDING TE KOOP ZETTEN
// 1. Zet de pdf in private/handleidingen/.
// 2. Maak in Stripe een product met prijs (incl. btw) en zet het ID in Vercel, bijvoorbeeld STRIPE_PRICE_GIDS_COPILOT.
// 3. Vul hieronder bij `guideProducts` de handleiding in. De koopknop, de prijs en de productgegevens
//    voor Google verschijnen dan vanzelf. Zolang er niets staat, is er niets te koop.
import type { Lang, RouteKey } from '../i18n';
import { guidesNl } from './guides.nl';
import { guidesEn } from './guides.en';

export type GuideKey = Extract<RouteKey, 'guideCopilot' | 'guidePrompts' | 'guidePolicy' | 'guideCheck'>;
export const guideKeys: GuideKey[] = ['guideCopilot', 'guidePrompts', 'guidePolicy', 'guideCheck'];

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

export interface GuideProduct {
  priceCents: number;
  /** Omgevingsvariabele met het Stripe Price ID of Product ID. */
  stripePriceEnv: string;
  /** Bestandsnamen in private/handleidingen/. Alleen de talen die er echt zijn. */
  files: Partial<Record<Lang, string>>;
  pages: number;
  title: Record<Lang, string>;
  /** Wat er in de pdf staat en niet op de gratis pagina. */
  contents: Record<Lang, string[]>;
}

export const guideProducts: Partial<Record<GuideKey, GuideProduct>> = {
  // guideCopilot: {
  //   priceCents: 0, stripePriceEnv: 'STRIPE_PRICE_GIDS_COPILOT', pages: 0,
  //   files: { nl: 'jesco-handleiding-copilot.pdf' },
  //   title: { nl: '…', en: '…' }, contents: { nl: ['…'], en: ['…'] },
  // },
};

export const guides: Record<Lang, Record<GuideKey, GuideCopy>> = { nl: guidesNl, en: guidesEn };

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
