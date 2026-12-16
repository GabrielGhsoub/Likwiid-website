// The two public Likwiid Direct demos. Both brands are fictional and the checkout is simulated.
export const DIRECT_DEMO_CARDS = [
  {
    slug: 'quinta-likwiid',
    titleKey: 'demoCard1Title',
    propertyKey: 'demoCard1Property',
    image: '/direct-demo-preview.jpg',
    imageWidth: 1280,
    imageHeight: 900,
  },
  {
    slug: 'atelier-likwiid',
    titleKey: 'demoCard2Title',
    propertyKey: 'demoCard2Property',
    image: '/direct-demo-atelier-preview.jpg',
    imageWidth: 1200,
    imageHeight: 844,
  },
] as const

// First screen of each public demo on a phone, in the languages the demo has. Captured from
// direct.likwiid.com by scripts/capture-demo-pictures.mjs, on every deploy and once a week; every
// screen carries the demo's own "DEMO" badge. A new language or demo goes in that script too.
const DEMO_PHONE_LANGS: Record<string, readonly string[]> = {
  'quinta-likwiid': ['en', 'es', 'pt'],
  'atelier-likwiid': ['en', 'es', 'pt'],
  'escuela-likwiid': ['en', 'es'],
}

/** The phone screenshot that matches what the demo button opens for a reader of `lang`. */
export function directDemoPhoneImage(demo: string, lang: string): string {
  const langs = DEMO_PHONE_LANGS[demo] ?? ['en']
  const short = lang.slice(0, 2)
  // French and Italian readers get the English demo. The school demo has no Portuguese and
  // shows Spanish to a Portuguese reader.
  const wanted = short === 'fr' || short === 'it' ? 'en' : short
  const shown = langs.includes(wanted) ? wanted : wanted === 'pt' && langs.includes('es') ? 'es' : 'en'
  return `/images/direct-demos/${demo}-${shown}.webp`
}
