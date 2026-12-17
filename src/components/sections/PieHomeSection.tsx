import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Reveal } from '../ui/Reveal'
import { Button } from '../ui/Button'
import { PieHomeVisual } from '../ui/WallScreen'

const POINTS = [1, 2, 3] as const

// Pie Home on the home page. It is for home owners, not for the booking buyer the page opens
// with, so it comes after the price and the steps, under its own label.
export function PieHomeSection() {
  const { t } = useTranslation()
  return (
    <section className="px-6 py-12 md:py-16" aria-labelledby="pie-home-heading">
      <Reveal className="mx-auto max-w-[1200px] rounded-xl border border-border bg-bg-secondary p-5 sm:p-8 lg:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
          <div>
            <p className="m-0 text-sm font-medium uppercase tracking-wider text-accent-gold font-[family-name:var(--font-mono)]">
              {t('home.pieHomeEyebrow')}
            </p>
            <h2
              id="pie-home-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-text-primary font-[family-name:var(--font-display)] md:text-4xl"
            >
              {t('home.pieHomeTitle')}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-text-secondary">{t('home.pieHomeBody')}</p>
            <ul className="mt-5 space-y-2.5 p-0">
              {POINTS.map((n) => (
                <li key={n} className="flex list-none items-start gap-3 leading-relaxed text-text-primary">
                  <span className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-gold" aria-hidden="true" />
                  {t(`home.pieHomePoint${n}`)}
                </li>
              ))}
            </ul>
            <Button
              className="mt-7"
              variant="primary"
              size="lg"
              href="/pie-home"
              umamiEvent="product-open"
              umamiData={{ product: 'pie-home', location: 'home' }}
            >
              {t('home.pieHomeLink')}
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
          <PieHomeVisual wallAlt={t('pieHome.wallHeroAlt')} phoneAlt={t('pieHome.phoneHeroAlt')} />
        </div>
      </Reveal>
    </section>
  )
}
