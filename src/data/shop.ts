// Alles wat via Stripe te koop is: de werkbladbundels en de handleidingen "… in je werkdag".
// De betaal- en downloadroutes (src/pages/api/) werken alleen met wat hier uitkomt.
import { bundles, pdfName } from './werkbladen';
import { workdayKeys, workdayGuides, workdayFile, workdayTeamMax, stripePrices, type WorkdayKey } from './guides';
import type { Lang, RouteKey } from '../i18n';

export interface ShopItem {
  id: string;
  title: Record<Lang, string>;
  /** Prijs-ID uit Stripe, of de omgevingsvariabele waar het in staat. */
  stripePrice?: string;
  stripePriceEnv?: string;
  /** Map binnen private/. */
  folder: 'werkbladen' | 'handleidingen';
  /** `label` staat op de downloadknop als één bestelling meer handleidingen bevat. */
  files: { lang: Lang; name: string; label?: string }[];
  /** Pagina en plek waar de klant terugkomt als hij de betaling afbreekt. */
  back: { route: RouteKey; anchor: string };
}

export const ALL_GUIDES_ID = 'gidsen-alle-zes';
export const guideShopId = (key: WorkdayKey, team = false) => `gids-${workdayGuides[key].slug}${team ? '-team' : ''}`;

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
  ...workdayKeys.flatMap((key) => [false, true].map((team): ShopItem => {
    const g = workdayGuides[key];
    const name = `${g.tool} in je werkdag`;
    return {
      id: guideShopId(key, team),
      title: team
        ? { nl: `${name}, voor een team tot ${workdayTeamMax} mensen`, en: `${name}, for a team of up to ${workdayTeamMax}` }
        : { nl: name, en: name },
      stripePrice: stripePrices.guides[key][team ? 'team' : 'single'],
      folder: 'handleidingen',
      files: [{ lang: 'nl', name: workdayFile(g.slug) }],
      back: { route: key, anchor: 'pdf' },
    };
  })),
  {
    id: ALL_GUIDES_ID,
    title: { nl: 'Alle zes de handleidingen', en: 'All six guides' },
    stripePrice: stripePrices.all,
    folder: 'handleidingen',
    files: workdayKeys.map((k) => ({ lang: 'nl', name: workdayFile(workdayGuides[k].slug), label: workdayGuides[k].tool })),
    back: { route: 'guides', anchor: 'alle-zes' },
  },
];

export function shopItem(id: unknown): ShopItem | undefined {
  return shopItems.find((i) => i.id === id);
}
