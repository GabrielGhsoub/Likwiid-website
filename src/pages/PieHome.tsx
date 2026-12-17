import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ArrowRight, BatteryCharging, Bell, ChevronDown, CloudSun, DoorOpen, HardDrive, ShieldCheck, Wifi, WifiOff, Zap } from 'lucide-react'
import { PageTransition } from '../components/layout/PageTransition'
import { Button } from '../components/ui/Button'
import { BUTTON_LINK_SECONDARY_MD } from '../components/ui/buttonLink'
import { PhoneScreen, PieHomeVisual, WallScreen } from '../components/ui/WallScreen'
import { useLocalizedPath } from '../i18n/useLocalizedPath'
import { umamiAttrs } from '../utils/analytics'

// The pilot home. The page was written under the system's first name, so it keeps that URL.
const PILOT_PATH = '/work/sems-energy-management'

const LOCAL = [
  { key: 'local1', icon: WifiOff },
  { key: 'local2', icon: HardDrive },
  { key: 'local3', icon: ShieldCheck },
] as const

const FEATURES = [
  { key: 'rooms', icon: DoorOpen },
  { key: 'power', icon: Zap },
  { key: 'solar', icon: BatteryCharging },
  { key: 'internet', icon: Wifi },
  { key: 'weather', icon: CloudSun },
  { key: 'alerts', icon: Bell },
] as const

const WALL_SHOTS = [
  { name: 'rooms', key: 'shotRooms' },
  { name: 'graph', key: 'shotGraph' },
  { name: 'internet', key: 'shotInternet' },
  { name: 'weather', key: 'shotWeather' },
] as const

const PHONE_SHOTS = [
  { name: 'home', altKey: 'phoneHeroAlt' },
  { name: 'rooms', altKey: 'phoneShotRoomsAlt' },
  { name: 'weather', altKey: 'phoneShotWeatherAlt' },
] as const

const STEPS = ['how1', 'how2', 'how3'] as const

// Also the page's FAQPage data: keep in sync with PIE_HOME_FAQ in scripts/prerender.mjs.
const FAQ = ['internet', 'solar', 'iphone', 'existing', 'price'] as const

const H2 = 'text-3xl md:text-4xl font-bold tracking-tight font-[family-name:var(--font-display)] text-text-primary'
const CARD = 'rounded-xl border border-border bg-bg-secondary p-6'
const CARD_TITLE = 'text-lg font-semibold font-[family-name:var(--font-display)] text-text-primary'

export default function PieHome() {
  const { t } = useTranslation()
  const localize = useLocalizedPath()

  useEffect(() => {
    document.title = t('pieHome.docTitle')
  }, [t])

  return (
    <PageTransition>
      <div className="px-6 pt-28 pb-16">
        <div className="mx-auto max-w-[1200px]">
          {/* Hero */}
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
            <div>
              <p className="mb-4 text-sm font-medium uppercase tracking-wider text-text-tertiary font-[family-name:var(--font-mono)]">
                {t('pieHome.eyebrow')} <span className="text-text-primary">Pie Home</span>
              </p>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight font-[family-name:var(--font-display)] text-text-primary leading-tight">
                {t('pieHome.heroTitle')}
              </h1>
              <p className="mt-6 text-lg text-text-secondary leading-relaxed">{t('pieHome.heroSubtitle')}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button variant="primary" size="lg" href="/contact" umamiEvent="cta-start-project" umamiData={{ location: 'pie-home-hero' }}>
                  {t('pieHome.ctaQuote')}
                </Button>
                <a href="#screens" className={BUTTON_LINK_SECONDARY_MD}>
                  {t('pieHome.ctaScreens')}
                </a>
              </div>
            </div>
            <figure className="m-0">
              <PieHomeVisual wallAlt={t('pieHome.wallHeroAlt')} phoneAlt={t('pieHome.phoneHeroAlt')} priority />
              <figcaption className="mt-4 text-sm leading-relaxed text-text-tertiary">{t('pieHome.demoNote')}</figcaption>
            </figure>
          </div>

          {/* What local means: the promise behind every installation */}
          <section aria-labelledby="local-heading" className="mt-20">
            <h2 id="local-heading" className={H2}>{t('pieHome.localTitle')}</h2>
            <p className="mt-4 max-w-3xl text-lg text-text-secondary leading-relaxed">{t('pieHome.localBody')}</p>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {LOCAL.map(({ key, icon: Icon }) => (
                <div key={key} className={CARD}>
                  <Icon size={22} className="text-accent-gold" aria-hidden="true" />
                  <h3 className={`mt-4 ${CARD_TITLE}`}>{t(`pieHome.${key}Title`)}</h3>
                  <p className="mt-2 text-text-secondary leading-relaxed">{t(`pieHome.${key}Desc`)}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-border p-6">
              <h3 className={CARD_TITLE}>{t('pieHome.needsTitle')}</h3>
              <p className="mt-2 max-w-3xl text-text-secondary leading-relaxed">{t('pieHome.needsBody')}</p>
            </div>
          </section>

          {/* Features */}
          <section aria-labelledby="features-heading" className="mt-20">
            <h2 id="features-heading" className={H2}>{t('pieHome.featuresTitle')}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map(({ key, icon: Icon }) => (
                <div key={key} className={CARD}>
                  <Icon size={22} className="text-text-tertiary" aria-hidden="true" />
                  <h3 className={`mt-4 ${CARD_TITLE}`}>{t(`pieHome.${key}Title`)}</h3>
                  <p className="mt-2 text-text-secondary leading-relaxed">{t(`pieHome.${key}Desc`)}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Screens */}
          <section id="screens" aria-labelledby="screens-heading" className="mt-20 scroll-mt-24">
            <h2 id="screens-heading" className={H2}>{t('pieHome.screensTitle')}</h2>
            <p className="mt-4 max-w-3xl text-text-secondary leading-relaxed">{t('pieHome.screensBody')}</p>
            <div className="mt-8 grid gap-x-6 gap-y-8 md:grid-cols-2">
              {WALL_SHOTS.map(({ name, key }) => (
                <figure key={name} className="m-0">
                  <WallScreen name={name} alt={t(`pieHome.${key}Alt`)} sizes="(min-width: 1248px) 580px, (min-width: 768px) 50vw, 92vw" />
                  <figcaption className="mt-3 text-sm text-text-secondary">{t(`pieHome.${key}Caption`)}</figcaption>
                </figure>
              ))}
            </div>
            <h3 className={`mt-12 ${CARD_TITLE}`}>{t('pieHome.phonesTitle')}</h3>
            {/* One swipeable row on a phone, three columns from sm up. */}
            <div className="-mx-6 mt-5 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:max-w-3xl sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0">
              {PHONE_SHOTS.map(({ name, altKey }) => (
                <div key={name} className="w-[62%] shrink-0 snap-start sm:w-auto">
                  <PhoneScreen name={name} alt={t(`pieHome.${altKey}`)} sizes="(min-width: 640px) 240px, 60vw" />
                </div>
              ))}
            </div>
          </section>

          {/* Steps */}
          <section aria-labelledby="how-heading" className="mt-20">
            <h2 id="how-heading" className={H2}>{t('pieHome.howTitle')}</h2>
            <ol className="mt-8 grid gap-4 p-0 md:grid-cols-3">
              {STEPS.map((step, i) => (
                <li key={step} className="list-none rounded-xl border border-border bg-bg-secondary p-6">
                  <span className="text-2xl font-semibold leading-none text-accent-gold font-[family-name:var(--font-mono)]">{i + 1}</span>
                  <h3 className={`mt-4 ${CARD_TITLE}`}>{t(`pieHome.${step}Title`)}</h3>
                  <p className="mt-2 text-text-secondary leading-relaxed">{t(`pieHome.${step}Desc`)}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Honest status */}
          <section aria-labelledby="pilot-heading" className="mt-20">
            <h2 id="pilot-heading" className={H2}>{t('pieHome.pilotTitle')}</h2>
            <p className="mt-4 max-w-3xl text-text-secondary leading-relaxed">{t('pieHome.pilotBody')}</p>
            <Link
              to={localize(PILOT_PATH)}
              className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-medium text-accent-gold no-underline hover:underline"
              {...umamiAttrs('case-study-open', { project: 'pie-home', location: 'pie-home' })}
            >
              {t('pieHome.pilotLink')}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </section>

          {/* FAQ: native <details>, so the answers are in the prerendered HTML */}
          <section id="faq" aria-labelledby="faq-heading" className="mt-20 scroll-mt-24">
            <h2 id="faq-heading" className={H2}>{t('pieHome.faqTitle')}</h2>
            <div className="mt-8 max-w-3xl divide-y divide-border border-y border-border">
              {FAQ.map((key) => (
                <details key={key} className="group py-1">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-medium text-text-primary [&::-webkit-details-marker]:hidden">
                    {t(`pieHome.faq.${key}Q`)}
                    <ChevronDown size={18} className="shrink-0 text-text-tertiary transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="m-0 pb-4 leading-relaxed text-text-secondary">{t(`pieHome.faq.${key}A`)}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Final CTA */}
          <section aria-labelledby="quote-heading" className="mt-20 rounded-xl border border-border bg-bg-secondary p-6 md:p-10">
            <h2 id="quote-heading" className={H2}>{t('pieHome.ctaTitle')}</h2>
            <p className="mt-4 max-w-2xl text-lg text-text-secondary leading-relaxed">{t('pieHome.ctaBody')}</p>
            <Button className="mt-6" variant="primary" size="lg" href="/contact" umamiEvent="cta-start-project" umamiData={{ location: 'pie-home-footer' }}>
              {t('pieHome.ctaQuote')}
            </Button>
          </section>
        </div>
      </div>
    </PageTransition>
  )
}
