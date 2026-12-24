// Alles wat via Stripe te koop is: de werkbladbundels en, zodra ze er zijn, de handleidingen als pdf.
// De betaal- en downloadroutes (src/pages/api/) werken alleen met wat hier uitkomt.
import { bundles, pdfName } from './werkbladen';
import { guideKeys, guideProducts, type GuideKey } from './guides';
import type { Lang, RouteKey } from '../i18n';

export interface ShopItem {
  id: string;
  title: Record<Lang, string>;
  stripePriceEnv: string;
  /** Map binnen private/. */
  folder: 'werkbladen' | 'handleidingen';
  files: { lang: Lang; name: string }[];
  /** Pagina en plek waar de klant terugkomt als hij de betaling afbreekt. */
  back: { route: RouteKey; anchor: string };
}

const guideIds: Record<GuideKey, string> = {
  guideCopilot: 'gids-copilot',
  guidePrompts: 'gids-prompts',
  guidePolicy: 'gids-ai-beleid',
  guideCheck: 'gids-controleren',
};
export const guideShopId = (key: GuideKey) => guideIds[key];

const langs: Lang[] = ['nl', 'en'];

export const shopItems: ShopItem[] = [
  ...bundles.map((b): ShopItem => ({
    id: b.id,
    title: b.title,
    stripePriceEnv: b.stripePriceEnv,
    folder: 'werkbladen',
    files: langs.map((lang) => ({ lang, name: pdfName(b.id, lang) })),
    back: { route: 'tools', anchor: b.id },
  })),
  ...guideKeys.flatMap((key): ShopItem[] => {
    const p = guideProducts[key];
    if (!p) return [];
    return [{
      id: guideIds[key],
      title: p.title,
      stripePriceEnv: p.stripePriceEnv,
      folder: 'handleidingen',
      files: langs.flatMap((lang) => (p.files[lang] ? [{ lang, name: p.files[lang]! }] : [])),
      back: { route: key, anchor: 'pdf' },
    }];
  }),
];

export function shopItem(id: unknown): ShopItem | undefined {
  return shopItems.find((i) => i.id === id);
}
