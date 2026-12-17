import { useMemo, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import { useParams, Link } from 'react-router-dom'
import NotFound from './NotFound'
import { useTranslation } from 'react-i18next'
import { m, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, ExternalLink, ChevronDown, Check, Github } from 'lucide-react'
import { PageTransition } from '../components/layout/PageTransition'
import { Badge } from '../components/ui/Badge'
import { ScreenshotCarousel } from '../components/ui/ScreenshotCarousel'
import { ScreenRecording } from '../components/ui/ScreenRecording'
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon'
import { ClientQuote } from '../components/sections/ClientQuote'
import { PhoneFrame } from '../components/ui/DeviceFrame'
import { cardImageProps } from '../utils/responsiveImages'
import { useLocalizedProjects } from '../i18n/localizedContent'
import { useWhatsAppHref } from '../hooks/useWhatsAppHref'
import { umamiAttrs } from '../utils/analytics'
import { useLocalizedPath } from '../i18n/useLocalizedPath'
import { useMountedFromHtml } from '../hooks/useHydrated'
import { useRevealMotion } from '../hooks/useRevealMotion'

const FADE_UP_INITIAL = { opacity: 0, y: 16 }
const FADE_UP_VISIBLE = { opacity: 1, y: 0 }
const TRANSITION_BASE = { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }

const METRIC_COLS: Record<number, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-4',
}

// Strip versions and noise so hero tags stay high level
// (e.g. "Expo SDK 54" -> "Expo", "TypeScript 6 (strict)" -> "TypeScript")
const simplifyTech = (t: string) =>
  t
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\s+REST API$/i, '')
    .replace(/\s+API$/i, '')
    .replace(/\s+MV3$/i, '')
    .replace(/\s+SDK\b/gi, '')
    .replace(/\s+v?\d+(\.\d+)*\b/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim()

// --- Shared building blocks -------------------------------------------------

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-4 text-xl font-semibold text-text-primary font-[family-name:var(--font-display)] md:text-2xl">
      {children}
    </h2>
  )
}

function SubTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-3 text-xs font-medium uppercase tracking-wider text-text-tertiary font-[family-name:var(--font-mono)]">
      {children}
    </h3>
  )
}

// Fades in once when scrolled into view. whileInView (not an observer-gated state flag)
// so content is never left invisible; prerendered blocks start visible (useRevealMotion).
function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reveal = useRevealMotion()
  return (
    <m.div className={className} {...reveal}>
      {children}
    </m.div>
  )
}

export default function CaseStudy() {
  const { t, i18n } = useTranslation()
  const whatsappHref = useWhatsAppHref()
  const localize = useLocalizedPath()
  const { slug } = useParams<{ slug: string }>()
  const projects = useLocalizedProjects()
  const projectIndex = projects.findIndex((p) => p.slug === slug)
  const project = projects[projectIndex]
  const nextProject = projects[(projectIndex + 1) % projects.length]

  // Challenge, Approach, Outcome as a compact 3 step flow
  const steps = useMemo(() => {
    if (!project) return []
    return [
      { label: t('caseStudy.stepChallenge'), content: project.challenge },
      { label: t('caseStudy.stepApproach'), content: project.approach },
      { label: t('caseStudy.stepOutcome'), content: project.results },
    ].filter((s) => s.content && s.content.trim().length > 0)
  }, [project, t])

  const facts = useMemo(() => {
    if (!project) return []
    const isClientWork = project.client !== 'Likwiid'
    return [
      isClientWork
        ? { label: t('caseStudy.factClient'), value: project.client }
        : { label: t('caseStudy.factType'), value: t('portfolio.studioProductLabel') },
      { label: t('caseStudy.factRole'), value: project.role },
      { label: t('caseStudy.factYear'), value: project.year },
      {
        label: t('caseStudy.factPlatform'),
        value: project.platformLabel ?? (project.platform === 'mobile' ? t('caseStudy.platformMobile') : t('caseStudy.platformWeb')),
      },
    ].filter((f): f is { label: string; value: string } => Boolean(f.value))
  }, [project, t])

  const [techOpen, setTechOpen] = useState(false)
  const fromHtml = useMountedFromHtml()

  useEffect(() => {
    // Matches the prerendered <title> for case study routes.
    document.title = project ? t('caseStudy.docTitle', { title: project.title }) : 'Likwiid'
  }, [project, t])

  if (!project) return <NotFound />

  const lead = project.oneLiner ?? project.subtitle
  const metrics = (project.metrics ?? []).slice(0, 4)
  const images = project.images.slice(0, 5)
  // Pages written for business owners keep the tech names for the details section below.
  const heroTags = project.forOwners ? [] : [...new Set(project.techStack.map(simplifyTech))].slice(0, 4)
  const keyFeatures = project.keyFeatures ?? []
  const architecture = project.architecture ?? []
  const highlights = project.highlights ?? []
  const hasTechDetails = project.techStack.length > 0 || architecture.length > 0 || highlights.length > 0
  const isClientWork = project.client !== 'Likwiid'
  const companion = project.companion
  // Companion copy is translatable under projectsData.<slug>.companion; English is the source.
  const companionTitle = companion
    ? t(`projectsData.${project.slug}.companion.title`, { defaultValue: companion.title })
    : ''
  const companionSummary = companion
    ? t(`projectsData.${project.slug}.companion.summary`, { defaultValue: companion.summary })
    : ''

  // Owner pages open on the client's page on a phone, with the client's own short words.
  const ownerHero = project.forOwners ? project.heroImage : undefined
  const pageLang = (i18n.resolvedLanguage ?? i18n.language ?? 'en').slice(0, 2)
  const shortQuote = project.secondQuote ?? project.quote
  const heroQuoteLang = shortQuote ? ([pageLang, 'en', shortQuote.originalLang] as const).find((l) => l && shortQuote.text[l as keyof typeof shortQuote.text]?.trim()) : undefined
  const heroQuote =
    ownerHero && shortQuote && heroQuoteLang
      ? {
          text: shortQuote.text[heroQuoteLang as keyof typeof shortQuote.text]!.trim(),
          lang: heroQuoteLang,
          name: shortQuote.name,
          role: shortQuote.role,
          translated: shortQuote.originalLang !== undefined && heroQuoteLang !== shortQuote.originalLang,
        }
      : undefined

  const contactButtons = (
    <>
      <Link
        to={localize('/contact')}
        className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-accent-gold px-5 py-2.5 text-sm font-semibold text-text-inverse no-underline transition-opacity hover:opacity-90"
        {...umamiAttrs('cta-start-project', { location: 'case-study', project: project.slug })}
      >
        {t('caseStudy.startProject')}
        <ArrowRight size={15} />
      </Link>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-text-primary no-underline transition-colors hover:border-border-hover"
        {...umamiAttrs('cta-whatsapp', { location: 'case-study', project: project.slug })}
      >
        <WhatsAppIcon size={16} />
        {t('caseStudy.whatsapp')}
      </a>
    </>
  )

  const storeLinkClass =
    'inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border px-4 py-1 text-xs font-medium text-text-primary transition-colors hover:border-border-hover sm:min-h-0 sm:px-3'

  const heroLinks = (
    <>
      {heroTags.map((tech) => (
        <Badge key={tech}>{tech}</Badge>
      ))}
      {project.productPage && (
        <Link
          to={localize(project.productPage.path)}
          className={storeLinkClass}
          {...umamiAttrs('product-open', { product: project.slug, location: 'case-study' })}
        >
          <ArrowRight size={12} aria-hidden="true" /> {t('productsStrip.seeProduct', { name: project.productPage.name })}
        </Link>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={storeLinkClass}
          {...umamiAttrs('store-link', { store: project.liveLabel ? 'web' : 'ios', project: project.slug, location: 'case-study' })}
        >
          <ExternalLink size={12} /> {project.liveLabel ?? t('caseStudy.appStore')}
        </a>
      )}
      {project.iosUrl && (
        <a
          href={project.iosUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={storeLinkClass}
          {...umamiAttrs('store-link', { store: 'ios', project: project.slug, location: 'case-study' })}
        >
          <ExternalLink size={12} /> {t('caseStudy.appStore')}
        </a>
      )}
      {project.androidUrl && (
        <a
          href={project.androidUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={storeLinkClass}
          {...umamiAttrs('store-link', { store: 'android', project: project.slug, location: 'case-study' })}
        >
          <ExternalLink size={12} /> {project.androidLabel ?? t('caseStudy.playStore')}
        </a>
      )}
    </>
  )

  const metricItems = metrics.map((metric) => (
    <div key={metric.label} title={metric.basis} className="flex flex-col-reverse justify-end">
      <dt className="mt-1 text-sm leading-snug text-text-secondary">{metric.label}</dt>
      <dd className={`font-bold leading-tight tabular-nums text-text-primary font-[family-name:var(--font-display)] ${ownerHero ? 'text-2xl' : 'text-2xl md:text-3xl'}`}>
        {metric.value}
      </dd>
    </div>
  ))

  return (
    <PageTransition key={slug}>
      <div className="px-6 pb-16 pt-24 md:pt-28">
        <div className="relative mx-auto max-w-[820px]">
          {/* ---------- Back link ---------- */}
          <Link
            to={localize('/work')}
            className="mb-5 inline-flex min-h-11 w-fit items-center gap-2 py-1 text-sm text-text-secondary transition-colors hover:text-text-primary md:mb-8"
          >
            <ArrowLeft size={14} /> {t('caseStudy.backToWork')}
          </Link>

          {/* ---------- Hero ---------- */}
          {/* Above the fold: the entrance only plays on client-side navigation. In the
              prerendered HTML it is visible from the first paint. */}
          <m.div initial={fromHtml ? false : FADE_UP_INITIAL} animate={FADE_UP_VISIBLE} transition={TRANSITION_BASE}>
            <h1 className="text-[1.75rem] font-bold leading-[1.1] tracking-tight text-text-primary font-[family-name:var(--font-display)] md:text-5xl md:leading-[1.08]">
              {project.headline ?? project.title}
            </h1>
            {lead && <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-secondary md:mt-4 md:text-xl">{lead}</p>}

            {/* ---------- Owner pages: the client's page on a phone, the client's words and the
                way to write, all on the first screen ---------- */}
            {ownerHero && (
              <div className="mt-6 grid grid-cols-[112px_minmax(0,1fr)] items-start gap-4 sm:grid-cols-[200px_minmax(0,1fr)] sm:grid-rows-[auto_auto_auto_1fr] sm:gap-x-10 md:mt-8">
                <div className="sm:row-span-4">
                  <PhoneFrame>
                    <img
                      src={ownerHero}
                      {...cardImageProps(ownerHero, '(min-width: 640px) 188px, 100px')}
                      alt={project.previewAlt ?? project.title}
                      width={600}
                      height={1299}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="block h-auto w-full"
                    />
                  </PhoneFrame>
                </div>
                <div className="min-w-0">
                  {heroQuote && (
                    <figure className="m-0">
                      <blockquote lang={heroQuote.lang !== pageLang ? heroQuote.lang : undefined} className="m-0">
                        <p className="m-0 text-[15px] font-medium leading-snug text-text-primary font-[family-name:var(--font-display)] sm:text-xl sm:leading-snug">
                          &ldquo;{heroQuote.text}&rdquo;
                        </p>
                      </blockquote>
                      <figcaption className="mt-2 text-sm leading-snug text-text-secondary sm:mt-3">
                        {heroQuote.name}, {heroQuote.role}
                        {heroQuote.translated && <span className="block text-xs text-text-tertiary">{t('caseStudy.quoteTranslatedEs')}</span>}
                      </figcaption>
                    </figure>
                  )}
                  {!heroQuote && project.businessResult && (
                    <p className="m-0 text-[15px] font-medium leading-snug text-text-primary font-[family-name:var(--font-display)] sm:text-xl sm:leading-snug">
                      {project.businessResult}
                    </p>
                  )}
                </div>
                <div className="col-span-2 flex flex-col gap-3 sm:col-span-1 sm:col-start-2 sm:flex-row sm:flex-wrap sm:items-center">{contactButtons}</div>
                <div className="col-span-2 flex flex-wrap items-center gap-2 sm:col-span-1 sm:col-start-2">{heroLinks}</div>
                {metrics.length > 0 && (
                  <dl className="col-span-2 mt-3 grid grid-cols-2 gap-x-4 gap-y-5 sm:col-span-1 sm:col-start-2 sm:mt-2 lg:grid-cols-3">{metricItems}</dl>
                )}
              </div>
            )}

            {!ownerHero && <div className="mt-6 flex flex-wrap items-center gap-2">{heroLinks}</div>}

            {/* ---------- Screen recording of the real app ---------- */}
            {/* Above the facts so a phone visitor sees it on the first screen. */}
            {project.video && (
              <div className="mt-10">
                <ScreenRecording video={project.video} title={project.title} platform={project.platform} />
              </div>
            )}

            {/* ---------- Meta strip (owner pages show it lower, after the overview) ---------- */}
            {!ownerHero && facts.length > 0 && (
              <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-4 border-y border-border py-5">
                {facts.map((f) => (
                  <div key={f.label} className="min-w-0">
                    <dt className="text-[11px] uppercase tracking-wider text-text-tertiary font-[family-name:var(--font-mono)]">
                      {f.label}
                    </dt>
                    <dd className="mt-1 text-sm text-text-primary">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {/* ---------- Metrics, then the way to write ---------- */}
            {!ownerHero && metrics.length > 0 && (
              <dl className={`mt-8 grid grid-cols-2 gap-x-4 gap-y-6 ${METRIC_COLS[Math.max(metrics.length, 2)] ?? 'sm:grid-cols-4'}`}>{metricItems}</dl>
            )}
            {!ownerHero && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">{contactButtons}</div>}

            {/* ---------- Now open source (links to the app's section on /open-source/) ---------- */}
            {project.openSource && (
              <aside
                aria-label={t('caseStudy.openSourceLabel')}
                className="mt-8 flex items-start gap-3 rounded-xl border border-accent-gold/40 bg-accent-gold-dim px-5 py-4"
              >
                <Github size={18} className="mt-0.5 shrink-0 text-accent-gold" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-accent-gold font-[family-name:var(--font-mono)]">
                    {t('caseStudy.openSourceLabel')}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-text-primary">
                    {t('caseStudy.openSourceBody', { name: project.openSource.name })}
                  </p>
                  <Link
                    to={localize(`/open-source#${project.openSource.anchor}`)}
                    className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent-gold no-underline transition-colors hover:text-accent-gold-hover"
                    {...umamiAttrs('open-source-page', { project: project.slug, location: 'case-study' })}
                  >
                    {t('caseStudy.openSourceLink', { name: project.openSource.name })}
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </aside>
            )}
          </m.div>

          {/* ---------- Screenshots ---------- */}
          {images.length > 0 && (
            <m.div
              className="mt-14"
              initial={fromHtml ? false : FADE_UP_INITIAL}
              animate={FADE_UP_VISIBLE}
              transition={{ ...TRANSITION_BASE, delay: 0.1 }}
            >
              <ScreenshotCarousel images={images} title={project.title} platform={project.platform} />
            </m.div>
          )}

          {/* ---------- Overview ---------- */}
          {project.description && (
            <Reveal className="mt-16">
              <SectionTitle>{t('caseStudy.overview')}</SectionTitle>
              <p className="max-w-2xl text-lg leading-relaxed text-text-secondary">{project.description}</p>
            </Reveal>
          )}

          {ownerHero && facts.length > 0 && (
            <Reveal className="mt-10">
              <dl className="flex flex-wrap gap-x-8 gap-y-4 border-y border-border py-5">
                {facts.map((f) => (
                  <div key={f.label} className="min-w-0">
                    <dt className="text-[11px] uppercase tracking-wider text-text-tertiary font-[family-name:var(--font-mono)]">
                      {f.label}
                    </dt>
                    <dd className="mt-1 text-sm text-text-primary">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}

          {/* ---------- Challenge, Approach, Outcome ---------- */}
          {steps.length > 0 && (
            <Reveal className="mt-12">
              <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
                {steps.map((step) => (
                  <div key={step.label} className="flex flex-col bg-bg-secondary p-5">
                    <SubTitle>{step.label}</SubTitle>
                    <p className="text-base leading-relaxed text-text-secondary">{step.content}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          {/* ---------- Key features ---------- */}
          {keyFeatures.length > 0 && (
            <Reveal className="mt-16">
              <SectionTitle>{t('caseStudy.keyFeatures')}</SectionTitle>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {keyFeatures.map((feature) => (
                  <li key={feature.title} className="flex items-start gap-3 rounded-lg border border-border bg-bg-secondary p-4">
                    <Check size={16} strokeWidth={2.5} className="mt-0.5 shrink-0 text-accent-gold" aria-hidden="true" />
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold leading-snug text-text-primary font-[family-name:var(--font-display)]">
                        {feature.title}
                      </h3>
                      {feature.description && (
                        <p className="mt-1 text-base leading-relaxed text-text-secondary">{feature.description}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {/* ---------- Companion product (e.g. admin portal) ---------- */}
          {companion && companion.images.length > 0 && (
            <Reveal className="mt-16">
              <SectionTitle>{companionTitle}</SectionTitle>
              <p className="mb-8 max-w-2xl text-lg leading-relaxed text-text-secondary">{companionSummary}</p>
              <ScreenshotCarousel
                images={companion.images}
                title={`${project.title}: ${companionTitle}`}
                platform={companion.platform}
              />
            </Reveal>
          )}

          {/* ---------- Business impact (client work only) ---------- */}
          {isClientWork && project.businessResult && (
            <Reveal className="mt-16">
              <div className="rounded-xl border border-border bg-bg-secondary px-6 py-7 md:px-8">
                <h2 className="text-xs font-medium uppercase tracking-wider text-text-tertiary font-[family-name:var(--font-mono)]">
                  {t('caseStudy.businessImpact')}
                </h2>
                <p className="mt-3 text-xl font-semibold leading-snug text-text-primary font-[family-name:var(--font-display)] md:text-2xl">
                  {project.businessResult}
                </p>
              </div>
            </Reveal>
          )}

          {/* ---------- Client quote (client work only, real approved quotes only) ---------- */}
          {isClientWork && project.quote && (
            <Reveal className="mt-16">
              <ClientQuote quote={project.quote} />
              {project.secondQuote && !heroQuote && <ClientQuote quote={project.secondQuote} compact className="mt-6" />}
            </Reveal>
          )}

          {/* ---------- Technical details (collapsed) ---------- */}
          {hasTechDetails && (
            <Reveal className="mt-16">
              <button
                type="button"
                onClick={() => setTechOpen((o) => !o)}
                aria-expanded={techOpen}
                aria-controls="technical-details"
                className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-border bg-bg-secondary px-5 py-4 text-left transition-colors hover:border-border-hover"
              >
                <span className="flex flex-col gap-0.5">
                  <span className="font-semibold text-text-primary font-[family-name:var(--font-display)]">
                    {t('caseStudy.technicalDetails')}
                  </span>
                  <span className="text-sm text-text-tertiary">{t('caseStudy.technicalDetailsSub')}</span>
                </span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-text-tertiary transition-transform duration-300 ${techOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <AnimatePresence initial={false}>
                {techOpen && (
                  <m.div
                    id="technical-details"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-10 px-1 pt-8">
                      {project.techStack.length > 0 && (
                        <div>
                          <SubTitle>{t('caseStudy.techStack')}</SubTitle>
                          <div className="flex flex-wrap gap-2">
                            {project.techStack.map((tech) => (
                              <Badge key={tech}>{tech}</Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {architecture.length > 0 && (
                        <div>
                          <SubTitle>{t('caseStudy.underTheHood')}</SubTitle>
                          <dl className="divide-y divide-border border-y border-border">
                            {architecture.map((note) => (
                              <div key={note.area} className="grid gap-1 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
                                <dt className="font-medium text-text-primary font-[family-name:var(--font-display)]">{note.area}</dt>
                                {note.detail && <dd className="text-base leading-relaxed text-text-secondary">{note.detail}</dd>}
                              </div>
                            ))}
                          </dl>
                        </div>
                      )}

                      {highlights.length > 0 && (
                        <div>
                          <SubTitle>{t('caseStudy.notableEngineering')}</SubTitle>
                          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {highlights.map((item, i) => (
                              <li key={i} className="flex items-start gap-3">
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-text-tertiary" aria-hidden="true" />
                                <span className="text-base leading-relaxed text-text-secondary">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </Reveal>
          )}

          {/* ---------- Contact CTA ---------- */}
          <Reveal className="mt-20">
            <section
              aria-labelledby="similar-project-heading"
              className="rounded-xl border border-border bg-bg-secondary px-6 py-8 md:px-8"
            >
              <h2
                id="similar-project-heading"
                className="text-2xl font-semibold text-text-primary font-[family-name:var(--font-display)]"
              >
                {t('caseStudy.similarProject')}
              </h2>
              <p className="mt-2 max-w-xl text-text-secondary">{t('caseStudy.similarProjectBody')}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">{contactButtons}</div>
            </section>
          </Reveal>

          {/* ---------- Next project (the list opens with the work for owners) ---------- */}
          {nextProject && nextProject.slug !== project.slug && (
            <div className="mt-16 border-t border-border pt-8">
              <Link to={localize(`/work/${nextProject.slug}`)} className="group flex items-center justify-between no-underline">
                <div>
                  <span className="text-xs uppercase tracking-wider text-text-tertiary">{t('caseStudy.nextProject')}</span>
                  <h2 className="text-xl font-semibold text-text-primary transition-colors font-[family-name:var(--font-display)] group-hover:text-accent-gold">
                    {nextProject.title}
                  </h2>
                </div>
                <ArrowRight className="text-text-tertiary transition-colors group-hover:text-accent-gold" size={24} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  )
}
