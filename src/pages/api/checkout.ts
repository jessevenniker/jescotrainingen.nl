import type { APIRoute } from 'astro';
import { createCheckout } from '../../lib/stripe';
import { shopItem } from '../../data/shop';
import { path } from '../../i18n';

export const prerender = false;

// Start een betaling voor een werkbladbundel of handleiding en stuurt de bezoeker door naar Stripe.
export const POST: APIRoute = async ({ request, redirect, url }) => {
  const form = await request.formData();
  const item = shopItem(form.get('bundle'));
  const lang = form.get('lang') === 'en' ? 'en' : 'nl';

  if (!item) return redirect(`${path('tools', lang)}?betaling=fout`, 303);

  try {
    const checkoutUrl = await createCheckout({ item, lang, origin: url.origin });
    return redirect(checkoutUrl, 303);
  } catch (err) {
    console.error('Checkout mislukt:', err);
    return redirect(`${path(item.back.route, lang)}?betaling=fout#${item.back.anchor}`, 303);
  }
};
