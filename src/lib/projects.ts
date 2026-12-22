import { projects } from '../data/projects'
import { CARD_IMAGES } from '../data/cardImages'
import { SOURCE_CODE } from '../data/caseStudySeo'
import { tx, useT, type Lang } from '../i18n'
import type { Project, ProjectQuote } from '../types'

// English copy lives in src/data/projects.ts. The other languages overlay it from
// projectsData.<slug> in their locale file; a field with no translation stays English.

/** A project with every translatable field in the page language. */
export function localProject(lang: Lang, slug: string): Project {
  const p = projects.find((x) => x.slug === slug)
  if (!p) throw new Error(`Unknown project: ${slug}`)
  if (lang === 'en') return p
  const ns = `projectsData.${slug}`
  const out: Project = { ...p }
  const text = ['title', 'subtitle', 'description', 'challenge', 'approach', 'results'] as const
  for (const key of text) out[key] = tx(lang, `${ns}.${key}`, p[key])
  const optional = ['headline', 'oneLiner', 'businessResult', 'liveLabel', 'platformLabel', 'androidLabel', 'role', 'previewAlt'] as const
  for (const key of optional) if (p[key] !== undefined) out[key] = tx(lang, `${ns}.${key}`, p[key])
  if (p.metrics) out.metrics = tx(lang, `${ns}.metrics`, p.metrics)
  if (p.keyFeatures) out.keyFeatures = tx(lang, `${ns}.keyFeatures`, p.keyFeatures)
  if (p.architecture) out.architecture = tx(lang, `${ns}.architecture`, p.architecture)
  if (p.highlights) out.highlights = tx(lang, `${ns}.highlights`, p.highlights)
  if (p.companion) {
    out.companion = {
      ...p.companion,
      title: tx(lang, `${ns}.companion.title`, p.companion.title),
      summary: tx(lang, `${ns}.companion.summary`, p.companion.summary),
    }
  }
  return out
}

/** What a work card shows: the picture, whether it sits in a phone, and whose work it is. */
export function workCard(lang: Lang, slug: string) {
  const p = localProject(lang, slug)
  const t = useT(lang)
  const status = {
    live: t('portfolio.statusLive'),
    shipped: t('portfolio.statusShipped'),
    pilot: t('portfolio.statusPilot'),
    inDevelopment: t('portfolio.statusInDevelopment'),
  }[p.status]
  const own = p.client === 'Likwiid'
  return {
    slug,
    title: p.title,
    src: p.heroImage ?? p.previewImage ?? p.images[0],
    phone: Boolean(p.heroImage) || p.platform === 'mobile',
    live: p.status === 'live',
    status,
    // Our own work is either published as open source or a studio product.
    owner: !own ? p.client : SOURCE_CODE[slug] ? t('openSource.crumb') : t('portfolio.studioProductLabel'),
  }
}
export type WorkCardData = ReturnType<typeof workCard>

/** srcset for a screenshot that has smaller card copies, or nothing. */
export function cardSrcset(src: string): string | undefined {
  const set = CARD_IMAGES[src]
  return set ? set.map(([url, w]) => `${url} ${w}w`).join(', ') : undefined
}

/**
 * A client quote in the page language, else English, else the language it was written in.
 * `translated` is true when the reader is not shown the client's own words.
 */
export function quoteFor(lang: Lang, quote: ProjectQuote | undefined) {
  if (!quote) return undefined
  const order = [lang, 'en', quote.originalLang].filter(Boolean) as Lang[]
  const shown = order.find((l) => quote.text[l]?.trim())
  if (!shown) return undefined
  return {
    text: quote.text[shown]!.trim(),
    lang: shown,
    name: quote.name.trim(),
    by: [quote.role.trim(), quote.company?.trim()].filter(Boolean).join(', '),
    photo: quote.photo,
    translated: quote.originalLang !== undefined && shown !== quote.originalLang,
  }
}
