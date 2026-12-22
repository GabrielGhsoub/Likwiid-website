export const LANGS = ['en', 'pt', 'es', 'it', 'fr', 'de', 'nl', 'el', 'ar'] as const
export type Lang = (typeof LANGS)[number]
export const DEFAULT_LANG: Lang = 'en'

export const LANG_NAMES: Record<Lang, string> = {
  en: 'English',
  pt: 'Português',
  es: 'Español',
  it: 'Italiano',
  fr: 'Français',
  de: 'Deutsch',
  nl: 'Nederlands',
  el: 'Ελληνικά',
  ar: 'العربية',
}
export const OG_LOCALES: Record<Lang, string> = {
  en: 'en_GB',
  pt: 'pt_PT',
  es: 'es_ES',
  it: 'it_IT',
  fr: 'fr_FR',
  de: 'de_DE',
  nl: 'nl_NL',
  el: 'el_GR',
  ar: 'ar_AR',
}

/** Languages written from right to left: the page mirrors for them. */
const RTL: readonly Lang[] = ['ar']
export const dirOf = (lang: Lang): 'ltr' | 'rtl' => (RTL.includes(lang) ? 'rtl' : 'ltr')

/**
 * The locale to format dates, numbers and money in. Arabic keeps Western digits, to match the
 * written copy, and the month names used in the Levant.
 */
const FORMAT_LOCALES: Partial<Record<Lang, string>> = { pt: 'pt-PT', ar: 'ar-LB-u-nu-latn' }
export const formatLocale = (lang: Lang): string => FORMAT_LOCALES[lang] ?? lang

type Bundle = Record<string, unknown>
// One file per language in each folder. `site` holds the short copy written for this design;
// everything else is the long-standing copy. A text a language lacks is read from English.
const long = import.meta.glob<Bundle>('./locales/*.json', { eager: true, import: 'default' })
const short = import.meta.glob<Bundle>('./site/*.json', { eager: true, import: 'default' })
const bundles = Object.fromEntries(
  LANGS.map((lang) => [lang, { ...(long[`./locales/${lang}.json`] ?? {}), site: short[`./site/${lang}.json`] ?? {} }]),
) as unknown as Record<Lang, Bundle>

function lookup(bundle: Bundle, key: string): unknown {
  let node: unknown = bundle
  for (const part of key.split('.')) {
    if (node === null || typeof node !== 'object') return undefined
    node = (node as Bundle)[part]
  }
  return node
}

export type T = (key: string, vars?: Record<string, string | number>) => string

/** Translator for one language. Falls back to English, and fails the build on an unknown key. */
export function useT(lang: Lang): T {
  return (key, vars) => {
    let value = lookup(bundles[lang], key)
    if (typeof value !== 'string') value = lookup(bundles.en, key)
    if (typeof value !== 'string') throw new Error(`Missing translation: ${key}`)
    return vars ? value.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, name: string) => String(vars[name] ?? '')) : value
  }
}

/** A translated value that is not a string (a list, a group), or the English one, or the fallback. */
export function tx<V>(lang: Lang, key: string, fallback: V): V {
  const value = lookup(bundles[lang], key) ?? lookup(bundles.en, key)
  return (value ?? fallback) as V
}

/** /direct/ in English, /pt/direct/ in Portuguese. `path` starts and ends with a slash. */
export const href = (lang: Lang, path: string): string => (lang === DEFAULT_LANG ? path : `/${lang}${path}`)

/** getStaticPaths for a page that exists in every language: English has no prefix. */
export const langPaths = () =>
  LANGS.map((lang) => ({ params: { lang: lang === DEFAULT_LANG ? undefined : lang }, props: { lang } }))
