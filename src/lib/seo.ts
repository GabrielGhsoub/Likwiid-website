import { href, useT, type Lang } from '../i18n'
import { SITE, abs } from './site'

// schema.org nodes for a page, added to the Organization and WebSite nodes of every page.
// No offers or prices anywhere: these describe the page, they do not ask for rich results.

/** Home > ... trail. `trail` holds the steps after Home, paths without a language prefix. */
export function breadcrumbs(lang: Lang, trail: { name: string; path: string }[]) {
  const items = [{ name: useT(lang)('seo.breadcrumbHome'), path: '/' }, ...trail]
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(href(lang, item.path)),
    })),
  }
}

export function service(lang: Lang, path: string, name: string, serviceType: string, description: string) {
  const url = abs(href(lang, path))
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    serviceType,
    description,
    url,
    provider: { '@id': `${SITE.url}/#organization` },
    areaServed: 'Worldwide',
    inLanguage: lang,
  }
}

export function faqPage(lang: Lang, path: string, items: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${abs(href(lang, path))}#faq`,
    inLanguage: lang,
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
}

/** A free tool that runs in the browser. */
export function webApplication(lang: Lang, path: string, name: string, description: string) {
  const url = abs(href(lang, path))
  return {
    '@type': 'WebApplication',
    '@id': `${url}#app`,
    name,
    description,
    url,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    publisher: { '@id': `${SITE.url}/#organization` },
    inLanguage: lang,
  }
}

/** A guide article. `image` is the share picture's file name. */
export function article(lang: Lang, path: string, a: { headline: string; description: string; datePublished: string; dateModified: string; image: string }) {
  const url = abs(href(lang, path))
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: a.headline,
    description: a.description,
    inLanguage: lang,
    datePublished: a.datePublished,
    dateModified: a.dateModified,
    url,
    mainEntityOfPage: url,
    image: `${SITE.url}/${a.image}`,
    author: { '@type': 'Person', '@id': `${SITE.url}/#gabriel`, name: 'Gabriel Ghoussoub' },
    publisher: { '@id': `${SITE.url}/#organization` },
    isPartOf: { '@id': `${SITE.url}/#website` },
  }
}

/** A case study. With `code` it is described as published source code. */
export function creativeWork(
  lang: Lang,
  path: string,
  heading: string,
  description: string,
  code?: { repo: string; license: string; languages: string[] },
) {
  return {
    '@type': code ? 'SoftwareSourceCode' : 'CreativeWork',
    name: heading,
    headline: heading,
    description,
    url: abs(href(lang, path)),
    creator: { '@id': `${SITE.url}/#organization` },
    inLanguage: lang,
    ...(code && { codeRepository: code.repo, license: code.license, programmingLanguage: code.languages, sameAs: code.repo }),
  }
}

/** A screen recording shown on a page. */
export function videoObject(
  lang: Lang,
  path: string,
  v: { name: string; description: string; src: string; poster: string; width: number; height: number; seconds: number; uploadDate: string },
) {
  return {
    '@type': 'VideoObject',
    '@id': `${abs(href(lang, path))}#video`,
    name: v.name,
    description: v.description,
    thumbnailUrl: `${SITE.url}${v.poster}`,
    contentUrl: `${SITE.url}${v.src}`,
    uploadDate: v.uploadDate,
    duration: `PT${v.seconds}S`,
    width: v.width,
    height: v.height,
    inLanguage: lang,
    publisher: { '@id': `${SITE.url}/#organization` },
  }
}

/** The open source page: a list of the apps' published source code. */
export function sourceCodeList(
  lang: Lang,
  path: string,
  name: string,
  description: string,
  apps: { key: string; name: string; description: string; repoUrl: string; license: string; programmingLanguage: string | readonly string[]; runtimePlatform: string | readonly string[] }[],
) {
  const page = abs(href(lang, path))
  return {
    '@type': 'CollectionPage',
    '@id': `${page}#page`,
    name,
    description,
    url: page,
    inLanguage: lang,
    isPartOf: { '@id': `${SITE.url}/#website` },
    publisher: { '@id': `${SITE.url}/#organization` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: apps.map((app, i) => ({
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
          author: { '@id': `${SITE.url}/#organization` },
          publisher: { '@id': `${SITE.url}/#organization` },
        },
      })),
    },
  }
}
