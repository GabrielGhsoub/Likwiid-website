// The sitemap, built from the same lists the pages are built from, so it cannot drift.
import type { APIRoute } from 'astro'
import { LANGS, href } from '../i18n'
import { LAST_UPDATED, abs } from '../lib/site'
import { CASE_STUDIES, DIRECT_MARKET_SLUGS, PAGES, TOOLS, marketLangs } from '../lib/routes'
import { GUIDE_META, guideIndexLangs, guideLangs } from '../guides'

export const GET: APIRoute = () => {
  const urls: { loc: string; lastmod: string }[] = []
  const add = (path: string, langs: readonly (typeof LANGS)[number][] = LANGS, lastmod = LAST_UPDATED) => {
    for (const lang of langs) urls.push({ loc: abs(href(lang, path)), lastmod })
  }
  for (const page of PAGES) add(page, page === '/guides/' ? guideIndexLangs() : LANGS)
  for (const market of DIRECT_MARKET_SLUGS) add(`/direct/${market}/`, marketLangs(market))
  for (const slug of CASE_STUDIES) add(`/work/${slug}/`)
  for (const [slug, meta] of Object.entries(GUIDE_META)) add(`/guides/${slug}/`, guideLangs(slug), meta.dateModified)
  for (const tool of TOOLS) add(`/tools/${tool}/`)

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n  </url>`),
    '</urlset>',
    '',
  ].join('\n')
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
