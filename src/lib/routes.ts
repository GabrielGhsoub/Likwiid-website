import { LANGS, type Lang } from '../i18n'

// Every address of the site that is not a plain page in five languages is listed here.
// Paths are written without a language prefix, with both slashes: '/direct/schools/'.

/** Case studies, each at /work/<slug>/ in every language. */
export const CASE_STUDIES = [
  'parallel',
  'padel-booking',
  'escuela-nautica-valencia',
  'basemile',
  'plateclimb',
  'woop',
  'rag-regulation',
  'sems-energy-management',
  'gite-de-la-gorge',
  'gcg-website',
] as const

/** Free calculators, each at /tools/<slug>/ in every language. */
export const TOOLS = ['ota-commission-calculator', 'portfolio-cost-calculator'] as const
export type Tool = (typeof TOOLS)[number]

// Likwiid Direct pages for one market or kind of business, with the languages each exists in.
// A page named after a local term (alojamento local, casa rural, agriturismo, chambres
// d'hôtes) exists only in that market's language.
// The trade pages were written in the site's first five languages.
const TRADE_LANGS = ['en', 'pt', 'es', 'it', 'fr'] as const satisfies readonly Lang[]
export const DIRECT_MARKETS = {
  'alojamento-local': ['pt'],
  'casa-rural': ['es'],
  'agriturismo-bb': ['it'],
  'chambres-d-hotes': ['fr'],
  guesthouses: ['en'],
  schools: ['en', 'es', 'pt'],
  'padel-clubs': TRADE_LANGS,
  'dive-centres': TRADE_LANGS,
} as const satisfies Record<string, readonly Lang[]>
export type DirectMarket = keyof typeof DIRECT_MARKETS
export const DIRECT_MARKET_SLUGS = Object.keys(DIRECT_MARKETS) as DirectMarket[]
export const marketLangs = (market: DirectMarket): readonly Lang[] => DIRECT_MARKETS[market]

/**
 * Where the language list sends a reader from a page that does not exist in every language:
 * the same page where it exists, `fallback` elsewhere.
 */
export function switcherPaths(path: string, langs: readonly Lang[], fallback: string): Record<Lang, string> {
  return Object.fromEntries(LANGS.map((l) => [l, langs.includes(l) ? path : fallback])) as Record<Lang, string>
}

/** Pages in every language, in the order the sitemap lists them. Privacy is kept out of search. */
export const PAGES = ['/', '/direct/', '/frame/', '/likwiid-home/', '/products/', '/services/', '/work/', '/software/', '/open-source/', '/guides/', '/contact/'] as const

// Pages that were removed or renamed. Each old address is a tiny page that sends readers and
// search engines to its replacement. `canonical` is given when it differs from the target.
export const MOVED: Record<string, { target: string; canonical?: string }> = {
  about: { target: '/#founder', canonical: '/' },
  'booking-websites': { target: '/direct/' },
  'work/ai-fitness-coach': { target: '/work/' },
  'work/bully-ai': { target: '/work/' },
  'work/salsaflow': { target: '/work/' },
  'work/healthcare-pdf-api': { target: '/work/' },
  'work/linkedin-templates-extension': { target: '/work/' },
  'work/padel-admin-portal': { target: '/work/padel-booking/' },
  'work/personal-fitness-tracker': { target: '/work/basemile/' },
  'work/voxflow': { target: '/work/' },
  'work/breathebreak': { target: '/work/' },
  // /tools/ has no index: the calculators are listed on the guides page of each language.
  tools: { target: '/guides/' },
  // The home system was first published as Pie Home.
  'pie-home': { target: '/likwiid-home/' },
  // The four languages the site had when these addresses were live.
  ...Object.fromEntries(['pt', 'es', 'it', 'fr'].map((lang) => [`${lang}/tools`, { target: `/${lang}/guides/` }])),
  ...Object.fromEntries(['pt', 'es', 'it', 'fr'].map((lang) => [`${lang}/pie-home`, { target: `/${lang}/likwiid-home/` }])),
  // Two case studies taken off the site, in every language they were published in.
  ...Object.fromEntries(
    LANGS.filter((lang) => lang !== 'en').flatMap((lang) =>
      ['voxflow', 'breathebreak'].map((slug) => [`${lang}/work/${slug}`, { target: `/${lang}/work/` }]),
    ),
  ),
}
