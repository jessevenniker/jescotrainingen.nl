import type { APIRoute } from 'astro';
import { paidItem } from '../../lib/stripe';

export const prerender = false;

// Geeft na een betaling de downloadlinks terug. Alleen als Stripe bevestigt dat er betaald is.
export const GET: APIRoute = async ({ url }) => {
  const sessionId = url.searchParams.get('session_id') ?? '';
  const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
  try {
    const order = await paidItem(sessionId);
    if (!order) return new Response(JSON.stringify({ ok: false }), { status: 404, headers });
    const q = (name: string) => `/api/download/?session_id=${encodeURIComponent(sessionId)}&file=${encodeURIComponent(name)}`;
    return new Response(
      JSON.stringify({
        ok: true,
        bundle: order.item.id,
        title: order.item.title,
        email: order.email,
        files: order.item.files.map((f) => ({ ...f, url: q(f.name) })),
      }),
      { status: 200, headers },
    );
  } catch (err) {
    console.error('Order ophalen mislukt:', err);
    return new Response(JSON.stringify({ ok: false }), { status: 500, headers });
  }
};
