import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Reveal } from '../ui/Reveal'
import { ProjectPreview } from '../ui/DeviceFrame'
import { useLocalizedProjects } from '../../i18n/localizedContent'
import { useLocalizedPath } from '../../i18n/useLocalizedPath'
import { umamiAttrs } from '../../utils/analytics'

// The names are the clients' own, so they are not translated.
const OWNER_WORK = [
  { slug: 'gite-de-la-gorge', name: 'Gîte de la Gorge', lineKey: 'ownerWork.giteLine' },
  { slug: 'padel-booking', name: 'Padel Lebanon', lineKey: 'ownerWork.padelLine' },
] as const

// Two more named clients, right after the boat licence school on Home and Work: small cards,
// each opening its case study.
export function OwnerWork({ location }: { location: 'home' | 'work' }) {
  const { t } = useTranslation()
  const localize = useLocalizedPath()
  const projects = useLocalizedProjects()

  return (
    <section className="px-6 pb-12 md:pb-16" aria-labelledby="owner-work-heading">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="max-w-2xl">
          <h2
            id="owner-work-heading"
            className="text-2xl font-bold tracking-tight text-text-primary font-[family-name:var(--font-display)] md:text-3xl"
          >
            {t('ownerWork.title')}
          </h2>
          <p className="mt-2 text-text-secondary">{t('ownerWork.body')}</p>
        </Reveal>
        <div className="mt-6 grid gap-4 md:grid-cols-2 md:gap-6">
          {OWNER_WORK.map(({ slug, name, lineKey }) => {
            const project = projects.find((p) => p.slug === slug)
            if (!project) return null
            const preview = project.previewImage ?? project.images[0]
            return (
              <Reveal key={slug}>
                {/* The whole card opens the case study: the name link stretches over it. */}
                <article className="group relative flex h-full gap-4 overflow-hidden rounded-xl border border-border bg-bg-secondary p-4 transition-colors duration-200 hover:border-border-hover md:gap-5 md:p-5">
                  <div className="relative h-[150px] w-[84px] shrink-0 md:h-[172px] md:w-[96px]">
                    {preview && <ProjectPreview src={preview} alt={project.previewAlt ?? project.title} platform="mobile" />}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <h3 className="text-lg font-semibold leading-snug text-text-primary font-[family-name:var(--font-display)]">
                      <Link
                        to={localize(`/work/${slug}`)}
                        className="no-underline transition-colors group-hover:text-accent-gold after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-accent-gold"
                        {...umamiAttrs('case-study-open', { project: slug, location: `${location}-owner-work` })}
                      >
                        {name}
                      </Link>
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-text-secondary">{t(lineKey)}</p>
                    {/* A cue only: the stretched name link already makes the card a link. */}
                    <span
                      aria-hidden="true"
                      className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-text-primary transition-colors group-hover:text-accent-gold"
                    >
                      {t('home.proofCase')}
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
