// Post-build prerender: generate per-route HTML files from dist/index.html with
// route-specific title/description/OG meta, per-route JSON-LD, and the page itself rendered
// into #root by the server bundle (src/entry-server.tsx, built to dist-ssr/ by
// `vite build --ssr`). The browser hydrates that HTML (src/main.tsx), so visitors, email link
// scanners, social previews and no-JS crawlers all get the real page before any JavaScript.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const dist = join(__dirname, '..', 'dist')
const localesDir = join(__dirname, '..', 'src', 'locales')
const baseHtml = readFileSync(join(dist, 'index.html'), 'utf8')
const { render, directMarketPages, guideRoutes, openSourceApps } = await import(pathToFileURL(join(__dirname, '..', 'dist-ssr', 'entry-server.js')).href)

const SITE_URL = 'https://likwiid.com'

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Canonical URLs use a trailing slash to match how GitHub Pages serves directory
// index.html files (a non-slash request 301s to the slash form). Keeping canonical,
// og:url, and sitemap consistent with the served URL avoids redirect chains.
const canonicalUrl = (path) => (path ? `${SITE_URL}/${path}/` : `${SITE_URL}/`)

// Replace an attribute-carrying meta/link tag, asserting the pattern actually matched so a
// future change to attribute order/quoting fails the build loudly instead of silently no-oping.
// Uses a replacer FUNCTION so values containing "$" are inserted literally
// and never interpreted as regex backreferences.
function replaceOrThrow(html, regex, replacer, label) {
  let matched = false
  const out = html.replace(regex, (...args) => {
    matched = true
    return replacer(...args)
  })
  if (!matched) throw new Error(`prerender: pattern for "${label}" did not match: base HTML changed?`)
  return out
}

// English case study copy, mirroring oneLiner/description in src/data/projects.ts. Titles are
// built from the caseStudy.docTitle locale key, the same one CaseStudy.tsx sets as
// document.title, so the title does not change after hydration.
const caseStudies = {
  parallel: {
    description:
      "Parallel is a ski and snowboard app for Lebanon's six resorts: snow forecasts, 3D maps and a live squad map, on iOS and Android. Built for Parallel Inc.",
    heading: 'Parallel Ski App',
  },
  'padel-booking': {
    description:
      'A booking and league app for padel players and clubs in Lebanon, live on the App Store and Google Play, with a web admin portal for league organizers.',
    heading: 'Padel Booking Platform',
  },
  'escuela-nautica-valencia': {
    description:
      'A booking page for a boat licence school in Valencia: students pick a course day, enter their details and pay a seat deposit by card. Live since October 2026.',
    heading: 'Boat Licence School Booking System',
  },
  'gite-de-la-gorge': {
    description:
      "For a family hiking gîte in Morocco's Middle Atlas: the three website changes the owner asked for, and a phone first preview of its own content.",
    heading: 'Hiking Gîte Website',
  },
  'gcg-website': {
    description:
      'Website for a science consulting firm, with a clear path for every audience: companies, research teams, students, families and investors.',
    heading: 'GCG Website',
  },
  'rag-regulation': {
    description:
      'Open source question answering over five EU acts in English and German, with answers that cite the exact article and paragraph. Java, Spring AI, pgvector.',
    heading: 'EU Regulation Q&A',
  },
  voxflow: {
    description:
      'A private, offline app that guides people through 10 minutes of daily voice practice, with recordings that never leave the phone.',
    heading: 'VoxFlow',
  },
  basemile: {
    description:
      'BaseMile is a free, open source running coach that guides each run by heart rate from a Bluetooth chest strap. No account, no server, data on the phone.',
    heading: 'BaseMile',
  },
  plateclimb: {
    description:
      'PlateClimb is a free, open source workout app for the 12 week Foundational Fitness program. Every lift prescribed, fully offline, no account.',
    heading: 'PlateClimb',
  },
  woop: {
    description:
      'WOOP is a free, open source Android planner for WOOP goal setting: if-then plans, check-ins and reminders. No internet permission, no account.',
    heading: 'WOOP',
  },
  breathebreak: {
    description:
      'A Mac menu bar app that reminds desk workers to take short breathing breaks, and stays quiet during calls and Focus mode.',
    heading: 'BreatheBreak',
  },
  'sems-energy-management': {
    description:
      'Case study: Pie Home, a home hub that runs every day in a pilot home in Lebanon, with power per circuit, room control and a 7 inch wall screen.',
    heading: 'Pie Home: local home automation',
  },
}

const routes = {
  'beit-toureef-walkthrough': {
    title: 'Beit Toureef Walkthrough | Likwiid',
    description: 'Private website walkthrough prepared for Beit Toureef.',
    robots: 'noindex,nofollow',
  },
  'beit-toureef-poc': {
    title: 'Beit Toureef Walkthrough | Likwiid',
    description: 'Private website walkthrough prepared for Beit Toureef.',
    robots: 'noindex,nofollow',
  },
}

// Localized pages in every language (/, /pt/, /direct/, /fr/contact/, ...): titles come from
// the same locale keys the pages set as document.title after hydration, descriptions and
// structured data labels from the `seo` block. Keep the page list in sync with
// src/i18n/localeRoutes.ts and public/sitemap.xml.
const LANGUAGES = ['en', 'pt', 'es', 'it', 'fr']
const PREFIXED_LANGUAGES = LANGUAGES.slice(1)
const OG_LOCALES = { en: 'en_GB', pt: 'pt_PT', es: 'es_ES', it: 'it_IT', fr: 'fr_FR' }
const localizedRoute = (lang, page) => (lang === 'en' ? page : page ? `${lang}/${page}` : lang)
// The questions shown on Home and Direct, for their FAQPage data. Keep in sync with HOME_FAQ
// in src/pages/Home.tsx and DIRECT_FAQ in src/pages/Direct.tsx.
const HOME_FAQ = ['cost', 'site', 'after', 'pay', 'platform']
const DIRECT_FAQ = ['cost', 'site', 'where', 'after', 'money', 'pay', 'time', 'stop', 'noCard', 'terms', 'language']
const faqItems = (l, keys) =>
  keys.map((key) => {
    const q = l.faq?.[`${key}Q`]
    const a = l.faq?.[`${key}A`]
    if (!q || !a) throw new Error(`prerender: missing faq.${key} copy`)
    return { q, a }
  })
// The questions on the Pie Home page. Keep in sync with FAQ in src/pages/PieHome.tsx.
const PIE_HOME_FAQ = ['internet', 'solar', 'iphone', 'existing', 'price']
const pieHomeFaq = (l) =>
  PIE_HOME_FAQ.map((key) => {
    const q = l.pieHome.faq?.[`${key}Q`]
    const a = l.pieHome.faq?.[`${key}A`]
    if (!q || !a) throw new Error(`prerender: missing pieHome.faq.${key} copy`)
    return { q, a }
  })
const LOCALIZED_PAGES = {
  '': (l) => ({ title: l.home.documentTitle, description: l.seo.home.description, faq: faqItems(l, HOME_FAQ) }),
  services: (l) => ({ title: l.services.documentTitle, description: l.seo.services.description, crumb: l.nav.services }),
  work: (l) => ({ title: l.portfolio.documentTitle, description: l.seo.work.description, crumb: l.nav.work }),
  contact: (l) => ({ title: l.contact.documentTitle, description: l.seo.contact.description, crumb: l.nav.contact }),
  direct: (l) => ({
    title: l.direct.docTitle,
    description: l.seo.direct.description,
    crumb: 'Likwiid Direct',
    service: { name: 'Likwiid Direct', serviceType: l.seo.direct.serviceType },
    faq: faqItems(l, DIRECT_FAQ),
  }),
  frame: (l) => ({
    title: l.frame.docTitle,
    description: l.seo.frame.description,
    crumb: 'Likwiid Frame',
    service: { name: 'Likwiid Frame', serviceType: l.seo.frame.serviceType },
  }),
  'pie-home': (l) => ({
    title: l.pieHome.docTitle,
    description: l.seo.pieHome.description,
    crumb: 'Pie Home',
    service: { name: 'Pie Home', serviceType: l.seo.pieHome.serviceType },
    faq: pieHomeFaq(l),
  }),
  products: (l) => ({ title: l.products.docTitle, description: l.seo.products.description, crumb: l.nav.products }),
  guides: (l) => ({ title: l.guides.docTitle, description: l.seo.guides.description, crumb: l.guides.crumb }),
  'open-source': (l) => ({
    title: l.openSource.docTitle,
    description: l.seo.openSource.description,
    crumb: l.openSource.crumb,
    openSource: {
      name: l.openSource.title,
      apps: openSourceApps().map((app) => ({ ...app, description: l.openSource[app.key]?.pitch })),
    },
  }),
  software: (l) => ({ title: l.software.documentTitle, description: l.seo.software.description, crumb: l.software.crumb }),
  // In every language, but kept out of search results as before.
  privacy: (l) => ({ title: l.privacy.documentTitle, description: l.privacy.title, robots: 'noindex,follow' }),
}
const locales = Object.fromEntries(
  LANGUAGES.map((lang) => [lang, JSON.parse(readFileSync(join(localesDir, `${lang}.json`), 'utf8'))])
)
for (const lang of LANGUAGES) {
  const locale = locales[lang]
  for (const [page, pick] of Object.entries(LOCALIZED_PAGES)) {
    const { title, description, crumb, service, openSource, robots, faq } = pick(locale)
    if (!title || !description) throw new Error(`prerender: missing ${lang} copy for ${page || 'home'}`)
    if (openSource?.apps.some((app) => !app.description)) throw new Error(`prerender: missing ${lang} pitch for an open source app`)
    const path = localizedRoute(lang, page)
    routes[path] = {
      lang,
      title,
      description,
      hreflang: true,
      breadcrumb: crumb ? [{ name: crumb, path }] : undefined,
      service,
      openSource,
      robots,
      faq,
    }
  }
}

// Case studies with a localized URL in every language (/pt/work/padel-booking/, ...); the rest
// are English only. Their translated title and description come from projectsData.<slug>.
// Keep in sync with LOCALIZED_CASE_STUDIES in src/i18n/localeRoutes.ts and public/sitemap.xml.
const LOCALIZED_CASE_STUDIES = ['parallel', 'padel-booking', 'escuela-nautica-valencia', 'basemile', 'plateclimb', 'woop', 'rag-regulation', 'sems-energy-management', 'gite-de-la-gorge', 'gcg-website', 'voxflow', 'breathebreak']
const caseStudyTitle = (lang, heading) => locales[lang].caseStudy.docTitle.replace('{{title}}', heading)

// Open source case studies: their structured data says where the code lives and under which licence.
const GPL = 'https://spdx.org/licenses/GPL-3.0-or-later.html'
const SOURCE_CODE = {
  'rag-regulation': { repo: 'https://github.com/likwiid/rag-regulation', license: 'https://spdx.org/licenses/MIT.html', languages: ['Java', 'TypeScript', 'SQL'] },
  basemile: { repo: 'https://github.com/likwiid/basemile', license: GPL, languages: ['TypeScript'] },
  plateclimb: { repo: 'https://github.com/likwiid/plateclimb', license: GPL, languages: ['TypeScript'] },
  woop: { repo: 'https://github.com/likwiid/woop', license: GPL, languages: ['Kotlin'] },
}

// Screen recordings on case study pages, for VideoObject structured data.
// Keep in sync with the video field in src/data/projects.ts.
const CASE_STUDY_VIDEOS = {
  'padel-booking': { src: '/images/projects/padel/demo.mp4', poster: '/images/projects/padel/demo-poster.webp', width: 720, height: 1566, seconds: 39, uploadDate: '2026-12-01' },
  basemile: { src: '/images/projects/basemile/demo.mp4', poster: '/images/projects/basemile/demo-poster.webp', width: 720, height: 1566, seconds: 39, uploadDate: '2026-12-01' },
  plateclimb: { src: '/images/projects/plateclimb/demo.mp4', poster: '/images/projects/plateclimb/demo-poster.webp', width: 720, height: 1566, seconds: 39, uploadDate: '2026-12-01' },
}

function caseStudyRoute(lang, slug, { heading, description }) {
  const path = localizedRoute(lang, `work/${slug}`)
  return {
    lang,
    title: caseStudyTitle(lang, heading),
    description,
    hreflang: LOCALIZED_CASE_STUDIES.includes(slug),
    breadcrumb: [
      { name: locales[lang].nav.work, path: localizedRoute(lang, 'work') },
      { name: heading, path },
    ],
    creativeWork: { heading, description, sourceCode: SOURCE_CODE[slug] },
    video: CASE_STUDY_VIDEOS[slug] && { ...CASE_STUDY_VIDEOS[slug], name: locales[lang].caseStudy.recordingAria.replace('{{title}}', heading), description },
  }
}

for (const [slug, cs] of Object.entries(caseStudies)) {
  routes[`work/${slug}`] = caseStudyRoute('en', slug, cs)
}
for (const slug of LOCALIZED_CASE_STUDIES) {
  for (const lang of PREFIXED_LANGUAGES) {
    const data = locales[lang].projectsData?.[slug]
    if (!data?.title || !data?.seoDescription) throw new Error(`prerender: missing ${lang} copy for work/${slug}`)
    routes[localizedRoute(lang, `work/${slug}`)] = caseStudyRoute(lang, slug, { heading: data.title, description: data.seoDescription })
  }
}

// Free calculators at /tools/<slug>/ in every language. Titles and breadcrumb names come from
// the tools.<copy> locale block (the page sets the same docTitle as document.title),
// descriptions from seo.<seo>. Keep in sync with LOCALIZED_TOOLS in src/i18n/localeRoutes.ts
// and public/sitemap.xml.
const LOCALIZED_TOOLS = {
  'ota-commission-calculator': { copy: 'ota', seo: 'otaCalculator' },
  'portfolio-cost-calculator': { copy: 'portfolio', seo: 'portfolioCalculator' },
}
for (const [slug, keys] of Object.entries(LOCALIZED_TOOLS)) {
  for (const lang of LANGUAGES) {
    const copy = locales[lang].tools?.[keys.copy]
    const description = locales[lang].seo?.[keys.seo]?.description
    if (!copy?.docTitle || !copy?.name || !description) throw new Error(`prerender: missing ${lang} copy for tools/${slug}`)
    const path = localizedRoute(lang, `tools/${slug}`)
    routes[path] = {
      lang,
      title: copy.docTitle,
      description,
      hreflang: true,
      breadcrumb: [{ name: copy.name, path }],
      webApplication: { name: copy.name },
    }
  }
}

// Likwiid Direct pages per market or kind of business. The page list (DIRECT_MARKETS in
// src/i18n/localeRoutes.ts) and the copy (src/data/directMarkets) come from the server bundle.
// A page in every language joins an hreflang cluster, a page in some languages links those, and
// a market page that exists in its market's language only gets a self-referencing hreflang
// and no alternates.
// Share card per market page, when it is not the Direct one: the schools page leads with the
// Escuela proof, so it gets the Escuela card in the reader's language.
const DIRECT_MARKET_OG_KEYS = {
  schools: 'work/escuela-nautica-valencia',
}
for (const page of directMarketPages()) {
  if (routes[page.path]) throw new Error(`prerender: "${page.path}" is defined twice`)
  routes[page.path] = {
    lang: page.lang,
    title: page.title,
    description: page.description,
    hreflang: page.cluster ? true : page.languages.length > 1 ? page.languages : 'self',
    breadcrumb: [
      { name: 'Likwiid Direct', path: localizedRoute(page.lang, 'direct') },
      { name: page.crumb, path: page.path },
    ],
    faq: page.faq,
    ogImageKey: DIRECT_MARKET_OG_KEYS[page.market] ?? 'direct',
    // The rendered page must be the market page itself, not the 404 page.
    marker: `data-direct-market="${page.market}"`,
  }
}

// Guide articles (/guides/<slug>/, /pt/guides/<slug>/, ...), one route per language version.
// Copy comes from src/content/guides/<slug>/meta.ts through the server bundle; hreflang only
// links the languages the guide is written in.
for (const guide of guideRoutes()) {
  const path = localizedRoute(guide.lang, `guides/${guide.slug}`)
  if (routes[path]) throw new Error(`prerender: guide route "${path}" clashes with another route`)
  routes[path] = {
    lang: guide.lang,
    title: guide.docTitle,
    description: guide.description,
    hreflang: guide.langs.length > 1 ? guide.langs : false,
    breadcrumb: [
      { name: locales[guide.lang].guides.crumb, path: localizedRoute(guide.lang, 'guides') },
      { name: guide.title, path },
    ],
    article: { headline: guide.title, datePublished: guide.datePublished, dateModified: guide.dateModified },
  }
}

// Languages a route links with hreflang: every language for the localized pages, the listed
// ones for a guide or a Direct page in some languages, only its own for a one-language Direct
// market page ('self'), none for
// English-only pages.
const hreflangLanguages = (meta) => {
  if (meta.hreflang === true) return LANGUAGES
  if (meta.hreflang === 'self') return [meta.lang ?? 'en']
  return Array.isArray(meta.hreflang) ? meta.hreflang : []
}

function jsonLdGraph(path, meta) {
  const graph = []
  const lang = meta.lang ?? 'en'
  const items = [{ name: locales[lang].seo.breadcrumbHome, path: localizedRoute(lang, '') }]
  if (meta.breadcrumb) {
    items.push(...meta.breadcrumb)
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: canonicalUrl(item.path),
      })),
    })
  }
  if (meta.service) {
    // No offers or prices: the site publishes none, and this is a description of the
    // service, not a rich result request.
    graph.push({
      '@type': 'Service',
      '@id': `${canonicalUrl(path)}#service`,
      name: meta.service.name,
      serviceType: meta.service.serviceType,
      description: meta.description,
      url: canonicalUrl(path),
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: 'Worldwide',
      inLanguage: lang,
    })
  }
  if (meta.webApplication) {
    // A free tool that runs in the browser. No offers or prices, as for the Service above.
    graph.push({
      '@type': 'WebApplication',
      '@id': `${canonicalUrl(path)}#app`,
      name: meta.webApplication.name,
      description: meta.description,
      url: canonicalUrl(path),
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      isAccessibleForFree: true,
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: lang,
    })
  }
  if (meta.openSource) {
    // The apps' source code, as published on GitHub. No ratings, downloads or offers: the site
    // publishes none, and these are descriptions, not rich result requests.
    const page = canonicalUrl(path)
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${page}#page`,
      name: meta.openSource.name,
      description: meta.description,
      url: page,
      inLanguage: lang,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: meta.openSource.apps.map((app, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'SoftwareSourceCode',
            '@id': `${page}#${app.key}`,
            name: app.name,
            description: app.description,
            url: `${page}#${app.key}`,
            codeRepository: app.repoUrl,
            license: `https://spdx.org/licenses/${app.license}.html`,
            programmingLanguage: app.programmingLanguage,
            runtimePlatform: app.runtimePlatform,
            isAccessibleForFree: true,
            author: { '@id': `${SITE_URL}/#organization` },
            publisher: { '@id': `${SITE_URL}/#organization` },
          },
        })),
      },
    })
  }
  if (meta.article) {
    graph.push({
      '@type': 'Article',
      '@id': `${canonicalUrl(path)}#article`,
      headline: meta.article.headline,
      description: meta.description,
      inLanguage: lang,
      datePublished: meta.article.datePublished,
      dateModified: meta.article.dateModified,
      url: canonicalUrl(path),
      mainEntityOfPage: canonicalUrl(path),
      image: ogImageUrl(path, meta),
      author: { '@type': 'Person', '@id': `${SITE_URL}/#gabriel`, name: 'Gabriel Ghoussoub' },
      publisher: { '@id': `${SITE_URL}/#organization` },
      isPartOf: { '@id': `${SITE_URL}/#website` },
    })
  }
  if (meta.creativeWork) {
    const code = meta.creativeWork.sourceCode
    graph.push({
      '@type': code ? 'SoftwareSourceCode' : 'CreativeWork',
      name: meta.creativeWork.heading,
      headline: meta.creativeWork.heading,
      description: meta.creativeWork.description,
      url: canonicalUrl(path),
      creator: { '@id': `${SITE_URL}/#organization` },
      inLanguage: lang,
      ...(code && { codeRepository: code.repo, license: code.license, programmingLanguage: code.languages, sameAs: code.repo }),
    })
  }
  if (meta.video) {
    const v = meta.video
    graph.push({
      '@type': 'VideoObject',
      '@id': `${canonicalUrl(path)}#video`,
      name: v.name,
      description: v.description,
      thumbnailUrl: `${SITE_URL}${v.poster}`,
      contentUrl: `${SITE_URL}${v.src}`,
      uploadDate: v.uploadDate,
      duration: `PT${v.seconds}S`,
      width: v.width,
      height: v.height,
      inLanguage: lang,
      publisher: { '@id': `${SITE_URL}/#organization` },
    })
  }
  if (meta.faq?.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl(path)}#faq`,
      inLanguage: lang,
      mainEntity: meta.faq.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    })
  }
  if (!graph.length) return ''
  const doc = { '@context': 'https://schema.org', '@graph': graph }
  return `\n    <script type="application/ld+json">\n${JSON.stringify(doc, null, 2)}\n    </script>`
}

// A localized cluster (home, services, contact, work, direct, frame, products, guides, open source, tools,
// localized case studies): every language variant plus x-default pointing at English, per
// Google's localized-pages guidance. Injected into each route of the cluster. A guide that is
// not written in English has no x-default.
function hreflangLinks(path, langs) {
  const page = path.replace(/^(?:pt|es|it|fr)(?:\/|$)/, '')
  const links = langs.map((lang) => [lang, canonicalUrl(localizedRoute(lang, page))])
  if (langs.includes('en')) links.push(['x-default', canonicalUrl(page)])
  return links.map(([lang, href]) => `    <link rel="alternate" hreflang="${lang}" href="${href}" />`).join('\n')
}

// Share card per route: the product and open source pages (and their localized variants) get their own
// card so links pasted into WhatsApp or email preview the product; everything else keeps
// the studio card. og:image and twitter:image always match. meta.ogImage overrides.
const OG_IMAGES = {
  direct: 'og-direct.png',
  frame: 'og-frame.png',
  'pie-home': 'og-pie-home.png',
  'work/sems-energy-management': 'og-pie-home.png',
  'open-source': 'og-open-source.png',
  'work/basemile': 'og-basemile.png',
  'work/plateclimb': 'og-plateclimb.png',
  'work/woop': 'og-woop.png',
  'work/rag-regulation': 'og-rag-regulation.png',
  'work/gite-de-la-gorge': 'og-gite.png',
  'work/parallel': 'og-parallel.png',
  'work/escuela-nautica-valencia': 'og-escuela.png',
  'work/padel-booking': 'og-padel.png',
}
// Cards whose text is translated: the page gets the card in its own language.
const OG_IMAGES_BY_LANG = {
  direct: { fr: 'og-direct-fr.png', es: 'og-direct-es.png', it: 'og-direct-it.png', pt: 'og-direct-pt.png' },
  'pie-home': { fr: 'og-pie-home-fr.png', es: 'og-pie-home-es.png', it: 'og-pie-home-it.png', pt: 'og-pie-home-pt.png' },
  'work/sems-energy-management': { fr: 'og-pie-home-fr.png', es: 'og-pie-home-es.png', it: 'og-pie-home-it.png', pt: 'og-pie-home-pt.png' },
  'work/escuela-nautica-valencia': { fr: 'og-escuela-fr.png', es: 'og-escuela-es.png', it: 'og-escuela-it.png', pt: 'og-escuela-pt.png' },
}
// meta.ogImageKey points a page at another page's card (the Direct market pages use the Direct
// one, the schools page the Escuela one).
const ogImageUrl = (path, meta) => {
  const key = meta.ogImageKey ?? path.replace(/^(?:pt|es|it|fr)\//, '')
  const file = meta.ogImage ?? OG_IMAGES_BY_LANG[key]?.[meta.lang ?? 'en'] ?? OG_IMAGES[key] ?? 'og-image.png'
  return `${SITE_URL}/${file}`
}

// Script preloads for a landing page. Vite's manifest (build.manifest in vite.config.ts) says
// which hashed files a page's own chunk and its language bundle live in. Without these links
// the browser only learns about them after the entry script runs (src/main.tsx awaits both
// before the first render), which costs a round trip on every landing that is not the
// English home page. Keep the tables in sync with src/routes.ts.
const manifest = JSON.parse(readFileSync(join(dist, '.vite', 'manifest.json'), 'utf8'))
const PAGE_SOURCES = {
  work: 'Portfolio',
  direct: 'Direct',
  frame: 'Frame',
  'pie-home': 'PieHome',
  products: 'Products',
  services: 'Services',
  contact: 'Contact',
  guides: 'Guides',
  'open-source': 'OpenSource',
  software: 'Software',
  privacy: 'Privacy',
  'tools/ota-commission-calculator': 'OtaCommissionCalculator',
  'tools/portfolio-cost-calculator': 'PortfolioCostCalculator',
}
const pascalCase = (slug) => slug.split('-').map((part) => part[0].toUpperCase() + part.slice(1)).join('')

function pageSource(path) {
  const bare = path.replace(/^(?:pt|es|it|fr)(?:\/|$)/, '')
  if (PAGE_SOURCES[bare]) return `src/pages/${PAGE_SOURCES[bare]}.tsx`
  if (/^work\/[^/]+$/.test(bare)) return 'src/pages/CaseStudy.tsx'
  const market = bare.match(/^direct\/([^/]+)$/)
  if (market) return `src/pages/directMarkets/${pascalCase(market[1])}.tsx`
  return undefined
}

// A chunk's file plus every file it imports statically.
function chunkFiles(key, seen = new Set()) {
  const chunk = manifest[key]
  if (!chunk) throw new Error(`prerender: "${key}" is not in the build manifest`)
  if (seen.has(chunk.file)) return seen
  seen.add(chunk.file)
  for (const dep of chunk.imports ?? []) chunkFiles(dep, seen)
  return seen
}

const entryKey = Object.keys(manifest).find((key) => manifest[key].isEntry)
if (!entryKey) throw new Error('prerender: no entry in the build manifest')
// The entry and its static imports are already in the HTML Vite wrote.
const entryFiles = chunkFiles(entryKey)

function scriptPreloads(path, meta) {
  const files = new Set()
  const source = pageSource(path)
  if (source) chunkFiles(source, files)
  const lang = meta.lang ?? 'en'
  if (lang !== 'en') chunkFiles(`src/locales/${lang}.json`, files)
  return [...files]
    .filter((file) => !entryFiles.has(file))
    .map((file) => `    <link rel="modulepreload" crossorigin href="/${file}" />`)
    .join('\n')
}

function renderRoute(path, meta) {
  let html = baseHtml
  const url = canonicalUrl(path)
  const noindex = Boolean(meta.robots)

  html = replaceOrThrow(
    html,
    /<html lang="en"/,
    () => `<html lang="${meta.lang ?? 'en'}"`,
    'html lang'
  )
  html = replaceOrThrow(html, /<title>[^<]*<\/title>/, () => `<title>${escapeHtml(meta.title)}</title>`, 'title')
  html = replaceOrThrow(
    html,
    /<meta name="description" content="[^"]*"/,
    () => `<meta name="description" content="${escapeHtml(meta.description)}"`,
    'description'
  )
  html = replaceOrThrow(
    html,
    /<meta property="og:title" content="[^"]*"/,
    () => `<meta property="og:title" content="${escapeHtml(meta.title)}"`,
    'og:title'
  )
  html = replaceOrThrow(
    html,
    /<meta property="og:description" content="[^"]*"/,
    () => `<meta property="og:description" content="${escapeHtml(meta.description)}"`,
    'og:description'
  )
  html = replaceOrThrow(
    html,
    /<meta property="og:url" content="[^"]*"/,
    () => `<meta property="og:url" content="${url}"`,
    'og:url'
  )
  html = replaceOrThrow(
    html,
    /<meta name="twitter:title" content="[^"]*"/,
    () => `<meta name="twitter:title" content="${escapeHtml(meta.title)}"`,
    'twitter:title'
  )
  html = replaceOrThrow(
    html,
    /<meta name="twitter:description" content="[^"]*"/,
    () => `<meta name="twitter:description" content="${escapeHtml(meta.description)}"`,
    'twitter:description'
  )
  const lang = meta.lang ?? 'en'
  const ogLocale = OG_LOCALES[lang]
  const ogAlternates = hreflangLanguages(meta)
    .filter((other) => other !== lang)
    .map((other) => `\n    <meta property="og:locale:alternate" content="${OG_LOCALES[other]}" />`)
    .join('')
  html = replaceOrThrow(
    html,
    /<meta property="og:locale" content="[^"]*" \/>/,
    () => `<meta property="og:locale" content="${ogLocale}" />${ogAlternates}`,
    'og:locale'
  )
  const ogImage = ogImageUrl(path, meta)
  html = replaceOrThrow(
    html,
    /<meta property="og:image" content="[^"]*"/,
    () => `<meta property="og:image" content="${ogImage}"`,
    'og:image'
  )
  html = replaceOrThrow(
    html,
    /<meta name="twitter:image" content="[^"]*"/,
    () => `<meta name="twitter:image" content="${ogImage}"`,
    'twitter:image'
  )

  // Canonical: point to self for indexable pages; for noindex pages, swap the canonical
  // for a robots meta so crawlers get an explicit exclusion and no competing canonical.
  html = replaceOrThrow(
    html,
    /<link rel="canonical" href="[^"]*" \/>/,
    () =>
      noindex
        ? `<meta name="robots" content="${meta.robots}" />`
        : `<link rel="canonical" href="${url}" />`,
    'canonical'
  )

  if (meta.article) {
    html = replaceOrThrow(
      html,
      /<meta property="og:type" content="website" \/>/,
      () =>
        `<meta property="og:type" content="article" />` +
        `\n    <meta property="article:published_time" content="${meta.article.datePublished}" />` +
        `\n    <meta property="article:modified_time" content="${meta.article.dateModified}" />`,
      'og:type'
    )
  }

  // The video poster is the largest thing on the first screen of a case study with a recording.
  if (meta.video) {
    html = html.replace(
      '</head>',
      `  <link rel="preload" as="image" href="${meta.video.poster}" fetchpriority="high" />\n  </head>`
    )
  }

  const preloads = scriptPreloads(path, meta)
  if (preloads) html = html.replace('</head>', `${preloads}\n  </head>`)

  const hreflang = hreflangLanguages(meta)
  if (hreflang.length) {
    html = html.replace('</head>', `${hreflangLinks(path, hreflang)}\n  </head>`)
  }

  if (!noindex) {
    const graph = jsonLdGraph(path, meta)
    if (graph) html = html.replace('</head>', `${graph}\n  </head>`)
  }

  return html
}

// URL the static host serves a route at (GitHub Pages redirects /direct to /direct/). The
// client only hydrates when its location.pathname is exactly this (see src/main.tsx).
const servedPath = (path) => (path ? `/${path}/` : '/')

// Routes that render a client-side redirect: there is no page to prerender, so #root stays
// empty and the browser renders (and redirects) as before.
const CLIENT_ONLY = new Set(['beit-toureef-poc'])

// The rendered page goes into #root, stamped with the URL it was rendered for.
async function withAppHtml(html, url, expectedLang, marker) {
  const app = await render(url)
  if (app.lang !== expectedLang) throw new Error(`prerender: ${url} rendered in "${app.lang}", expected "${expectedLang}"`)
  if (marker && !app.html.includes(marker)) throw new Error(`prerender: ${url} did not render its page (no ${marker})`)
  if (app.html.includes('aria-label="Loading"')) throw new Error(`prerender: ${url} rendered its loading fallback`)
  return replaceOrThrow(
    html,
    /<div id="root"><\/div>/,
    () => `<div id="root" data-prerendered="${escapeHtml(url)}">${app.html}</div>`,
    `#root for ${url}`
  )
}

let count = 0
for (const [path, meta] of Object.entries(routes)) {
  let html = renderRoute(path, meta)
  if (!CLIENT_ONLY.has(path)) html = await withAppHtml(html, servedPath(path), meta.lang ?? 'en', meta.marker)
  if (path === '') {
    writeFileSync(join(dist, 'index.html'), html)
  } else {
    mkdirSync(join(dist, path), { recursive: true })
    writeFileSync(join(dist, path, 'index.html'), html)
  }
  count++
}

// SPA fallback for unknown routes: built from the ORIGINAL base HTML, with a 404-specific
// title, noindex, and no canonical so GitHub Pages serves a proper 404 status without
// indexing the shell as a duplicate of the homepage. #root holds the rendered not-found page
// so it shows before JavaScript; it is served for every unknown URL, so the client renders
// it afresh (or routes to the real page) instead of hydrating.
const NOT_FOUND_URL = '/404/'
let notFound = replaceOrThrow(
  baseHtml,
  /<title>[^<]*<\/title>/,
  () => '<title>Page Not Found | Likwiid</title>',
  '404 title'
)
notFound = replaceOrThrow(
  notFound,
  /<link rel="canonical" href="[^"]*" \/>/,
  () => '<meta name="robots" content="noindex,follow" />',
  '404 canonical'
)
const notFoundApp = await render(NOT_FOUND_URL)
notFound = replaceOrThrow(notFound, /<div id="root"><\/div>/, () => `<div id="root">${notFoundApp.html}</div>`, '404 #root')
writeFileSync(join(dist, '404.html'), notFound)

// Removed pages: tiny standalone documents (not the app shell) so old links, bookmarks
// and crawlers land on the replacement page. The client-side <Navigate replace> routes in
// App.tsx cover in-app navigation; these cover direct hits on the static host.
const redirects = {
  about: { target: `${SITE_URL}/#founder`, canonical: canonicalUrl('') },
  'booking-websites': { target: canonicalUrl('direct') },
  'work/ai-fitness-coach': { target: canonicalUrl('work') },
  'work/bully-ai': { target: canonicalUrl('work') },
  'work/salsaflow': { target: canonicalUrl('work') },
  'work/healthcare-pdf-api': { target: canonicalUrl('work') },
  'work/linkedin-templates-extension': { target: canonicalUrl('work') },
  'work/padel-admin-portal': { target: canonicalUrl('work/padel-booking') },
  'work/personal-fitness-tracker': { target: canonicalUrl('work/basemile') },
  // /tools/ has no index: the calculators are listed on the guides page of each language.
  tools: { target: canonicalUrl('guides') },
  ...Object.fromEntries(PREFIXED_LANGUAGES.map((lang) => [`${lang}/tools`, { target: canonicalUrl(`${lang}/guides`) }])),
}

const redirectStub = (target, canonical) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Moved | Likwiid</title>
    <meta name="robots" content="noindex, follow" />
    <link rel="canonical" href="${escapeHtml(canonical)}" />
    <meta http-equiv="refresh" content="0; url=${escapeHtml(target)}" />
  </head>
  <body>
    <p>This page has moved. <a href="${escapeHtml(target)}">Continue to ${escapeHtml(target)}</a>.</p>
  </body>
</html>
`

for (const [path, { target, canonical }] of Object.entries(redirects)) {
  if (routes[path]) throw new Error(`prerender: "${path}" is both a route and a redirect`)
  mkdirSync(join(dist, path), { recursive: true })
  writeFileSync(join(dist, path, 'index.html'), redirectStub(target, canonical ?? target))
}

// The manifest was only needed here: keep it out of the deployed site.
rmSync(join(dist, '.vite'), { recursive: true, force: true })

console.log(`prerender: wrote ${count} routes, ${Object.keys(redirects).length} redirect stubs + 404.html`)
