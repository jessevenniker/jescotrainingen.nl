// Maakt bij de build voor elke pagina een deelafbeelding van 1200×630 in de huisstijl.
// Welke pagina's en teksten: zie src/lib/og.ts.
import type { APIRoute, GetStaticPaths } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { allOgCards, type OgCard } from '../../lib/og';

export const prerender = true;

export const getStaticPaths = (async () => {
  const cards = await allOgCards();
  return cards.map((card) => ({ params: { key: card.key }, props: { card } }));
}) satisfies GetStaticPaths;

const root = process.cwd();
const font = (pkg: string, file: string) => readFileSync(join(root, 'node_modules/@fontsource', pkg, 'files', file));
const fonts = [
  { name: 'Familjen Grotesk', data: font('familjen-grotesk', 'familjen-grotesk-latin-500-normal.woff'), weight: 500 as const, style: 'normal' as const },
  { name: 'Familjen Grotesk', data: font('familjen-grotesk', 'familjen-grotesk-latin-600-normal.woff'), weight: 600 as const, style: 'normal' as const },
];
// Op de groene kaart: zalmkleurige cirkel in plaats van een groene.
const logoSvg = readFileSync(join(root, 'public/logo.svg'), 'utf8').replaceAll('#f0b39c', '#x').replaceAll('#2d4422', '#f0b39c').replaceAll('#ffffff', '#2d4422').replaceAll('#x', '#ffffff');
const logo = `data:image/svg+xml;base64,${Buffer.from(logoSvg).toString('base64')}`;

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): Node => ({
  type,
  props: { style: { display: 'flex', ...style }, children, ...extra },
});

function card({ kicker, title }: OgCard): Node {
  const size = title.length > 70 ? 70 : title.length > 45 ? 82 : 96;
  return h('div', { width: '100%', height: '100%', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 76px 58px', background: '#2d4422', color: '#ffffff', fontFamily: 'Familjen Grotesk' }, [
    h('div', { fontWeight: 600, fontSize: size, lineHeight: 1.06, letterSpacing: '-0.02em', maxWidth: 1020 }, title),
    h('div', { alignItems: 'center', justifyContent: 'space-between' }, [
      h('div', { alignItems: 'center', gap: 18, fontSize: 32, fontWeight: 600 }, [
        h('img', {}, undefined, { src: logo, width: 60, height: 60 }),
        h('span', {}, 'Jesco Trainingen'),
      ]),
      h('div', { padding: '14px 28px', borderRadius: 999, background: '#f0b39c', color: '#1d2a15', fontSize: 28, fontWeight: 500 }, kicker),
    ]),
  ]);
}

export const GET: APIRoute = async ({ props }) => {
  const svg = await satori(card(props.card as OgCard) as never, { width: 1200, height: 630, fonts });
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
