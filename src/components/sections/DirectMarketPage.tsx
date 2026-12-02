import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Check, Minus } from 'lucide-react'
import { PageTransition } from '../layout/PageTransition'
import { Button } from '../ui/Button'
import { FounderLine } from '../ui/FounderLine'
import { WhatsAppButton } from '../ui/WhatsAppButton'
import { PhoneFrame } from '../ui/DeviceFrame'
import { ClientQuote } from './ClientQuote'
import { PriceBlock } from './PriceBlock'
import { GuideLinks } from './GuideLinks'
import { BUTTON_LINK_PRIMARY_LG } from '../ui/buttonLink'
import { directDemoHref } from '../../utils/demoLinks'
import { directDemoPhoneImage } from '../../data/directDemos'
import { useLocalizedProjects } from '../../i18n/localizedContent'
import { cardImageProps } from '../../utils/responsiveImages'
import { useTheme } from '../../hooks/useTheme'
import { umamiAttrs } from '../../utils/analytics'
import { useCurrentLanguage, useLocalizedPath } from '../../i18n/useLocalizedPath'
import type { Lang } from '../../i18n/detectLanguage'
import type { DirectMarketContent, DirectMarketSection } from '../../data/directMarkets/types'

const H2 = 'text-3xl md:text-4xl font-bold tracking-tight font-[family-name:var(--font-display)] text-text-primary'
const H3 = 'text-lg font-semibold font-[family-name:var(--font-display)] text-text-primary'
const LINK = 'inline-flex items-center gap-1.5 font-medium text-accent-gold no-underline hover:underline'

// The phone screen shown beside a proof section, per case study. Others fall back to the
// project's own preview image.
const PROOF_PHONE_IMAGES: Record<string, string> = {
  'escuela-nautica-valencia': '/images/projects/escuela-nautica/phone-top.webp',
}

type ProofSection = Extract<DirectMarketSection, { kind: 'proof' }>

// Real client proof, right under the first screen: the client's page on a phone, what was
// built, the client's own words when there are any, and a link to the case study.
function Proof({ section, localize }: { section: ProofSection; localize: (path: string) => string }) {
  const projects = useLocalizedProjects()
  const slug = section.to.split('/').filter(Boolean).pop() ?? ''
  const project = projects.find((p) => p.slug === slug)
  const image = PROOF_PHONE_IMAGES[slug] ?? (project?.platform === 'mobile' ? (project.previewImage ?? project.images[0]) : undefined)
  const headingId = `${section.id}-heading`
  return (
    <section aria-labelledby={headingId} className="mt-12 md:mt-16">
      <div className="grid items-center gap-6 rounded-xl border border-border bg-bg-secondary p-6 md:grid-cols-[200px_minmax(0,1fr)] md:gap-12 md:p-10">
        {image && (
          <div className="mx-auto w-[132px] md:w-full">
            <PhoneFrame>
              <img
                src={image}
                {...cardImageProps(image, '(min-width: 768px) 188px, 120px')}
                alt={project?.previewAlt ?? project?.title ?? ''}
                width={600}
                height={1299}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </PhoneFrame>
          </div>
        )}
        <div>
          <h2 id={headingId} className="text-2xl font-bold tracking-tight text-text-primary font-[family-name:var(--font-display)] md:text-3xl">
            {section.title}
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-text-secondary">{section.body}</p>
          {project?.quote && <ClientQuote quote={project.quote} className="mt-5" compact />}
          <Link to={localize(section.to)} className={`mt-5 min-h-11 ${LINK}`}>
            {section.linkLabel}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function Section({ section, localize }: { section: DirectMarketSection; localize: (path: string) => string }) {
  const headingId = `${section.id}-heading`
  return (
    <section aria-labelledby={headingId} className="mt-14 md:mt-20">
      {section.kind === 'panel' || section.kind === 'proof' ? (
        <div className="rounded-xl border border-border bg-bg-secondary p-8 md:p-12">
          <h2 id={headingId} className={H2}>
            {section.title}
          </h2>
          {section.kind === 'panel' ? (
            <>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 max-w-3xl text-text-secondary leading-relaxed">
                  {paragraph}
                </p>
              ))}
              {section.note && <p className="mt-6 max-w-3xl text-sm text-text-tertiary leading-relaxed">{section.note}</p>}
            </>
          ) : (
            <>
              <p className="mt-4 max-w-3xl text-text-secondary leading-relaxed">{section.body}</p>
              <Link to={localize(section.to)} className={`mt-6 ${LINK}`}>
                {section.linkLabel}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </>
          )}
        </div>
      ) : (
        <>
          <h2 id={headingId} className={H2}>
            {section.title}
          </h2>
          {section.intro && <p className="mt-4 max-w-3xl text-text-secondary leading-relaxed">{section.intro}</p>}
          {section.kind === 'steps' && (
            <ol className="mt-8 grid gap-6 md:grid-cols-2">
              {section.items.map((item, index) => (
                <li key={item.title} className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-sm text-text-tertiary font-[family-name:var(--font-mono)]"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className={H3}>{item.title}</h3>
                    <p className="mt-1 text-text-secondary leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
          {section.kind === 'cards' && (
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {section.items.map((item) => (
                // A plain ticked row on a phone, a card from the small breakpoint up.
                <div key={item.title} className="flex items-start gap-3 sm:block sm:rounded-xl sm:border sm:border-border sm:bg-bg-secondary sm:p-6">
                  <Check size={20} className="mt-0.5 shrink-0 text-text-tertiary" aria-hidden="true" />
                  <div>
                    <h3 className={`sm:mt-3 ${H3}`}>{item.title}</h3>
                    <p className="mt-1 text-text-secondary leading-relaxed sm:mt-2">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
          {section.kind === 'points' && (
            <ul className="mt-8 grid max-w-4xl gap-4 md:grid-cols-2">
              {section.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-text-secondary leading-relaxed">
                  <Minus size={18} className="mt-1 shrink-0 text-text-tertiary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  )
}

/**
 * A Likwiid Direct page for one market or kind of business. `contents` holds the page in every
 * language it exists in; the reader's language picks one (the URL prefix wins), and a page
 * that exists in one language only always shows that one.
 */
export function DirectMarketPage({ contents }: { contents: Partial<Record<Lang, DirectMarketContent>> }) {
  const lang = useCurrentLanguage()
  const content = contents[lang] ?? Object.values(contents)[0]!
  const localize = useLocalizedPath()
  // The demo's "Back to Likwiid" chip returns to this page.
  const backPath = useLocation().pathname
  const { theme } = useTheme()
  const { t } = useTranslation()
  const demoHref = directDemoHref(content.lang, backPath, content.demo, theme)
  const proofSections = content.sections.filter((section): section is ProofSection => section.kind === 'proof')
  const otherSections = content.sections.filter((section) => section.kind !== 'proof')

  useEffect(() => {
    document.title = content.docTitle
  }, [content.docTitle])

  return (
    <PageTransition>
      <div className="px-6 pb-16 pt-24 md:pt-28" data-direct-market={content.market}>
        <div className="mx-auto max-w-[1200px]">
          <nav aria-label={content.breadcrumbLabel} className="mb-5 text-sm text-text-tertiary md:mb-8">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to={localize('/direct')} className="text-text-secondary no-underline hover:text-text-primary hover:underline">
                  {content.directCrumb}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-text-primary">
                {content.crumb}
              </li>
            </ol>
          </nav>

          {/* First screen: what it is, for whom, one picture of the product, who answers, and
              the buttons. On a phone the picture follows the buttons and shows above the fold. */}
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_264px] lg:gap-16">
            <div className="max-w-3xl">
              <p className="mb-4 hidden text-sm font-medium uppercase tracking-wider text-text-tertiary font-[family-name:var(--font-mono)] md:block">
                {content.eyebrow}
              </p>
              <h1 className="text-[1.75rem] font-bold leading-[1.12] tracking-tight text-text-primary font-[family-name:var(--font-display)] md:text-5xl md:leading-[1.08]">
                {content.h1}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-text-secondary md:mt-5 md:text-xl">{content.lead}</p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 md:mt-7">
                <a
                  href={demoHref}
                  className={BUTTON_LINK_PRIMARY_LG}
                  {...umamiAttrs('demo-launch', { product: 'direct', demo: content.demo, location: `direct-${content.market}` })}
                >
                  {content.ctaDemo}
                </a>
                <WhatsAppButton location={`direct-${content.market}-hero`} />
                <Link to={localize('/contact')} className="hidden items-center gap-1.5 font-medium text-accent-gold no-underline hover:underline sm:inline-flex">
                  {content.ctaTalk}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <FounderLine className="mt-6 md:mt-8" />
            </div>

            <figure className="m-0 mx-auto w-[210px] sm:w-[240px] lg:w-full">
              <a
                href={demoHref}
                aria-label={content.ctaDemo}
                className="block transition-opacity hover:opacity-90"
                {...umamiAttrs('demo-launch', { product: 'direct', demo: content.demo, location: `direct-${content.market}-picture` })}
              >
                <PhoneFrame>
                  <img
                    src={directDemoPhoneImage(content.demo, content.lang)}
                    alt={t('direct.demoPreviewAlt')}
                    width={600}
                    height={1298}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                </PhoneFrame>
              </a>
            </figure>
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-text-tertiary">{content.demoNote}</p>

          {/* Real client proof first, then the price, then how it works. */}
          {proofSections.map((section) => (
            <Proof key={section.id} section={section} localize={localize} />
          ))}

          <div className="mt-4">
            <PriceBlock flush showFrame={false} showFirstProperty={false} />
          </div>

          {/* The longer opening: the situation, and what the booking page does about it. */}
          <div className="grid gap-x-12 gap-y-4 border-t border-border pt-10 md:grid-cols-2">
            {content.intro.map((paragraph) => (
              <p key={paragraph} className="m-0 leading-relaxed text-text-secondary">
                {paragraph}
              </p>
            ))}
          </div>

          {otherSections.map((section) => (
            <Section key={section.id} section={section} localize={localize} />
          ))}

          {/* FAQ: always visible, the same questions and answers as the FAQPage JSON-LD. */}
          <section aria-labelledby="faq-heading" className="mt-20">
            <h2 id="faq-heading" className={H2}>
              {content.faqTitle}
            </h2>
            <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {content.faq.map((item) => (
                <div key={item.q}>
                  <h3 className={H3}>{item.q}</h3>
                  <p className="mt-2 text-text-secondary leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          <GuideLinks className="mt-16" />

          {/* Closing */}
          <section aria-labelledby="closing-heading" className="mt-20 text-center">
            <h2 id="closing-heading" className={H2}>
              {content.closingTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-text-secondary leading-relaxed">{content.closingBody}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
              <WhatsAppButton variant="primary" location={`direct-${content.market}-footer`} />
              <Button
                variant="secondary"
                size="lg"
                href="/contact"
                umamiEvent="cta-start-project"
                umamiData={{ location: `direct-${content.market}-footer` }}
              >
                {content.ctaTalk}
              </Button>
              <Link to={localize('/direct')} className={LINK}>
                {content.backToDirect}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </PageTransition>
  )
}
