import { LANGS, type Lang } from '../i18n'
import type { GuideCopy, GuideMeta } from './types'

// Listing and search copy of every guide: src/guides/<slug>/meta.ts. The language versions a
// guide exists in are the ones with copy there, each with its own <lang>.astro article.
const modules = import.meta.glob<{ default: GuideMeta }>('./*/meta.ts', { eager: true })
export const GUIDE_META: Record<string, GuideMeta> = Object.fromEntries(
  Object.entries(modules).flatMap(([path, mod]) => {
    const slug = path.match(/^\.\/([a-z0-9-]+)\/meta\.ts$/)?.[1]
    return slug ? [[slug, mod.default]] : []
  }),
)

export interface GuideListing extends GuideCopy {
  slug: string
  datePublished: string
  dateModified: string
}

/** Guides that have copy in `lang`, in index order. */
export function guidesIn(lang: Lang): GuideListing[] {
  return Object.entries(GUIDE_META)
    .filter(([, meta]) => meta.copy[lang])
    .sort(([a, metaA], [b, metaB]) => metaA.order - metaB.order || a.localeCompare(b))
    .map(([slug, meta]) => ({
      slug,
      datePublished: meta.datePublished,
      dateModified: meta.dateModified,
      ...(meta.copy[lang] as GuideCopy),
    }))
}

/** The languages a guide is written in, in site order. */
export const guideLangs = (slug: string): Lang[] => LANGS.filter((lang) => GUIDE_META[slug]?.copy[lang])

export const BOOKING_GUIDES = ['direct-booking-deposits', 'request-vs-instant-booking', 'booking-com-commission-costs']

/** The languages whose guide index lists at least one guide. */
export function guideIndexLangs(): Lang[] {
  return LANGS.filter((lang) => Object.values(GUIDE_META).some((meta) => meta.copy[lang]))
}
