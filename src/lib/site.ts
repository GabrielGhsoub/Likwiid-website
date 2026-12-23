import { type Lang, type T, href } from '../i18n'

export const SITE = {
  name: 'Likwiid',
  url: 'https://likwiid.com',
  email: 'gabriel@likwiid.com',
  phone: '+961 76 160 979',
  whatsapp: 'https://wa.me/96176160979',
  linkedin: 'https://www.linkedin.com/company/likwiid/',
  github: 'https://github.com/likwiid',
  formEndpoint: 'https://api.likwiid.com/submit',
} as const

export const DEMOS = {
  direct: 'https://direct.likwiid.com',
  frame: 'https://frame.likwiid.com',
} as const

// The day the pages last changed, as the sitemap tells search engines. Move it forward when a
// change to the pages goes live.
export const LAST_UPDATED = '2026-12-22'

/** Absolute URL of a path on the site. */
export const abs = (path: string): string => `${SITE.url}${path}`

/**
 * The WhatsApp link with a first line already typed, in the visitor's language. It names the
 * page they were reading, so Gabriel sees where the message came from. Nothing personal goes
 * in the URL.
 */
export function whatsappHref(t: T, path: string): string {
  const page = `likwiid.com${path.replace(/\/+$/, '')}`
  return `${SITE.whatsapp}?text=${encodeURIComponent(t('whatsapp.prefill', { page }))}`
}

/**
 * Attributes that make the page script count a click, e.g. {...track('cta-whatsapp', { location: 'footer' })}.
 * Not Umami's own data-umami-event: on a link, that one holds the click back until its server answers.
 */
export function track(event: string, data?: Record<string, string>): Record<string, string> {
  return data ? { 'data-track': event, 'data-track-with': JSON.stringify(data) } : { 'data-track': event }
}

// Languages the Direct demo ships with. French and Italian readers get the English demo.
const DIRECT_DEMO_LANGS: readonly string[] = ['pt', 'en', 'es']

// Demo links tell the demo where the visitor came from (from=likwiid, back=<page>), so it can
// offer the way back. The page script adds theme=<light|dark> on click, so the demo opens in
// the colours the visitor was reading in. Keep this the single place those links are built.
const withReturn = (url: string, backPath: string): string =>
  `${url}${url.includes('?') ? '&' : '?'}from=likwiid&back=${backPath}`

/** The full-page Likwiid Direct demo for a property, in the visitor's language when it has it. */
export function directDemoHref(lang: Lang, backPath: string, slug = 'quinta-likwiid'): string {
  const demoLang = DIRECT_DEMO_LANGS.includes(lang) ? lang : 'en'
  return withReturn(`${DEMOS.direct}/p/${slug}?lang=${demoLang}`, href(lang, backPath))
}

// Ana's portfolio is Portuguese first and also in English and Spanish; Studio's has English and French.
const FRAME_DEMO_LANGS: Record<string, readonly string[]> = { 'ana-likwiid': ['en', 'pt', 'es'], 'studio-likwiid': ['en', 'fr'] }

/** A Likwiid Frame demo portfolio, in the visitor's language when it has it. */
export function frameDemoHref(lang: Lang, backPath: string, slug = 'ana-likwiid', kind: 'p' | 'admin' = 'p'): string {
  const demoLang = FRAME_DEMO_LANGS[slug]?.includes(lang) ? lang : 'en'
  return withReturn(`${DEMOS.frame}/${kind}/${slug}?lang=${demoLang}`, href(lang, backPath))
}

/** Share pictures with translated words exist in these languages; every other one uses the English picture. */
const OG_LANGS = ['pt', 'es', 'it', 'fr']
export const ogImageFor = (name: string, lang: string): string => (OG_LANGS.includes(lang) ? `${name}-${lang}.png` : `${name}.png`)
