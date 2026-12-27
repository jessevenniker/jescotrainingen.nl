import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { paidItem } from '../../lib/stripe';

export const prerender = false;

// Levert de pdf van een betaald product. De bestanden staan buiten de openbare map en
// worden alleen uitgegeven als Stripe bevestigt dat de sessie betaald is.
export const GET: APIRoute = async ({ url }) => {
  const sessionId = url.searchParams.get('session_id') ?? '';
  const wanted = url.searchParams.get('file');
  // Oude links (van vóór december 2026) vragen nog om een taal.
  const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'nl';
  try {
    const order = await paidItem(sessionId);
    if (!order) return new Response('Niet gevonden of verlopen.', { status: 404 });
    // Alleen bestanden die bij deze bestelling horen.
    const name = order.item.files.find((f) => (wanted ? f.name === wanted : f.lang === lang))?.name;
    if (!name) return new Response('Dit bestand hoort niet bij je bestelling.', { status: 404 });
    const file = await readFile(join(process.cwd(), 'private', order.item.folder, name));
    return new Response(file, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${name}"`,
        'Cache-Control': 'private, no-store',
        'X-Robots-Tag': 'noindex',
      },
    });
  } catch (err) {
    console.error('Download mislukt:', err);
    return new Response('Er ging iets mis. Mail info@jescoinnovation.com, dan stuur ik je de bestanden.', { status: 500 });
  }
};
