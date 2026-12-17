import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Play } from 'lucide-react'
import { PageTransition } from '../components/layout/PageTransition'
import { BrowserFrame } from '../components/ui/BrowserFrame'
import { PieHomeVisual } from '../components/ui/WallScreen'
import { BUTTON_LINK_SECONDARY_MD } from '../components/ui/buttonLink'
import { Button } from '../components/ui/Button'
import { directDemoHref, frameDemoHref } from '../utils/demoLinks'
import { useTheme } from '../hooks/useTheme'
import { umamiAttrs } from '../utils/analytics'
import { useLocalizedPath } from '../i18n/useLocalizedPath'

// Brand names are the same in every language, so they live here rather than in
// the locale files. Copy lives under the "products" namespace.
// Pie Home has no live demo: its second button asks for a quote.
const PRODUCT_BLOCKS = [
  { key: 'pieHome', name: 'Pie Home', to: '/pie-home', image: null },
  { key: 'direct', name: 'Likwiid Direct', to: '/direct', image: '/direct-demo-preview.jpg' },
  { key: 'frame', name: 'Likwiid Frame', to: '/frame', image: '/frame-demo-ana-preview.jpg' },
] as const

const POINTS = [1, 2, 3] as const

export default function Products() {
  const { t, i18n } = useTranslation()
  const { theme } = useTheme()
  const localize = useLocalizedPath()
  // This page's own path, localized or not: the demos' "Back to Likwiid" chip returns here.
  const BACK_PATH = useLocation().pathname

  useEffect(() => {
    document.title = t('products.docTitle')
  }, [t])

  const demoHrefs = {
    direct: directDemoHref(i18n.language ?? '', BACK_PATH, 'quinta-likwiid', theme),
    frame: frameDemoHref(BACK_PATH, 'ana-likwiid', 'p', theme),
  }

  return (
    <PageTransition>
      <div className="px-6 pt-28 pb-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight font-[family-name:var(--font-display)] text-text-primary">
              {t('products.title')}
            </h1>
            <p className="mt-4 text-lg text-text-secondary leading-relaxed">{t('products.intro')}</p>
            <p className="mt-3 text-sm text-text-tertiary leading-relaxed">{t('products.demoNote')}</p>
          </div>

          <div className="mt-12 space-y-8">
            {PRODUCT_BLOCKS.map((product, index) => (
              <section
                key={product.key}
                aria-labelledby={`product-${product.key}-heading`}
                className="rounded-xl border border-border bg-bg-secondary p-6 md:p-10"
              >
                <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
                  <Link
                    to={localize(product.to)}
                    tabIndex={-1}
                    aria-hidden="true"
                    className={`block no-underline ${index % 2 === 1 ? 'lg:order-last' : ''}`}
                  >
                    {product.key === 'pieHome' ? (
                      <PieHomeVisual wallAlt={t('products.pieHomeImageAlt')} phoneAlt={t('pieHome.phoneHeroAlt')} priority />
                    ) : (
                      <BrowserFrame
                        image={product.image}
                        alt={t(`products.${product.key}ImageAlt`)}
                        sizes="(min-width: 1248px) 600px, (min-width: 1024px) 50vw, 100vw"
                      />
                    )}
                  </Link>

                  <div>
                    <h2
                      id={`product-${product.key}-heading`}
                      className="text-2xl md:text-3xl font-bold tracking-tight font-[family-name:var(--font-display)] text-text-primary"
                    >
                      {product.name}
                    </h2>
                    <p className="mt-2 font-medium text-text-primary">{t(`products.${product.key}Desc`)}</p>
                    <p className="mt-4 text-text-secondary leading-relaxed">{t(`products.${product.key}Body`)}</p>

                    <ul className="mt-6 space-y-2.5">
                      {POINTS.map((n) => (
                        <li key={n} className="flex items-start gap-3 text-sm text-text-secondary leading-relaxed">
                          <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-text-tertiary" aria-hidden="true" />
                          {t(`products.${product.key}Point${n}`)}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-6 font-medium text-text-primary">{t(`products.${product.key}Price`)}</p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Button variant="primary" size="md" href={product.to}>
                        {t(`products.${product.key}PageLink`)}
                        <ArrowRight size={16} aria-hidden="true" />
                      </Button>
                      {product.key === 'pieHome' ? (
                        <Button variant="secondary" size="md" href="/contact" umamiEvent="cta-start-project" umamiData={{ location: 'products-pie-home' }}>
                          {t('products.pieHomeQuoteLink')}
                        </Button>
                      ) : (
                        <a
                          href={demoHrefs[product.key]}
                          className={BUTTON_LINK_SECONDARY_MD}
                          {...umamiAttrs('demo-launch', { product: product.key, demo: 'default', location: 'products' })}
                        >
                          <Play size={16} aria-hidden="true" />
                          {t(`products.${product.key}DemoLink`)}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
