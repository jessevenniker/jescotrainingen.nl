// Eén plek voor alle pagina's in beide talen.
// De slugs verschillen per taal, zodat elke versie in zijn eigen taal leest.
export const routes = {
  home: { nl: '/', en: '/en/' },
  training: { nl: '/training/', en: '/en/training/' },
  masterclass: { nl: '/training/effectief-vergaderen/', en: '/en/training/effective-meetings/' },
  copilot: { nl: '/training/copilot/', en: '/en/training/copilot/' },
  literacy: { nl: '/training/ai-geletterdheid/', en: '/en/training/ai-literacy/' },
  workgroup: { nl: '/training/ai-werkgroep/', en: '/en/training/ai-working-group/' },
  council: { nl: '/training/ondernemingsraad/', en: '/en/training/works-council/' },
  seniors: { nl: '/training/ai-en-internet-voor-senioren/', en: '/en/training/ai-and-internet-for-seniors/' },
  experiences: { nl: '/ervaringen/', en: '/en/experiences/' },
  tools: { nl: '/tools/', en: '/en/tools/' },
  toolCompass: { nl: '/tools/adoptiekompas/', en: '/en/tools/adoption-compass/' },
  toolWeek: { nl: '/tools/weekmeter/', en: '/en/tools/weekly-check/' },
  toolThanks: { nl: '/tools/bedankt/', en: '/en/tools/thank-you/' },
  guides: { nl: '/handleidingen/', en: '/en/guides/' },
  guideCopilot: { nl: '/handleidingen/copilot/', en: '/en/guides/copilot/' },
  guideChatgpt: { nl: '/handleidingen/chatgpt/', en: '/en/guides/chatgpt/' },
  guideClaude: { nl: '/handleidingen/claude/', en: '/en/guides/claude/' },
  guideGemini: { nl: '/handleidingen/gemini/', en: '/en/guides/gemini/' },
  guidePerplexity: { nl: '/handleidingen/perplexity/', en: '/en/guides/perplexity/' },
  guideMistral: { nl: '/handleidingen/mistral-vibe/', en: '/en/guides/mistral-vibe/' },
  guidePrompts: { nl: '/handleidingen/prompts-schrijven/', en: '/en/guides/writing-prompts/' },
  guidePolicy: { nl: '/handleidingen/ai-beleid/', en: '/en/guides/ai-policy/' },
  guideCheck: { nl: '/handleidingen/ai-antwoorden-controleren/', en: '/en/guides/checking-ai-answers/' },
  knowledge: { nl: '/kennisbank/', en: '/en/insights/' },
  trainer: { nl: '/over-de-trainer/', en: '/en/about-the-trainer/' },
  contact: { nl: '/contact/', en: '/en/contact/' },
  privacy: { nl: '/privacy/', en: '/en/privacy/' },
};

/** Extra paren die niet in `routes` staan, zoals kennisbankartikelen. */
export const extraPairs = [
  { nl: '/kennisbank/waarom-je-team-ai-te-veel-of-te-weinig-vertrouwt/', en: '/en/insights/why-your-team-trusts-ai-too-much-or-too-little/' },
  { nl: '/kennisbank/ai-brain-fry-als-toezicht-op-ai-je-hoofd-laat-koken/', en: '/en/insights/ai-brain-fry-when-overseeing-ai-wears-you-out/' },
  { nl: '/kennisbank/denk-je-nog-zelf-als-ai-meedenkt/', en: '/en/insights/are-you-still-thinking-when-ai-thinks-along/' },
  { nl: '/kennisbank/voelt-sneller-maar-is-het-ook-sneller/', en: '/en/insights/it-feels-faster-but-is-it/' },
  { nl: '/kennisbank/workslop-als-ai-werk-meer-werk-oplevert/', en: '/en/insights/workslop-when-ai-output-creates-more-work/' },
  { nl: '/kennisbank/ai-adoptie-aan-de-menskant/', en: '/en/insights/the-human-side-of-ai-adoption/' },
  { nl: '/kennisbank/mentaal-loskomen-van-je-werk-waarom-ai-het-lastiger-maakt/', en: '/en/insights/switching-off-from-work-why-ai-makes-it-harder/' },
  { nl: '/kennisbank/wat-kost-ai-aan-stroom-en-water/', en: '/en/insights/what-does-an-ai-prompt-cost-in-electricity-and-water/' },
];

const hreflang = { nl: 'nl-NL', en: 'en' };

/** Geeft de hreflang-alternatieven voor een pad, of null als het pad onbekend is. */
export function alternatesFor(path) {
  const pairs = [...Object.values(routes), ...extraPairs];
  const pair = pairs.find((p) => p.nl === path || p.en === path);
  if (!pair) return null;
  return [
    { lang: hreflang.nl, path: pair.nl },
    { lang: hreflang.en, path: pair.en },
  ];
}
